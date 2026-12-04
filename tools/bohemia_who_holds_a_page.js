#!/usr/bin/env node
/* ============================================================================
   WHO HOLDS A PAGE (PLUMBER 15, 12/4/26; VAMILY rule 507 and PLUMBER 11's rule: a page never leaves an object it made in another
   page's keeping, that object keeps the whole page alive; rule 512(c)).
   His path walked (tools/bohemia_his_path.js), then, after two collections, a heap snapshot of the tab: every fight and spoils page
   still alive (each page's own tag, window.__PAGE_TAG, armed by tools/bohemia_iphone_count.js REG: an object with p = the page's
   address) and, for each, the shortest path to it from a root, edge by edge, with the browser's own weak pairs left out (a weak
   map's 'part of key' pair, the template caches keyed by eternal handles: they never keep a page). Its first use found the five
   holders of PLUMBER 13's 'two fight pages and two spoils pages stay alive after any fight' (records/
   BOHEMIA_PLUMBER_FIFTEEN_A_WHOLE_SESSION_ON_A_CHEAP_LAPTOP_12_4_26.md section 3, item 6).
   USE: node tools/bohemia_who_holds_a_page.js [--plan ffTTTTTff] [--bench]   (about 3 min; --bench: the lit valley a gate walks)
   ============================================================================ */
'use strict';
const path = require('path');
const ROOT = path.dirname(__dirname);
const HP = require(path.join(ROOT, 'tools', 'bohemia_his_path.js'));
const a = process.argv.slice(2), arg = (k) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : null; };
const plan = arg('--plan') || 'ffTTTTTff';
(async () => {
  const steps = HP.planSteps(plan, 1); let n = 0;
  const R = await HP.walk({ steps, throttle: 4, label: 'who', log: false, fog: a.includes('--bench') ? false : undefined, onStep: async (kind, k, M, d) => {
    n++; if (n !== steps.length) return;
    const cdp = d.cdp;
    await cdp.send('HeapProfiler.enable'); for (let i = 0; i < 2; i++) await cdp.send('HeapProfiler.collectGarbage');
    const chunks = []; const on = (m) => chunks.push(m.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', on);
    await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false, captureNumericValue: false });
    cdp.off && cdp.off('HeapProfiler.addHeapSnapshotChunk', on);
    const snap = JSON.parse(chunks.join('')); chunks.length = 0;
    const m = snap.snapshot.meta, NF = m.node_fields.length, EF = m.edge_fields.length, nodes = snap.nodes, edges = snap.edges, S = snap.strings;
    const nT = m.node_fields.indexOf('type'), nN = m.node_fields.indexOf('name'), nE = m.node_fields.indexOf('edge_count'), nId = m.node_fields.indexOf('id');
    const eT = m.edge_fields.indexOf('type'), eN = m.edge_fields.indexOf('name_or_index'), eTo = m.edge_fields.indexOf('to_node');
    const nodeTypes = m.node_types[nT], edgeTypes = m.edge_types[eT];
    const skipE = (e) => { const et = edgeTypes[edges[e + eT]]; if (et !== 'internal' && et !== 'hidden') return false; const v = edges[e + eN]; const nm = typeof v === 'number' && et === 'internal' ? String(S[v] || '') : ''; return /part of key|WeakMap|in WeakSet|ephemeron/i.test(nm); };
    const N = nodes.length / NF; const firstEdge = new Uint32Array(N + 1); for (let i = 0, e = 0; i < N; i++) { firstEdge[i] = e; e += nodes[i * NF + nE] * EF; } firstEdge[N] = edges.length;
    // reverse edges: for each node, list of [from, edgeIndex]
    const revCount = new Uint32Array(N); for (let i = 0; i < N; i++) for (let e = firstEdge[i]; e < firstEdge[i + 1]; e += EF) { const et = edgeTypes[edges[e + eT]]; if (et === 'weak' || skipE(e)) continue; revCount[edges[e + eTo] / NF]++; }
    const revStart = new Uint32Array(N + 1); for (let i = 0; i < N; i++) revStart[i + 1] = revStart[i] + revCount[i];
    const revFrom = new Uint32Array(revStart[N]), revEdge = new Uint32Array(revStart[N]); const fill = new Uint32Array(N);
    for (let i = 0; i < N; i++) for (let e = firstEdge[i]; e < firstEdge[i + 1]; e += EF) { const et = edgeTypes[edges[e + eT]]; if (et === 'weak' || skipE(e)) continue; const t = edges[e + eTo] / NF, p = revStart[t] + fill[t]++; revFrom[p] = i; revEdge[p] = e; }
    const name = (i) => S[nodes[i * NF + nN]], type = (i) => nodeTypes[nodes[i * NF + nT]];
    const ename = (e) => { const et = edgeTypes[edges[e + eT]]; const v = edges[e + eN]; return (et === 'element' || et === 'hidden') ? '[' + v + ']' : String(S[v]); };
    // targets: global objects / windows of the fight and spoils pages
    const targets = []; for (let i = 0; i < N; i++) { const nm = name(i); if (/^Window \/ .*BOHEMIA_(FIGHT|SPOILS_SCREEN)\.html/.test(nm) || (/^(Window|global)/.test(nm) && /BOHEMIA_(FIGHT|SPOILS)/.test(nm))) targets.push(i); }
    if (!targets.length) { for (let i = 0; i < N; i++) { if (type(i) !== 'object') continue; for (let e = firstEdge[i]; e < firstEdge[i + 1]; e += EF) { if (edgeTypes[edges[e + eT]] === 'property' && S[edges[e + eN]] === 'p') { const t = edges[e + eTo] / NF; if (/BOHEMIA_(FIGHT|SPOILS_SCREEN)\.html/.test(name(t))) { targets.push(i); break; } } } } }
    if (!targets.length) { for (let i = 0; i < N; i++) { const nm = name(i); if (type(i) === 'object' && /^(Window|global|JSGlobalProxy|system \/ (NativeContext|Context))/.test(nm) && /BOHEMIA_(FIGHT|SPOILS)/.test(nm)) targets.push(i); } }
    console.log('targets', targets.length, targets.slice(0, 12).map(i => name(i).slice(0, 90) + ' #' + nodes[i * NF + nId]));
    // root detection: node 0 is the synthetic root
    for (const t of targets.slice(0, 8)) {
      // BFS backward from t to node 0
      const prev = new Int32Array(N).fill(-1), pe = new Int32Array(N).fill(-1); const q = [t]; prev[t] = t; let found = -1;
      for (let h = 0; h < q.length && found < 0; h++) { const x = q[h]; for (let p = revStart[x]; p < revStart[x + 1]; p++) { const f = revFrom[p]; if (prev[f] !== -1) continue; prev[f] = x; pe[f] = revEdge[p]; if (f === 0) { found = f; break; } q.push(f); } }
      if (found < 0) { console.log('  no path (without weak pairs) for', name(t).slice(0, 80), '#' + nodes[t * NF + nId]); continue; }
      const chain = []; let x = 0; while (x !== t) { const e = pe[x]; chain.push(type(x) + ':' + name(x).slice(0, 60) + ' -[' + ename(e) + ']->'); x = prev[x]; }
      console.log('PATH to', name(t).slice(0, 90)); chain.slice(-16).forEach(c => console.log('   ', c));
    }
  } });
  console.log('walked ' + R.length + ' steps, crashed ' + R.crash());
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
