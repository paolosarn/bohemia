# WORDS FOUR -- HOW PEOPLE TALK: THE RESEARCH BEFORE THE REWRITE (12/6/26)
# VAMILY rule 556 (research how awesome it can be before you build his idea), for rules 539, 539(f), 552 and 553.
# Written BEFORE the first rewrite commit and cited by it. Short on purpose: one page, then the work.

## HIS IDEA, IN HIS WORDS (12/6)
- "All the broken English in this game needs to be fixed, bro. All of it." (rule 552; ask row 974)
- "Why is there no cursing in this game? I told you many times, people are gonna cuss." (rule 553; ask row 976)
- "They sent grown men after kids, but we have more rocks. What the fuck does that mean?" (rule 539(f); ask row 973)
- His voice, already written down from his VOTE-tab answers: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md (31 lines of his own, 34 of
  our tries he said YES to, 18 NOs). That page is the first source. Everything below serves it.

## 1. BATTLE BROTHERS FIRST (rule 499(h); the campaign, the road, the company)
- A contract is a person who says who they are, what they want done, and what they pay, in one plain go. Overhype's own dev blog:
  "Potential employers will introduce themselves, explain the task" (Dev Blog #61, battlebrothersgame.com/?p=7430). Nobody makes
  you decode a pun. [bb a contract is who, what, how much, in that order]
- A road event is a face, a scene in a line, and two or three real choices (Dev Blog #43, the event system). The person who stops
  you says what they want from you. A robber's reason IS his demand: hand it over.
- The men of the company talk like working men: short, blunt, crude when it fits. Their talk is about the thing in front of them.
- WHAT MADE IT GREAT: you always know why the fight is on. WHAT MAKES A BAD VERSION BAD: a line that is clever instead of clear,
  so the player has to stop and work out why somebody wants him dead (our 'we still have more rocks').

## 2. HOW REAL PEOPLE TALK (the real world, rule 'everything grounded in the real')
- SWEARING IS REAL AND IT CLUSTERS. Timothy Jay's decades of counting put swearing at about 0.3 to 0.7 percent of all words a
  person says in a day (The Conversation, "Do we swear too much?", theconversation.com/do-we-swear-too-much-65453); Melissa Mohr
  puts it near 0.7 percent, about one word in 140. Ten words carry over 80 percent of it (Jay; livescience.com/8667). That is the
  AVERAGE over a calm day. It is not spread evenly: people swear when they hurt, when they are scared, when they are angry, and
  when they are with their own crew. A robbery, a fight and a man going down are exactly where the curses go. A trade, a prayer
  and a polite stranger are where they do not.
  WHAT IT MEANS FOR US: not every line. Measured by who is talking: raiders and gangs curse in most of their lines, his men in a
  fight in a lot of theirs, a scared neighbour some, a doc, a kid begging, a preacher or an elder the way that person really would.
- PEOPLE DO NOT DROP THEIR LITTLE WORDS ON PURPOSE. Clipped speech in real life is short, but it is whole: "Get down." "He's hit."
  "Give me the batteries." It keeps its verb. What reads as broken is the writer's shorthand: "Two days no food", "ON A BELT.
  LET GO, IT FIGHTS." Real people use contractions (we're, you're, don't) and say "you" and "we".
- UNDER STRESS, ONE POINT A LINE. Police and military radio rules are the same everywhere: say who, say what, say it once. A
  scared man does not make metaphors.

## 3. THE CRAFT (how the best dialogue is written, any medium)
- The reason comes first and is literal; the threat comes last. ("You took a job on us, so now we put you in the dirt.")
- Write what the person wants, not what the writer finds clever. If a reader would ask "what does that mean", it is wrong (his
  rule 5 on THE VOICE page).
- Call people what they are to you: old man, tough guy, motherfucker, boss. Never a crew's name in a mouth (his rule 18).
- Say the who (rule 554): the door names who you will fight, and the line in the fight agrees with the door.

## THE COOKED DESIGN: WHAT HE WILL HEAR, MINUTE BY MINUTE
- A FIGHT OPENS: the board lands, their leader's face comes up, and one sentence says why, in plain words, from their side, with a
  curse if they would: "You took money to run us off this lot, so come try it, motherfucker." Against animals one of HIS men says
  it, plain: "They smell the food in the cart, boss, and they're starving." He never has to decode it.
- ON THE ROAD: the stranger says what they want and what they offer, in whole sentences; the answer after his choice is whole too.
- A JOB: the person says the problem, the job and who pays, the old woman's shape he starred ('My Dear... You'll kill them for some
  batteries?'), never 'it pays'.
- IN THE FIGHT: his men shout whole short lines and swear when a man goes down (his 10/24 'oh fuck they got shot').

## THE CHECK (rule 539(d), 552(d), 553(d)), built the same round
- tools/bohemia_plain_talk.py: a sentence of four words or more with no verb, the lanes' shorthand (capitals, colons, glyphs),
  too long, a repeated clause, reading above ninth grade, 'it pays', 'Las Vegas', a dash, a bleep, Spanish in his own buttons,
  and a hand list of riddles read by a person. And whether a line curses.
- tools/bohemia_words_four_measure.py: the count, mouth by mouth, before and after; the why line by who says it.
- gates/the_old_words_shrink_gate.py: the old lines that fail are frozen in a list that can only get shorter; a new line that fails
  is refused; a mouth that would curse is never all clean.

## BEFORE (main at 8989e679e, measured by the tool above)
- WORDS FOUR's mouths: 1,969 lines, 154 fail the check, 1 curses (one in two thousand).
- The why line: 163 sentences, 9 riddles by hand (the rocks among them), 0 curse. His men's 96 lines: 0 curse.
