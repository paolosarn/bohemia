/* ==========================================================================
   THE SHOP'S WORDS (STORE FIVE, 12/15/26; VAMILY rule 659 with (f), ask rows 1211 to 1213, 1216, 1217; rule 644, his standing
   screen law 18: built to be translated)

   Every word the stall's rows, keys, asks and strip say, by id: one whole sentence with {slots}, never glued from English pieces. The
   town screen asks BohemiaShopWords.say(id, {slot: value}); the slots are filled by the game's one line filler (engine/
   bohemia_money_words.js fill) when it is loaded. A count is said by its own id (one / many), never an 's' stuck on. draft:true: WORDS
   may better any line. A language later is a second table beside this one with the same ids.
   ========================================================================== */
(function (root) {
  'use strict';
  var EN = {
    draft: true,
    /* the rows' names */
    'row.food': 'Food and water, a night for one man',
    'row.meds': 'A dose of meds',
    'row.rounds': 'Six rounds',
    'row.tape': 'A roll of tape',
    'row.meat.mystery': 'Meat in a sack',
    'row.meat.beast': '{label} meat',
    'row.have': 'YOU HAVE {n}',
    'row.meat.n.one': '1 IN THE STASH',
    'row.meat.n.many': '{n} IN THE STASH',
    'row.meat.turns': 'TURNS IN {h}H',
    'row.meat.turning': 'TURNING NOW',
    'row.have.meat.none': 'NONE LEFT',
    'row.short': 'THEY NEED IT',
    'row.plenty': 'FULL UP',
    /* the four keys */
    'key.buy.one': 'BUY 1',
    'key.buy.max': 'BUY MAX',
    'key.sell.one': 'SELL 1',
    'key.sell.n': 'SELL {n}',
    'key.sell.word': 'SELL',
    'key.sell.all': 'SELL ALL',
    'key.back': 'BACK',
    'key.back.n': 'BACK {n}',
    'key.shut': 'SHUT',
    'key.sold.out': 'SOLD OUT',
    'key.not.made': 'NOT MADE HERE',
    'key.all.gone': 'ALL GONE',
    'key.not.taken': 'NOT TAKEN',
    'key.full': 'FULL',
    'key.none': 'NONE',
    /* the ask, in the row (rule 659(b)(c): BUY MAX and SELL ALL ask first, the two-tap way) */
    'ask.buy': 'Buy {n} for {price}?',
    'ask.sell': 'Sell {n} for {price}?',
    'ask.sell.hungry': 'Sell {n} for {price}? Your men go hungry tonight.',
    'ask.yes': 'YES',
    'ask.no': 'NO',
    /* the strip under the rows: what just happened, and why the most is the most */
    'said.bought': 'Bought {what} for {price}. You have {have}.',
    'said.bought.back': 'Back, for what they paid you. You have {have}.',
    'said.sold': 'Sold {what} for {price}. You have {have}.',
    'said.sold.back': 'Sold back for what it cost. You have {have}.',
    'said.short': 'You are short. That is {price}, and you have {bats}.',
    'said.shut': 'Shut till first light.',
    'said.gone': 'Sold out for today. Come back at first light.',
    'said.full': 'You can carry {most} at most, and you have {have}.',
    'said.none': 'You have none of it to sell.',
    'said.not.taken': 'They have plenty here this week. They will not take it.',
    'said.not.made': 'They do not make it here. They only buy it.',
    'said.batch.gone': 'That was this week\'s batch. More next week.',
    'said.stash.full': 'Your stash is full.',
    'why.purse': 'That is all your batteries buy.',
    'why.room': 'That is all you can carry.',
    'why.shelf': 'That is all they have.',
    'why.stash': 'That is all your stash holds.',
    /* a count of a supply, said the way a person says it */
    'n.food.one': 'a night of food and water',
    'n.food.many': '{n} nights of food and water',
    'n.meds.one': 'a dose of meds',
    'n.meds.many': '{n} doses of meds',
    'n.rounds.one': '{r} rounds',
    'n.rounds.many': '{r} rounds',
    'n.tape.one': 'a roll of tape',
    'n.tape.many': '{n} rolls of tape',
    'have.food.one': '1 night of food',
    'have.food.many': '{n} nights of food',
    'have.meds.one': '1 dose',
    'have.meds.many': '{n} doses',
    'have.rounds.one': '{n} round',
    'have.rounds.many': '{n} rounds',
    'have.tape.one': '1 roll of tape',
    'have.tape.many': '{n} rolls of tape',
    /* the meat (rule 659(f)): every town's stall buys it; only a Church town's keeper refuses it, from his own mouth, there */
    'meat.church': 'Not here. Not that. Take it away from my door.',
    'meat.sold.one': 'Sold one for {price}.',
    'meat.sold.many': 'Sold {n} for {price}.',
    'meat.nums.mystery': 'MEAT IN A SACK. IT TURNS IN ABOUT A DAY.',
    'meat.nums.cut': 'FRESH {label} MEAT. IT TURNS IN ABOUT A DAY.',
    'meat.head': 'YOUR MEAT: SELL IT BEFORE IT TURNS',
    /* the tape's shelf, under the rows */
    'tape.left.one': '1 roll on the shelf.',
    'tape.left.many': '{n} rolls on the shelf.',
    'tape.bare': 'The shelf is bare.',
    /* a good from the stall's trade (its unit words are the data's own, stall_prices.json trade.goods) */
    'trade.head': 'TRADE GOODS',
    'trade.made': 'MADE HERE, {n} LEFT',
    'trade.not.made': 'NOT MADE HERE',
    'trade.bought': 'Bought {what} for {price}. You carry {have}.',
    'trade.sold': 'Sold {what} for {price}.',
    'trade.sold.read': 'Sold {what} for {price}, {read}.'
  };
  var TABLES = { en: EN }, LANG = 'en';
  function fill(t, o) {
    var MW = root.BohemiaMoneyWords;
    if (MW && typeof MW.fill === 'function') return MW.fill(t, o || {});
    return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? String(o[k]) : m; });
  }
  function say(id, o) { var T = TABLES[LANG] || EN, t = T[id] != null ? T[id] : EN[id]; return t == null ? id : fill(t, o); }
  /* one or many, by its own id: say(base + '.one' | '.many') */
  function count(base, n, o) { var x = Object.assign({ n: n }, o || {}); return say(base + ((n | 0) === 1 ? '.one' : '.many'), x); }
  root.BohemiaShopWords = { say: say, count: count, table: function () { return EN; }, lang: function (l) { if (l && TABLES[l]) LANG = l; return LANG; } };
})(typeof window !== 'undefined' ? window : this);
