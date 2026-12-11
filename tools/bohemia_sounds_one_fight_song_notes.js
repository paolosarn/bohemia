#!/usr/bin/env node
/* BOHEMIA -- ONE FIGHT SONG: HIS SONG'S OWN NOTES, READ OFF HIS ENGINE (SOUNDS NINE 12/11/26; VAMILY rule 587(c)).

   Rule 587(c): the fight song is 'a new, darker, more stressful remake of one of his early songs he voted up', the one whose fight
   level measures most tense (tools/bohemia_sounds_one_fight_song_measure.py: SLOW BLEED). A remake keeps the song's own notes, so they
   are read, never guessed: the alpha is opened read only (tools/bohemia_sounds_his_machine.js openAlpha, REUSE-FIRST), his engine plays
   the song's 32-bar pass exactly as the map does (MUS.playStep, CITYMUS on, his late beat and his key moves), and synthV and drumV are
   wrapped for the length of the pass (and put back) to write down every note: its voice, its pitch in Hz, its start, its length and
   its gain. Nothing is rendered and nothing in the alpha changes on disk.
   Two passes: his bed (MUS.layers 0, level 1's tune) and his top tier (MUS.layers 4, level 3's). The remake's renderer
   (tools/bohemia_sounds_one_fight_song.py) reads the voices it keeps (the tune and the bass) and plays them on its own darker voices.

     node tools/bohemia_sounds_one_fight_song_notes.js ["SLOW BLEED"] [bars]
   writes records/sounds_nine_12_11/<slug>_notes.json */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.dirname(__dirname);
const H = require(path.join(ROOT, 'tools', 'bohemia_sounds_his_machine.js'));
const NAME = process.argv[2] || 'SLOW BLEED';
const BARS = +(process.argv[3] || 32);

async function notes(p, name, bars, layers) {
  return p.evaluate(({ name, bars, layers }) => {
    const li = MLOOPS.findIndex(x => x.n === name); if (li < 0) return { err: 'no song ' + name };
    const SR = 44100, steps = bars * 16, sd = MUS.stepDur();
    MUS.audio();
    const OAC = new OfflineAudioContext(1, SR, SR);
    const save = { AC: MUS.AC, MAST: MUS.MAST, OUT: MUS.OUT, cur: MUS.cur, curSlot: MUS.curSlot, layers: MUS.layers, step: MUS.step, on: CITYMUS.on };
    const mast = OAC.createGain(); mast.connect(OAC.destination);
    MUS.AC = OAC; MUS.MAST = mast; MUS.OUT = mast; MUS.cur = MFACTIONS.length + li; MUS.curSlot = 1; MUS.layers = layers;
    CITYMUS.on = true;
    const row = MUS.fac(), log = [], _sv = synthV, _dv = drumV;
    synthV = function (kind, AC, M, hz, dur, semi, t, g) { let f = null; try { f = hz(semi); } catch (e) {} log.push({ v: kind, hz: f == null ? null : +(+f).toFixed(3), semi: semi, t: +(t - 0.05).toFixed(4), dur: +(+dur).toFixed(4), g: g }); };
    drumV = function (kind, AC, M, t) { log.push({ d: kind, t: +(t - 0.05).toFixed(4) }); };
    let err = null;
    try { for (let s = 0; s < steps; s++) { MUS.step = s; MUS.playStep(s % 16, 0.05 + s * sd, MUS.songCtx(s)); } } catch (e) { err = e.message; }
    synthV = _sv; drumV = _dv;
    const form = { arr: (MUS.ARR || []).slice(), rt: (MUS.RT || []).slice(), sd: sd, lead: MUS.leadVoice((row.inst && row.inst.l) || 'pluck'),
      bass: (row.inst && row.inst.b) || null, am: row.am || null };
    MUS.AC = save.AC; MUS.MAST = save.MAST; MUS.OUT = save.OUT; MUS.cur = save.cur; MUS.curSlot = save.curSlot; MUS.layers = save.layers; MUS.step = save.step; CITYMUS.on = save.on;
    if (err) return { err };
    return { name, row: JSON.parse(JSON.stringify(row)), form, steps, sd, log };
  }, { name, bars, layers });
}

(async () => {
  const { b, p, errs } = await H.openAlpha();
  const bed = await notes(p, NAME, BARS, 0), top = await notes(p, NAME, BARS, 4);
  await b.close();
  if (bed.err || top.err) { console.log('FAILED: ' + (bed.err || top.err)); process.exit(1); }
  const voices = L => { const o = {}; L.forEach(x => { const k = x.v ? 's:' + x.v : 'd:' + x.d; o[k] = (o[k] || 0) + 1; }); return o; };
  const out = { made: '12/11', rule: 587, tool: 'tools/bohemia_sounds_one_fight_song_notes.js', name: NAME, bars: BARS, step_s: bed.sd,
    row: bed.row, form: bed.form, page_errors: errs.length,
    bed: { voices: voices(bed.log), log: bed.log }, top: { voices: voices(top.log), log: top.log } };
  const F = path.join(ROOT, 'records', 'sounds_nine_12_11', H.slug(NAME) + '_notes.json');
  fs.mkdirSync(path.dirname(F), { recursive: true });
  fs.writeFileSync(F, JSON.stringify(out) + '\n');
  console.log('wrote ' + path.relative(ROOT, F) + ': lead ' + bed.form.lead + ', bass ' + bed.form.bass + ', form ' + bed.form.arr.join(' ') + ', key moves ' + bed.form.rt.join(' '));
  console.log('bed voices ' + JSON.stringify(out.bed.voices));
  console.log('top voices ' + JSON.stringify(out.top.voices));
})().catch(e => { console.error(e); process.exit(1); });
