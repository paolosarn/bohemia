"""THE FIGHT'S LOADING SCREENS, ONE PICTURE A KEY (the coordinator 12/14, ask row 1168; VAMILY rule 641).

Paolo 12/14: 'Yo the combat loading screen dont load frfr.' Both reels had just gone HD (ask row 1162) as ONE sheet a view: twelve
1536 x 864 keys in a 3 x 4 grid, 4608 x 3456 = 15.9 million pixels, 64 MB once a phone decodes it, two of them held at once (the
reel on the glass and the next one asked for ahead), beside a game that already holds about 450 MB on the map. The 768 strip before
it (4 million pixels) played on his phone; the HD sheets did not. An iPhone gives up on a picture that size and paints nothing.

So a reel is twelve pictures a view, each one key (1536 x 864 wide, 864 x 1536 tall, 1.3 million pixels): a size every phone
decodes, the page shows one at a time, and the first is decoded before the fight starts building under it.

  write_keys(frames, prefix, quality) -> the files written: <prefix>_00.webp .. <prefix>_11.webp
  python3 tools/bohemia_coordinator_fight_load_keys.py <reel> <view> <frame pattern with %02d> [quality]
      cuts one reel's view from its finished frames (the post step keeps them) into slices/fightload/<reel>_<view>_NN.webp
"""
import os
import sys

KEYS = 12
MAX_PIXELS = 2_500_000   # one key, and the most any loading-screen picture may hold (the gate holds it too)


def write_keys(frames, prefix, quality):
    os.makedirs(os.path.dirname(os.path.abspath(prefix)) or '.', exist_ok=True)
    out = []
    for k, im in enumerate(frames):
        assert im.size[0] * im.size[1] <= MAX_PIXELS, 'a key over %d pixels: %s' % (MAX_PIXELS, im.size)
        f = '%s_%02d.webp' % (prefix, k)
        im.convert('RGB').save(f, 'WEBP', quality=quality, method=6)
        out.append(f)
    return out


if __name__ == '__main__':
    from PIL import Image
    reel, view, pat = sys.argv[1], sys.argv[2], sys.argv[3]
    q = int(sys.argv[4]) if len(sys.argv) > 4 else 74
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    prefix = os.path.join(root, 'slices', 'fightload', '%s_%s' % (reel, view))
    files = write_keys([Image.open(pat % k) for k in range(KEYS)], prefix, q)
    print('WROTE', len(files), 'keys', sum(os.path.getsize(f) for f in files), 'bytes', files[0])
