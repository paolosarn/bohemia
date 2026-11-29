/* AN OLD FILE, IN A SHALLOW CLONE TOO (FIXES 6, 11/29/26, rule 495(a)(b)). A checker's planted fail often replays the code as it was
   before a fix: `git show <commit>:<path>`. Every session's container is a SHALLOW clone (measured: this one's history begins 11/27), so
   a planted fail that names an older commit read 'git show failed' and the gate went red over a fixture, never the game (A JOB HAS ONE
   DOOR: c373aa657, 11/26; THE KINDS HE MEETS: 5be5b4041, 11/27). Git can fetch one commit when it is named in FULL (a short id is not
   a ref the server answers), so a checker names its commit in full and this asks for it once when the clone lacks it.
     const OLD = require('../tools/bohemia_old_file.js');
     const src = OLD.show('c373aa6570d1eabd697baa0193572445da455730', 'slices/bohemia_board_shelf.js');   // null if it cannot be had */
'use strict';
const cp = require('child_process'), path = require('path');
const ROOT = path.dirname(__dirname);
function git(args) { return cp.execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); }
function show(sha, file) {
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('bohemia_old_file: name the commit in full (40 hex), not ' + sha);
  try { return git(['show', sha + ':' + file]); } catch (e) {}
  try { git(['fetch', '-q', '--depth=1', 'origin', sha]); return git(['show', sha + ':' + file]); } catch (e) { return null; }
}
module.exports = { show };
