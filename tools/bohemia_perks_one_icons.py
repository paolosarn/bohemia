#!/usr/bin/env python3
"""PERKS ONE: THE FIFTY-ONE PERK ICONS, DRAWN BY HAND (12/13/26; ask row 1117, Paolo 12/13: 'The perk tree is still ugly as fuck').

THE OLD SET (slices/perk_icons/, COOK 10/26) were clay renders of the first 3-D rig at 96 px, shrunk to 26 px on the tree: brown
toys on brown plates, a gingerbread man for DECOY, egg heads for half the row-3 moves (screen law 15, no old asset). This set is
drawn for the tree at the size it is read: 16 x 16 pixels, shown at whole multiples (2x upright = 32 px, a device's own 3x or 4x
sideways), every perk ONE real thing of this world you could pick up on the Strip after the dollar died (a fire axe, a riot shield,
a hard hat, a molotov, an inhaler, a cardboard cutout of him with a marker face), each outlined in black so it reads on the tape's
dark glass, in the sun, and in black and white (the tree shows what he does NOT have in black and white: Battle Brothers' device).

The drawing is the FILL only, one character a pixel (the legend below); the black outline is added by the tool round every shape
(four-neighbour), so a shape can never lose its edge. A drawing shorter than 16 rows is centred. Each perk is ONE drawing; the
tree's three looks (records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md) render the same drawing their own way on the glass.

  python3 tools/bohemia_perks_one_icons.py            writes slices/perk_icons_tape/<id>.png (16 x 16) and sheet.png (the 51 at 4x)
  python3 tools/bohemia_perks_one_icons.py --check    the drawings parse, all 51 perks drawn, no two alike (exit 1 if not)
"""
import json, os, sys
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(R, 'slices', 'perk_icons_tape')
N = 16

PAL = {
    'k': (22, 18, 15), 'w': (242, 237, 226), 'l': (189, 183, 170), 'g': (133, 128, 117), 'd': (75, 71, 65),
    'r': (214, 58, 43), 'R': (132, 33, 26), 'o': (236, 141, 46), 'y': (242, 200, 80), 'Y': (168, 120, 42),
    'b': (79, 134, 216), 'B': (43, 70, 131), 'c': (128, 210, 226), 'n': (158, 100, 56), 'N': (94, 59, 32),
    's': (234, 176, 138), 'S': (180, 122, 88), 'G': (116, 176, 74), 'H': (62, 106, 42), 'p': (232, 148, 184),
    'P': (168, 90, 124), 'm': (176, 186, 194), 'M': (98, 107, 116), 't': (210, 178, 122), 'T': (154, 122, 72),
}

# one real thing a perk; the fill only (the outline is the tool's). Row lengths are 16; fewer than 16 rows are centred.
ICONS = {
    # ---- ROW 1 ----
    'fast_adaptation': [  # READS YOU: an eye that has your number
        '.....wwwwww.....',
        '...wwwwwwwwww...',
        '..wrwwbbbbwwww..',
        '.wwwwbbwkbbwwww.',
        '.wwwwbbkkbbwwww.',
        '..wwwwbbbbwwrw..',
        '...llwwwwwwll...',
        '.....llllll.....'],
    'crippling_strikes': [  # LEAVES A MARK: a cracked bone
        '.www........www.',
        '.wwww......wwww.',
        '..wwwwwwrwwwww..',
        '..wllllrRlllll..',
        '.wlll..r...lllw.',
        '.www...r....www.'],
    'colossus': [  # BUILT LIKE A DOOR: a steel door, riveted
        '...MMMMMMMMMM...',
        '...MlmmmmmmmM...',
        '...MlkmmmmkmM...',
        '...MlmmmmmmmM...',
        '...MlMMMMMMmM...',
        '...MlmmmmmmmM...',
        '...MlmmmmmyyM...',
        '...MlmmmmmYmM...',
        '...MlmmmmmmmM...',
        '...MlMMMMMMmM...',
        '...MlmmmmmmmM...',
        '...MlkmmmmkmM...',
        '...MlmmmmmmmM...',
        '...MMMMMMMMMM...'],
    'nine_lives': [  # ALLEY CAT: a stray, yellow eyes
        '..d..........d..',
        '..dd........dd..',
        '..dpd......dpd..',
        '..dggddddddggd..',
        '.dgddddddddddgd.',
        '.ddyyyddddyyydd.',
        '.ddykyddddykydd.',
        '.ddyyyddddyyydd.',
        '.ddddddppdddddd.',
        '.dgddddkkddddgd.',
        '..dddddddddddd..',
        '...dddddddddd...',
        '.....dddddd.....'],
    'bags_and_belts': [  # CARGO POCKETS: a belt with two pouches
        '.NNNNNNNNNNNNNN.',
        '.nnnnnnyynnnnnn.',
        '.NNNNNNyyNNNNNN.',
        '..HHHHH..HHHHH..',
        '..GGkGG..GGkGG..',
        '..GGGGG..GGGGG..',
        '..GGGGG..GGGGG..',
        '..GGGGG..GGGGG..',
        '..HHHHH..HHHHH..'],
    'pathfinder': [  # KNOWS THE BLOCK: a work boot that has walked it
        '....NNNNN.......',
        '....nnnny.......',
        '....nnnyn.......',
        '....nnnny.......',
        '....nnnyn.......',
        '....nnnnyn......',
        '....nnnnnyn.....',
        '....nnnnnnnnn...',
        '...nnnnnnnnnnt..',
        '...nnnnnnnnnnnn.',
        '...NNNNNNNNNNNN.',
        '...dddddddddddd.'],
    'adrenaline': [  # FIRST OUT THE DOOR: an adrenaline shot
        '....wwwwwwww....',
        '.yyywccccccwm...',
        '.yyywccccccwmmmm',
        '.yyywccccccwm...',
        '....wlwlwlww....'],
    'recover': [  # CATCH YOUR BREATH: an inhaler
        '......mmmm......',
        '......mlmm......',
        '......mlmm......',
        '.....bbbbbb.....',
        '.....bccbbb.....',
        '.....bcbbbb.....',
        '.....bcbbbb.....',
        '.....bcbbbb.....',
        '.bbbbbcbbbb.....',
        '.kbbbbcbbbb.....',
        '.BBBBBBBBBB.....',
        '.....BBBBBB.....'],
    'student': [  # STREET SCHOOL: an open notebook
        '.www........www.',
        '.wwwwww..wwwwww.',
        '.wggggwllwggggw.',
        '.wwwwwwllwwwwww.',
        '.wgggwwllwwggggw',
        '.wwwwwwllwwwwww.',
        '.wggggwllwgggww.',
        '.wwwwwwllwwwwww.',
        '.nnnnnnnnnnnnnn.',
        '..NNNNNNNNNNNN..'],
    # ---- ROW 2 ----
    'executioner': [  # FINISHER: a skull, the light still in it
        '.....wwwwww.....',
        '...wwwwwwwwwl...',
        '..wwwwwwwwwwll..',
        '..wwwwwwwwwwwl..',
        '..wkkkwwwwkkkl..',
        '..wkrkwwwwkrkl..',
        '..wwkkwwwwkkwl..',
        '...wwwwkkwwwl...',
        '....wwwwwwwl....',
        '....wkwkwkwl....',
        '....wwwwwwwl....',
        '.....llllll.....'],
    'bullseye': [  # THREADS THE NEEDLE: a needle and its red thread
        '............mm..',
        '...........mkmr.',
        '..........mkm.r.',
        '..........mm..r.',
        '.........mm..r..',
        '........ml...r..',
        '.......ml....r..',
        '......ml....r...',
        '.....ml....r....',
        '....ml....r.....',
        '...ml....r......',
        '..mm....r.......',
        '.m......r.......'],
    'dodge': [  # SLIPPERY: the casino's yellow wet-floor sign, its puddle
        '......yyyy......',
        '.....yyyyyy.....',
        '.....yykkyy.....',
        '....yyykkyyy....',
        '....yyykkyyy....',
        '...yyyykkyyyy...',
        '...yyyyyyyyyy...',
        '..yyyyykkyyyyy..',
        '..yyyyyyyyyyyy..',
        '.YYYYYYYYYYYYYY.',
        '.Y.bbccbbbb...Y.',
        '...bbbbbbbbb....'],
    'fortified_mind': [  # NOTHING SCARES HIM: a brain, folded hard
        '.....pppppp.....',
        '...ppPPppPPpp...',
        '..pPppppPppPPp..',
        '.ppPPppPPppppPp.',
        '.pppPppppPPpppp.',
        '.pPppPPpppPppPp.',
        '.ppPpppPPpppPpp.',
        '..ppPppppPPppp..',
        '...ppppPpppPPp..',
        '.....pppppPPp...',
        '.........PP.....'],
    'resilient': [  # SHAKES IT OFF: a sticking plaster
        '...tttttttttt...',
        '..tttTwwwwTttt..',
        '.ttTtTwlwlTtTtt.',
        '.ttttTlwlwTtttt.',
        '..tTtTwwwwTtTt..',
        '...tttttttttt...'],
    'steel_brow': [  # HARD HEAD: a hard hat
        '......yyyy......',
        '....yyyyyyyy....',
        '...yywyyyyyyy...',
        '..yywyyYyyyyyy..',
        '..ywyyyYyyyyyy..',
        '..yyyyyYyyyyyy..',
        '..yyyyyYyyyyyy..',
        '.yyyyyyyyyyyyyy.',
        '.YYYYYYYYYYYYYY.'],
    'quick_hands': [  # QUICK HANDS: a hand already moving
        '......s.s.s.....',
        '......s.s.s.s...',
        '.www..sksksks...',
        '......sksksks...',
        '....s.sssssss...',
        '....sssssssss...',
        '.ww..ssssssss...',
        '.....sssssssS...',
        '..www.ssssssS...',
        '......wwwwww....',
        '......wwwwww....'],
    'gifted': [  # NATURAL: a four-leaf clover
        '..GGG......GGG..',
        '.GGGGG....GGGGG.',
        '.GGHGGG..GGGHGG.',
        '..GGHGGGGGGHGG..',
        '...GGGHGGHGGG...',
        '....GGGHHGGG....',
        '...GGGHGGHGGG...',
        '..GGHGGGGGGHGG..',
        '.GGHGGG..GGGHGG.',
        '.GGGGG....GGGGG.',
        '..GGG......GGG..',
        '........H.......',
        '.........H......'],
    # ---- ROW 3 ----
    'backstabber': [  # PILE ON: three darts in the one board
        '........y.......',
        '.......yy.y.....',
        '......w..yy.....',
        '...ddwd.w..y....',
        '..dtwttw..yy....',
        '.dtmrrwtdw......',
        '.dtrGmrtw.......',
        '.dtrGGrwd.......',
        '.dtrrrmtd.......',
        '..dttttd........',
        '...dddd.........'],
    'anticipation': [  # SEES IT COMING: binoculars
        '...ddd....ddd...',
        '..ddddd..ddddd..',
        '..dddddddddddd..',
        '..dddddMMddddd..',
        '.ddddddMMdddddd.',
        '.dddddd..dddddd.',
        '.dcbbcd..dcbbcd.',
        '.dbbbbd..dbbbbd.',
        '.dbbbbd..dbbbbd.',
        '.dddddd..dddddd.'],
    'shield_expert': [  # DOOR MAN: a riot shield, its POLICE band
        '...BBBBBBBBBB...',
        '..BccccccccccB..',
        '..BcwccccccccB..',
        '..BcwccccccccB..',
        '..BccwcccccccB..',
        '..BccccccccccB..',
        '..BkkkkkkkkkkB..',
        '..BkwkwwkwkwkB..',
        '..BkkkkkkkkkkB..',
        '..BcccccccwccB..',
        '..BccccccccwcB..',
        '..BccccccccccB..',
        '...BccccccccB...',
        '....BBBBBBBB....'],
    'brawny': [  # CARRIES THE WEIGHT: a kettlebell
        '.....MMMMMM.....',
        '....MM....MM....',
        '....MM....MM....',
        '...MMMMMMMMMM...',
        '..MMmMMMMMMMMM..',
        '.MMmMMMMMMMMMMM.',
        '.MmMMMMMMMMMMMM.',
        '.MmMMMMMMMMMMMM.',
        '.MMMMMMMMMMMMMM.',
        '..MMMMMMMMMMMM..',
        '...MMMMMMMMMM...'],
    'relentless': [  # NO QUIT: an energy drink
        '.....mmmmmm.....',
        '....mmmmmmmm....',
        '....rwrrrryr....',
        '....rwrrryyr....',
        '....rwrryyrr....',
        '....rwryyyyr....',
        '....rwrrryrr....',
        '....rwrryrrr....',
        '....rwryrrrr....',
        '....RRRRRRRR....',
        '.....mmmmmm.....'],
    'rotation': [  # SWAP OUT: two arrows trading places
        '.....yyyyy......',
        '...yyyyyyyyy....',
        '..yyy.....yyy...',
        '..yy.....yyyyy..',
        '..yy......yyy...',
        '...........y....',
        '....w...........',
        '...www......ww..',
        '..wwwww.....ww..',
        '...www.....www..',
        '....wwwwwwwww...',
        '......wwwww.....'],
    'rally_the_troops': [  # ON ME: a megaphone
        '...........w....',
        '.........www..w.',
        '.......wwwww.w..',
        '.ddrrwwwwwww..w.',
        '.ddrrwwwwwww..w.',
        '.ddrrwwwwwww..w.',
        '..d....wwwww.w..',
        '..d......www..w.',
        '...........w....'],
    'taunt': [  # COME AT ME: a target on his own shirt
        '....www..www....',
        '..wwwwwwwwwwww..',
        '.wwwwwwwwwwwwww.',
        '.wwwwwrrrrwwwww.',
        '.lwwwrwwwwrwwwl.',
        '...wwrwrrwrww...',
        '...wwrwrrwrww...',
        '...wwrwwwwrww...',
        '...wwwrrrrwww...',
        '...wwwwwwwwww...',
        '...llllllllll...'],
    'decoy': [  # DECOY: the cardboard cutout of him, marker face, taped
        '......ttt.......',
        '.....tktkt......',
        '.....tNNNt......',
        '......ttt.......',
        '...llttTtttt....',
        '..ttttttTtttt...',
        '..tt.ttTtt.tt...',
        '..tt.ttTtt.tt...',
        '.....ttTtt......',
        '.....tt.tt......',
        '.....tt.tt......',
        '.....tt.tt......',
        '..TTTTTTTTT.....'],
    # ---- ROW 4: the weapons ----
    'mace_mastery': [  # PIPE WORK: a lead pipe with its elbow
        '..........MMMMM.',
        '..........MmmmM.',
        '..........MMMMM.',
        '..........ml....',
        '.........ml.....',
        '........ml......',
        '.......nl.......',
        '......ml........',
        '.....ml.........',
        '....ml..........',
        '...ml...........',
        '..MMM...........',
        '.MMM............'],
    'flail_mastery': [  # CHAIN WORK: a length of chain
        '...........mwm..',
        '..........m...m.',
        '..........m...m.',
        '........mwm...m.',
        '.......m...mmm..',
        '.......m...m....',
        '.....mwm...m....',
        '....m...mmm.....',
        '....m...m.......',
        '..mwm...m.......',
        '.m...mmm........',
        '.m...m..........',
        '.m...m..........',
        '..mmm...........'],
    'hammer_mastery': [  # SLEDGE WORK: a sledgehammer
        '..llllllllllll..',
        '..mmmmmmmmmmmm..',
        '..mmmmmmmmmmmm..',
        '..MMMMMMMMMMMM..',
        '.......nN.......',
        '.......nN.......',
        '.......nN.......',
        '.......nN.......',
        '.......nN.......',
        '.......nN.......',
        '.......nN.......',
        '.......NN.......'],
    'axe_mastery': [  # AXE WORK: a fire axe off the casino wall
        '..mr............',
        '..mrr...........',
        '..mrrrrrrrrrr...',
        '..mrrrrrrrrrrrr.',
        '..mrrrrrrrrrr...',
        '..mrr..nn.......',
        '..mr...nn.......',
        '.......nn.......',
        '.......nn.......',
        '.......nn.......',
        '.......nn.......',
        '.......nn.......',
        '.......NN.......'],
    'cleaver_mastery': [  # CLEAVER WORK: a butcher's cleaver
        '.mmmmmmmmm......',
        '.mlllllkkmNNNNN.',
        '.mlllllkkmnnnnn.',
        '.mlllllllmNNNNN.',
        '.mlllllllm......',
        '.mllrrlllm......',
        '.wwwwwwwww......'],
    'sword_mastery': [  # SWORD WORK: a machete
        '.............w..',
        '............wm..',
        '...........wmm..',
        '..........wmm...',
        '.........wmm....',
        '........wmm.....',
        '.......wmm......',
        '......wmm.......',
        '.....wmm........',
        '....wmm.........',
        '..dddd..........',
        '...NN...........',
        '..NN............',
        '.NN.............'],
    'dagger_mastery': [  # PISTOL WORK: a pistol
        '..gggggggggggg..',
        '..dddddddddddd..',
        '..ddddkddd......',
        '..dddd..d.......',
        '..dddddd........',
        '..dNNd..........',
        '..dNNd..........',
        '.dNNd...........',
        '.dddd...........'],
    'polearm_mastery': [  # POLE WORK: a pike pole with its hook
        '............m...',
        '...........mm.m.',
        '..........mm..m.',
        '..........mmmm..',
        '.........nn.....',
        '........nn......',
        '.......nn.......',
        '......nn........',
        '.....nn.........',
        '....nn..........',
        '...nn...........',
        '..nn............',
        '.nn.............'],
    'spear_mastery': [  # SPEAR WORK: a kitchen knife taped to a broom
        '.............w..',
        '............wm..',
        '...........wmm..',
        '..........wmm...',
        '.........lll....',
        '........lll.....',
        '.......nn.......',
        '......nn........',
        '.....nn.........',
        '....nn..........',
        '...nn...........',
        '..nn............',
        '.nn.............'],
    'crossbow_mastery': [  # RIFLE WORK: a scoped rifle
        '.....gggg.......',
        '.....dddd.......',
        '......dd........',
        '.nnnddddggggggg.',
        '.nnnnddddd......',
        '.nnnn..dd.......',
        '.nnn............'],
    'bow_mastery': [  # BOW WORK: a bow, an arrow on the string
        '....wn..........',
        '....w.n.........',
        '....w..n........',
        '....w...n.......',
        '....w...n.......',
        '....w....n......',
        '.rr.w....n..m...',
        '.rrgggggggggmm..',
        '.rr.w....n..m...',
        '....w...n.......',
        '....w...n.......',
        '....w..n........',
        '....w.n.........',
        '....wn..........'],
    'throwing_mastery': [  # BOTTLE WORK: a molotov, lit
        '.......o........',
        '......ooo.......',
        '......oyo.......',
        '......wtw.......',
        '......GGG.......',
        '......GGG.......',
        '.....GGGGG......',
        '....GGGGGGG.....',
        '....GwGGGGG.....',
        '....GwGGooG.....',
        '....GGooooG.....',
        '....GGGGGGG.....',
        '....HHHHHHH.....'],
    # ---- ROW 5 ----
    'reach_advantage': [  # KEEPS YOU OUT: a road barricade
        '..r..........r..',
        '.yyddyyddyyddyy.',
        '.yddyyddyyddyyd.',
        '.ddyyddyyddyydd.',
        '.dyyddyyddyyddy.',
        '..M..........M..',
        '..M..........M..',
        '.MMM........MMM.'],
    'overwhelm': [  # GETS THERE FIRST: a stopwatch
        '......mmmm......',
        '.......mm.......',
        '.....wwwwww.....',
        '...wwwwkwwwww...',
        '..wwwwwwwwrwww..',
        '.wwwwwwwwrwwwww.',
        '.wwwwwwwrwwwwww.',
        '.wwkwwwkwwwwkww.',
        '.wwwwwwwwwwwwww.',
        '.wwwwwwwwwwwwww.',
        '..wwwwwkwwwwww..',
        '...llwwwwwwll...',
        '.....llllll.....'],
    'lone_wolf': [  # LONE WOLF: a wolf, alone
        '..g..........g..',
        '..gg........gg..',
        '..glg......glg..',
        '..gggggggggggg..',
        '.ggddggggggddgg.',
        '.ggyyggggggyygg.',
        '.gggggggggggggg.',
        '..gggllllllggg..',
        '...ggllllllgg...',
        '....gllkkllg....',
        '.....llllll.....',
        '......wwww......',
        '.......ll.......'],
    'underdog': [  # BACK TO THE WALL: a brick wall
        '.llllllllllllll.',
        '.rrrrrlrrrrrlrr.',
        '.RRRRRlRRRRRlRR.',
        '.llllllllllllll.',
        '.rrlrrrrrlrrrrr.',
        '.RRlRRRRRlRRRRR.',
        '.llllllllllllll.',
        '.rrrrrlrrrrrlrr.',
        '.RRRRRlRRRRRlRR.',
        '.llllllllllllll.',
        '.rrlrrrrrlrrrrr.',
        '.RRlRRRRRlRRRRR.',
        '.llllllllllllll.'],
    'footwork': [  # SIDESTEP: two shoe prints, one stepped aside
        '..........www...',
        '.........wwwww..',
        '.........wgggw..',
        '.........wwwww..',
        '.........wgggw..',
        '..www.....www...',
        '.wwwww..........',
        '.wgggw....www...',
        '.wwwww....www...',
        '.wgggw..........',
        '..www...........',
        '................',
        '..www...........',
        '..www...........'],
    # ---- ROW 6 ----
    'berserk': [  # SEES RED: red glasses
        '.dddddddddddddd.',
        '.drrrrd..drrrrd.',
        '.drwrrd..drwrrd.',
        '.drrrrd..drrrrd.',
        '..drrd....drrd..',
        '...dd......dd...'],
    'head_hunter': [  # HEADHUNTER: the scope's cross, a red dot
        '.....wwwwww.....',
        '...ww..ww..ww...',
        '..w....ww....w..',
        '.w.....ww.....w.',
        '.w............w.',
        '.w............w.',
        '.wwww..rr..wwww.',
        '.wwww..rr..wwww.',
        '.w............w.',
        '.w............w.',
        '.w.....ww.....w.',
        '..w....ww....w..',
        '...ww..ww..ww...',
        '.....wwwwww.....'],
    'nimble': [  # LIGHT ON HIS FEET: a feather
        '............ww..',
        '..........wwwl..',
        '.........wwwgl..',
        '........wwwgll..',
        '.......wwwgll...',
        '......wwwgll....',
        '.....wwwgll.....',
        '....wwwgll......',
        '....wwgll.......',
        '....wgl.........',
        '..wwg...........',
        '...g............',
        '..g.............',
        '.g..............'],
    'battle_forged': [  # PLATED: a plate carrier
        '...HH......HH...',
        '...HH......HH...',
        '..HHHH....HHHH..',
        '..HHHHHHHHHHHH..',
        '..HMMMMMMMMMMH..',
        '..HMmmmmmmmmMH..',
        '..HMmmmmmmmmMH..',
        '..HMMMMMMMMMMH..',
        '..HGGkGGGGkGGH..',
        '..HGGkGGGGkGGH..',
        '..HHHHHHHHHHHH..'],
    # ---- ROW 7 ----
    'fearsome': [  # THE NAME THEY WHISPER: the can that writes it on every wall
        '..........r..r..',
        '.....ddd.r..r...',
        '....wwww...r..r.',
        '....mmmm..r..r..',
        '...rrrrrr.......',
        '...rwrrrr.......',
        '...rwrrrr.......',
        '...wwwwww.......',
        '...rwrrrr.......',
        '...rrrrrr.......',
        '...RRRRRR.......',
        '....mmmm........'],
    'duelist': [  # ONE ON ONE: one glove
        '....rrrrrr......',
        '...rrrrrrrr.....',
        '..rrwrrrrrrr....',
        '..rwrrrrrrrrr...',
        '..rwrrrrrrrrr...',
        '..rrrrrrRrrrr...',
        '..rrrrrRrrrrr...',
        '...rrrrrrrrr....',
        '....wwwwwww.....',
        '....wwwwwww.....',
        '....lllllll.....',
        '.....lllll......'],
    'killing_frenzy': [  # BLOOD UP: one drop
        '.......rr.......',
        '......rrrr......',
        '......rrrr......',
        '.....rrrrrr.....',
        '....rrrrrrrr....',
        '...rrrrrrrrrr...',
        '...rwrrrrrrrr...',
        '..rrwrrrrrrrrr..',
        '..rrwrrrrrrrrr..',
        '..rrrrrrrrrRRr..',
        '..rrrrrrrrrRRr..',
        '...rrrrrrrRRr...',
        '....RRRRRRRR....',
        '......RRRR......'],
    'indomitable': [  # IMMOVABLE: an anvil
        '..mmmmmmmmmmmm..',
        '.MMMMMMMMMMMMMM.',
        '....MMMMMMMMMM..',
        '......MMMMMM....',
        '......MMMMMM....',
        '.....MMMMMMMM...',
        '....MMMMMMMMMM..',
        '....dddddddddd..'],
}


def grid(id):
    rows = ICONS[id]
    for r in rows:
        if len(r) != N: raise ValueError('%s: a row of %d, not 16: %r' % (id, len(r), r))
        for ch in r:
            if ch != '.' and ch not in PAL: raise ValueError('%s: %r is not in the legend' % (id, ch))
    if len(rows) > N: raise ValueError('%s: %d rows' % (id, len(rows)))
    top = (N - len(rows)) // 2
    return [['.'] * N for _ in range(top)] + [list(r) for r in rows] + [['.'] * N for _ in range(N - top - len(rows))]


def outline(g):
    o = [r[:] for r in g]
    for y in range(N):
        for x in range(N):
            if g[y][x] != '.': continue
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                X, Y = x + dx, y + dy
                if 0 <= X < N and 0 <= Y < N and g[Y][X] != '.': o[y][x] = 'k'; break
    return o


def image(id):
    g = outline(grid(id)); im = Image.new('RGBA', (N, N), (0, 0, 0, 0)); px = im.load()
    for y in range(N):
        for x in range(N):
            ch = g[y][x]
            if ch != '.': px[x, y] = PAL[ch] + (255,)
    return im


def perks():
    return [r['id'] for r in json.load(open(os.path.join(R, 'records/target/bb/perk_translation.json')))['rows']]


def check():
    bad = []
    ids = perks()
    for id in ids:
        if id not in ICONS: bad.append(id + ': not drawn'); continue
        try: grid(id)
        except Exception as e: bad.append(str(e))
    extra = [k for k in ICONS if k not in ids]
    if extra: bad.append('drawn for no perk: ' + ', '.join(extra))
    seen = {}
    for id in ids:
        if id in ICONS:
            try: key = ''.join(''.join(r) for r in grid(id))
            except Exception: continue
            if key in seen: bad.append(id + ' is the same drawing as ' + seen[key])
            seen[key] = id
    return bad, ids


def main():
    bad, ids = check()
    for b in bad: print('  FAIL ' + b)
    if '--check' in sys.argv:
        print('THE FIFTY-ONE DRAWN: %d perks, %d faults' % (len(ids), len(bad))); sys.exit(1 if bad else 0)
    if bad: sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    S = 4; cols = 9; rows = (len(ids) + cols - 1) // cols
    sheet = Image.new('RGBA', (cols * (N * S + 8) + 8, rows * (N * S + 8) + 8), (16, 17, 20, 255))
    for i, id in enumerate(ids):
        im = image(id); im.save(os.path.join(OUT, id + '.png'))
        big = im.resize((N * S, N * S), Image.NEAREST)
        sheet.alpha_composite(big, (8 + (i % cols) * (N * S + 8), 8 + (i // cols) * (N * S + 8)))
    sheet.save(os.path.join(OUT, 'sheet.png'))
    json.dump({'_about': 'PERKS ONE 12/13/26: the 51 perk icons drawn by hand at 16 x 16 for the tree (tools/bohemia_perks_one_icons.py); '
               'each one real thing of the world, outlined in black; the tree shows them at whole multiples (records/BOHEMIA_PERKS_ONE_THE_PERK_TREE_12_13_26.md).',
               'size': N, 'ids': ids}, open(os.path.join(OUT, 'perk_icons_tape.json'), 'w'), indent=1)
    print('wrote %d icons and the sheet to %s' % (len(ids), os.path.relpath(OUT, R)))


if __name__ == '__main__':
    main()
