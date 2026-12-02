#!/usr/bin/env python3
"""Check distillation artifact contracts; does not establish factual or UI correctness.

Usage: python3 validate-distillation.py path/to/component-distillation.json
Paths in the manifest are repository-relative. Evidence links are manifest-relative.
Only reads files. Exits nonzero on stale source, broken traceability or output contracts.
"""
from pathlib import Path
import hashlib
import json
import re
import sys
import unicodedata

ROOT = Path(__file__).resolve().parents[4]


def headings(text):
    text = re.sub(r'(?ms)^```.*?^```[^\n]*', '', text)
    anchors = set(re.findall(r'<a\s+(?:id|name)=["\x27]([^"\x27]+)["\x27]', text, re.I))
    counts = {}
    for title in re.findall(r'^#{1,6}\s+(.+)$', text, re.M):
        slug = ''.join(c for c in title.strip().lower().replace(' ', '-')
                       if c in '-_' or unicodedata.category(c)[0] in 'LN')
        count = counts.get(slug, 0)
        counts[slug] = count + 1
        anchors.add(slug if not count else f'{slug}-{count}')
    return anchors


def validate(manifest_path, repo_root=ROOT):
    repo_root = repo_root.resolve()
    manifest_path = Path(manifest_path).resolve()
    data = json.loads(manifest_path.read_text())
    errors = []

    def require(ok, message):
        if not ok:
            errors.append(message)

    def resource(value):
        path = (repo_root / value).resolve()
        require(path.is_relative_to(repo_root), f'Path escapes repository: {value}')
        return path

    require(data.get('schema_version') == 1, 'Unsupported manifest schema_version')
    for key in ['component', 'source', 'source_sha256', 'guide', 'use_cases', 'review', 'research_date']:
        require(isinstance(data.get(key), str) and bool(data.get(key)), f'Missing string: {key}')
    if errors:
        return errors, {}
    paths = {k: resource(data[k]) for k in ['source', 'guide', 'use_cases', 'review']}
    require(len(set(paths.values())) == 4, 'Source and output paths must be distinct')
    for kind, path in paths.items():
        require(path.is_file(), f'Missing {kind}: {path}')
    if errors:
        return errors, {}
    source_bytes = paths['source'].read_bytes()
    require(hashlib.sha256(source_bytes).hexdigest() == data['source_sha256'], 'Source hash mismatch: research changed since planning')
    texts = {k: p.read_text() for k, p in paths.items()}
    require(bool(texts['review'].strip()), 'Editorial review is empty')
    criteria = set(re.findall(r'^\|\s*(B\d+)\s*\|', texts['source'], re.M))
    require(bool(criteria), 'Source has no B-ID rubric rows')
    decisions = data.get('decisions', [])
    cases = data.get('cases', [])
    supplemental = data.get('supplemental_checks', [])
    for label, entries in [('decisions', decisions), ('cases', cases), ('supplemental_checks', supplemental)]:
        require(isinstance(entries, list) and all(isinstance(x, dict) for x in entries), f'{label} must be a list of objects')
    if errors and not all(isinstance(x, list) and all(isinstance(y, dict) for y in x) for x in [decisions, cases, supplemental]):
        return errors, {}
    require(bool(decisions), 'No extracted decisions')
    require(5 <= len(cases) <= 9, 'Expected 5–9 use cases')

    def check_link(link, origin, only_source=False):
        if re.match(r'^[a-zA-Z][a-zA-Z0-9+.-]*:', link):
            require(not only_source, f'Decision evidence must cite the supplied source: {link}')
            return
        path_part, _, anchor = link.partition('#')
        dest = (origin.parent / path_part).resolve() if path_part else origin.resolve()
        require(dest.is_file(), f'Broken local link in {origin.name}: {link}')
        if only_source:
            require(dest == paths['source'] and bool(anchor), f'Decision evidence must target a source heading: {link}')
        if anchor and dest.is_file():
            require(anchor in headings(dest.read_text()), f'Broken heading link in {origin.name}: {link}')

    ids = set()
    decision_ids = {x.get('id') for x in decisions}
    for decision in decisions:
        ident = decision.get('id', '')
        require(bool(re.fullmatch(r'D\d+', str(ident))), f'Invalid decision ID: {ident}')
        require(ident not in ids, f'Duplicate ID: {ident}')
        ids.add(ident)
        require(bool(decision.get('statement')), f'{ident}: missing statement')
        require(decision.get('authority') in {'normative', 'guidance', 'recommendation', 'source-finding', 'inference'}, f'{ident}: invalid authority')
        evidence = decision.get('evidence', [])
        require(isinstance(evidence, list) and bool(evidence), f'{ident}: missing evidence')
        if isinstance(evidence, list):
            for link in evidence:
                check_link(link, manifest_path, only_source=True)
    covered = set()
    for entry in cases + supplemental:
        ident = entry.get('id', '')
        prefix = 'UC' if entry in cases else 'S'
        require(bool(re.fullmatch(prefix + r'\d+', str(ident))), f'Invalid scenario/check ID: {ident}')
        require(ident not in ids, f'Duplicate ID: {ident}')
        ids.add(ident)
        require(bool(entry.get('title')), f'{ident}: missing title')
        mappings = entry.get('criteria', [])
        require(isinstance(mappings, list) and bool(mappings), f'{ident}: missing rubric mapping')
        if isinstance(mappings, list):
            covered.update(mappings)
        require(bool(re.search(r'^## ' + re.escape(str(ident)) + r'\s+\S', texts['use_cases'], re.M)), f'{ident}: no scenario/check heading in use-case reference')
        if prefix == 'UC':
            require(bool(entry.get('applies_when')), f'{ident}: missing applicability')
            links = entry.get('decisions', [])
            require(isinstance(links, list) and bool(links) and set(links) <= decision_ids, f'{ident}: invalid decision mapping')
    require(covered == criteria, f'Rubric coverage mismatch: missing={sorted(criteria-covered)}, unknown={sorted(covered-criteria)}')
    actual_ids = set(re.findall(r'^## ((?:UC|S)\d+)\s', texts['use_cases'], re.M))
    require(actual_ids == {x.get('id') for x in cases + supplemental}, 'Scenario headings differ from manifest IDs')
    for kind in ['guide', 'use_cases', 'review']:
        text = texts[kind]
        for target in re.findall(r'\[[^\]\n]+\]\(([^)\n]+)\)', text):
            check_link(target, paths[kind])
    counts = {k: len(v.split()) for k, v in texts.items()}
    require(800 <= counts['guide'] <= 1600, f'Guide word budget: {counts["guide"]}; expected 800–1600')
    require(counts['use_cases'] <= 3500, f'Use-case word ceiling exceeded: {counts["use_cases"]}')
    require(bool(re.search(r'pending|unexecuted|not executed', texts['use_cases'], re.I)), 'Case reference must explicitly state execution status')
    for kind, others in [('guide', ['source', 'use_cases']), ('use_cases', ['source', 'guide'])]:
        for other in others:
            require(paths[other].name in texts[kind], f'{kind} lacks navigation to {other}')
    return errors, {'words': counts, 'criteria': len(criteria), 'decisions': len(decisions), 'cases': len(cases), 'supplemental_checks': len(supplemental)}


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit('Usage: validate-distillation.py MANIFEST.json')
    try:
        errors, summary = validate(sys.argv[1])
    except (OSError, ValueError, TypeError, KeyError) as exc:
        sys.exit(f'Invalid distillation artifacts: {exc}')
    if errors:
        print('\n'.join('FAIL: ' + error for error in errors), file=sys.stderr)
        sys.exit(1)
    print('PASS: source unchanged, artifact budgets, local links and complete rubric mapping')
    print(json.dumps(summary, indent=2))
