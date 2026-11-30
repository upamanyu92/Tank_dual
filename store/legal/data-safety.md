# Data safety form (App content → Data safety)

The app has no INTERNET permission, no ads, no analytics and no third-party SDKs. Everything is saved in the app's private storage.

| Question | Answer |
|---|---|
| Does your app collect or share any of the required user data types? | **No** |
| Is all of the user data collected by your app encrypted in transit? | Not shown when no data is collected |
| Do you provide a way for users to request that their data is deleted? | Not shown when no data is collected |
| Data types (location, personal info, financial, health, messages, photos, audio, files, calendar, contacts, app activity, web history, device or other IDs) | none collected, none shared |

Notes for your own records:
- Progress, loadout and settings stay on the device. Bluetooth matches exchange game moves directly between two phones and are not sent to the developer.
- Bluetooth scan/connect/advertise are declared with `neverForLocation`. The location permissions are limited to Android 11 and earlier (`maxSdkVersion=30`) and are only what that Android version requires to search for Bluetooth devices. Nothing is read or stored.
- Privacy policy: `legal/privacy-policy.html`, hosted from `docs/index.html` in the repository.
