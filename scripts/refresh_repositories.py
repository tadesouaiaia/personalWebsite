#!/usr/bin/env python3
"""Refresh public GitHub repositories, preserving hand-written descriptions."""
import json
from pathlib import Path
from urllib.request import Request, urlopen

root = Path(__file__).resolve().parents[1]
path = root / '_data/projects.json'
previous = {r['name']: r for r in json.loads(path.read_text())}
repos = []
page = 1
while True:
    request = Request(f'https://api.github.com/users/tadesouaiaia/repos?per_page=100&page={page}',
                      headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'tadesouaiaia-personalWebsite'})
    with urlopen(request, timeout=30) as response:
        batch = json.load(response)
    repos.extend(batch)
    if len(batch) < 100:
        break
    page += 1
result = []
for r in repos:
    old = previous.get(r['name'], {})
    result.append(dict(name=r['name'], url=r['html_url'],
                       description=old.get('description') or r['description'] or 'Public source repository.',
                       language=r['language'], archived=r['archived'], fork=r['fork'],
                       featured=old.get('featured', False)))
result.sort(key=lambda r: (not r['featured'], r['name'].lower()))
path.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
print(f'Updated {len(result)} public repositories. Review and commit the data file.')
