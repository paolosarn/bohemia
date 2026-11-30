# THE RAIN RAFT: WHEN IT RAINS, THE WASHES CARRY YOU (Paolo 11/30, VAMILY rule 501)

## HIS WORDS (verbatim, voice to text)
'And probably for our game, all settlements, probably most of them, will be, Vegas has a huge wash and sewer system, so I can
imagine maybe if we present just a little more rain with the weather system, like maybe if it's raining in the city, maybe
that allows people to fast travel between the settlements, and it's this creepy sewage boat thing, hop on some makeshift ass
economic apocalypse raft and then go from settlement to settlement. I could see that. That'd be really fun to implement. A
little more rain in our Vegas, in our Bohemia than regular, but hey, I'm just taking liberties to make the game fun. Just a
little bit though. The option really is only presentable sometimes permanently, maybe 2 or in Battle Brothers, right now with
all the settlements, only 3 through 4 typically are on the coast, and I know we don't have a coast, but we could play with
Lake Mead a little bit, maybe make it a little bigger, I don't know. And then when it rains, all settlements next to a wash
and sewer system, which is most of them, maybe you'd be able to fast travel.'

## WHAT BATTLE BROTHERS DOES (checked: bb_all/1763_Settlement buildings, the Harbor)
'From the docks here, you can instantly travel to the ports of other settlements. Not for free of course. There is a base
price for each port (determined by distance), which is multiplied by the number of men in the party.' Only the 3 or 4 towns on
the coast have a harbor, always open.

## OURS, IN HIS SHAPE
1. THE LAKE BOAT, ALWAYS: two or three settlements on Lake Mead's shore have a dock that is always open, Battle Brothers'
   harbor in our skin. Lake Mead may be drawn a little bigger to fit them (his liberty, 'a little').
2. THE WASH RAFT, ONLY IN THE RAIN: most settlements sit by a wash or a storm drain. While it rains, a makeshift raft runs
   the washes between them: fast travel, creepy, economic apocalypse junk (a door on drums, a shopping-cart pontoon), priced
   like the harbor (distance times men). When the rain stops the washes drain and the raft is gone.
3. A LITTLE MORE RAIN: amends the 7/28 weather law (rain about once a month of game time, an EVENT) to a little more often.
   Still rare, still an event, now one you want.

## WHY IT IS REAL (realism first; pulled for the build)
- Las Vegas really has a huge flood system: hundreds of miles of concrete channels and storm drains under and through the
  valley, run by the Clark County flood control district, and people really live in the tunnels.
- The valley's runoff really drains down the Las Vegas Wash into Lake Mead, so the washes and the lake are one water system:
  the raft line and the lake boat can meet.
- The washes are dry almost all year and run only during and just after a rain: the raft existing ONLY when it rains is
  exactly how the real water behaves.
- THE HOLE, and the fun in it: real flash floods in those channels are deadly fast. So the raft ride carries danger (an event
  on the way: a jam at a grate, the tunnel people, a body in the water), the same way Battle Brothers puts events on the road.

## WHO BUILDS
WORLD (a fresh WORLD chat): the docks on the lake and the raft stops at the washes on the map, the raft trip, the rain making
it appear. ECONOMY: the price (distance times men). The weather file is engine/bohemia_weather.js (WORLD's own, 8/11).
