"""INSERT, DO NOT RE-SERIALIZE (the registry rule: never edit somebody else's object; my object goes in as text).
STATS ONE, 12/12/26 (VAMILY rules 615 and 616): the card for the eight that spell BOHEMIAN and the hall's one row a stat.
python3 tools/bohemia_stats_one_register.py <sha>"""
import io, json, re, sys
P = 'records/target/BOHEMIA_VOTE_REGISTRY.json'
s = io.open(P, encoding='utf-8').read()
MINE_ID = 'stats-one-bohemian-12-12'
SHA = sys.argv[1] if len(sys.argv) > 1 else 'pending'
if MINE_ID in s:
    print('already there'); sys.exit(0)
obj = {
  "id": MINE_ID, "kind": "screen", "lane": "stats", "sha": SHA, "made": "12/12", "draft": True,
  "title": "THE EIGHT SPELL BOHEMIAN, AND THE HALL SHOWS EACH STAT WITH ITS OWN STARS",
  "said": "in the settlement recruitment screen the UI still sucks ass when it comes to showing the stars with their stat. I appreciate the logo that we have, we could keep that.",
  "why": "The stats are BLOCK, OFFENSE, HEALTH, ENDURANCE, MARKSMANSHIP, INITIATIVE, AVOIDANCE and NERVE everywhere now, and at the hall each one is its own cell with its picture, its letters, its stars right beside them and its number, so the first letters spell BOHEMIAN across the card; take A is in the game. You see it in the RUN tab: any town, tap the hall, and on the crew screen (CREW on the phone).",
  "options": ["A, TWO LINES OF FOUR: keep this one (B O H E, then M I A N, the stars with each stat)", "B, ONE ROW A STAT: two columns of four, every man a taller card, a small hall scrolls", "NONE: not like this (say what)"],
  "show": {"how": "image", "src": "../records/target/stats_one/STATS_ONE_HALL_BEFORE_AFTER.webp"},
  "before_after": {
    "before": "the hall's eight in one strip of eight columns on paper, the stars floating over the numbers, no stat named; the crew screen in Battle Brothers' words with yours in brackets",
    "after": "one cell a stat in the BOHEMIAN order, the stars right beside their stat, the letters BLK OFF HP END MRK INI AVD NRV, the whole names on the crew screen, the level-up and the fight's sheet",
    "scale": "1:1"
  },
  "record": "records/BOHEMIA_STATS_ONE_THE_EIGHT_SPELL_BOHEMIAN_12_12_26.md",
  "build": "BUILD 12/12j - THE EIGHT SPELL BOHEMIAN, EACH STAT WITH ITS STARS"
}
block = '\n'.join('    ' + ln for ln in json.dumps(obj, indent=1, ensure_ascii=False).split('\n'))
m = re.search(r'\n(\s*)\],\n(\s*)"verdicts"', s)
assert m, 'cannot find the end of items[]'
out = s[:m.start()] + ',\n' + block + '\n' + m.group(1) + '],\n' + m.group(2) + '"verdicts"' + s[m.end():]
json.loads(out)
io.open(P, 'w', encoding='utf-8', newline='').write(out)
print('spliced; items', len(json.loads(out)['items']))
