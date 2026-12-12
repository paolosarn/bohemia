source: Grok, unverified, written 2026-12-12
COORDINATOR FILTER 12/12: FAILED. Stale: it says the fight is parked since 10/2 and quotes 18 x 9 px city tiles with a figure six houses wide; the newest rulings win (a combat tile is a house, 9/28; the fight is live and was rebuilt 12/10 to 12/12, rules 588, 591, 600, 605). Do not cite.

# ASK 67: Bohemia Combat Floor Sweep

## PAOLO SAID IN THIS CHAT:

VAMILY

## MY PROPOSAL:

The master locks Bohemia as the one act that keeps going. Combat is parked as of 2026-10-02. Front line and back line are set by how you layered the company before the fight. A gambit comes later. No hard fight length. A stomp can be fast and a mess can still run long. He does not want the 30 to 40 minute chess-puzzle feeling. You can walk through one of your own people if the tile past them is open. You cannot walk through two of your own people. Terrain costs stay the way Battle Brothers does them. A combat tile is house-sized. Melee is likely the next tile.

The live combat floor file implements the zoomed-out city as the fight floor. The sprite stays at normal size (112 px). The city tiles are 18 by 9 px so a figure stands about six houses wide. The floor reuses the existing city renderer and the same seed and coordinates so the fight happens on the actual streets. It refuses a tile bigger than the sprite. It plans cells in an iso diamond around the block center. COMBAT owns the fight, damage, and board state. This file only hands the floor and answers what is on each cell.

Bohemia has no locked rule that says the combat floor keeps the exact 112 px sprite or 18 by 9 px tiles forever. The master does not say which of these numbers can change while the game remains recognizable.

A LITTLE THING FROM the combat floor file that already shows the sprite is 112 px and city tiles are 18 by 9 px.

WHAT IS CERTAIN: Combat tile is house-sized. Floor is the zoomed-out city on the same streets. One act. Combat is parked.
WHAT IS NOT: Exact pixel sizes for a phone. Whether the iso diamond radius stays. How the gambit will use the floor.
WHAT WE SHOULD ASK NEXT: Whether the combat floor keeps the six-houses-wide figure scale or changes it for session length.
