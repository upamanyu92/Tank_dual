"""Assembles the game page from the parts in web/.

Run from the repository root:  python3 tools/build_web.py
The result, app/src/main/assets/index.html, is committed so the Android build needs no extra step.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'web'
OUT = ROOT / 'app' / 'src' / 'main' / 'assets' / 'index.html'


def main():
    parts = sorted(SRC.glob('*.js'))
    js = '\n'.join(p.read_text(encoding='utf-8').rstrip() for p in parts)
    template = (SRC / 'index.template.html').read_text(encoding='utf-8')
    marker = '/*__JS__*/'
    if template.count(marker) != 1:
        raise SystemExit('template must contain the script marker exactly once')
    OUT.write_text(template.replace(marker, js), encoding='utf-8')
    print(f'wrote {OUT.relative_to(ROOT)}: {OUT.stat().st_size} bytes from {len(parts)} parts')


if __name__ == '__main__':
    main()
