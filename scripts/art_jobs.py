"""Job catalog and destination names shared by the ingest and status tools."""

import json
import re
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MOTION = Path('src/motion-library.json')
PLATES = Path('src/plates.json')
SOURCES = Path('docs/art/ingest-sources.json')

NUMBER = r'[0-9]{3,4}'
TOKEN = r'[a-z0-9][a-z0-9-]*'
ACTION = re.compile(
    rf'(?P<n>{NUMBER})_(?P<who>{TOKEN})_(?P<view>[A-Za-z0-9-]+)_(?P<action>{TOKEN})_12f\.png'
)
MOUTHS = re.compile(rf'(?:(?P<n>{NUMBER})_)?(?P<who>{TOKEN})_closeup_mouths\.png')
OTHER = re.compile(rf'(?P<n>{NUMBER})_(?P<kind>bg|fg|prop|art|model)_(?P<name>{TOKEN})\.png')


@dataclass(frozen=True)
class Asset:
    filename: str
    kind: str
    number: int | None
    name: str
    who: str = ''
    view: str = ''

    @property
    def key(self):
        if self.kind == 'motion':
            return f'{self.who}/{self.name}'
        return self.name

    @property
    def output(self):
        if self.kind == 'motion':
            return Path('public/motion') / self.key
        if self.kind == 'mouths':
            return Path('public/rig') / f'{self.who}-cu'
        if self.kind == 'bg':
            return Path('public/plates') / f'{self.name}.jpg'
        if self.kind == 'fg':
            return Path('public/sets/fg') / f'{self.name}.png'
        if self.kind == 'prop':
            return Path('public/props') / f'{self.name}.png'
        folder = 'models' if self.kind == 'model' else 'keyart'
        return Path('docs/art') / folder / self.filename

    @property
    def rig(self):
        return Path('src') / f'rig-{self.who}-cu.json'


def asset_for(filename):
    match = ACTION.fullmatch(filename)
    if match:
        number, who, view, action = match.groups()
        if view == 'closeup':
            action += '-cu'
        return Asset(filename, 'motion', int(number), action, who, view)
    match = MOUTHS.fullmatch(filename)
    if match:
        number, who = match.groups()
        return Asset(filename, 'mouths', int(number) if number else None, who, who)
    match = OTHER.fullmatch(filename)
    if match:
        number, kind, name = match.groups()
        return Asset(filename, kind, int(number), name)
    return None


def read_json(path, default=None):
    if path.is_file():
        return json.loads(path.read_text(encoding='utf-8'))
    return default


def load_job(number):
    from chatgpt_jobs import fname

    metadata = read_json(ROOT / f'docs/prompts/items/job{number:02d}.json')
    if metadata is None:
        import chatgpt_jobs

        items = getattr(chatgpt_jobs, f'JOB{number:02d}', [])
        metadata = {}
    else:
        items = metadata['items']
    return metadata, {fname(item): item for item in items}


def same_motion_source(previous, filename):
    # The original pilot sheet predates numbered job files.
    return previous in (filename, filename.split('_', 1)[1])
