# MAP ENGINE ONE, 12/16/26: THE RESEARCH (VAMILY rule 556 before any engine code; rule 668 (d))

Paolo 12/16: 'its almost like unplayable on my phone rn combat and map so choppy like for me this is a phone game first and ur breaking
my heart be smart research deep dive learn and fix this slow ass fucking game please'; 'the graphics be glitching'. Ask rows 1299, 1300.
Written before the engine code, with sources. Sections 1 to 7 below are the web research (about 140 sources, gathered by search across
WebKit's and Chromium's trackers, web.dev, MDN, the map engines' own docs and source, Factorio's Friday Facts, the game engines' docs;
three sites refused a direct fetch and their facts come from search excerpts, marked). Section H is this lane's: each technique held
against OUR map, measured, and what it costs and buys here.

## H. WHAT EACH COSTS AND BUYS HERE (measured on his late save, tools/bohemia_map_engine_measure.js)

THE PROFILE THAT DECIDED THE ORDER (phone upright, pixel ratio 3, the page's thread slowed 4x, the coordinator's fog-off setup, the
sampling profiler charging every sample to the child of renderCity it sat under, else to its task):
- A DRAG: 3.2 frames a second, 316 ms a frame. renderCity 57 in 100 of the time; of it the whole painting laid on the glass again
  through the 45-degree transform (vbCitySoftDraw) 6.6 s of 20.7, every frame, because the ground's picture slides only while the
  party walks and a still map's picture has no margin: every frame of a drag was a 'still' whole paint. Then the planner 2.1 s (one
  job's plan a piece of 200 to 480 ms), the bands' men 2.1 s, the crowd 0.9, the tolls 0.6, the phone's board 0.7.
- TRAVEL: 0.9 frames a second with one frame of 5,583 ms: the phone's two cards planning their jobs at once for the day the walk had
  just turned (bohemia_phone_board.js post -> bleed -> read -> planOne -> fightsFor, 2.0 s of the walk's profile).
- STANDING: the planner 1.7 to 2.1 s of 6 s, the phone's board 0.6, the browser's own drawing ('(program)') 2.6 to 3.1 s.
- On the GPU path (the canvas drawn by a GPU process, as his iPhone's Safari does since iOS 15, s3.3): our own code is the cost: the
  bands' men 2.3 s of a 13 s drag, the board 1.2, the tolls 0.7, the planner, a hint timer 0.9 s standing, the collector 0.5.

| technique (section) | here, it costs | here, it buys | decision |
|---|---|---|---|
| Scroll-offset cache: move the picture, paint only the strip that comes in (1.6 Factorio FFF 333, 6.2) | one more glass-sized picture (11 MB on his phone, let go under a fight with the first); the strip painted by the same code under a clip | a drag frame paints a strip of 20 to 40 device px instead of 2.8 million px through the transform: the painting's cost under a drag 6.6 s -> 0.5 s | BUILT (__THE_GROUND_SCROLLS_UNDER_HIS_FINGER__) |
| A pinch lays the picture it has (1.1, 1.2 overzoom) | already built by PLUMBER 11 (THE PINCH MOVES THE PICTURE) | | kept |
| Tile pyramid in screen space per zoom (1.1, 7.1) | a tile cache per zoom (24 to 48 MB at pixel ratio 3), seams, a second paint path for every layer drawn into the ground | the same as the scroll cache under a drag; more on a pinch | NOT NOW: the scroll cache buys the drag at a fraction of the change; the pinch already lays its picture |
| Planner off the frame (5.2, 5.3): requestIdleCallback is ABSENT in Safari, so the planner's slices run on a timer whatever the glass does | the cards keep the last read (they already do, F28) a little longer | no 200 to 480 ms piece under his finger, a pinch or a walk | BUILT (__NO_PLANS_WHILE_THE_MAP_MOVES__); the worker for the roll is NEXT (SPEED ONE's caution: the page's engine carries state between rolls) |
| Never decide work on the frame (5.2 per-frame budget) | | the phone's board's once-a-second deal (90 ms at 4x) off the moving map | BUILT (__THE_BOARD_WAITS_WHILE_THE_MAP_MOVES__) |
| A read nobody needs now is never made at once | | the 5.6 s freeze of the walk | BUILT (__A_CARD_WITH_A_READ_NEVER_WAITS_FOR_THE_NEXT__) |
| Painter's order instead of a clip per man (2.4) | the depth is per pixel (a man half behind a tower): pre-cut foregrounds would be a new art path | the clip, save and restore per covered man | NEXT, measured first: SPEED ONE's cut is already a few rectangles |
| One draw a frame from input (5.2, 2.2) | | a drag drew at every pointer move | BUILT (mapHandDraw) |
| Zero allocation per frame (4) | | the collector's 0.2 to 0.5 s in 6 to 13 s | NEXT (the frame's object literals: MAP_DREW, CB_DREW, plates) |
| Ground at pixel ratio 2 (3.6, 7.9) | HIS FULL PIXELS (7/31): the look is cut | 2.25x fewer pixels | REFUSED: never cut the look (rule 664, rule 668(d)) |
| WebGL (1.3, 7.9) | a new renderer for every layer | draw calls by atlas | NOT NOW: the cost today is our JS, not the fill |
| OffscreenCanvas in a worker (2.6) | all draw state moved to the worker | the main thread's timers can no longer drop a frame | LATER: Safari 16.4+ only, 2D only |
| Canvas memory under 200 MB (3.1, 3.6) | | iOS 15 and 16 still draw | HELD: the gate's F1 reads every canvas alive (148 to 153 MB measured) |

## THE WEB RESEARCH: Map engine research: holding 60 fps on an iPhone (Safari, DPR 3)

Scope: a 2D isometric map in canvas 2D. Each frame it redraws a big pre-painted city picture through a 45-degree affine transform, plus a few hundred sprites with save/clip/restore per sprite. The whole ground repaints on every drag frame. The main thread also runs a route planner and UI timers.

How this was gathered: web search across docs, engineering blogs, WebKit/Chromium/Mozilla bug trackers and engine source. Direct page fetches were blocked in this session for caniuse.com, pqina.nl and lionpuro-com.pages.dev, so those claims come from search-engine excerpts of those pages. Every claim below names its source. **[inference]** marks my own reasoning, not a source. **[unverified]** marks a single-reporter or third-party claim.

## 0. The budget, in numbers (arithmetic, not a source)

- Glass: 390 x 844 CSS px x DPR 3 = 1170 x 2532 = **2,962,440 device px**. One full-glass RGBA buffer = **11.85 MB**.
- At DPR 2: 780 x 1688 = 1,316,640 px (5.27 MB). That is **2.25x fewer pixels to fill** per full repaint.
- 60 fps = 16.7 ms per frame. web.dev RAIL: the browser needs about 6 ms per frame, so **your JS gets about 10 ms** ("produce a frame in under 10 ms when animating or scrolling"). https://web.dev/articles/rail
- A 512 x 512 RGBA tile = 1 MB. Covering the glass at DPR 3 takes ceil(1170/512)+1 by ceil(2532/512)+1 = 4 x 6 = **24 tiles (24 MB)**. With a one-tile keep ring it is 6 x 8 = 48 tiles (48 MB) per zoom level. **[inference]**
- A single pre-painted city picture of 8192 x 8192 = 67 M px = **268 MB** decoded RGBA. That alone exceeds the old iOS canvas cap (224 to 384 MB) and the pre-2024 per-canvas area cap (16.7 M px). See section 3. **[inference]**

---

## 1. How shipped map engines and games hold 60 fps while panning and zooming

### 1.1 Raster tile pyramid + CSS-transform panning (Leaflet)
- **What:** The map is pre-rendered once per zoom level into fixed-size tiles (256 px by default). Tiles live in one parent "pane". Panning moves the pane with a CSS `translate3d`. Pinch and zoom animation run a CSS transition `scale` on the parent that holds all tiles, so the compositor moves one layer and nothing repaints. New tiles load at integer zoom steps.
- **Sources:**
  - Leaflet still zooms with "a CSS Transition on a parent containing all the tiles", composited as one layer: https://bugzilla.mozilla.org/show_bug.cgi?id=811893
  - GridLayer options. `keepBuffer` (default 2) keeps that many tile rows and columns around the view while panning before unloading. `updateWhenIdle` loads new tiles only when panning ends; its default was `Browser.mobile` in 2.0 alpha and changed later. `updateWhenZooming` refreshes tiles at each integer zoom during a pinch. `zoomSnap` snaps to an integer zoom after a pinch; 0 keeps fractional zoom. https://app.unpkg.com/leaflet@2.0.0-alpha.1/files/src/layer/tile/GridLayer.js , https://leafletjs.com/reference.html , https://leafletjs.com/examples/zoom-levels/
  - Leaflet 2.0 beta changelog: "Reduce tile flicker when zooming out, and load the tiles for the whole destination view during the zoom animation". https://unpkg.com/leaflet@2.0.0-beta.6/CHANGELOG.md
  - A 2013 report: CSS-scaling tiles to arbitrary pinch scales "locks up every mobile browser I've tested". This is why Leaflet snaps zoom. https://groups.google.com/g/leaflet-js/c/L4WRlqbvlzU
- **Costs:** Memory of about 1 MB per resident 512 px tile (0.25 MB per 256 px tile). Each zoom level is a separate render pass. Complexity: a tile cache, LRU eviction, and seams at tile edges.
- **Buys:** A drag frame costs **zero raster work**: the compositor moves an already-drawn texture. The main thread only does work when a tile is missing.

### 1.2 Overzoom: show the parent tile until the children arrive (Mapbox GL, MapLibre)
- **What:** When the ideal tiles for the current zoom are not ready, draw the already-loaded parent tile scaled up (blurry for a few frames) instead of a hole. Raster sources cross-fade parent to child.
- **Sources:**
  - Mapbox maps SDK: "When ... some of the ideal tiles that cover the screen are not yet loaded, parent tile could be used instead". A setting caps how far the parent may be overscaled, because raster tiles overscaled several times look bad. https://docs.mapbox.com/android/maps/api/latest/mapbox-maps-android/com.mapbox.maps.extension.style.sources/-custom-raster-source/max-overscale-factor-for-parent-tiles.html
  - GL JS PR #12063: a tile with no data is marked errored and "a map draws an overscaled parent tile if there is any". https://www.github.com/mapbox/mapbox-gl-js/pull/12063
  - GL JS issue #2826: request to load lower-zoom tiles so a fast zoom-out never shows unrendered areas; native SDKs already did it. https://github.com/mapbox/mapbox-gl-js/issues/2826
  - MapLibre's tile manager keeps cached tiles as "substitutes for pending loading tiles" and retains "tiles needed for fading between parents and children (for raster sources)". https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/src/tile/tile_manager.ts
  - Overzoom definition: raster tiles look blurry past their maximum zoom. https://docs.mapbox.com/help/glossary/overzoom/
  - Raster fade default 300 ms (style property `raster-fade-duration`; map-level `fadeDuration` default 300 does not control raster cross-fade). https://maplibre.org/maplibre-gl-js/docs/API/type-aliases/MapOptions/
- **Costs:** You must keep at least one coarser level resident (a quarter of the memory of the level below it). Logic to find the nearest loaded ancestor.
- **Buys:** No blank frames and no waiting on a render during a pinch. The pinch frame is one scaled blit of what you already have.

### 1.3 WebGL: geometry built in workers, drawn layer by layer, texture atlases (Mapbox GL JS / MapLibre)
- **What:** Tiles are fetched and parsed on Web Worker threads into "buckets" (vertex and index arrays). The main thread only uploads buffers and draws. The painter renders style layer by style layer (`Painter#renderPass` calls `drawXxx` per layer type). Glyphs are signed-distance-field bitmaps packed into one atlas texture, and icons come from a sprite sheet, so a whole label layer draws from one texture.
- **Sources:** Mapbox GL JS ARCHITECTURE.md (0.35): https://unpkg.com/mapbox-gl@0.35.1/ARCHITECTURE.md ; Mapbox performance guide: render cost scales with the number of sources, the number of layers and the vertices in them; merge layers and sources to cut render time. https://docs.mapbox.com/help/troubleshooting/mapbox-gl-js-performance/ ; origin story (2013 WebGL prototype, built to rotate and scale smoothly): https://www.mapbox.com/blog/10-years-of-mapbox-gl
- **Costs:** A WebGL renderer, a shader per primitive type, GPU memory per tile, texture uploads (see 2.7), and context-loss handling.
- **Buys:** Draw calls scale with **layers and atlases, not with sprite count**. Hundreds of sprites from one atlas = one draw call.

### 1.4 Canvas 2D map engines hit a ceiling (OpenLayers)
- OpenLayers maintainer: OL renders with Canvas 2D while Mapbox and Google use WebGL. Its rendering "already has all the known optimizations"; frame rate drops while tiles load; vector tiles are slow because each is a canvas. https://github.com/openlayers/openlayers/issues/7549
- OL developer on doing less work during interaction, and OffscreenCanvas in workers: https://www.w3.org/community/maps4html/2020/04/07/better-web-maps-with-new-browser-features
- **[unverified, background]** OL layers expose `updateWhileAnimating` / `updateWhileInteracting` (false by default), so vector layers do not re-render mid-gesture; they reuse the last frame transformed.
- **Lesson:** a canvas 2D map stays smooth only by NOT re-rasterizing during the gesture.

### 1.5 Google Maps
- 2010 Android vector engine: vector tiles stay sharp at any zoom, so the app no longer rounds to a fixed zoom and fetches new tiles. https://maps.googleblog.com/2010/12/under-hood-of-google-maps-50-for.html
- 2011 MapsGL (WebGL): "performance varies dramatically" across GPUs and OSes, so Google needed performance-dependent fallbacks. https://blog.chromium.org/2011/10/heading-in-right-direction-with-webgl.html
- The current JS vector map moved to WebGL 2 for "faster real-time rendering ... and reduced video memory consumption". https://mapsplatform.google.com/resources/blog/webgl-powered-maps-features-now-generally-available/
- Google's own support page admits vector maps on mobile web are "not as smooth as it could be" and that performance "differs greatly by browser"; it tells you to compare FPS against raster. https://developers.google.com/maps/documentation/javascript/webgl/support
- **Lesson:** even Google keeps raster as the safe path on mobile web.

### 1.6 Games: terrain cache, atlases, chunk batching
- **Factorio terrain cache (FFF #333, "Terrain scrolling"):** terrain is rendered once into an offscreen buffer and reused. Standing still, terrain copies to the view in **about 2 ms**; while moving, the old method re-rasterized "2 screens worth of pixels" and GPU time rose to **up to 5 ms**. The fix tracks the cache's offset so only the newly exposed strip is drawn; "pixels copied [are] proportional to how much the terrain scrolled". https://factorio.com/blog/post/fff-333
- **Factorio dynamic chunks (FFF #323):** zooming or changing tiles invalidates the buffer (a full redraw), but only in a fraction of frames. Chunks with animated water are flagged to redraw every frame; the rest reuse last frame's pixels. https://factorio.com/blog/post/fff-323
- **Factorio atlases (FFF #227, #264):** sprites from the same atlas batch into one GPU command; sprites outside an atlas cannot be batched, which means "thousands of draw calls where hundreds would do". https://direct.factorio.com/blog/post/fff-227 , https://factorio.com/blog/post/fff-264
- **Factorio per-sprite data (FFF #251):** batched sprites cost 144 bytes each; point sprites would cut that to 48 bytes, shelved because the CPU side was already fast enough. https://factorio.com/blog/post/fff-251
- **Unity Tilemap "Chunk mode" vs "Individual mode" (isometric):** Chunk mode batches the tilemap's sprites and draws them together (fewer draw calls), but nothing can sort between tiles. Individual mode sorts each tile against characters so they can walk behind obstacles, "with more overhead when rendering each Sprite individually". Pack tiles into one Sprite Atlas. https://docs.unity3d.com/Manual/tilemaps/work-with-tilemaps/isometric-tilemaps/renderer/tilemap-renderer-isometric-modes.html
- **MDN tilemaps:** pre-render the whole map to its own canvas, or split it into big sections (for example 10 x 10 tiles), bake each offscreen and draw it as one big tile; redraw only after scrolling a full tile. https://developer.mozilla.org/en-US/docs/Games/Techniques/Tilemaps
- **Battle Brothers world map:** no public render write-up found. Facts: all parties move in pauseable real time; at night party movement is "significantly slowed" (Dev Blog #17): https://battlebrothersgame.com/?p=822 . Most game code is Squirrel script for live iteration: https://battlebrothersgame.com/?p=102 . A player report of late-game world-map slowdown with one CPU core near 90% [unverified, single user]: https://battlebrothersgame.com/?p=21987 . A speed-up mod notes that at 32x world speed events fire later than they should, while 4x to 8x is fine: https://www.nexusmods.com/battlebrothers/mods/368 . That is the classic symptom of sim events checked once per render frame instead of once per sim tick (see 5.1). **[inference]**
- **Civilization VI on iPad and iPhone (Aspyr port):** reviewers report frame drops when the game state gets complex, slower turn processing on iPhone than iPad, and the iPad Pro not rendering at native resolution (a deliberate fill-rate cut). https://www.gamespace.com/reviews/ios-reviews/civilization-vi-review/ , https://appleinsider.com/articles/18/10/04/hands-on-civilization-vi-in-its-entirety-has-made-its-way-to-the-iphone , https://www.notebookcheck.net/Civilization-VI-now-available-for-iPads.273184.0.html
- **Pocket City / Pocket City 2:** no public engine or performance write-up found.

| Technique | Costs | Buys |
|---|---|---|
| Tile pyramid, translate tiles to pan | ~1 MB per 512 px tile; a render pass per zoom level | Pan frame = 0 raster work |
| CSS transform on the ground layer during the gesture | a composited layer (GPU memory); re-rasterize at gesture end | Compositor moves pixels; main thread free |
| Overzoom parent tile | keep the coarser level resident (+33% total for a full pyramid) | No holes and no waiting during a pinch |
| Scroll-offset cache (Factorio) | one offscreen buffer bigger than the screen | Draw only the exposed strip; ~2 ms vs ~5 ms in Factorio |
| Atlas + batching (WebGL) | a WebGL path, atlas packing | Draw calls scale with atlases, not sprites |

---

## 2. Canvas 2D performance rules on mobile

### 2.1 Pre-render, and size the offscreen buffer snugly
- web.dev (Boris Smus): if you redraw similar primitives every frame, "pre-rendering large parts of the scene" gives large gains, but the temporary canvas must "fit snugly around the image" because copying one large canvas eats the gain. https://web.dev/articles/canvas-performance
- MDN: move repeated drawing to an offscreen canvas. https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- Konva: caching a complex static shape gave about **4x** drawing speed in its demo. Cache only stable nodes, and only after measuring. https://konvajs.org/docs/performance/Shape_Caching.html

### 2.2 Integer coordinates; avoid per-frame resampling
- MDN: avoid floating-point coordinates; sub-pixel positions force extra anti-aliasing work; round `drawImage` coordinates with `Math.floor()`. https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas (older mirror: https://reference.codeproject.com/dom/Canvas_API/Tutorial/Optimizing_canvas)
- Scaling inside `drawImage` or through the context transform rescales the image on every draw; the proposed fix is to cache the scaled image (Firefox bug, mechanism plausible for WebKit, unconfirmed). https://bugzilla.mozilla.org/show_bug.cgi?id=523298
- No source found that benchmarks affine/rotated `drawImage` against translate-only blits on WebKit. **[inference]** Redrawing the whole city through a 45-degree affine every frame makes the rasterizer resample (bilinear) about 3 M device pixels per frame. Pre-projecting the ground into screen-space iso tiles once per zoom level turns the per-frame work into translate-only, integer-aligned copies at 1:1 scale, where no filtering is needed. Measure both on the phone.

### 2.3 imageSmoothing
- MDN: `imageSmoothingEnabled` controls whether scaled images are smoothed (default true); false means nearest-neighbour when rescaling in `drawImage`. https://developer.mozilla.org/en/docs/Web/API/CanvasRenderingContext2D/imageSmoothingEnabled
- Speed evidence is anecdotal and mixed: a reporter says disabling smoothing "helps a ton" because linear filtering is slow on the CPU; a later commenter saw no gain. https://bugzilla.mozilla.org/show_bug.cgi?id=1602299
- **Rule [inference]:** at a 1:1 integer blit the flag does not matter. It matters only if you scale per frame, which you should stop doing.

### 2.4 save()/restore()/clip() per sprite
- `save`/`restore` push and pop the entire context state. The only way to reset a clip is `restore` or resizing the canvas, which costs a lot with many nested clips. Saving whole state forces resetting fonts and fill styles, which are themselves slow to set (Justin Novosad, Chrome canvas lead). https://lists.w3.org/Archives/Public/public-whatwg-archive/2013Aug/0146.html
- Microsoft's Set/Reset Clip explainer exists because performance-sensitive apps pay for save/restore pairs just to manage clips. https://www.Github.com/hpsin/MSEdgeExplainers/blob/main/Canvas/SetAndResetClip.md
- WebKit bug 61560: clip combined with stroke caused a continuing slowdown that went away when wrapped in save/restore (closed invalid). https://bugs.webkit.org/show_bug.cgi?id=61560
- web.dev: changing context state has its own overhead; batch by state. https://web.dev/articles/canvas-performance
- AG Grid moved save/restore out of the per-item loop to once per batch (part of a change that reached 65.7 ms for 100,000 points). https://www.ag-grid.com/blog/optimising-html5-canvas-rendering-best-practices-and-techniques/
- No mobile per-call number found. **[inference]** For iso occlusion, replace per-sprite clip with painter's order: sort sprites and building "front" slices by screen y (iso depth) and draw them in that order, or pre-cut each building's foreground into its own sprite drawn after the people. That is what Unity's Individual mode does (1.6). Zero clips and zero save/restore per sprite.

### 2.5 Layer the canvases: static ground vs moving sprites vs UI
- MDN (and its translations): split into stacked canvases (background mostly static, game layer every frame, UI only on input) so each redraws only when it changes. https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- web.dev: render the background every Nth frame or once. https://web.dev/articles/canvas-performance
- Konva: each layer adds overhead, so keep few layers; set `listening: false` on non-interactive layers to skip the hit canvas. https://konvajs.org/docs/performance/Layer_Management.html , https://konvajs.org/docs/performance/Listening_False.html
- Excalidraw splits painting into a static-scene canvas and an interactive canvas (selection and handles), throttled to animation frames [secondary source]. https://pyshine.com/Excalidraw-Virtual-Whiteboard-Source-Tour/
- **CSS transform to pan a layer:** only `transform` and `opacity` can be animated by the compositor alone; each promoted layer costs memory and a GPU texture upload, and on low-memory devices a layer can cost more than it saves. Use `will-change: transform` on the ground layer only. https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count
- **Costs:** one extra full-glass backing store per layer (11.85 MB each at DPR 3). **Buys:** the sprite layer redraws a few hundred small images; the ground layer is not touched mid-drag.

### 2.6 OffscreenCanvas + Worker
- web.dev: `transferControlToOffscreen()`, post it to a worker, draw there; the worker animation keeps running smoothly while the main thread is jammed. It does not make each draw faster; it frees the main thread and uses another core. https://web.dev/articles/offscreen-canvas
- MDN: `transferControlToOffscreen` widely available since March 2023. https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/transferControlToOffscreen
- **Safari specifics:** Safari 16.4 shipped 2D-only OffscreenCanvas ("Added support for 2D-only OffscreenCanvas"; WebGL in a worker returned null). https://bugs.webkit.org/show_bug.cgi?id=253431 . WebGL OffscreenCanvas arrived with Safari 17 and requires iOS 17. https://bugs.webkit.org/show_bug.cgi?id=263010 , umbrella https://bugs.webkit.org/show_bug.cgi?id=183720 . A flicker bug with OffscreenCanvas reproduced in Safari 17 on macOS and iOS. https://bugs.webkit.org/show_bug.cgi?id=269704
- **Costs:** all draw state must live in the worker; input and positions cross via `postMessage` (use transferable typed arrays). **Buys:** the route planner, timers and GC on the main thread can no longer drop a map frame.

### 2.7 createImageBitmap and image decode off the main thread
- Chrome team: decoding is CPU-heavy and causes jank; `createImageBitmap()` is the alternative, but called on the main thread it still decodes there. https://developer.chrome.com/blog/createimagebitmap-in-chrome-50
- Web Performance Calendar 2025: no universal way keeps `drawImage()` decode off the main thread, but fetch + `createImageBitmap` inside a worker, then transfer the bitmap, kept the main thread free in Firefox, Chrome **and Safari**. https://calendar.perfplanet.com/2025/non-blocking-image-canvas/
- Sync decode still happens in canvas `drawImage()` and `createPattern()` on first use. https://gist.github.com/addyosmani/ffa9706d8d354e5354a33ac9f17e9689
- WebKit bug 241402: decoded image data not reused by canvas; decoding and drawing each take a long task; a ~120 MB decode was shipped to the GPU process for a 2400 x 1400 draw. https://bugs.webkit.org/show_bug.cgi?id=241402
- WebGL texture uploads are main-thread too: MDN recommends `texStorage` + `texSubImage` in WebGL 2 to avoid stalls. https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices . Background-load pattern: https://webglfundamentals.org/webgl/lessons/webgl-qna-how-to-load-images-in-the-background-with-no-jank.html . On an iPhone 12 Pro (iOS 15.4 beta) a video texImage2D took ~40 to 60 ms per frame until fixed in the RC (video-specific regression). https://bugs.webkit.org/show_bug.cgi?id=236699
- **Rule:** decode every map tile and sprite sheet as an `ImageBitmap` in a worker at load, never let the first `drawImage` of a fresh `<img>` happen mid-drag.

### 2.8 Never read back from a GPU canvas
- `getImageData`, `toDataURL`, `toBlob` on an accelerated canvas are synchronous GPU readbacks and stall the pipeline. Chrome disabled acceleration after the first readback; `willReadFrequently: true` asks for a CPU canvas up front. https://groups.google.com/a/chromium.org/g/graphics-dev/c/Q_29VVa-Vfc
- Mozilla: each readback waits for all canvas work queued before it in the GPU process and blocks the content main thread. https://bugzilla.mozilla.org/show_bug.cgi?id=2096586 , https://bugzilla.mozilla.org/show_bug.cgi?id=2098754 . A search excerpt of a recent Mozilla bug reports that using the accelerated path less cut one test from **~127 ms to 30 ms** but regressed MotionMark [unverified; the bug id for these two numbers was not confirmed].
- WebKit turns off 2D acceleration when `willReadFrequently` is set, and its maintainers asked sites that read back repeatedly to set it at context creation (from search excerpts of WebKit bugs 235196 / 271046; exact bug not confirmed). The attribute is Baseline since 2024-09-16. https://bugs.webkit.org/show_bug.cgi?id=235196 , https://bugs.webkit.org/show_bug.cgi?id=271046 , https://web-platform-dx.github.io/web-features-explorer/features/canvas-2d-willreadfrequently
- **Rule:** for tap hit-testing use math (iso inverse transform plus a per-building polygon) or a small separate `willReadFrequently` hit canvas, never `getImageData` on the visible ground.

### 2.9 Many small drawImage calls on Safari
- WebKit bug 181244: many 8 x 8 sprite `drawImage` calls took Safari 11 about **350 ms vs Chrome 65 ms**; re-tested on an M1 Pro with Safari 16.5: **under 2 ms** (Chrome 113 under 20 ms), closed fixed. Old Safari is the risk, modern Safari is fast at many small blits. https://bugs.webkit.org/show_bug.cgi?id=181244
- Construct (2014 to 2016): iOS canvas 2D was slow at tiled backgrounds; WebGL from iOS 8 on brought most example games to 60 fps on low-end iOS devices. https://www.construct.net/en/blogs/construct-official-blog-1/webgl-arrives-ios-827 , https://construct.net/en/blogs/construct-official-blog-1/html5-game-performance-ios-831

---

## 3. iPhone Safari (WebKit) limits

### 3.1 Total canvas memory cap ("Total canvas memory use exceeds the maximum limit")
- Appeared in Safari 12 on iOS as a 256 MB cap (regression; iOS 11 was fine). https://bugs.webkit.org/show_bug.cgi?id=190280
- Reported values: **224 MB** (iOS 12, https://developer.apple.com/forums/thread/112218), **384 MB** on iOS 15 per pqina (https://pqina.nl/blog/total-canvas-memory-use-exceeds-the-maximum-limit/), 576 MB on one iPad with iOS 12.1 [unverified]. A forum post says WebKit allowed 448 MB before dropping to 224 MB [unverified].
- **When exceeded:** `getContext('2d')` returns **null** (code that does not null-check throws), or the canvas silently does not draw. On iOS 15 beta it persisted until Safari restarted. https://developer.apple.com/forums/thread/687866
- **Cause in practice:** canvases without strong references were not garbage-collected promptly, so their backing stores kept counting. Workaround: set `canvas.width = canvas.height = 0` before dropping the reference. https://bugs.webkit.org/show_bug.cgi?id=195325
- **Removed in June 2023:** WebKit dropped the canvas-specific cap so canvases fall under the same per-page limits as everything else, accepting that more pages may crash (jetsam) instead of breaking. https://lists.webkit.org/pipermail/webkit-changes/2023-June/288365.html . **[inference]** This likely shipped in Safari 17 (iOS 17); iOS 15 and 16 devices still have the 224 to 384 MB cap.

### 3.2 Maximum canvas size
- Per-canvas area cap **16,777,216 px** (4096 x 4096) on iOS since 2015 ("Canvas area exceeds the maximum limit (width * height > 16777216)"). Going over by even a few pixels and the canvas renders nothing; it triggers even if you only use part of the canvas. https://bugs.webkit.org/show_bug.cgi?id=145998 , https://bugs.webkit.org/show_bug.cgi?id=141886 , https://pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/
- **Raised to 8192 x 8192 (67,108,864 px)** by commit d1f63c06 (2024-03-15, bug 271002), reasoning that iOS devices have more memory and the jetsam limit was raised. https://bugs.webkit.org/show_bug.cgi?id=271002 , https://lists.webkit.org/pipermail/webkit-changes/2024-March/299190.html . A blogger measured the 8192 x 8192 limit on iOS 18. https://lionpuro-com.pages.dev/posts/canvas-is-finally-usable-on-safari
- `getImageData` has its own 4096 x 4096 limit on Safari 15. https://bugs.webkit.org/show_bug.cgi?id=230855
- **Rule:** never allocate one canvas for the whole city. Tiles of 512 or 1024 px stay far below every cap on every iOS version.

### 3.3 Is Safari canvas 2D GPU accelerated?
- 2D canvas is IOSurface-backed and, since about iOS 15, drawn in the **GPU process** ("GPU Process: Canvas Rendering" turned on by default, bug 223772; enabled by default in iOS 15 betas, with early crashes and slowness). https://bugs.webkit.org/show_bug.cgi?id=223772 , https://developer.apple.com/forums/thread/689071
- 2025: uploading a 2D canvas into WebGL still round-trips through the web process and the CPU; a WebKit dev said the path "could certainly be improved". https://bugs.webkit.org/show_bug.cgi?id=294602
- **Consequence [inference]:** drawing commands are recorded and sent to the GPU process, so draw-call count and readbacks cost cross-process trips; fill is done by the GPU. Fewer, bigger, translate-only blits suit this model.

### 3.4 Image decode memory
- A decoded image costs width x height x 4 bytes regardless of the file size. Old iOS per-image decode caps (3 MP or 5 MP for PNG/GIF/TIFF depending on RAM; JPEG subsampled up to 32 MP) are from the iPhone 5 era [unverified, community post]. https://discussions.apple.com/thread/4975106
- WebKit may keep a larger decode than needed and ship it to the GPU process (bug 241402 above).

### 3.5 Whole-tab memory (jetsam)
- WebContent processes on iPhone have a "soft" limit of about **1.5 GB**; above it, under memory pressure, jetsam kills the tab ("A problem repeatedly occurred"). Not reproducible every time because it depends on system pressure. https://bugs.webkit.org/show_bug.cgi?id=256703 , https://lists.webkit.org/pipermail/webkit-unassigned/2023-June/1109621.html
- A developer saw an `ActiveHard` **2048 MB** kill on an iPhone 17 Pro (12 GB RAM); the increased-memory entitlement does not apply to WebContent. https://developer.apple.com/forums/thread/823061 . A report of 3 GB falling to 1.5 GB after days (closed invalid). https://bugs.webkit.org/show_bug.cgi?id=277848

### 3.6 How a game should budget **[inference from 3.1 to 3.5]**
- Canvases + decoded bitmaps: aim **under ~200 MB total** so iOS 15/16 (224 MB cap) still works, and stay far under the ~1.5 GB tab soft limit on newer phones.
- Example at DPR 3: 3 glass-size layers (ground, sprites, UI) = 36 MB; a 48-tile ring of 512 px ground tiles at the current zoom = 48 MB; the parent level = 12 MB; sprite atlases 16 to 32 MB. Total about 120 MB.
- Zero every canvas you discard (`width = height = 0`). Null-check every `getContext`. Cap DPR at 2 for the ground layer if fill is the bottleneck (2.25x fewer pixels); three.js forums report ~40 fps on iOS at full DPR for a simple scene, and the three.js manual caps total pixel count. https://discourse.threejs.org/t/low-fps-on-ios-mobile-with-pixel-ration-set-as-window-devicepixelratio/4963 , https://threejs.org/manual/en/responsive

### 3.7 requestAnimationFrame throttling on iPhone
- **Low Power Mode caps rAF at 30 fps** on purpose (iOS 14+; an Apple engineer: "the 30fps limit is intended"). https://bugs.webkit.org/show_bug.cgi?id=215745 . CSS and WAAPI animations are capped at 30 too. https://motion.dev/blog/when-browsers-throttle-requestanimationframe
- **Cross-origin iframes** get rAF throttled to 30 fps until the user interacts with that frame (WebKit r215070, 2017). https://trac.webkit.org/r215070 , https://bugs.webkit.org/show_bug.cgi?id=170534 . Touch gestures (swipe, drag, zoom) reportedly do not lift it, only a click or tap. https://bugs.webkit.org/show_bug.cgi?id=213344 . This bites any build embedded in a cross-origin iframe (a preview host, itch.io-style embed). **[inference]**
- **ProMotion 120 Hz:** Safari's "Prefer Page Rendering Updates near 60fps" feature flag is on by default and holds all page rendering, including rAF, near 60 fps on 120 Hz iPhones and iPads. Users can turn it off in Settings > Apps > Safari > Advanced > Feature Flags. It does not reach home-screen web apps or WKWebView apps. https://www.macrumors.com/how-to/enable-smoother-120hz-browsing-in-safari/ , https://bugs.webkit.org/show_bug.cgi?id=173434 , https://bugs.webkit.org/show_bug.cgi?id=272226
- **Rule:** drive everything from the rAF timestamp delta; never assume 16.7 ms. Expect 30 (Low Power Mode), 60 (default) or 120 (flag off).

---

## 4. Garbage collection and pooling

- **Churn causes the pauses:** frequent create/free ("memory churn") makes the collector run; pooling flattens the "sawtooth" heap graph. One pool per high-churn type; pools trade slower startup for steady frames. https://web.dev/articles/speed-static-mem-pools
- **The Oz game case study:** once per second the GC collected **10 MB** of garbage and the pauses lined up exactly with the jank. Advice: apps at high frame rates should strive for **zero allocations per frame**. https://web.dev/articles/performance-mystery
- **JavaScriptCore:** Riptide (2017) is a concurrent collector that runs most marking off the main thread, cutting worst-case pauses (5x better on JetStream splay-latency); it still stops the world for stack scanning and DOM constraint solving, and a collection can take 10 ms or more. https://webkit.org/blog/7122/ . JSC's GC is non-compacting, generational and mostly concurrent. https://webkit.org/blog/12967/understanding-gc-in-jsc-from-scratch/
- **PixiJS:** pool sprites and particles; GPU textures are not reclaimed by the JS GC, so destroy them explicitly and spread big cleanups over frames ("destroy 5 per frame"). https://pixijs.com/8.x/guides/concepts/garbage-collection . Pre-reserve pool size (`@pixi-essentials/object-pool` `reserve`). https://npmjs.com/package/%40pixi-essentials%2Fobject-pool
- **Phaser:** `Group` is the built-in pool: `createMultiple` pre-creates, `getFirstDead()` / `get()` reuses inactive members, `killAndHide` returns them; destroying objects "triggers the garbage collector, which can cause CPU spikes". https://docs.phaser.io/phaser/concepts/gameobjects/group , https://phaser.io/news/2016/03/custom-pool-class-tutorial
- A pool that keeps growing and shrinking brings the GC spikes back. https://www.html5gamedevs.com/topic/42836-javascript-gc-or-pooling/
- **Hot-path rules for the map [inference]:** no object or array literals, closures, `.map/.filter`, string building, `{x,y}` returns or spread inside the frame loop. Keep positions in preallocated `Float32Array`s (struct-of-arrays). Reuse one sort index array. Never create Path2D, gradients or ImageData per frame. Profile with Safari Web Inspector's Timelines (JavaScript Allocations, GC events).

---

## 5. Decouple the simulation clock from drawing; time-slice background work

### 5.1 Fixed timestep with interpolation
- Glenn Fiedler, "Fix Your Timestep!": accumulate real elapsed time, step the simulation in fixed `dt` increments while the accumulator holds enough time, then render by blending previous and current state with `alpha = accumulator / dt`. https://gafferongames.com/post/fix_your_timestep/
- Clamp the frame time (0.25 s is the common cap) to avoid the "spiral of death" where catch-up updates make the next frame later. https://www.gamedev.net/blogs/entry/2262574-thoughts-on-fix-your-timestep-and-the-spiral-of-death , https://codeincomplete.com/articles/javascript-game-foundations-the-game-loop
- Variant: keep two full copies of the state for easy interpolation (Jakub Tomsu). https://jakubtomsu.github.io/posts/input_in_fixed_timestep
- MDN "Anatomy of a video game": rAF callbacks are requests for a frame slot; move infrequent work out of the main loop. https://developer.mozilla.org/en-US/docs/Games/Anatomy
- **For a Battle Brothers-style map [inference]:** parties move on the game clock (real time with pause; slower at night, https://battlebrothersgame.com/?p=822). Step the world at a low fixed rate (for example 10 to 20 Hz), check events once per tick, and interpolate party markers for drawing. At 4x or 8x game speed run several ticks per frame, capped, so events never fire late the way the 32x mod reports (https://www.nexusmods.com/battlebrothers/mods/368).

### 5.2 What Safari does and does not have for scheduling (checked December 2026)
- **requestIdleCallback: NOT in stable Safari.** web-features: Safari and iOS Safari unsupported, Baseline "blocked since January 2020 by Safari". https://web-platform-dx.github.io/web-features-explorer/features/requestidlecallback . MDN: limited availability, not Baseline. https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback . WebKit has it in Safari Technology Preview (enabled in STP 178; it was reported "often failing to fire", firing after a minute in 2024), and STP 255 to 257 (as late as November 2026) were still fixing its idle-period scheduling. https://bugs.webkit.org/show_bug.cgi?id=164193 , https://bugs.webkit.org/show_bug.cgi?id=268152 , https://webkit.org/blog/18602/release-notes-for-safari-technology-preview-256/ , https://webkit.org/blog/18652/release-notes-for-safari-technology-preview-257/ . No Safari 26.x release note announcing it was found. **Treat as absent; feature-detect.**
- **scheduler.postTask: NOT in Safari** (caniuse: unsupported through Safari 27.1 desktop and iOS; Chrome 94+, Firefox 142+). https://caniuse.com/mdn-api_scheduler_posttask , https://developer.mozilla.org/en-US/docs/Web/API/Prioritized_Task_Scheduling_API
- **scheduler.yield(): NOT in Safari** (Chrome 129, Firefox 142). https://developer.chrome.com/blog/use-scheduler-yield , https://caniuse.com/mdn-api_scheduler_yield
- **navigator.scheduling.isInputPending(): Chromium only** (Chrome 87+; Safari unsupported through 27.2). https://developer.chrome.com/docs/capabilities/web-apis/isinputpending , https://caniuse.com/mdn-api_scheduling_isinputpending
- **MessageChannel yielding works everywhere.** React's scheduler posts to a `MessageChannel` to avoid `setTimeout`'s 4 ms clamp and works in **5 ms slices** (`frameYieldMs = 5`) before giving the thread back. https://lukonik.github.io/react-scheduler-explained/learn/source-code/schedulePerformWorkUntilDeadline . The HTML spec clamps `setTimeout` to 4 ms only after 5 levels of nesting, which is exactly what a self-rescheduling loop does. https://nolanlawson.com/2025/08/31/why-do-browsers-throttle-javascript-timers/
- Safari quirk: a 0 ms `setTimeout` after a click can run before the pending paint (WebKit bug 319911, per a third-party guide) [unverified]. https://corewebvitals.io/pagespeed/yield-to-main-thread
- web.dev: break long tasks; a `setTimeout` continuation goes to the back of the queue. https://web.dev/articles/optimize-long-tasks
- **Per-frame budget pattern [inference]:** inside the rAF callback, draw first, then run queued background work while `performance.now() - frameStart < ~4 ms`; leftover work continues next frame. Do not depend on idle callbacks.

### 5.3 Move the route planner off the main thread entirely
- Construct's RTS devlog: A* pathfinding is "asynchronous ... dispatched to other web workers", one worker per CPU core; the runtime and the game server each run in their own worker. https://www.construct.net/en/blogs/ashleys-blog-2/rts-devlog-extreme-pathfinding-1608 , https://www.construct.net/en/blogs/ashleys-blog-2/rts-devlog-optimizing-1604
- EasyStar.js: async A* that spreads the search over repeated `calculate()` calls with an iteration budget (time-slicing on the main thread). https://github.com/prettymuchbryce/easystarjs
- web.dev: workers reduce main-thread contention; they share no variables, so state moves by message. https://web.dev/articles/off-main-thread
- **Pattern [inference]:** one worker owns the road graph (sent once as typed arrays); requests carry an id so stale answers get dropped; the answer is a `Float32Array` of waypoints transferred back with zero copy.

---

## 6. Redraw only what changed; draw nothing off the glass

### 6.1 Dirty rectangles
- web.dev: if only incremental differences exist between frames, draw only the difference; save and clear the previous bounding box of each moved object. https://web.dev/articles/canvas-performance
- A 2020s write-up of a canvas `DirtyTracker`: up to **97% fewer draws** with 5 of 2,000 objects moving; above **~5% of objects moving it falls back to a full redraw** because merging rectangles costs more than it saves; a fixed 2,000 px^2 merge-waste budget cut clip regions 40% [author's own benchmarks]. Pitfall: moved objects leave "ghosts" unless their old rect is also dirtied. https://javascript.plainenglish.io/no-need-to-wipe-the-whole-table-dirty-rectangle-rendering-in-canvas-2d-50de001bf7b1
- rxi "Cached software rendering": hash the draw commands per screen cell, compare with last frame, redraw only changed cells; app code still "redraws everything". https://rxi.github.io/cached_software_rendering.html
- **Fit for this map [inference]:** dirty rects suit the static ground on idle frames (a few people walking: only their rects). During a drag everything moves, so the answer there is the scroll-offset cache (Factorio, 1.6) or a CSS-translated ground layer, not dirty rects.

### 6.2 Scroll-offset cache (the dirty-rect idea applied to panning)
- Factorio FFF #333: keep the cached terrain, shift it by the scroll offset, rasterize only the newly exposed strip; cost proportional to scroll distance. ~2 ms still vs up to ~5 ms when the old method re-rendered while moving. https://factorio.com/blog/post/fff-333
- MDN tilemaps: with a pre-rendered map, only redraw after scrolling a full tile. https://developer.mozilla.org/en-US/docs/Games/Techniques/Tilemaps

### 6.3 Culling
- PixiJS CullerPlugin: skips containers whose bounds do not intersect the screen; opt-in per container (`cullable`), with `cullArea` to replace the bounds test. PixiJS warns culling costs CPU, so it helps GPU-bound apps and can hurt CPU-bound ones; often better done at the application level. https://pixijs.com/8.x/guides/components/application/culler-plugin , https://pixijs.com/8.x/guides/concepts/performance-tips
- Mapbox: vector tiles let GL JS load only the features visible on the map. https://docs.mapbox.com/help/troubleshooting/mapbox-gl-js-performance/
- gamedev.net: split the map into 10 x 10 or 20 x 20 chunks and draw only the chunks around the view; for zoomed-out views pre-render each chunk smaller. https://gamedev.net/forums/topic/641734-drawing-large-tile-maps/5052839/
- **[inference]** Cull in iso space cheaply: bucket sprites into a coarse grid of map cells (for example one bucket per 8 x 8 houses); each frame compute which buckets intersect the inverse-projected screen rectangle plus a margin, and touch only those sprites. The cost becomes proportional to what is on the glass, not to the city.

### 6.4 Batch and group by state
- PixiJS v8: group same-type objects and same blend modes (an alternating Sprite/Graphics list costs 4 draw calls vs 2 grouped); `cacheAsTexture` turns static containers into one texture; the v8 ParticleContainer is over 3x faster than v7's by sharing one sprite-sheet texture. https://pixijs.com/8.x/guides/concepts/performance-tips , https://pixijs.com/blog/particlecontainer-v8
- Factorio: one atlas = one batch (1.6).

---

## 7. What this means for our map (one ordered plan) **[inference, built from sections 1 to 6]**

1. **Stop the per-frame affine redraw of the whole city.** Pre-project the ground into screen-space iso tiles (512 x 512 device px) per zoom level, decoded as `ImageBitmap`s in a worker. A frame then blits about 24 tiles at integer offsets with no transform. Expected: ground cost drops from a full-glass resample every frame to about 24 translate-only copies.
2. **During a drag, do not rasterize the ground at all.** Either move the ground canvas with a CSS `translate3d` (with a one-tile margin, as Leaflet does) and re-blit on settle or when the margin runs out, or keep a bigger-than-glass ground cache and draw only the exposed strip each frame (Factorio).
3. **Pinch = scale what you have, then refine.** CSS-scale the ground layer (or scale the cached tiles) during the gesture; when the gesture settles, render the new zoom's tiles; draw the parent level until children are ready (overzoom). Snap to a small set of zoom levels.
4. **Sprites on their own layer, painter's order, no clip.** Sort by iso depth; draw pre-cut building foregrounds after the people; zero save/clip/restore per sprite; integer coordinates; one or two atlases. Cull via grid buckets.
5. **Memory:** no canvas above 4096 x 4096 (old iOS) and none above 8192 x 8192 (current); total canvases + bitmaps under ~200 MB; zero discarded canvases; null-check `getContext`.
6. **Main thread:** route planner in a worker; any main-thread background work in under 4 ms slices after drawing; no `requestIdleCallback`, `postTask`, `scheduler.yield` or `isInputPending` without a fallback.
7. **Clock:** fixed-step world (10 to 20 Hz), parties interpolated for drawing, frame delta from the rAF timestamp (30, 60 or 120 Hz all possible), frame time clamped at 0.25 s.
8. **GC:** zero allocations in the frame loop; pooled sprites and markers; typed arrays for positions.
9. **If fill is still the limit:** render the ground layer at DPR 2 (2.25x fewer pixels) and keep text and UI at DPR 3; or move ground and sprites to WebGL (one draw call per atlas), which is what every fast map engine (Mapbox, MapLibre, Google vector) did.
10. **Measure on the device:** Safari Web Inspector Timelines on the iPhone over USB (frames, JS, GC), in normal mode and in Low Power Mode (30 fps cap).

## Source count

Distinct URLs cited above: about 140 (counted by script), across WebKit Bugzilla and webkit-changes (20+), web.dev and MDN (12+), Chrome and Mozilla trackers (6+), Leaflet, Mapbox, MapLibre, OpenLayers and Google Maps docs and source (15+), Factorio FFF (6), Unity, PixiJS, Phaser and Konva docs (10+), Construct, Gaffer on Games and game-dev blogs (10+).
