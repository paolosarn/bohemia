# SOUNDS SIX -- NOW PLAYING: EVERY SONG ITS NAME, AND A HEART ON THE ONES HE LOVES (12/6/26)

BUILD 12/6zf - NOW PLAYING. VAMILY rule 532 (a)(b)(c), with 495, 512, 480(c), 499(h). Lane SOUNDS SIX (sounds-six-01gkdyus),
the strip built in UI NINE's phone file on main (one marked block, __NOW_PLAYING__), the songs' side in SOUNDS' own module.

## 1. HIS WORDS (12/6, on the map, a fresh game, about 07:45 UTC)
'at the top of the phone screen, at least when I'm on the map, at the very top there's nothing right now; maybe it's just the
name of the song, and it scrolls left and right... you're making these songs and some of these are really good, this one sounds
like one of the first songs I made doing this whole Bohemia stuff, it's giving a twilight morning, and I really like that'.
Ask rows 939 (UI) and 940 (SOUNDS) in records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md.

## 2. MEASURED BEFORE (main be906b9d2, then c90282e90, BUILD 12/6z)
- The phone's first line on the map (#bohphone .stat) is empty by design (EYES rule 262(a): 'on the map the status line says
  nothing'; UI FIVE took the day and the hour off it, rule 487).
- 178 songs the music can name (MUS.lib(): 14 faction songs of his engine, their 14 SONG 2s, 150 more): 23 were named only by
  their faction or 'SONG 2' (5 already carried s1n/s2n: RED LEDGER, DIVIDEND DAY, DANCE ON THE RUBBLE, THE LONG SALUTE, SAINTS
  OF THE DUST); 11 more stand behind a 'MENU' or faction prefix and a long dash ('MENU — PURPLE DAWN').
- THE PLAY LOG: none with a clock. SONGTURN kept 'last' (an order number per song, no time) and 'order' (this session only), both
  on his phone; nothing leaves the phone but his VOTE save. So the song playing at 07:45-07:50 UTC cannot be found. Said out
  loud, no guess planted: a heart is his, never ours. What was learned instead: in a fresh game the first song on the map is
  his origin's own song (the at-home song of rule 237(b), e.g. A NEW CREW plays WHAT THE APPRENTICE BUILDS), but by 07:45 he
  had been playing that game a long while (rows 918 to 938: fights, followers, stock, a perk), so it was any of the road's 31 or
  a part of town's song.

## 3. BUILT
- engine/bohemia_now_playing.js (window.BOH_NOW_PLAYING, by one script tag in the alpha's head; the demo re-cut): nameOf(key)
  (songs.json's names, else the engine's s1n/s2n, else the lib's name with a MENU or faction prefix cut), now() (the song the
  transport plays, or null with the music off), love(key) (a heart, or a second time takes it back: 'bohemia.songs.loved.v1'
  on the phone, and a YES in the VOTE tab's own memory 'bohemia.vote.verdicts.v1' as song-heart-<key dashed>, kind song, lane
  sounds, title '♥ NAME', heart:true, key; taking it back deletes only an entry with heart:true), turnsOf(key) for the
  rotation, lovedAll(). songs.json is asked for after the first play (bohemiaAfterFirstPlay, rule 512).
- records/target/bb/songs.json (draft:true): 23 real names for the songs that had none; loved_turns 2; loved [] (hearts filed
  in the registry, folded by tools/bohemia_sounds_hearts.py; --check says when it is behind).
- engine/bohemia_every_song_in_turn.js (SONGTURN, inlined by its own patch tool):
  THE ORDER IS WHEN EACH SONG IS DUE: a song chosen this session is due a round after (the pool's weights summed), a loved one
  loved_turns times sooner; a song not chosen this session is due now in the order heard longest ago. With every weight 1 this
  is exactly the old order (EVERY SONG IN TURN 24/0 unchanged). MEASURED on the way: counting a loved song as half a turn, or
  as a share of the turns, bunched its two plays at the round's seam (gaps 2 and 31 songs); the due order spreads them (gaps
  16 to 17 in 96 songs, offline and in the page). A song started by another hand (the part of town, a fight) has had its turn.
  THE PLAY LOG: every song started, with the clock and the screen (BOH_PHONE_RECT().screen), 'bohemia.songs.heard.v1', the last
  300; SONGTURN.heardAt(ms) answers the song of a moment.
- slices/bohemia_phone.js __NOW_PLAYING__ (UI's file, one block): a button .np in .stat (a heart, then the name in a masked
  window); shown only on the map's home face (nowPaint(face === 'home' && scr === 'map')), hidden in a fight; the name in
  BohemiaROM 6.5 px, a faint red and teal bleed and a warm glow (analog horror at the source: a worn LCD on a cheap stereo); a
  long name steps one letter every eighth of the 120 beat across the middle 68% of a pass, held at each end, then back (one CSS
  transform, steps(n): a frame pays nothing; REDUCED MOTION: no scroll); painted only when the song, the heart or the room
  changes. A tap: love(), the heart lit twice on the beat, the phone's own open sound; the heart paints apart, so a tap never
  restarts the scroll.

## 4. CHECKED
- Gate NOW PLAYING 15/0 (new, in the suite after EVERY SONG IN TURN): N1 files, N2 178 songs 0 without a real name, N3 on the real
  demo's map the strip shows the transport's song in the screen's top 12 px at 6.5 px, clear of the feed, N4 a long name 8 places
  in 2.6 s from 0 to -97 px, never past its ends, N5 a real touch keeps a heart (VOTE memory YES) and a second takes it back, N6 the
  play log, N7 96 songs of the rotation with one loved: 6 against 3, gaps 16, never twice in a row, N8 two plants, N9 map only.
- EVERY SONG IN TURN 24/0 (the old order unchanged with no hearts).
- The card's picture: records/target/SOUNDS_SIX_NOW_PLAYING_12_6.webp (BEFORE: the songs' module taken away, which is the shipped
  line exactly; NOW: three moments of a long name and the heart).

## 5. SAID OUT LOUD
- Nobody's ear claimed; the strip seen in pictures and measured, not on his phone (EYES walks it, rule 179).
- The 23 names are drafts by SOUNDS SIX (his to rename in songs.json); the faction songs of his engine rarely play now (the
  fence keeps the map to the road's 31 and the faction songs filed under the thirteen categories), but 532(c) says every song.
- The heart reaches the registry only through his VOTE save (the tab's own SAVE line carries it as 'YES ♥ NAME'); the
  coordinator files it, tools/bohemia_sounds_hearts.py folds it into songs.json.
- Two gates read the phone's words for a clock (THE CLOCK UP TOP, THE DAYS ONCE: \bDAY\b and hh:mm): DIVIDEND DAY (REDS's SONG 2,
  an older name) holds the word DAY; it is a faction SONG 2, which the fence never plays on the map.

[bb Battle Brothers has no now-playing line and no favourites: its 39 tracks follow the place and the faction (Grok ask 124);
ours names the song on the phone and lets him keep the ones he loves.]
[analog horror: a cheap car stereo's window in a dead city, the name crawling a letter at a time, a red heart like a standby lamp.]
