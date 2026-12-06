# FIGHT SCREEN 9: THE WIND OVER HIS MEN'S HEADS (12/6/26)
VAMILY rule 529(d); Paolo 12/6, a fresh game: 'in combat I want to see people's stamina, like the bars on top of their head, because
stamina is super important too, for your team only'. Rules 480, 482, 495, 499(h), 512.

## 1. BUILD 12/6zw - YOUR MEN'S STAMINA OVER THEIR HEADS

MEASURED BEFORE (BUILD 12/6zv): over the board every man carried two bars (armour, health) and nothing of his wind. The wind was on the
card only (the FATIGUE bar of the man acting or picked, counting up, Battle Brothers' way), so a man two blows from gassing out looked
exactly like a fresh one.

BATTLE BROTHERS FIRST (rule 499(h)). Read in the Legends copy (github.com/Battle-Brothers-Legends/Legends-public,
mod_legends/hooks/entity/tactical/player.nut, getTooltip): a man's hover card lists five progress bars in this order: head armour
('armor-head-slim'), body armour ('armor-body-slim'), hitpoints ('hitpoints-slim'), morale ('morale-slim'), fatigue ('fatigue-slim',
value getFatigue() over getFatigueMax(): it COUNTS UP what he has spent). The active man's HUD at the bottom carries the same fatigue
bar. Over the men on the board Battle Brothers draws armour and hitpoints only (recalled: the vanilla actor's addDefaultStatusSprites
is compiled and the Legends copy calls it without carrying it), so a fatigue bar over every man is OURS, by his words.

OURS (slices/BOHEMIA_FIGHT.html, the bars' own block in drawMan; WIND, windOf, barsTop beside NERVE_MARK):
- A THIRD BAR under his health, over every one of HIS men (side 'you', his fighters, the camp's men too), never over theirs. A man who
  never tires (the undead, the machines: 'immune' Fatigue) and a cutout wear none.
- IT SHOWS THE WIND LEFT (fatMax - fatigue), draining as he tires, so the three bars over a man read one way: full is fresh. The card
  keeps Battle Brothers' count-up FATIGUE with its number (the FATIGUE COMES BACK EVERY TURN gate holds the card to fat/fatMax).
- BLUE (#6f9fcf) while he can still swing; AMBER (#e0a040, the pool's LOW colour) once what is left will not pay his blow
  (FIGHT.winded: the turn he can only rest); the slot DARK RED (#4a140e, the dry plate's red) when nothing is left.
- THE BLOW'S PRICE: on the first tap on a man of theirs, the part of his wind the blow will take blinks on the beat at the bar's end,
  as the target's own bars blink what the blow takes (Battle Brothers' HUD lights the cost of the skill under the mouse). The price is
  the engine's: strikeCost(a, sweepName) now carries fat, a sweep's own when one is armed (one field, at the root, rule 495).
- THE BARS STAND ONE BAR TALLER for his men: barsTop(v, Y, h) is the one place their top is worked out, read by drawMan and by the
  rounds' plate (which sits over them).
- FOUND AND FIXED AT THE ROOT: every tag over a man (his name tag, the hurt tags, the pick receipt, the heal, the breath) was laid from
  his head's top with a few points' gap, so it lay ON his bars: his own name tag hid his armour bar, and with the wind under his health
  it hid two of his three bars. tagOver now lays a tag over the top of his bars' rim when they are drawn (his roof's rise in it, which the
  old head-top missed) and over his rounds' plate when he carries it. Measured: the turn tag's foot 7 points over the plate (phone), the
  plate's foot at the bars' top, never lower.
- COST (rule 512): his wind is worked out once a change (his fatigue or the fight's log moved), kept on him: 0.2 microseconds a call
  cached, 2.3 fresh, 21 calls a frame at six of his, worked out again on 2.1% of them on AUTO. Under a hundredth of a millisecond a frame.
  The fight page grows about 4 KB.

GATE: THE WIND OVER HIS MEN'S HEADS 7/0 (new, registered; gates/the_wind_over_his_men_gate.js; tools/bohemia_fight_screen_the_wind.js
staged|auto laptop|phone; WIND_PLANT=1 the wind never drawn: W1 red).
- W1 upright: YOU 0/59 21px blue; DESI 32/63 10px blue; RAUL 50/62 4px AMBER (winded); LUPE 54/54 0px DARK RED; CHUY 16/63 16px; TEO
  46/57 4px blue (his blow still fits); no man of theirs wears one. Laptop the same at 52 px wide.
- W2 the first tap: RAUL's blow 13 of 62: 4 px of 21 upright, 11 of 52 on a laptop, blinking.
- W3 the rifleman's plate's foot 320 at the bars' rim 318 (+2, the plate's frame on the rim as before); his name tag 283 to 299, over it.
- W4 AUTO 40 s: 7,512 of his man-frames each with its wind as it was, 5,632 of theirs with none, 0 wrong.
- W5 0.2 us cached, 2.33 fresh, 21 calls a frame, 2.1% fresh.

THE VOTE CARD: fight-screen-the-wind-over-his-men-12-6 (records/target/FIGHT_SCREEN_THE_WIND_OVER_HIS_MEN_12_6.webp, the phone upright).

## 2. THE ROUNDS ON THE BAR, LOW AND DRY, READ (rule 529(c), FIGHT SCREEN EIGHT's 12/6zb), MEASURED THEN FIXED

MEASURED on the real demo upright (390 x 844 at 3x, a road fight, the count staged on the fight's own units to 11 and to 0; tools/bohemia_
fight_screen_the_pool.js demo) and on the fight page on a laptop (1366 x 768, the company at 80, 11 and 0):
- LAPTOP: the fight bar's tin reads '80', '11 LOW' (an amber chip) and '0 DRY' (a red chip), 12-point type on the receipt: clear. One
  miss: at DRY its brass cases stayed brass, so the picture still said 'rounds'. FIXED: at DRY the cases go dark (#pool.dry img), as the
  phone's own case already did.
- PHONE: the count lives on the phone's top line (the fight's own tin is hidden on a phone: the phone carries the HUD). It was 7 points
  on a 12-point line and its LOW and DRY 5.5 points: the smallest words on his phone, for the number he asked to track. The colours read
  (LOW amber #f6b04a, DRY #ff6a50 on the line's near-black). FIXED: the count 9 points, LOW and DRY 7, the case 3 x 8, the line's full
  height; nothing else on the line moved (the count's box 16 x 8 -> 21 x 11 at 80, 28 x 11 at DRY).

## 3. HIS NERVE ON HIS CARD (FIGHT SCREEN EIGHT's NEXT (1))

The man on the card (his own, or one of theirs he picked) wears the board's own nerve mark pinned to his photo's top corner, while he is
not steady: on the laptop's card (#cnerve) and on the phone's card (.fme .nv, read off the fight's own card, P.man's 'nerve'). One
picture a state, made once from NERVE_MARK's own cells (nerveUrl: the board's ink a cell under, the flag's rim a cell left); the word for
a reader in its label (NERVE_SAYS, draft). The champion's prize keeps the photo's bottom corner.
Gate A MAN'S NERVE OVER HIM grows N3 (the laptop's card, his man then one of theirs, every state) and N4 (the phone's card in the real
demo, every state); CARD_PLANT (the card's mark never set): red. 7/0.
BATTLE BROTHERS' OWN OVERLAY, CHECKED AS FAR AS THE NETWORK ALLOWS: the Legends copy's player.nut lists morale as a hover bar
('morale-slim', its value the state, its text the state's name) between hitpoints and fatigue; the status icon over the man comes from the
vanilla actor's addDefaultStatusSprites, compiled and not in the Legends copy, so NERVE_MARK's shapes stay ours (recalled, not read).

## 4. THE RING'S LONE '-12' SAYS AIM (FIGHT SCREEN EIGHT's NEXT (3); found by FIGHT SCREEN 8, s2 of its record)

The weak rings of his gun's range card carried a tape with a lone '-12' (to-hit points lost at that ring) a tile from where the hit tag
lands, reading like a hit. Now the chance tapes start with an aim reticle, five cells wide ('@' in TAPE_GLYPH: a ring and its dot), so
they read 'aim -12'; mkTapeLabel lays glyphs of either width. The damage share ('50%') is unchanged.
