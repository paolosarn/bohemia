# HOME BASE 6, 11/27/26: YOUR PLACE IS EASY: the VOTE card's clip (run by tools/bohemia_home_base_your_place_is_easy_card_11_27_26.js,
# which passes the films as JSON in argv[1]). Upright, then sideways, each frame held as long as it was on the glass (real time,
# played at 1.5x), on one square so the clip never jumps size; a gold ring where each finger went, for half a second.
import sys, json, os, subprocess
from PIL import Image, ImageDraw, ImageFont
a = json.loads(sys.argv[1])
S, SPEED, FPS = 960, float(a.get('speed', 1.5)), 12   # a card can ask for real time (HOME BASE 6 11/28: people walking)
try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 28)
except Exception: fnt = ImageFont.load_default()
seq = os.path.join(a['tmp'], 'seq'); os.makedirs(seq, exist_ok=True)
for f in os.listdir(seq): os.remove(os.path.join(seq, f))
k = 0; first = None
for fp in a['films']:
    F = json.load(open(fp)); fr = F['frames']; taps = F['taps']; side = F['prof'] == 'phone_landscape'
    if not fr: continue
    end = fr[-1]['t'] + 300
    t = fr[0]['t']; i = 0
    while t <= end:
        while i + 1 < len(fr) and fr[i + 1]['t'] <= t: i += 1
        im = Image.open(fr[i]['f']).convert('RGB'); W, H = im.size
        sc = min((S - 8) / W, (S - 44) / H); im = im.resize((round(W * sc), round(H * sc)), Image.LANCZOS)
        C = Image.new('RGB', (S, S), (18, 14, 10)); ox, oy = (S - im.width) // 2, 40 + (S - 40 - im.height) // 2
        C.paste(im, (ox, oy)); d = ImageDraw.Draw(C)
        d.text((10, 8), ('SIDEWAYS' if side else 'UPRIGHT') + ': ' + a.get('title', 'YOUR PLACE, A NEW GAME, REAL TAPS'), font=fnt, fill=(226, 196, 120))   # HOME BASE 6 11/28: a card's own title
        if fr[i].get('cap'):   # HOME BASE 6 11/28 (rule 497): a frame's own caption, what happened off the screen (THE SMITH beaten)
            tw = d.textlength(fr[i]['cap'], font=fnt); d.rectangle((S / 2 - tw / 2 - 12, S - 52, S / 2 + tw / 2 + 12, S - 10), fill=(18, 14, 10)); d.text((S / 2 - tw / 2, S - 46), fr[i]['cap'], font=fnt, fill=(226, 196, 120))
        for tp in taps:
            if 0 <= t - tp['t'] <= 500:
                x, y = ox + tp['x'] * sc, oy + tp['y'] * sc; r = 16 + (t - tp['t']) / 500 * 14
                d.ellipse((x - r, y - r, x + r, y + r), outline=(230, 196, 117), width=4)
        C.save(os.path.join(seq, '%05d.jpg' % k), quality=88); k += 1
        if side and first is None and t > fr[0]['t'] + (a['poster_at'] if a.get('poster_at') else min(20000, (end - fr[0]['t']) / 2)): first = C.copy()   # the poster: 20 s into the sideways film, or its middle when it is shorter
        t += 1000 * SPEED / FPS
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', os.path.join(seq, '%05d.jpg'), '-vf', 'scale=720:720', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
       '-crf', str(a.get('crf', 31)), '-preset', 'slow', '-movflags', '+faststart', a['out']]   # HOME BASE 7 12/4: a card can ask for a lighter clip (crf; the site's 900 MB cap)
subprocess.run(cmd, check=True)
if first is not None: first.resize((720, 720), Image.LANCZOS).save(a['first'], 'WEBP', quality=80, method=6)
print(json.dumps({'frames': k, 'seconds': round(k / FPS, 1), 'mb': round(os.path.getsize(a['out']) / 1e6, 2)}))
