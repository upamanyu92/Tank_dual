package com.tankduel.game;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothServerSocket;
import android.bluetooth.BluetoothSocket;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.DisplayCutout;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Full-screen landscape host for the game, which lives in assets/index.html.
 * The page talks to the phone through AndroidBridge (haptics, Bluetooth) and a few
 * window.__* hooks (safe-area insets, back button, pause and resume, Bluetooth events).
 *
 * Bluetooth play: one phone hosts (listens on an RFCOMM service), the other joins
 * (finds the host among paired or nearby phones and connects). After that this class
 * only carries text lines between the two pages; the game protocol lives in the page.
 */
@SuppressLint("MissingPermission") // every Bluetooth call is made only after btAllowed() says the permissions are held
public class MainActivity extends Activity {

    private WebView web;
    private String insetsJs;
    private boolean pageReady;

    private static final UUID BT_UUID = UUID.fromString("7b3f6c1e-5a2d-4e8b-9c41-54414e4b4455");
    private static final String BT_SERVICE = "TankDuel";
    private static final int REQ_BT_PERMS = 41;
    private static final int REQ_BT_ENABLE = 42;
    private static final int REQ_BT_VISIBLE = 43;
    private BluetoothAdapter btAdapter;
    private volatile BluetoothSocket btSocket;
    private volatile BluetoothServerSocket btServer;
    private volatile OutputStream btOut;
    /** Goes up every time the link is torn down, so threads from an older attempt know to stay quiet. */
    private volatile int btGen;
    /** "host" or "scan" while waiting for a permission or for Bluetooth to be switched on. */
    private String btPending;
    private boolean btReceiverOn;
    private final ExecutorService btWriter = Executors.newSingleThreadExecutor();
    private final BroadcastReceiver btReceiver = new BroadcastReceiver() {
        @SuppressWarnings("deprecation")
        @Override
        public void onReceive(Context context, Intent intent) {
            String action = intent.getAction();
            if (BluetoothDevice.ACTION_FOUND.equals(action)) {
                BluetoothDevice device = intent.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE);
                if (device != null) {
                    emitDevice(device, false);
                }
            } else if (BluetoothAdapter.ACTION_DISCOVERY_FINISHED.equals(action)) {
                emit("status", "Search finished. Tap a phone in the list, or scan again.");
            }
        }
    };

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Landscape only, either way up. The manifest says the same; this covers launchers that ignore it.
        setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);

        Window window = getWindow();
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            // Draw under the camera cutout; the page pads its controls instead.
            WindowManager.LayoutParams lp = window.getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            window.setAttributes(lp);
        }

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(5, 7, 13));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setOnLongClickListener(v -> true);

        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setTextZoom(100);
        settings.setSupportZoom(false);

        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
                pushInsets();
            }
        });
        web.setOnApplyWindowInsetsListener((view, insets) -> {
            updateInsets(insets);
            return insets;
        });

        setContentView(web);
        if (Build.VERSION.SDK_INT >= 33) {
            OnBackInvokedCallback back = this::handleBack;
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, back);
        }
        hideSystemUi();
        web.loadUrl("file:///android_asset/index.html");
    }

    /** Tells the page how far the camera cutout intrudes, in CSS pixels. */
    private void updateInsets(WindowInsets insets) {
        int left = 0, top = 0, right = 0, bottom = 0;
        if (Build.VERSION.SDK_INT >= 28 && insets != null) {
            DisplayCutout cutout = insets.getDisplayCutout();
            if (cutout != null) {
                left = cutout.getSafeInsetLeft();
                top = cutout.getSafeInsetTop();
                right = cutout.getSafeInsetRight();
                bottom = cutout.getSafeInsetBottom();
            }
        }
        float density = getResources().getDisplayMetrics().density;
        insetsJs = "window.__insets&&window.__insets("
                + Math.round(left / density) + "," + Math.round(top / density) + ","
                + Math.round(right / density) + "," + Math.round(bottom / density) + ")";
        pushInsets();
    }

    private void pushInsets() {
        if (pageReady && insetsJs != null && web != null) {
            web.evaluateJavascript(insetsJs, null);
        }
    }

    @SuppressWarnings("deprecation")
    private void hideSystemUi() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
            return;
        }
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            hideSystemUi();
        }
    }

    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.__pause&&window.__pause()", null);
            web.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) {
            web.onResume();
            web.evaluateJavascript("window.__resume&&window.__resume()", null);
        }
        hideSystemUi();
    }

    @Override
    protected void onDestroy() {
        btCloseAll();
        if (btReceiverOn) {
            try {
                unregisterReceiver(btReceiver);
            } catch (Exception ignored) {
                // already gone
            }
            btReceiverOn = false;
        }
        btWriter.shutdownNow();
        if (web != null) {
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }

    /** Back pauses a match, returns from the result screen, and leaves from the menu. */
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        handleBack();
    }

    private void handleBack() {
        if (web == null || !pageReady) {
            finish();
            return;
        }
        web.evaluateJavascript(
                "(function(){try{return window.__back?window.__back():'exit'}catch(e){return 'exit'}})()",
                value -> {
                    if (value == null || value.contains("exit")) {
                        finish();
                    }
                });
    }

    // ---------------------------------------------------------------- Bluetooth

    /** Sends an event to the page: window.__bt(event, data). */
    private void emit(final String event, final String data) {
        runOnUiThread(() -> {
            if (web == null || !pageReady) {
                return;
            }
            String quoted = JSONObject.quote(data == null ? "" : data).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029");
            web.evaluateJavascript("window.__bt&&window.__bt(" + JSONObject.quote(event) + "," + quoted + ")", null);
        });
    }

    private BluetoothAdapter adapter() {
        try {
            BluetoothManager manager = (BluetoothManager) getSystemService(Context.BLUETOOTH_SERVICE);
            return manager == null ? null : manager.getAdapter();
        } catch (Exception e) {
            return null;
        }
    }

    /** Android 12 and later use the Nearby devices permissions; older versions need location to search. */
    private String[] btPerms(boolean searching) {
        if (Build.VERSION.SDK_INT >= 31) {
            return new String[]{Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.BLUETOOTH_SCAN,
                    Manifest.permission.BLUETOOTH_ADVERTISE};
        }
        return searching ? new String[]{Manifest.permission.ACCESS_FINE_LOCATION} : new String[0];
    }

    private boolean btAllowed(boolean searching) {
        for (String permission : btPerms(searching)) {
            if (checkSelfPermission(permission) != PackageManager.PERMISSION_GRANTED) {
                return false;
            }
        }
        return true;
    }

    /** Entry point for hosting or searching: asks for what is missing, then carries on. Main thread. */
    @SuppressWarnings("deprecation")
    private void btBegin(String what) {
        btPending = what;
        btAdapter = adapter();
        if (btAdapter == null) {
            btPending = null;
            emit("error", "This phone has no Bluetooth.");
            return;
        }
        boolean searching = "scan".equals(what);
        if (!btAllowed(searching)) {
            requestPermissions(btPerms(searching), REQ_BT_PERMS);
            return;
        }
        try {
            if (!btAdapter.isEnabled()) {
                startActivityForResult(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE), REQ_BT_ENABLE);
                return;
            }
        } catch (Exception e) {
            btPending = null;
            emit("error", "Bluetooth could not be switched on. Turn it on in Settings and try again.");
            return;
        }
        btPending = null;
        if (searching) {
            btScanNow(true);
        } else {
            btHostNow();
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode != REQ_BT_PERMS || btPending == null) {
            return;
        }
        boolean granted = grantResults.length > 0;
        for (int result : grantResults) {
            granted &= result == PackageManager.PERMISSION_GRANTED;
        }
        String what = btPending;
        if (granted) {
            btBegin(what);
        } else if ("scan".equals(what) && Build.VERSION.SDK_INT < 31) {
            // without location an older phone cannot search, but it can still list phones it is paired with
            btPending = null;
            btAdapter = adapter();
            if (btAdapter != null && btAdapter.isEnabled()) {
                btScanNow(false);
            } else {
                emit("error", "Turn Bluetooth on, pair the two phones in Settings, then try again.");
            }
        } else {
            btPending = null;
            emit("error", "Bluetooth play needs the Nearby devices permission. Allow it for Tank Duel in Settings.");
        }
    }

    @SuppressWarnings("deprecation")
    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == REQ_BT_ENABLE) {
            String what = btPending;
            if (what == null) {
                return;
            }
            if (resultCode == RESULT_OK) {
                btBegin(what);
            } else {
                btPending = null;
                emit("error", "Bluetooth is off. Turn it on to play over Bluetooth.");
            }
        } else if (requestCode == REQ_BT_VISIBLE && resultCode == RESULT_CANCELED) {
            emit("status", "Waiting for the other phone. This phone is hidden, so the two must already be paired.");
        }
    }

    private String ownName() {
        try {
            String name = btAdapter.getName();
            return name == null ? "this phone" : name;
        } catch (Exception e) {
            return "this phone";
        }
    }

    /** Host: become visible for two minutes and wait for one phone to connect. */
    @SuppressWarnings("deprecation")
    private void btHostNow() {
        btCloseAll();
        final int gen = btGen;
        final BluetoothAdapter a = btAdapter;
        try {
            Intent visible = new Intent(BluetoothAdapter.ACTION_REQUEST_DISCOVERABLE);
            visible.putExtra(BluetoothAdapter.EXTRA_DISCOVERABLE_DURATION, 120);
            startActivityForResult(visible, REQ_BT_VISIBLE);
        } catch (Exception ignored) {
            // some phones have no such screen; paired phones can still connect
        }
        new Thread(() -> {
            try {
                BluetoothServerSocket server = a.listenUsingInsecureRfcommWithServiceRecord(BT_SERVICE, BT_UUID);
                if (gen != btGen) {
                    server.close();
                    return;
                }
                btServer = server;
                emit("status", "Waiting for the other phone. On it, tap Join game and choose \"" + ownName() + "\".");
                BluetoothSocket socket = server.accept();
                try {
                    server.close();
                } catch (IOException ignored) {
                    // nothing to do
                }
                btServer = null;
                if (gen != btGen) {
                    socket.close();
                    return;
                }
                btConnected(socket, gen);
            } catch (IOException | SecurityException e) {
                if (gen == btGen) {
                    emit("error", "Could not start hosting. Check that Bluetooth is on and try again.");
                }
            }
        }, "bt-host").start();
    }

    private void emitDevice(BluetoothDevice device, boolean paired) {
        try {
            String name = device.getName();
            String address = device.getAddress();
            if (name == null || name.isEmpty() || address == null) {
                return;
            }
            emit("device", address + "|" + (paired ? "1" : "0") + "|" + name);
        } catch (SecurityException ignored) {
            // name not readable without the permission
        }
    }

    /** Join: list paired phones straight away, then search for others nearby if allowed. */
    private void btScanNow(boolean search) {
        btCloseAll();
        try {
            for (BluetoothDevice device : btAdapter.getBondedDevices()) {
                emitDevice(device, true);
            }
        } catch (SecurityException ignored) {
            // no paired list without the permission
        }
        if (!search) {
            emit("status", "Showing paired phones only. To find others, allow Location for Tank Duel.");
            return;
        }
        try {
            if (!btReceiverOn) {
                IntentFilter filter = new IntentFilter(BluetoothDevice.ACTION_FOUND);
                filter.addAction(BluetoothAdapter.ACTION_DISCOVERY_FINISHED);
                if (Build.VERSION.SDK_INT >= 33) {
                    registerReceiver(btReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
                } else {
                    registerReceiver(btReceiver, filter);
                }
                btReceiverOn = true;
            }
            btAdapter.cancelDiscovery();
            if (btAdapter.startDiscovery()) {
                emit("status", "Looking for phones. On the other phone, tap Host game.");
            } else {
                emit("status", "Could not search. Paired phones are listed; turn Location on to find others.");
            }
        } catch (Exception e) {
            emit("status", "Could not search. Paired phones are listed.");
        }
    }

    private void btConnectNow(final String address) {
        btAdapter = adapter();
        if (btAdapter == null || !btAllowed(false)) {
            emit("error", "Bluetooth is not available.");
            return;
        }
        btCloseAll();
        final int gen = btGen;
        final BluetoothAdapter a = btAdapter;
        new Thread(() -> {
            try {
                BluetoothDevice device = a.getRemoteDevice(address);
                BluetoothSocket socket = device.createInsecureRfcommSocketToServiceRecord(BT_UUID);
                btSocket = socket;
                socket.connect();
                if (gen != btGen) {
                    socket.close();
                    return;
                }
                btConnected(socket, gen);
            } catch (IOException | SecurityException | IllegalArgumentException e) {
                if (gen == btGen) {
                    emit("error", "Could not connect. Make sure the other phone is on the Host game screen, then try again.");
                }
            }
        }, "bt-join").start();
    }

    /** Both sides end up here: remember the socket, tell the page, then read lines until the link drops. */
    private void btConnected(BluetoothSocket socket, int gen) throws IOException {
        btSocket = socket;
        btOut = socket.getOutputStream();
        String peer = "the other phone";
        try {
            String name = socket.getRemoteDevice().getName();
            if (name != null && !name.isEmpty()) {
                peer = name;
            }
        } catch (SecurityException ignored) {
            // keep the plain wording
        }
        emit("connected", peer);
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(socket.getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            while ((line = reader.readLine()) != null) {
                if (gen != btGen) {
                    return;
                }
                if (!line.isEmpty()) {
                    emit("msg", line);
                }
            }
        } catch (IOException ignored) {
            // the link dropped; reported below
        }
        if (gen == btGen) {
            btCloseAll();
            emit("closed", "closed");
        }
    }

    private void btSendLine(final String line) {
        if (line == null) {
            return;
        }
        final int gen = btGen;
        btWriter.execute(() -> {
            OutputStream out = btOut;
            if (out == null || gen != btGen) {
                return;
            }
            try {
                out.write((line + "\n").getBytes(StandardCharsets.UTF_8));
                out.flush();
            } catch (IOException ignored) {
                // the reader notices the dropped link and reports it
            }
        });
    }

    /** Drops any server, search or connection. Safe to call at any time, from any thread. */
    private void btCloseAll() {
        btGen++;
        btOut = null;
        BluetoothServerSocket server = btServer;
        btServer = null;
        BluetoothSocket socket = btSocket;
        btSocket = null;
        try {
            if (server != null) {
                server.close();
            }
        } catch (IOException ignored) {
            // closing anyway
        }
        try {
            if (socket != null) {
                socket.close();
            }
        } catch (IOException ignored) {
            // closing anyway
        }
        try {
            if (btAdapter != null && btAllowed(false)) {
                btAdapter.cancelDiscovery();
            }
        } catch (Exception ignored) {
            // not searching
        }
    }

    private static long clampMs(long ms) {
        return Math.max(0, Math.min(ms, 1000));
    }

    /** Exposed to the page as window.AndroidBridge. */
    public final class Bridge {
        /** True when this phone has a Bluetooth radio the game can use. */
        @JavascriptInterface
        public boolean btSupported() {
            try {
                return getPackageManager().hasSystemFeature(PackageManager.FEATURE_BLUETOOTH) && adapter() != null;
            } catch (Exception e) {
                return false;
            }
        }

        /** Wait for another phone to join. Progress and results arrive through window.__bt. */
        @JavascriptInterface
        public void btHost() {
            runOnUiThread(() -> btBegin("host"));
        }

        /** List paired phones and search for nearby ones; each arrives as a "device" event. */
        @JavascriptInterface
        public void btScan() {
            runOnUiThread(() -> btBegin("scan"));
        }

        @JavascriptInterface
        public void btConnect(final String address) {
            runOnUiThread(() -> btConnectNow(address));
        }

        /** Sends one line of text to the other phone. */
        @JavascriptInterface
        public void btSend(String line) {
            btSendLine(line);
        }

        @JavascriptInterface
        public void btClose() {
            btPending = null;
            btCloseAll();
        }

        /**
         * @param pattern either one duration in milliseconds, or a comma-separated
         *                web-style pattern of vibrate,pause,vibrate,...
         */
        @JavascriptInterface
        public void vibrate(String pattern) {
            try {
                Vibrator vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (vibrator == null || !vibrator.hasVibrator() || pattern == null) {
                    return;
                }
                String[] parts = pattern.split(",");
                if (parts.length == 1) {
                    long ms = clampMs(Long.parseLong(parts[0].trim()));
                    if (ms <= 0) {
                        return;
                    }
                    ms = Math.max(ms, 10);
                    if (Build.VERSION.SDK_INT >= 26) {
                        vibrator.vibrate(VibrationEffect.createOneShot(ms, VibrationEffect.DEFAULT_AMPLITUDE));
                    } else {
                        vibrator.vibrate(ms);
                    }
                } else {
                    // Android waveforms start with a pause, web patterns with a buzz.
                    long[] timings = new long[parts.length + 1];
                    timings[0] = 0;
                    for (int i = 0; i < parts.length; i++) {
                        timings[i + 1] = clampMs(Long.parseLong(parts[i].trim()));
                    }
                    if (Build.VERSION.SDK_INT >= 26) {
                        vibrator.vibrate(VibrationEffect.createWaveform(timings, -1));
                    } else {
                        vibrator.vibrate(timings, -1);
                    }
                }
            } catch (Exception ignored) {
                // Haptics are a nicety; never let them crash the game.
            }
        }
    }
}
