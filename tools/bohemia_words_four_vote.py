#!/usr/bin/env python3
"""WORDS FOUR's VOTE cards (rule 'cook every round': every build ends with something he can see, registered in the VOTE tab).
Writes one card per line into records/target/BOHEMIA_VOTE_REGISTRY.json the way the file keeps them (one item a line), replacing
a card of the same id or adding it at the end of items. Run right before a push, after the rebase, so another lane's card is kept.
   python3 tools/bohemia_words_four_vote.py <card.json> [sha]"""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
REG = os.path.join(ROOT, 'records/target/BOHEMIA_VOTE_REGISTRY.json')


def main():
    card = json.load(open(sys.argv[1], encoding='utf-8'))
    if len(sys.argv) > 2:
        card['sha'] = sys.argv[2]
    lines = open(REG, encoding='utf-8').read().split('\n')
    end = next(i for i, l in enumerate(lines) if l.startswith(' "verdicts"')) - 1   # the line that closes items
    assert lines[end].strip() == '],', lines[end]
    mine = '  ' + json.dumps(card, ensure_ascii=False)
    at = next((i for i, l in enumerate(lines[:end]) if l.startswith('  {"id": "%s"' % card['id'])), None)
    if at is not None:
        lines[at] = mine + (',' if lines[at].rstrip().endswith(',') else '')
    else:
        if not lines[end - 1].rstrip().endswith(','):
            lines[end - 1] = lines[end - 1].rstrip() + ','
        lines.insert(end, mine)
    txt = '\n'.join(lines)
    json.loads(txt)
    open(REG, 'w', encoding='utf-8').write(txt)
    print('VOTE card', card['id'], 'registered', 'at its old place' if at is not None else 'at the end')


if __name__ == '__main__':
    main()
