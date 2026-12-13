#!/usr/bin/env python3
"""BOHEMIA -- HOME BASE 2, THE PIECES HIS OWN BUILDS STAND AS ON HIS CAMERAS (VAMILY rule 466(a), his NO 11/21 on the skewed board:
'Go back to when you originally showed me what the shit would look like from the different camera angles'; rules 354(k) to (o), 373,
445(b), 441). The 11/3 pipeline (tools/bohemia_home_settlement_pipeline_11_3_26.py) renders a piece once per fixed camera, shape and
lot of its row; it had the bosses' three prizes and three of lotbuild's eight (the garden, the tank, the panel) and four houses (a
roof). These are the seven it lacked, in the 11/3 pieces' own hand (tools/bohemia_home_pieces_11_3_26.py: realism first, one model,
'built' and 'working'), seated inside their row's height so every lot stays seen (rule 354(g)):

  WALL          front, 1.8 m   (lotbuild wall)    an 8-inch block wall in an L with pilasters and a cap, a gap with a pallet gate; working:
                                                  razor wire coiled along its top
  VENDOR STALL  front, 2.5 m   (lotbuild stall)   two-post frame, a faded striped tarp, a plank counter on crates, jugs and cans set out, a
                                                  hanging scale; working: a lamp under the tarp, the goods out
  TRAINING YARD front, 2.4 m   (HOME BASE yard)   a rope ring on four posts, a heavy bag on an A-frame, tires, a bench of block and plank;
                                                  working: the bag swinging (its beat)
  SHED          middle, 2.6 m  (lotbuild shed)    COOK's shack (the town tool's own), a bench at its door, a vice, coffee cans of parts
  PUMP HOUSE    middle, 2.6 m  (lotbuild pump)    a block box with a tin roof over the well head, a hand pump and a riser to a trough;
                                                  working: water running into the trough
  FORGE         middle, 3.6 m  (HOME BASE forge)  a block hearth under a tin lean-to, its chimney, an anvil on a stump, a quench barrel, a
                                                  rack of bar; working: the coals lit in the hearth's mouth, smoke from the chimney
  LOOKOUT       back, 7.4 m    (HOME BASE lookout) COOK's watch tower (the town tool's own) at 5 m, a lamp at the deck; working: lit

  make(bpy, P, IC, V, K, pl, HAND, rnd, beat=0) -> {piece: fn(x, y_front, state)}, the 11/3 pieces' own signature.
REUSE: the 11/3 pieces' materials and helpers (imported), COOK's shack and tower (the town tool), the model props. No reference game.
"""
import math


def make(bpy, P, IC, V, K, pl, HAND, rnd, beat=0):
    import bohemia_home_pieces_11_3_26 as PCS
    base = PCS.make(bpy, P, IC, V, K, pl, HAND, rnd, beat)          # the 11/3 hand: its materials are made once, by name
    Bx = lambda n, m, *a, **k: V.Bx(K, n, m, *a, **k)
    hm = lambda n, rgb, glow=0.0, rough=1.0: V.hexmat(bpy, n, rgb, glow, rough)
    MX = dict(block=K.concrete_dk, pad=K.concrete, steel=K.steel, tin=K.tin, tin_rust=K.tin_rust, wood=K.wood, ply=K.ply,
              dark=K.dark, black=K.black, char=K.char, bone=K.bone, plastic=K.plastic, soil=K.soil,
              galv=P.mat(bpy, 'galv', 'tape_grey', 3), red=P.mat(bpy, 'wheel_red', 'blood', 1),
              tarp_a=hm('tarp_faded_a', V.faded('#2f6f8a', 0.45)), tarp_b=hm('tarp_faded_b', (196, 186, 160)),
              rope=hm('rope', (150, 128, 92)), bag=hm('heavy_bag', (74, 58, 44)), tire=hm('tire', (30, 30, 30)),
              water=hm('still_water', (82, 116, 132), 0.0, 0.25), running=hm('running_water', (178, 200, 206), 0.35, 0.2),
              drum_blue=hm('drum_blue', V.faded('#2f5f9a', 0.42)), jug=hm('jug', (206, 200, 178)),
              coal_on=hm('coal_lit', (226, 104, 44), 4.0), coal_off=hm('coal_dead', (40, 36, 34)),
              lamp_on=hm('lamp_on', (232, 178, 104), 3.5), lamp_off=hm('lamp_off', (60, 58, 54)),
              smoke=hm('smoke', (118, 114, 110)), wire=hm('razor', (150, 150, 146), 0.0, 0.35))
    stakes = lambda x, yf: base['garden_bed'](x, yf, 'bare')

    def block_course(n, x0, x1, y0, y1, h):
        Bx(n, MX['block'], x0, x1, y0, y1, 0, h)
        Bx(n + '_cap', MX['pad'], x0 - 0.03, x1 + 0.03, y0 - 0.03, y1 + 0.03, h, h + 0.08)

    # ---- THE WALL: an L of 8-inch block, pilasters every 2.4 m, a cap, a gap closed by a pallet ---------------------------------
    def wall(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        h = 1.8; t = 0.2
        block_course('wall_front_a', x - 3.6, x - 0.6, yf + 0.6, yf + 0.6 + t, h)
        block_course('wall_front_b', x + 0.6, x + 3.6, yf + 0.6, yf + 0.6 + t, h)
        block_course('wall_side', x - 3.6, x - 3.6 + t, yf + 0.6, yf + 6.2, h)
        for px in (x - 3.6, x - 1.2, x - 0.6, x + 0.6, x + 1.2, x + 3.6 - 0.32):
            Bx('pilaster', MX['block'], px - 0.06, px + 0.32, yf + 0.52, yf + 0.88, 0, h + 0.12)
        for k in range(5):                                            # the pallet in the gap, its slats
            Bx('pallet', MX['wood'], x - 0.58, x + 0.58, yf + 0.7 + k * 0.005, yf + 0.74, 0.12 + k * 0.3, 0.24 + k * 0.3)
        for k in range(3):
            P.chunk(bpy, 'rubble', MX['block'], (0.3, 0.2, 0.16), (x + rnd.uniform(-3, 3), yf + rnd.uniform(0.0, 0.4), 0.05), (0, 0, rnd.uniform(0, 3)), rnd)
        if st == 'working':                                            # razor wire coiled along the top
            for seg in ((x - 3.6, x - 0.6), (x + 0.6, x + 3.6)):
                n = int((seg[1] - seg[0]) / 0.35)
                for k in range(n):
                    P.cyl(bpy, 'razor', MX['wire'], 0.16, 0.012, (seg[0] + 0.18 + k * 0.35, yf + 0.7, h + 0.26), rot=(0, math.radians(90), 0), verts=10)

    # ---- THE VENDOR STALL: a frame, a tarp, a counter, his goods set out ---------------------------------------------------------
    def stall(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        out = st == 'working'
        for (px, py) in ((x - 1.8, yf + 1.0), (x + 1.8, yf + 1.0), (x - 1.8, yf + 3.2), (x + 1.8, yf + 3.2)):
            Bx('post', MX['wood'], px - 0.05, px + 0.05, py - 0.05, py + 0.05, 0, 2.4 if py < yf + 2 else 2.1)
        for k in range(6):                                            # the tarp, stripes, sagging to the back
            P.box(bpy, 'tarp', MX['tarp_a'] if k % 2 else MX['tarp_b'], (0.62, 2.5, 0.02), (x - 1.55 + k * 0.62, yf + 2.1, 2.27), rot=(math.radians(-7), 0, 0))
        for (cx0, cx1) in ((x - 1.6, x - 0.9), (x + 0.9, x + 1.6)):  # the counter: planks on crates
            Bx('crate', MX['ply'], cx0, cx1, yf + 1.1, yf + 1.7, 0, 0.75)
        Bx('counter', MX['wood'], x - 1.75, x + 1.75, yf + 1.05, yf + 1.75, 0.75, 0.82)
        P.rod(bpy, 'scale_rod', MX['galv'], (x + 1.2, yf + 1.4, 2.2), (x + 1.2, yf + 1.4, 1.5), 0.01, 6)
        P.cyl(bpy, 'scale_pan', MX['galv'], 0.16, 0.03, (x + 1.2, yf + 1.4, 1.48), verts=12)
        if out:
            for k in range(6):
                P.cyl(bpy, 'jug', MX['jug'], 0.09, 0.28, (x - 1.4 + k * 0.32, yf + 1.4, 0.96), verts=10)
            for k in range(4):
                P.cyl(bpy, 'can', MX['tin'], 0.05, 0.12, (x + 0.3 + k * 0.14, yf + 1.25, 0.88), verts=8)
            P.box(bpy, 'lamp', MX['lamp_on'], (0.18, 0.18, 0.12), (x, yf + 1.6, 2.05))
            pl.lamps.append((x, yf + 1.6, 2.0))
        else:
            P.box(bpy, 'cover', MX['tarp_b'], (3.4, 0.7, 0.05), (x, yf + 1.4, 0.86))

    # ---- THE TRAINING YARD: a rope ring, a heavy bag on an A-frame, tires, a bench ----------------------------------------------
    def yard(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        r0, r1, ry0, ry1 = x - 3.2, x + 0.6, yf + 0.8, yf + 4.6
        for (px, py) in ((r0, ry0), (r1, ry0), (r0, ry1), (r1, ry1)):
            Bx('ring_post', MX['wood'], px - 0.07, px + 0.07, py - 0.07, py + 0.07, 0, 1.3)
        for z in (0.6, 1.1):
            for a, b in (((r0, ry0), (r1, ry0)), ((r1, ry0), (r1, ry1)), ((r1, ry1), (r0, ry1)), ((r0, ry1), (r0, ry0))):
                P.rod(bpy, 'rope', MX['rope'], (a[0], a[1], z), (b[0], b[1], z), 0.02, 6)
        Bx('ring_floor', MX['soil'], r0, r1, ry0, ry1, 0, 0.03)
        fx, fy = x + 2.4, yf + 2.6                                     # the A-frame and the bag
        for s in (-1, 1):
            P.rod(bpy, 'aframe', MX['wood'], (fx - 0.9, fy + s * 0.6, 0), (fx, fy + s * 0.1, 2.35), 0.06, 6)
            P.rod(bpy, 'aframe', MX['wood'], (fx + 0.9, fy + s * 0.6, 0), (fx, fy + s * 0.1, 2.35), 0.06, 6)
        P.rod(bpy, 'beam', MX['wood'], (fx, fy - 0.2, 2.35), (fx, fy + 0.2, 2.35), 0.07, 6)
        sw = math.radians(8 if (st == 'working' and beat) else 0)
        P.rod(bpy, 'chain', MX['steel'], (fx, fy, 2.3), (fx + math.sin(sw) * 0.4, fy, 1.95), 0.012, 4)
        P.cyl(bpy, 'bag', MX['bag'], 0.2, 0.95, (fx + math.sin(sw) * 0.55, fy, 1.45), rot=(0, sw, 0), verts=12)
        for k in range(3):
            P.cyl(bpy, 'tire', MX['tire'], 0.36, 0.2, (x - 2.6 + k * 0.85, yf + 5.6, 0.1), verts=16)
        for k in (-0.7, 0.7):
            Bx('bench_block', MX['block'], x + 1.6 + k - 0.2, x + 1.6 + k + 0.2, yf + 5.0, yf + 5.4, 0, 0.42)
        Bx('bench', MX['wood'], x + 0.7, x + 2.5, yf + 4.95, yf + 5.45, 0.42, 0.48)

    # ---- THE SHED: COOK's shack, a bench at its door ----------------------------------------------------------------------------
    def shed(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        V.shack(K, 'shed', x - 1.8, x + 1.8, yf + 1.4, D=3.0, h=2.4, tarp=None)
        Bx('bench', MX['wood'], x + 2.0, x + 3.4, yf + 0.8, yf + 1.4, 0.8, 0.86)
        for (a, b) in ((x + 2.05, yf + 0.85), (x + 3.35, yf + 0.85), (x + 2.05, yf + 1.35), (x + 3.35, yf + 1.35)):
            Bx('leg', MX['wood'], a - 0.03, a + 0.03, b - 0.03, b + 0.03, 0, 0.8)
        Bx('vice', MX['steel'], x + 3.1, x + 3.3, yf + 0.9, yf + 1.1, 0.86, 1.0)
        for k in range(3):
            P.cyl(bpy, 'parts_can', MX['tin_rust'], 0.08, 0.16, (x + 2.3 + k * 0.25, yf + 1.1, 0.94), verts=10)

    # ---- THE PUMP HOUSE: a block box over the well head, a hand pump, a riser to a trough ----------------------------------------
    def pump(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        run = st == 'working'
        Bx('pumphouse', MX['block'], x - 1.6, x + 0.8, yf + 1.8, yf + 4.2, 0, 2.2)
        P.box(bpy, 'pump_roof', MX['tin_rust'], (2.8, 2.8, 0.04), (x - 0.4, yf + 3.0, 2.38), rot=(math.radians(-8), 0, 0))
        Bx('pump_door', MX['ply'], x - 0.8, x - 0.1, yf + 1.78, yf + 1.8, 0, 1.8)
        P.rod(bpy, 'riser', MX['galv'], (x + 0.8, yf + 2.4, 0.6), (x + 1.8, yf + 2.4, 0.6), 0.05, 8)
        P.cyl(bpy, 'hand_pump', MX['steel'], 0.09, 1.0, (x + 1.8, yf + 2.4, 0.5), verts=10)
        P.rod(bpy, 'pump_handle', MX['steel'], (x + 1.8, yf + 2.4, 1.0), (x + 2.4, yf + 2.4, 1.2 if beat else 0.9), 0.025, 6)
        Bx('trough', MX['pad'], x + 1.3, x + 3.0, yf + 1.0, yf + 1.7, 0, 0.5)
        if run:
            Bx('trough_water', MX['water'], x + 1.38, x + 2.92, yf + 1.08, yf + 1.62, 0.3, 0.46)
            P.cyl(bpy, 'spout_run', MX['running'], 0.02, 0.4, (x + 1.8, yf + 1.9, 0.7), verts=6)

    # ---- THE FORGE: a block hearth under a lean-to, its chimney, an anvil, a quench barrel --------------------------------------
    def forge(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        lit = st == 'working'
        for (px, py) in ((x - 2.6, yf + 1.2), (x + 1.4, yf + 1.2)):
            Bx('lean_post', MX['wood'], px - 0.06, px + 0.06, py - 0.06, py + 0.06, 0, 2.7)
        Bx('back_wall', MX['block'], x - 2.7, x + 1.5, yf + 4.0, yf + 4.2, 0, 3.0)
        P.box(bpy, 'lean_roof', MX['tin_rust'], (4.4, 3.2, 0.04), (x - 0.6, yf + 2.6, 2.85), rot=(math.radians(-6), 0, 0))
        Bx('hearth', MX['block'], x - 2.2, x - 0.6, yf + 2.8, yf + 3.9, 0, 0.9)
        Bx('hearth_mouth', MX['coal_on'] if lit else MX['coal_off'], x - 1.9, x - 0.9, yf + 2.78, yf + 2.82, 0.55, 0.85)
        Bx('chimney', MX['block'], x - 1.7, x - 1.1, yf + 3.4, yf + 3.9, 0.9, 3.55)
        P.box(bpy, 'hood', MX['steel'], (1.4, 1.0, 0.5), (x - 1.4, yf + 3.35, 1.25))
        P.cyl(bpy, 'stump', MX['wood'], 0.28, 0.6, (x + 0.4, yf + 2.0, 0.3), verts=12)
        Bx('anvil', MX['black'], x + 0.15, x + 0.65, yf + 1.9, yf + 2.1, 0.6, 0.82)
        Bx('anvil_horn', MX['black'], x + 0.65, x + 0.9, yf + 1.95, yf + 2.05, 0.72, 0.8)
        P.cyl(bpy, 'quench', MX['drum_blue'], 0.3, 0.85, (x + 1.1, yf + 3.2, 0.43), verts=14)
        for k in range(4):
            P.rod(bpy, 'bar_stock', MX['steel'], (x + 1.5, yf + 3.6 + k * 0.08, 0.05), (x + 1.5, yf + 3.6 + k * 0.08, 1.6), 0.015, 4)
        if lit:
            pl.fires.append((x - 1.4, yf + 2.9, 0.7))
            for k in range(3):
                P.chunk(bpy, 'smoke', MX['smoke'], (0.2 + k * 0.06,) * 3, (x - 1.4 + k * 0.12, yf + 3.65, 3.3 + k * 0.08), (0, 0, k), rnd)   # under the middle row's 3.8 m (measured: 4.06 at first)

    # ---- THE LOOKOUT: COOK's watch tower at 5 m, a lamp at the deck --------------------------------------------------------------
    def lookout(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        V.tower(K, 'lookout', x, yf + 1.6, h=5.0, w=2.6)
        lit = st == 'working'
        P.box(bpy, 'deck_lamp', MX['lamp_on'] if lit else MX['lamp_off'], (0.18, 0.12, 0.12), (x + 1.2, yf + 1.5, 5.4))
        if lit: pl.lamps.append((x + 1.2, yf + 1.5, 5.4))

    # ---- THE GRINDER (HOME BASE 3, 11/22, VAMILY rule 469, rules 456, 460): a backyard butchery and its smokehouse, realism first --
    # a block smokehouse (1.5 m square, 2.3 m) with a plank door and a stovepipe; a butcher's table (a steel top on 4x4 legs) with a
    # hand-crank grinder clamped at its end (the hopper, the barrel, the crank); a rail on two posts where the links hang to smoke; a
    # 40-pound bag of pool salt (rule 460: salt decides it); a lidded drum (what comes off first goes in it, never the grinder). Built:
    # the hooks empty, the stove cold. Working: a shape under a tarp on the table, the links on the rail, smoke out of the pipe. Under
    # the middle row's 3.8 m. No gore: what is under the tarp is never shown (rule 455: scary first, never a laugh).
    MX.update(sausage=hm('sausage_link', (96, 44, 34)), salt=hm('salt_bag', (214, 212, 204)), salt_print=hm('salt_print', V.faded('#2f5f9a', 0.5)),
              tarp_g=hm('tarp_grey', (112, 112, 104)), steel_top=hm('steel_top', (150, 152, 150), 0.0, 0.35))

    def grinder(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        on = st == 'working'
        sx0, sx1, sy0, sy1 = x + 0.9, x + 2.4, yf + 2.6, yf + 4.1      # the smokehouse, back right
        Bx('smokehouse', MX['block'], sx0, sx1, sy0, sy1, 0, 2.3)
        P.box(bpy, 'smoke_roof', MX['tin_rust'], (1.9, 1.9, 0.04), ((sx0 + sx1) / 2, (sy0 + sy1) / 2, 2.4), rot=(math.radians(-7), 0, 0))
        Bx('smoke_door', MX['ply'], sx0 + 0.35, sx1 - 0.35, sy0 - 0.02, sy0, 0.05, 1.9)
        Bx('smoke_latch', MX['steel'], sx1 - 0.5, sx1 - 0.42, sy0 - 0.05, sy0 - 0.02, 0.95, 1.05)
        P.cyl(bpy, 'stovepipe', MX['galv'], 0.08, 0.9, (sx1 - 0.35, sy1 - 0.35, 2.8), verts=10)
        P.cyl(bpy, 'pipe_cap', MX['steel'], 0.13, 0.04, (sx1 - 0.35, sy1 - 0.35, 3.27), verts=10)
        tx0, tx1, ty0, ty1 = x - 2.6, x - 0.2, yf + 1.4, yf + 2.3      # the butcher's table, front left
        for (a, b) in ((tx0 + 0.1, ty0 + 0.1), (tx1 - 0.1, ty0 + 0.1), (tx0 + 0.1, ty1 - 0.1), (tx1 - 0.1, ty1 - 0.1)):
            Bx('table_leg', MX['wood'], a - 0.05, a + 0.05, b - 0.05, b + 0.05, 0, 0.86)
        Bx('table_top', MX['steel_top'], tx0, tx1, ty0, ty1, 0.86, 0.9)
        Bx('table_shelf', MX['wood'], tx0 + 0.1, tx1 - 0.1, ty0 + 0.1, ty1 - 0.1, 0.22, 0.26)
        gx_, gy_ = tx1 - 0.05, (ty0 + ty1) / 2                         # the hand grinder at the table's end
        Bx('clamp', MX['black'], gx_ - 0.08, gx_ + 0.08, gy_ - 0.08, gy_ + 0.08, 0.72, 0.9)
        P.cyl(bpy, 'grinder_barrel', MX['black'], 0.09, 0.34, (gx_ + 0.12, gy_, 1.04), rot=(0, math.radians(90), 0), verts=12)
        P.cyl(bpy, 'grinder_hopper', MX['black'], 0.13, 0.16, (gx_ + 0.06, gy_, 1.24), verts=12)
        P.cyl(bpy, 'grinder_plate', MX['steel'], 0.1, 0.03, (gx_ + 0.3, gy_, 1.04), rot=(0, math.radians(90), 0), verts=12)
        ca = math.radians(40 if (on and beat) else -30)
        P.rod(bpy, 'crank', MX['steel'], (gx_ - 0.06, gy_ - 0.1, 1.04), (gx_ - 0.06, gy_ - 0.1 - 0.24 * math.cos(ca), 1.04 + 0.24 * math.sin(ca)), 0.014, 6)
        P.cyl(bpy, 'crank_knob', MX['wood'], 0.03, 0.1, (gx_ - 0.06, gy_ - 0.1 - 0.24 * math.cos(ca), 1.04 + 0.24 * math.sin(ca)), verts=8)
        P.cyl(bpy, 'catch_pan', MX['galv'], 0.16, 0.08, (gx_ + 0.46, gy_, 0.82), verts=14)
        Bx('pan_stand', MX['block'], gx_ + 0.3, gx_ + 0.62, gy_ - 0.16, gy_ + 0.16, 0, 0.78)
        rx0, rx1, ry = x - 2.4, x + 0.6, yf + 3.6                      # the rail the links smoke and hang on
        for px in (rx0, rx1): Bx('rail_post', MX['wood'], px - 0.06, px + 0.06, ry - 0.06, ry + 0.06, 0, 2.1)
        P.rod(bpy, 'rail', MX['steel'], (rx0, ry, 2.0), (rx1, ry, 2.0), 0.025, 6)
        for k in range(9):
            hx = rx0 + 0.25 + k * 0.32
            P.rod(bpy, 'hook', MX['steel'], (hx, ry, 2.0), (hx, ry, 1.86), 0.008, 4)
            if on:
                for j in range(3):                                     # a chain of links, each a little darker as it smokes
                    P.cyl(bpy, 'link', MX['sausage'], 0.032, 0.2, (hx, ry, 1.74 - j * 0.22), verts=8)
        P.box(bpy, 'salt_bag', MX['salt'], (0.42, 0.28, 0.6), (x - 0.15, yf + 1.0, 0.3), rot=(0, 0, math.radians(12)))
        P.box(bpy, 'salt_stripe', MX['salt_print'], (0.43, 0.29, 0.1), (x - 0.15, yf + 1.0, 0.42), rot=(0, 0, math.radians(12)))
        P.cyl(bpy, 'drum', MX['tin_rust'], 0.29, 0.88, (x + 0.5, yf + 1.6, 0.44), verts=14)
        P.cyl(bpy, 'drum_lid', MX['steel'], 0.3, 0.03, (x + 0.5, yf + 1.6, 0.9), verts=14)
        P.cyl(bpy, 'bucket', MX['galv'], 0.14, 0.3, (x - 2.3, yf + 1.1, 0.15), verts=12)
        if on:
            P.box(bpy, 'tarp_shape', MX['tarp_g'], (1.75, 0.55, 0.22), ((tx0 + tx1) / 2 - 0.25, (ty0 + ty1) / 2, 1.01))
            P.box(bpy, 'tarp_shape_end', MX['tarp_g'], (0.32, 0.42, 0.12), (tx0 + 0.32, (ty0 + ty1) / 2, 1.18))
            Bx('fire_mouth', MX['coal_on'], sx0 + 0.55, sx1 - 0.55, sy1 - 0.02, sy1 + 0.0, 0.1, 0.3)
            pl.fires.append((sx1 - 0.35, sy1 - 0.2, 0.3))
            for k in range(3):
                P.chunk(bpy, 'smoke', MX['smoke'], (0.15 + k * 0.04,) * 3, (sx1 - 0.35 + k * 0.1, sy1 - 0.35, 3.34 + k * 0.06), (0, 0, k), rnd)   # under the middle row's 3.8 m (measured: 3.86 at first)

    # ==== HOME BASE THIRTEEN 12/13 (VAMILY rule 633(b)(f); records/BOHEMIA_HOME_BASE_THIRTEEN_ONE_PLAN_BUILT_12_13_26.md): five more in
    # the same hand. Realism first; analog horror at the source (one wrong quiet thing held still); morbid realistic, never gore (526).
    #   KENNEL     middle, 2.4 m  a chain-link run on steel posts, a plywood dog house with a tin lid, steel bowls, a water bucket, a
    #                             chew-scarred tire; working: two dogs in the run, a bulb on the post (Battle Brothers' hound, bred at home)
    #   MEMORIAL   front, 1.9 m   a block wall whitewashed, his dead's names in black paint in rows, dead batteries left at its foot
    #                             (people leave one each visit, 'so they have a light down there', MORBID ONE touch 10), candles in jars;
    #                             working: the jars lit
    #   TENTS      back, 2.2 m    where his people sleep at first: three ridge tents and a tarp lean-to, bedrolls, a fire ring with a
    #                             pot on stones; working: the fire lit (rule 633(f): tents, then shacks, then a building taken back, lit)
    #   SHACKS     back, 2.6 m    two scrap shacks (COOK's own), a cot row under a shade cloth, a laundry line; working: a lamp in a
    #                             door, a burn barrel lit
    #   RECLAIMED  back, 5.0 m    a dead block house taken back: new tin patched over its roof, panels up top, a dish, a rain barrel;
    #                             working: its windows lit, a string of bulbs to a pole (the future gets better, the second votes)
    MX.update(fur=hm('dog_fur', (84, 66, 48)), fur_dk=hm('dog_fur_dark', (38, 32, 28)), white=hm('whitewash', (206, 202, 190)),
              paint_blk=hm('name_paint', (22, 20, 18)), cell=hm('dead_cell', (58, 56, 52)), cell_top=hm('cell_top', (150, 112, 60)),
              jar=hm('candle_jar', (176, 170, 150), 0.0, 0.3), flame_on=hm('candle_lit', (236, 182, 102), 4.5),
              canvas_a=hm('canvas_olive', (92, 94, 70)), canvas_b=hm('canvas_tan', (150, 136, 104)), canvas_c=hm('canvas_blue', V.faded('#2f5f9a', 0.5)),
              roll=hm('bedroll', (70, 60, 48)), cloth=hm('laundry', (176, 168, 150)), win_lit=hm('window_lit', (230, 178, 102), 2.8),
              chain=hm('chain_link', (140, 140, 134), 0.0, 0.4), gravel=hm('ring_gravel', (118, 112, 102)), panel=hm('pv_cell_roof', (42, 56, 86), 0.0, 0.4))

    def kennel(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        on = st == 'working'
        r0, r1, ry0, ry1, h = x - 3.4, x + 0.8, yf + 0.9, yf + 4.6, 1.8
        segs = []
        for (a, b) in (((r0, ry0), (r1, ry0)), ((r1, ry0), (r1, ry1)), ((r1, ry1), (r0, ry1)), ((r0, ry1), (r0, ry0))):
            L = math.dist(a, b); n = max(2, int(L / 2.0))
            for k in range(n + 1):
                px, py = a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n
                P.cyl(bpy, 'run_post', MX['galv'], 0.04, h, (px, py, h / 2), verts=8)
            P.rod(bpy, 'run_rail', MX['galv'], (a[0], a[1], h), (b[0], b[1], h), 0.025, 6)
            m = int(L / 0.12)                                               # the chain-link: diagonals both ways, one mesh
            for k in range(m):
                t0, t1 = k / m, (k + 1) / m
                p0 = (a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0); p1 = (a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1)
                for z in (0.1, 0.55, 1.0, 1.45):
                    segs.append(((p0[0], p0[1], z), (p1[0], p1[1], z + 0.4))); segs.append(((p0[0], p0[1], z + 0.4), (p1[0], p1[1], z)))
        V.wires(K, 'run_mesh', MX['chain'], segs, 0.008)
        Bx('run_floor', MX['pad'], r0, r1, ry0, ry1, 0, 0.06)
        hx0, hx1, hy0, hy1 = x + 1.4, x + 2.9, yf + 2.6, yf + 4.0           # the dog house, outside the run's door
        Bx('house_body', MX['ply'], hx0, hx1, hy0, hy1, 0.08, 1.0)
        Bx('house_door', MX['black'], (hx0 + hx1) / 2 - 0.25, (hx0 + hx1) / 2 + 0.25, hy0 - 0.02, hy0, 0.08, 0.7)
        for s in (-1, 1):
            P.box(bpy, 'house_lid', MX['tin_rust'], (1.7, 0.86, 0.03), ((hx0 + hx1) / 2, (hy0 + hy1) / 2 + s * 0.36, 1.18), rot=(s * math.radians(28), 0, 0))
        for k, bx_ in enumerate((x - 2.8, x - 2.3)):
            P.cyl(bpy, 'bowl', MX['steel'], 0.14, 0.07, (bx_, ry0 + 0.4, 0.1), verts=12)
        P.cyl(bpy, 'bucket', MX['galv'], 0.16, 0.34, (x + 0.4, ry0 + 0.4, 0.23), verts=12)
        P.cyl(bpy, 'chew_tire', MX['tire'], 0.32, 0.18, (x - 1.4, ry1 - 0.6, 0.15), verts=16)
        Bx('feed_sack', MX['tarp_b'], x + 1.6, x + 2.2, yf + 1.0, yf + 1.4, 0, 0.7)
        if on:
            def dog(dx, dy, yaw, sit=False):                                 # a shepherd's mass: barrel, deep chest, long head, ears up
                c, s_ = math.cos(yaw), math.sin(yaw)
                at = lambda u, v, z: (dx + u * c - v * s_, dy + u * s_ + v * c, z)
                P.cyl(bpy, 'dog_body', MX['fur'], 0.17, 0.78, at(0, 0, 0.55 if not sit else 0.45), rot=(0, math.radians(90 if not sit else 60), yaw), verts=10)
                P.box(bpy, 'dog_head', MX['fur_dk'], (0.34, 0.17, 0.2), at(0.52, 0, 0.78), rot=(0, 0, yaw))
                P.box(bpy, 'dog_muzzle', MX['fur_dk'], (0.14, 0.1, 0.1), at(0.72, 0, 0.72), rot=(0, 0, yaw))
                for v in (-0.06, 0.06): P.box(bpy, 'dog_ear', MX['fur_dk'], (0.05, 0.05, 0.12), at(0.46, v, 0.92), rot=(0, 0, yaw))
                for (u, v) in ((0.3, -0.09), (0.3, 0.09), (-0.3, -0.09), (-0.3, 0.09)):
                    if sit and u < 0: continue
                    P.rod(bpy, 'dog_leg', MX['fur_dk'], at(u, v, 0.5), at(u, v, 0.0), 0.035, 6)
                P.rod(bpy, 'dog_tail', MX['fur_dk'], at(-0.38, 0, 0.6 if not sit else 0.3), at(-0.66, 0, 0.32 if not sit else 0.05), 0.03, 6)
            dog(x - 2.2, yf + 3.0, math.radians(20 + (12 if beat else 0)))
            dog(x - 0.4, yf + 1.9, math.radians(200), sit=True)
            P.box(bpy, 'post_bulb', MX['lamp_on'], (0.14, 0.14, 0.14), (r1, ry0, h + 0.3)); pl.lamps.append((r1, ry0, h + 0.3))
        else:
            P.box(bpy, 'post_bulb', MX['lamp_off'], (0.14, 0.14, 0.14), (r1, ry0, h + 0.3))

    def memorial(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        lit = st == 'working'
        w0, w1, wy, h = x - 2.6, x + 2.6, yf + 2.4, 1.7
        block_course('mem_wall', w0, w1, wy, wy + 0.2, h)
        Bx('mem_white', MX['white'], w0 + 0.08, w1 - 0.08, wy - 0.012, wy, 0.18, h - 0.1)       # the whitewashed face toward the gate
        for row in range(5):                                                                    # the names, black paint, rows
            z = h - 0.32 - row * 0.27; xq = w0 + 0.3
            while xq < w1 - 0.5:
                ln = rnd.uniform(0.32, 0.72)
                if rnd.random() < 0.84: Bx('mem_name', MX['paint_blk'], xq, min(w1 - 0.3, xq + ln), wy - 0.02, wy - 0.012, z, z + 0.07)
                xq += ln + rnd.uniform(0.14, 0.3)
        Bx('mem_cross_v', MX['wood'], x - 0.04, x + 0.04, wy - 0.12, wy - 0.04, h - 0.04, h + 0.5)
        Bx('mem_cross_h', MX['wood'], x - 0.22, x + 0.22, wy - 0.12, wy - 0.04, h + 0.24, h + 0.31)
        for k in range(26):                                                                     # dead batteries at its foot, a pile under the names
            cx_, cy_ = x + rnd.gauss(0, 0.9), wy - 0.18 - abs(rnd.gauss(0, 0.16))
            if abs(cx_ - x) > 2.4: continue
            lay = rnd.random() < 0.55
            P.cyl(bpy, 'dead_cell', MX['cell'], 0.035, 0.12, (cx_, cy_, 0.035 if lay else 0.06), rot=(math.radians(90) if lay else 0, 0, rnd.uniform(0, 3)), verts=8)
            if not lay: P.cyl(bpy, 'cell_top', MX['cell_top'], 0.036, 0.012, (cx_, cy_, 0.125), verts=8)
        for k, jx in enumerate((x - 1.7, x - 0.6, x + 0.9, x + 1.9)):                            # candles in jars along the foot
            P.cyl(bpy, 'jar', MX['jar'], 0.06, 0.14, (jx, wy - 0.32, 0.07), verts=10)
            if lit:
                P.cyl(bpy, 'flame', MX['flame_on'], 0.02, 0.05, (jx, wy - 0.32, 0.16), verts=6)
                if k % 2 == 0: pl.fires.append((jx, wy - 0.32, 0.2))
        P.box(bpy, 'photo', MX['bone'], (0.14, 0.01, 0.18), (x + 1.2, wy - 0.02, 0.95), rot=(0, math.radians(4), 0))   # one photo taped up, held still

    def tents(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        lit = st == 'working'
        def ridge(cx, cy, L, W, H, m, yaw=0.0):                         # a ridge tent: two sheets on a ridge pole, guys to pegs
            s = math.atan2(H, W / 2)
            for sd in (-1, 1):
                P.box(bpy, 'tent_sheet', m, (L, math.hypot(W / 2, H), 0.03), (cx + sd * math.sin(yaw) * W / 4, cy + sd * math.cos(yaw) * W / 4, H / 2), rot=(sd * (math.pi / 2 - s), 0, -yaw))
            P.rod(bpy, 'tent_pole', MX['wood'], (cx - math.cos(yaw) * L / 2, cy + math.sin(yaw) * L / 2, 0), (cx - math.cos(yaw) * L / 2, cy + math.sin(yaw) * L / 2, H + 0.08), 0.025, 6)
            P.rod(bpy, 'tent_pole', MX['wood'], (cx + math.cos(yaw) * L / 2, cy - math.sin(yaw) * L / 2, 0), (cx + math.cos(yaw) * L / 2, cy - math.sin(yaw) * L / 2, H + 0.08), 0.025, 6)
        # relief family tents (about 16 square metres, 2 m at the ridge: what a camp hands a family), not pup tents: they read at the back row
        ridge(x - 2.3, yf + 3.4, 3.6, 2.8, 2.0, MX['canvas_a'], math.radians(8))
        ridge(x + 2.4, yf + 3.9, 3.4, 2.6, 1.9, MX['canvas_c'], math.radians(-10))
        ridge(x - 0.4, yf + 7.4, 4.0, 3.0, 2.15, MX['canvas_b'], math.radians(-4))
        for (px, py) in ((x + 2.6, yf + 6.9), (x + 4.0, yf + 6.9)):     # the tarp lean-to on two poles
            P.rod(bpy, 'lean_pole', MX['wood'], (px, py, 0), (px, py, 1.9), 0.035, 6)
        P.box(bpy, 'lean_tarp', MX['tarp_a'], (1.8, 1.8, 0.02), (x + 3.3, yf + 7.5, 1.25), rot=(math.radians(-38), 0, 0))
        for k in range(3): Bx('bedroll', MX['roll'], x + 2.7 + k * 0.45, x + 3.05 + k * 0.45, yf + 7.2, yf + 8.2, 0, 0.12)
        fx, fy = x - 0.4, yf + 2.0                                       # the fire ring, stones round, a pot on three of them
        for k in range(9):
            a = k * math.tau / 9
            P.chunk(bpy, 'ring_stone', MX['gravel'], (0.2, 0.16, 0.12), (fx + 0.45 * math.cos(a), fy + 0.45 * math.sin(a), 0.06), (0, 0, a), rnd)
        P.cyl(bpy, 'pot', MX['black'], 0.16, 0.2, (fx, fy, 0.3), verts=12)
        Bx('ash', MX['char'], fx - 0.3, fx + 0.3, fy - 0.3, fy + 0.3, 0, 0.03)
        if lit:
            Bx('coals', MX['coal_on'], fx - 0.2, fx + 0.2, fy - 0.2, fy + 0.2, 0.03, 0.12); pl.fires.append((fx, fy, 0.25))
        for k in range(4): P.cyl(bpy, 'water_jug', MX['jug'], 0.1, 0.3, (x + 2.2 + k * 0.24, yf + 1.4, 0.15), verts=10)

    def shacks(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        lit = st == 'working'
        V.shack(K, 'shack_a', x - 3.8, x - 0.6, yf + 3.6, D=3.0, h=2.4, tarp=MX['tarp_a'])
        V.shack(K, 'shack_b', x + 0.4, x + 3.6, yf + 4.4, D=2.8, h=2.3, tarp=None)
        for (px, py) in ((x - 3.6, yf + 0.8), (x - 0.2, yf + 0.8), (x - 3.6, yf + 2.8), (x - 0.2, yf + 2.8)):   # cots under a shade cloth
            P.rod(bpy, 'shade_pole', MX['steel'], (px, py, 0), (px, py, 2.2), 0.035, 6)
        P.box(bpy, 'shade', MX['tarp_b'], (3.8, 2.4, 0.02), (x - 1.9, yf + 1.8, 2.2), rot=(0.05, 0, 0))
        for k in range(3):
            cx_ = x - 3.1 + k * 1.1
            Bx('cot', MX['roll'], cx_ - 0.35, cx_ + 0.35, yf + 1.0, yf + 2.6, 0.4, 0.48)
            for yy in (yf + 1.1, yf + 2.5): Bx('cot_leg', MX['steel'], cx_ - 0.35, cx_ + 0.35, yy - 0.03, yy + 0.03, 0, 0.4)
        P.rod(bpy, 'line', MX['dark'], (x + 0.6, yf + 2.0, 1.8), (x + 3.4, yf + 2.4, 1.8), 0.008, 4)       # the laundry line
        for k in range(5): P.box(bpy, 'wash', MX['cloth'] if k % 2 else MX['canvas_b'], (0.36, 0.02, 0.5), (x + 0.9 + k * 0.55, yf + 2.04 + k * 0.08, 1.52))
        P.cyl(bpy, 'burn_barrel', MX['tin_rust'], 0.29, 0.88, (x + 0.2, yf + 3.4, 0.44), verts=14)
        if lit:
            Bx('barrel_fire', MX['coal_on'], x + 0.05, x + 0.35, yf + 3.25, yf + 3.55, 0.86, 0.92); pl.fires.append((x + 0.2, yf + 3.4, 1.0))
            P.box(bpy, 'door_lamp', MX['lamp_on'], (0.12, 0.12, 0.12), (x - 2.2, yf + 3.45, 2.0)); pl.lamps.append((x - 2.2, yf + 3.45, 2.0))

    def reclaimed(x, yf, st):
        if st == 'bare': return stakes(x, yf)
        lit = st == 'working'
        x0, x1, y0, D, H = x - 3.9, x + 2.8, yf + 2.6, 6.2, 3.1
        Bx('rc_body', MX['block'], x0, x1, y0, y0 + D, 0, H)
        Bx('rc_base', MX['pad'], x0 - 0.03, x1 + 0.03, y0 - 0.03, y0 + D, 0, 0.3)
        for k, wx in enumerate((x0 + 1.0, x0 + 2.6, x1 - 1.0)):                                # windows: boarded once, two opened again
            Bx('rc_win', MX['win_lit'] if (lit and k != 1) else MX['black'], wx - 0.5, wx + 0.5, y0 - 0.02, y0, 1.1, 2.1)
            if k == 1: Bx('rc_board', MX['ply'], wx - 0.56, wx + 0.56, y0 - 0.05, y0 - 0.02, 1.05, 2.15)
        Bx('rc_door', MX['steel'], x0 + 3.9, x0 + 4.8, y0 - 0.03, y0, 0, 2.2)
        for k in range(5):                                                                     # new tin patched over the old roof
            P.box(bpy, 'rc_tin', MX['tin'] if k % 2 else MX['galv'], ((x1 - x0) / 5 + 0.1, D + 0.4, 0.04), (x0 + (k + 0.5) * (x1 - x0) / 5, y0 + D / 2, H + 0.12), rot=(math.radians(4), 0, 0))
        for k in range(3):                                                                     # panels up top on a rack, 36 degrees
            P.box(bpy, 'rc_panel', MX['panel'], (1.0, 1.6, 0.04), (x0 + 1.2 + k * 1.15, y0 + D * 0.6, H + 0.7), rot=(math.radians(36), 0, 0))
        V.dish(K, 'rc_dish', x1 - 0.6, y0 + D - 1.4, r=0.5)
        P.cyl(bpy, 'rc_barrel', MX['drum_blue'], 0.3, 0.9, (x1 + 0.4, y0 + 0.5, 0.45), verts=14)
        P.rod(bpy, 'rc_down', MX['galv'], (x1 + 0.1, y0 + 0.4, H), (x1 + 0.35, y0 + 0.45, 0.95), 0.04, 6)
        P.rod(bpy, 'rc_pole', MX['wood'], (x + 3.6, yf + 0.6, 0), (x + 3.6, yf + 0.6, 3.0), 0.06, 6)
        a, b = (x0 + 0.2, y0 - 0.1, H - 0.1), (x + 3.6, yf + 0.6, 2.9)                       # a string of bulbs to the pole
        P.rod(bpy, 'rc_string', MX['dark'], a, b, 0.008, 4)
        for k in range(1, 9):
            t = k / 9.0; px, py, pz = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 0.5 * 4 * t * (1 - t)
            P.cyl(bpy, 'rc_bulb', MX['lamp_on'] if lit else MX['lamp_off'], 0.05, 0.08, (px, py, pz - 0.06), verts=6)
        if lit: pl.lamps.append(((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2 - 0.4))

    return dict(wall=wall, stall=stall, yard=yard, shed=shed, pump=pump, forge=forge, lookout=lookout, grinder=grinder,
                kennel=kennel, memorial=memorial, tents=tents, shacks=shacks, reclaimed=reclaimed)
