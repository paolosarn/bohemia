# BOHEMIA LAW — COLOUR IS TERRITORY (Paolo 8/26/26, LOCKED)

> "I would like to see more color coordination, to be honest, uh, how I've kinda
>  directed it. Like, the colorful, like, that guy was not colorful, bro. Like,
>  that shit was crazy. Um, I understand it's a game. It's kinda realistic, but,
>  you know, I think that's part of, like, the... what would happen in post
>  economic society. Like, you know, people get shot in Los Angeles for wearing
>  the wrong color or whatever. Like, the whole enchilada, bro. So you know, when
>  when it comes down to how we wanna communicate, like, who would defend us, you
>  know, I think it'd be kinda like that."

And in the same breath:

> "I'm pretty impressed that you made faction clothing, um, but I wish you could
>  change it in the character menu to be, like, thumbs up, thumbs down because I
>  definitely would have voted."

---

## AMENDED 12/12/26 (Paolo, VAMILY rule 622(c)): ON THE MAP, THE COLOUR IS ON THE BUILDINGS, NEVER AN OUTLINE

> "I'm tired of seeing the colored outline of the different settlements, that makes it look really sloppy and ugly. I'd rather
>  just see buildings with that settlement's color on them pretty much."

The law stands: a faction's colour still says WHOSE, coordinated, saturated, nobody else's, honest to its name. What changed is
WHERE it is seen on the world map. The territory border lines that ran down the streets in each holder's ink (9/6 to 12/12) and the
coloured ring round a town's ground (12/6) are DELETED. A holder's ground now reads through its BUILDINGS: a third of its houses and
half of everything bigger wear its colour on the roof, its towers and casinos hang its banner down a face, worn quiet in the tape's
palette (rule 597(f)), one roll a building so a building is the holder's whole or not at all, painted once into the map's own picture
(slices/BOHEMIA_CITY_WORLD.html vbHoldGrid; engine/bohemia_district_look.js vbDistrictDay's hold). Its gang tags at the foot of the
walls and its neon at night on its own wire stay. A drab faction's roofs stay drab: drabness is its statement (test 2).
The gate moved with it: gates/faction_colour_gate.js paints the valley with and without whose ground it is and reads the holders'
hues off the changed pixels, and refuses any border loop or town outline in the source.
Record: records/BOHEMIA_CITY_ONE_THE_CITY_LOOKS_REAL_12_12_26.md.

## THIS AMENDS STRUCTURE-NOT-COLOR. IT DOES NOT KILL IT.

The 7/19 law says a colourway is legal but never PROGRESS, and the 8/15 amendment
says a faction is told apart by its OUTLINE with colour as the back-up channel.
Both stand. The valley opens at 06:00 in the dark and a silhouette is what reads
there, so **silhouette remains the carrier of identity and the accessibility
answer, and the greyscale test still governs.**

What 8/26 adds is the other half, which nobody had asked for:

**A FACTION'S COLOUR IS NOT DECORATION. IT IS A STATEMENT OF WHO WOULD DEFEND
YOU, AND IT MUST BE COORDINATED, SATURATED, AND NOBODY ELSE'S.**

Colour is now a REQUIRED second channel. Silhouette says *what kind of person*;
colour says *whose*.

## WHY THIS IS REALISM AND NOT STYLE

His reference is exact and the history backs it. Researched 8/26:

- Colours signal allegiance, claim territory, and **identify rivals at a
  distance** — that distance is the whole function.
- The practice began as a **practical necessity** in dense urban areas: it lets a
  group project presence **without verbal confrontation**.
- Choices were **oppositional**: the Bloods took red deliberately to contrast the
  Crips' blue. A colour only means something against another colour.
- Origins were often **mundane and material** — one account of the Crips' blue is
  simply which bandanas the local surplus store had in bulk.
- And they are **easy to take off** if you are stopped. Colours are a decision you
  make every time you go out.

Every one of those is a mechanic waiting to happen in a valley where the economy
died. The last one especially: **wearing your colours is a choice with a cost.**

## THE FOUR TESTS

1. **COORDINATED.** A faction's worn set agrees with itself. Not one loud garment
   under a beige coat — a coat is most of a person and it decides the reading.
2. **SATURATED ENOUGH TO BE A SIGNAL.** A faction whose cloth is mostly grey and
   brown has no colour, whatever its name says. Drab is legal, but only when
   drabness IS the statement (the Volunteers, the Homeless).
3. **NOBODY ELSE'S.** Two factions may not own the same dominant hue. You read it
   at fifty yards or it is not doing its job.
4. **THE NAME IS NOT A LIE.** A faction named for a colour wears that colour.

## WHAT IT DOES NOT DO

It does not licence recolours as content. **A recolour is still never PROGRESS**
(7/19) — progress is still new SHAPES. What changed is that a recolour can now be
IDENTITY, which is a different job, and identity was the thing that was broken.

It does not hand me colour ownership. **Which faction owns which colour is HIS**
(MECHANISM-MINE / CONTENTS-PAOLO'S). What the machine may fix without him is a
CONTRADICTION — a faction named COLORFUL dressed in bone, a faction named BLUES
dressed in red. "The Mob should own charcoal" is taste, not a contradiction, and
it waits for his thumb.

## WHAT THIS CAUGHT ON THE DAY IT WAS WRITTEN

**HE HAD ALREADY ASKED FOR THIS ONCE.** On 7/21 he said *"not even a single color,
like rainbow literally"* and four saturated garments were cooked FOR COLORFUL.
Measured five weeks later:

    TEAL WORK SHIRT      worn by NOBODY
    COBALT WORK PANTS    worn by NOBODY
    ROSE BANDANA         worn by NOBODY
    MOSS GREEN SHIRT     worn by BLUES, the one faction it is wrong for

    COLORFUL   saturation 0.22, 54% grey/brown — SECOND LEAST COLOURFUL OF THE 13
    BLUES      67% of its cloth in the RED bucket

The colours were built for it and never put on it. That is the same failure as the
seventeen hats that drew nothing on 8/25 — **the material existed and never reached
the player** — and this one had his own words attached to it for five weeks.

## THE INSTRUMENT

HE MUST BE ABLE TO DIRECT IT (8/12) had a hole in it here: the faction board could
WEAR a fit and SAVE a fit, so he could rebuild one from scratch, and there was no
way to simply say YES or NO to the thirteen. **Rebuilding is not voting.** The
board now carries thumbs, a notes box, and a .txt export, the same as the hair
board has since 8/1 — one pattern in two places, not a second mechanism.

**Tab: CHARACTER.**

## THE GATE

`gates/faction_colour_gate.js` — the four tests above, on rendered cloth pixels,
with the skin and the outline removed so a suntan cannot pass for a flag.

Full finding: `records/BOHEMIA_COLOUR_IS_TERRITORY_8_26_26.txt`
