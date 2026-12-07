"""Copy flat Markdown pages and remove only pages recorded as managed previously."""

import json
from pathlib import Path
import re
import shutil
import sys

MANIFEST = '.giyeoro-managed-pages.json'


def valid_name(name):
    return isinstance(name, str) and re.fullmatch(r'[A-Za-z0-9_-]+\.md', name) is not None


def sync(source, target):
    source, target = Path(source), Path(target)
    if not source.is_dir() or not target.is_dir():
        raise ValueError('Source and target directories must exist.')
    entries = list(source.iterdir())
    if not any(entry.name == 'Home.md' for entry in entries):
        raise ValueError('Home.md is required; refusing an empty or incomplete sync.')
    for entry in entries:
        if not valid_name(entry.name) or entry.is_symlink() or not entry.is_file():
            raise ValueError(f'Unsupported Wiki source: {entry.name}')
    manifest = target / MANIFEST
    if manifest.is_symlink():
        raise ValueError('Manifest must not be a symlink.')
    previous = json.loads(manifest.read_text()) if manifest.exists() else []
    if not isinstance(previous, list) or not all(valid_name(name) for name in previous):
        raise ValueError('Invalid managed-page manifest.')
    names = sorted(entry.name for entry in entries)
    # Validate every destination before changing any files.
    for name in set(previous) | set(names):
        destination = target / name
        if destination.is_symlink() or (destination.exists() and not destination.is_file()):
            raise ValueError(f'Unsupported Wiki destination: {name}')
    for name in set(previous) - set(names):
        (target / name).unlink(missing_ok=True)
    for entry in entries:
        shutil.copyfile(entry, target / entry.name)
    manifest.write_text(json.dumps(names, indent=2) + '\n')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit('Usage: python3 scripts/sync-wiki.py SOURCE TARGET')
    sync(sys.argv[1], sys.argv[2])
