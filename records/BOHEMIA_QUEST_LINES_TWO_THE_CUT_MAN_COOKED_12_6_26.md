# THE CUT MAN, COOKED AS A MAIN QUEST (QUEST LINES TWO, 12/6/26)

VAMILY rule 531(f) (Paolo 12/6: "maybe there's someone in town that can reset your perks... they just punch you in the face... and maybe we introduce this in a quest line, like the cannibal sausage stuff"), 555 (a main quest, tracked), 556 (cooked before built), 526 (morbid realistic), 388 (the stew), 537(c), 552, 553 (plain talk, they curse), ruling R14 (8/3: a main quest cannot be refused). PERKS SEVEN builds his MECHANIC (531(c)-(e), records/BOHEMIA_PERKS_SEVEN_THE_MAN_WHO_PUNCHES_IT_OUT_12_6_26.md: the Mob's bar on the Strip, two taps, the price curve, one day of BROKEN NOSE); this page is his STORY (531(f): who he is, why the punch works, what it costs the men he has done it to; after it, he stays in his town for good).

## 1. THE RESEARCH

**Battle Brothers first (rule 499(h)).** Its only undo is the Potion of Oblivion: rare, total, every point back (PERKS SEVEN's record). It has no story; ours gives the undo a man with a face and a cost you can see in other people.

**The quest library (rule 35).**
- questbook/BOHEMIA_QUESTBOOK_133_THE_TASTE_OF_DEATH.md W10 (the reward keeps asking: the service he sells is a door he keeps open every night)
- questbook/BOHEMIA_QUESTBOOK_148_DEADLY_DELIGHTS.md W7 (no reform is on sale: Ike never promises to stop on his own; the ending is what you make him promise)
- questbook/BOHEMIA_QUESTBOOK_02_BEYOND_THE_BEEF.md W1 (one node, many quests: one man at the end of a bar, and every regular is a quest)

**The real floor (morbid realistic, never gore):**
- RIBOT'S LAW (Theodule Ribot, 1882) and the concussion clinic: a hard blow to the head takes the NEWEST memories first (retrograde amnesia); what was learned long ago is set deeper and goes last. That is why the punch works on a perk, and why the longer a man carried it the harder Ike must hit (rule 531(d)'s curve).
- PUNCH-DRUNK, dementia pugilistica, now CTE (chronic traumatic encephalopathy; named in boxers by Harrison Martland, 1928): men who took too many blows shake, slur, forget faces and lose their temper years later. Las Vegas was boxing's town for forty years (Caesars Palace's parking-lot ring, the MGM Grand Garden); the cut man, who closes a fighter's cuts between rounds, is a real job in this city.
- THE FAMINE YEARS (rule 388): most of the valley ate the stew and lived; some of them would pay to forget it. Ike sells forgetting, and the people who buy the most of it are the ones who can least afford what it does to them.

**What made the great ones great, used here:** the service is a door that stays open (you can keep paying him; so can everybody); the cost is shown in people you meet, never in a lecture; the ending is a promise you make him keep, not a punishment.

## 2. THE ORDER, AND WHY HE STANDS IN THE BAR FROM DAY ONE (a fork, picked, with the reason)

Rule 531(f) says a quest line meets him first. Rules 51 and 555 say one main quest at a time, and 555(e) makes THE SAUSAGE MAKER the first. Gating the punch behind his own line would gate the undo Paolo asked for in his iron-man game behind both main quests, for days of play. PICKED: he stands in the bar from day one and punches for money (PERKS SEVEN's build, the_punch.json needs_quest null, as it is now); THE CUT MAN is the SECOND main quest in the file and begins the day after the first ends; it tells who he is, why the punch works and what it cost his regulars, and its ending sets the terms he keeps for good. When it is built, the_punch.json can name it (needs_quest) only if Paolo wants the undo locked until then.

## 3. THE PEOPLE AND PLACES

- **IKE DORSETT** (person_mob_1): the cut man at the end of the Mob's bar. Forty years in the corner at Caesars.
- **CARLA** (person_mob_6): pours at the Mob's bar on the Strip. Ike is her uncle.
- **LONNIE** (person_mob_4): fought forty fights. Sits at the bar every night. His hands shake.
- **MAE** (person_homeless_4): comes to the bar on Sundays with a photo she can't place
- **BROTHER AMOS** (person_church_2): digs the graves in the chapel yard. A cloth over his mouth.

Places: THE END OF THE BAR, ON THE STRIP; LONNIE'S STOOL; THE BACK BOOTH; THE CHAPEL YARD.

**How it opens:** "There's an old cut man at the end of the Mob's bar on the Strip. People say he can punch a thing right out of your head."

## 4. THE STEPS

### MEET: IKE DORSETT, at THE END OF THE BAR, ON THE STRIP
- STEP: Meet Ike Dorsett at the end of the Mob's bar on the Strip.
- SAYS: "You want something gone? Point at it. One punch and it's out. The longer you carried it, the harder I hit. Costs more, too."
  - **"How does that even work?"** | story: Ike Dorsett, an old cut man, offered to punch a thing out of your head. You asked how it works.
  - **"Who else comes to you?"** | story: Ike Dorsett, an old cut man, offered to punch a thing out of your head. You asked who his customers are.

### HOW: IKE DORSETT, at THE END OF THE BAR, ON THE STRIP
- STEP: Hear Ike out at the end of the bar.
- SAYS: "Hit a man hard enough and the newest thing goes first. Old stuff holds on. Forty years in the corner, I learned exactly where. Ask Lonnie. He's my best customer."
  - **"Who's Lonnie?"** | story: Ike said a hard hit takes the newest thing first. He sent you to Lonnie, his best customer.
  - **"Sounds like brain damage."** -> "Damn right it is. Everything is. Go ask Lonnie." | story: Ike said a hard hit takes the newest thing first. You said it sounds like brain damage. He laughed and pointed at Lonnie.

### LONNIE: LONNIE, at LONNIE'S STOOL
- STEP: Talk to Lonnie on his stool at the Mob's bar.
- SAYS: "Hey. Do I know you? Sorry. I came here to forget my boy. Now I forget everything. Ike says that's the price."
  - **"What happened to your boy?"** -> "I don't remember. That's the point, right?" | story: Lonnie, an old fighter, asked if he knew you. He came to Ike to forget his son. Now he forgets everything.
  - **"Go home, Lonnie."** -> "This is home. I think." | story: Lonnie, an old fighter, came to Ike to forget his son. Now he forgets everything. You told him to go home.

### CARLA: CARLA, at THE BACK BOOTH
- STEP: Carla wants a word in the back booth of the bar.
- SAYS: "My uncle is killing them. One punch at a time. Lonnie, Mae, all of them. He listens to people with money. Make him stop hitting the regulars."
  - **"We'll talk to him."** | story: Carla, Ike's niece, said he is killing his regulars one punch at a time. You said you would talk to him.
  - **"Why don't you stop him?"** -> "Because I'm family, and he doesn't listen to family. He listens to batteries." | story: Carla, Ike's niece, said he is killing his regulars. You asked why she doesn't stop him. She said he only listens to money.

### MAE: MAE, at THE END OF THE BAR, ON THE STRIP
- STEP: Mae is at the bar on a Sunday. She wants to ask you something.
- SAYS: "Do you know these kids? I keep this photo. I don't know why. Ike says I come every year. He says I ate something bad in the famine years and I pay him to forget."
  - **"Pay for her last punch."** | story: Mae has paid Ike every year to forget what she ate in the famine. You paid for her last punch. She doesn't carry the photo now.
  - **"Keep the photo, Mae."** | story: Mae has paid Ike every year to forget what she ate in the famine. You told her to keep the photo.

### AMOS_LONNIE: BROTHER AMOS, at THE CHAPEL YARD
- STEP: Brother Amos is asking for you at the chapel yard.
- SAYS: "Carla brought me Lonnie. He didn't know his own name. We'll keep him till God does. You paid for the woman's punch. That's between you and Him."
  - **"Take care of him."** | story: Brother Amos took Lonnie in at the chapel yard. You paid for his bed. Mae forgot for good.
  - **"Not our business."** | story: Brother Amos took Lonnie in at the chapel yard. You left it to the Church. Mae forgot for good.

### WAIT_IKE: IKE DORSETT, at THE END OF THE BAR, ON THE STRIP
- STEP: Ike is at the end of the bar when you've made up your mind about him.
- SAYS: "You talked to my regulars. Now you want to tell me how to run my corner."
  - **"Only hit what men learned wrong."** -> "Fine. Only the trade. Mae won't like it." | story: You made Ike promise to hit out only what a man learned wrong, never what he lived. He shook on it.
  - **"It's your corner."** -> "That's right. They ask, they pay, I hit." | story: You left Ike to his corner. He hits anybody who pays.

## 5. THE ENDINGS (he stays in his town for good in every one)

- **the_regulars**: Ike hits anybody who pays. The line at the end of the bar is longer every week.
- **only_the_trade**: Ike only hits out what a man learned wrong now. Mae has to live with what she remembers.
- **mae_forgets**: Mae forgot for good. Lonnie went to the Church. Ike still hits for anybody who pays.

Posts after:
- @thestrip: "Lonnie asked the whole bar his own name tonight. Nobody laughed."
- IKE DORSETT: "New rule at the end of the bar. I only hit out what a man learned wrong. Not what he lived."
- @thestewrow: "Mae was at the stew row today. Stood there an hour. Didn't buy anything."
- CARLA: "Lonnie died in his sleep. Brother Amos took him. Ike didn't come."
- @thestrip: "Line at the end of the bar again. Ike's hands were bleeding by midnight."

The ending sets his terms for good: **only_the_trade** makes him refuse anybody but a man with a perk to lose (PERKS SEVEN reads the outcome; the regulars stop coming); **the_regulars** keeps the line long; **mae_forgets** keeps him as he is, and Lonnie goes to the Church.

## 6. NUMBERS

- **mae_last** = 30 batteries for Mae's last punch: a short job's floor (job_pay.json floor_per_skull 30): what Ike charges anybody for one punch, perk or not
- **carla_ask** = 60 batteries to Carla, a year of Lonnie's room: Lonnie's cot behind the bar: a night's bed at a stall is about 2 (stall_prices.json), a year is a little more than this; Carla asks you to cover half

## 7. ONE ACT (rule 510)
The ending is one fact the nation game can read later: a valley that sells forgetting (the_regulars), one that keeps its memory and its scars (only_the_trade), or one where the Church takes in what the bar breaks (mae_forgets).

## 8. WHAT IS BUILT, AND WHEN
Nothing of this line is built this round. The data above is ready for records/target/BOHEMIA_QUEST_LINES.json as the second main line (it validates against engine/bohemia_quest_lines.js today: an opening, a quiet end, a step on every beat, a story on every choice). NEXT for QUEST LINES: add it, give PERKS SEVEN the outcome to read (only_the_trade), and hold it in the gate (every road, R14, plain talk).

[bb Battle Brothers' undo is a rare potion; ours is a man, and the bill is paid by his regulars.]
[analog horror: Lonnie asks the bar his own name. Nobody laughs.]


```json
{
 "id": "the_cut_man",
 "title": "The Cut Man",
 "main": true,
 "draft": true,
 "rule": "VAMILY rule 531(f) (his idea: 'maybe we introduce this in a quest line, like the cannibal sausage stuff'), 555 (a main quest, tracked), 556 (cooked before built), 526 (morbid realistic), 388 (the stew, 'they fed us'), 537(c), 552, 553, ruling R14 (8/3); cooked by QUEST LINES TWO 12/6/26",
 "real_floor": [
  "RIBOT'S LAW (Theodule Ribot, 1882) and the concussion clinic: a hard blow to the head takes the NEWEST memories first (retrograde amnesia); what was learned long ago is set deeper and goes last. That is why the punch works on a perk, and why the longer a man carried it the harder Ike must hit (rule 531(d)'s curve).",
  "PUNCH-DRUNK, dementia pugilistica, now CTE (chronic traumatic encephalopathy; named in boxers by Harrison Martland, 1928): men who took too many blows shake, slur, forget faces and lose their temper years later. Las Vegas was boxing's town for forty years (Caesars Palace's parking-lot ring, the MGM Grand Garden); the cut man, who closes a fighter's cuts between rounds, is a real job in this city.",
  "THE FAMINE YEARS (rule 388): most of the valley ate the stew and lived; some of them would pay to forget it. Ike sells forgetting, and the people who buy the most of it are the ones who can least afford what it does to them."
 ],
 "turns": [
  "questbook/BOHEMIA_QUESTBOOK_133_THE_TASTE_OF_DEATH.md W10 (the reward keeps asking: the service he sells is a door he keeps open every night)",
  "questbook/BOHEMIA_QUESTBOOK_148_DEADLY_DELIGHTS.md W7 (no reform is on sale: Ike never promises to stop on his own; the ending is what you make him promise)",
  "questbook/BOHEMIA_QUESTBOOK_02_BEYOND_THE_BEEF.md W1 (one node, many quests: one man at the end of a bar, and every regular is a quest)"
 ],
 "starts": {
  "beat": "meet",
  "day_at_least": 2
 },
 "opening": "There's an old cut man at the end of the Mob's bar on the Strip. People say he can punch a thing right out of your head.",
 "quiet_end": "the_regulars",
 "people": {
  "ike": {
   "name": "IKE DORSETT",
   "look": "person_mob_1",
   "from": "the cut man at the end of the Mob's bar. Forty years in the corner at Caesars."
  },
  "carla": {
   "name": "CARLA",
   "look": "person_mob_6",
   "from": "pours at the Mob's bar on the Strip. Ike is her uncle."
  },
  "lonnie": {
   "name": "LONNIE",
   "look": "person_mob_4",
   "from": "fought forty fights. Sits at the bar every night. His hands shake."
  },
  "mae": {
   "name": "MAE",
   "look": "person_homeless_4",
   "from": "comes to the bar on Sundays with a photo she can't place"
  },
  "amos": {
   "name": "BROTHER AMOS",
   "look": "person_church_2",
   "from": "digs the graves in the chapel yard. A cloth over his mouth."
  },
  "best_man": {
   "name": "{best}",
   "look": "{best_look}",
   "from": "your best man"
  }
 },
 "places": {
  "bar": {
   "town": "Mob",
   "name": "THE END OF THE BAR, ON THE STRIP"
  },
  "stool": {
   "town": "Mob",
   "name": "LONNIE'S STOOL"
  },
  "booth": {
   "town": "Mob",
   "name": "THE BACK BOOTH"
  },
  "yard": {
   "town": "Church",
   "name": "THE CHAPEL YARD"
  }
 },
 "numbers": {
  "mae_last": {
   "value": 30,
   "unit": "batteries for Mae's last punch",
   "why": "a short job's floor (job_pay.json floor_per_skull 30): what Ike charges anybody for one punch, perk or not"
  },
  "carla_ask": {
   "value": 60,
   "unit": "batteries to Carla, a year of Lonnie's room",
   "why": "Lonnie's cot behind the bar: a night's bed at a stall is about 2 (stall_prices.json), a year is a little more than this; Carla asks you to cover half"
  }
 },
 "beats": {
  "meet": {
   "thread": "ike",
   "who": "ike",
   "at": "bar",
   "mark": "IKE DORSETT",
   "step": "Meet Ike Dorsett at the end of the Mob's bar on the Strip.",
   "says": "You want something gone? Point at it. One punch and it's out. The longer you carried it, the harder I hit. Costs more, too.",
   "options": [
    {
     "t": "How does that even work?",
     "next": "how",
     "story": "Ike Dorsett, an old cut man, offered to punch a thing out of your head. You asked how it works."
    },
    {
     "t": "Who else comes to you?",
     "next": "how",
     "story": "Ike Dorsett, an old cut man, offered to punch a thing out of your head. You asked who his customers are."
    }
   ]
  },
  "how": {
   "thread": "ike",
   "who": "ike",
   "at": "bar",
   "mark": "IKE DORSETT",
   "step": "Hear Ike out at the end of the bar.",
   "says": "Hit a man hard enough and the newest thing goes first. Old stuff holds on. Forty years in the corner, I learned exactly where. Ask Lonnie. He's my best customer.",
   "options": [
    {
     "t": "Who's Lonnie?",
     "do": [
      {
       "open": {
        "beat": "lonnie",
        "after_h": 0
       }
      },
      {
       "open": {
        "beat": "carla",
        "after_h": 24
       }
      }
     ],
     "next": "wait_ike",
     "story": "Ike said a hard hit takes the newest thing first. He sent you to Lonnie, his best customer."
    },
    {
     "t": "Sounds like brain damage.",
     "do": [
      {
       "open": {
        "beat": "lonnie",
        "after_h": 0
       }
      },
      {
       "open": {
        "beat": "carla",
        "after_h": 24
       }
      }
     ],
     "next": "wait_ike",
     "story": "Ike said a hard hit takes the newest thing first. You said it sounds like brain damage. He laughed and pointed at Lonnie.",
     "reply": "Damn right it is. Everything is. Go ask Lonnie."
    }
   ]
  },
  "wait_ike": {
   "thread": "ike",
   "who": "ike",
   "at": "bar",
   "mark": "IKE DORSETT",
   "step": "Ike is at the end of the bar when you've made up your mind about him.",
   "after_h": 48,
   "says": "You talked to my regulars. Now you want to tell me how to run my corner.",
   "options": [
    {
     "t": "Only hit what men learned wrong.",
     "if": {
      "flag": "heard_carla"
     },
     "do": [
      {
       "post": {
        "id": "only_trade",
        "after_h": 2
       }
      },
      {
       "post": {
        "id": "mae_stew",
        "after_h": 72
       }
      },
      {
       "end": "only_the_trade"
      }
     ],
     "story": "You made Ike promise to hit out only what a man learned wrong, never what he lived. He shook on it.",
     "reply": "Fine. Only the trade. Mae won't like it."
    },
    {
     "t": "It's your corner.",
     "do": [
      {
       "post": {
        "id": "regulars",
        "after_h": 24
       }
      },
      {
       "post": {
        "id": "lonnie_gone",
        "after_h": 168
       }
      },
      {
       "end": "the_regulars"
      }
     ],
     "story": "You left Ike to his corner. He hits anybody who pays.",
     "reply": "That's right. They ask, they pay, I hit."
    }
   ]
  },
  "lonnie": {
   "thread": "lonnie",
   "who": "lonnie",
   "at": "stool",
   "mark": "LONNIE",
   "step": "Talk to Lonnie on his stool at the Mob's bar.",
   "says": "Hey. Do I know you? Sorry. I came here to forget my boy. Now I forget everything. Ike says that's the price.",
   "options": [
    {
     "t": "What happened to your boy?",
     "do": [
      {
       "post": {
        "id": "lonnie_again",
        "after_h": 12
       }
      },
      {
       "close": "lonnie"
      }
     ],
     "story": "Lonnie, an old fighter, asked if he knew you. He came to Ike to forget his son. Now he forgets everything.",
     "reply": "I don't remember. That's the point, right?"
    },
    {
     "t": "Go home, Lonnie.",
     "do": [
      {
       "post": {
        "id": "lonnie_again",
        "after_h": 12
       }
      },
      {
       "close": "lonnie"
      }
     ],
     "story": "Lonnie, an old fighter, came to Ike to forget his son. Now he forgets everything. You told him to go home.",
     "reply": "This is home. I think."
    }
   ]
  },
  "carla": {
   "thread": "carla",
   "who": "carla",
   "at": "booth",
   "mark": "CARLA",
   "step": "Carla wants a word in the back booth of the bar.",
   "says": "My uncle is killing them. One punch at a time. Lonnie, Mae, all of them. He listens to people with money. Make him stop hitting the regulars.",
   "options": [
    {
     "t": "We'll talk to him.",
     "do": [
      {
       "flag": "heard_carla"
      },
      {
       "open": {
        "beat": "mae",
        "after_h": 24
       }
      },
      {
       "close": "carla"
      }
     ],
     "story": "Carla, Ike's niece, said he is killing his regulars one punch at a time. You said you would talk to him."
    },
    {
     "t": "Why don't you stop him?",
     "do": [
      {
       "flag": "heard_carla"
      },
      {
       "open": {
        "beat": "mae",
        "after_h": 24
       }
      },
      {
       "close": "carla"
      }
     ],
     "story": "Carla, Ike's niece, said he is killing his regulars. You asked why she doesn't stop him. She said he only listens to money.",
     "reply": "Because I'm family, and he doesn't listen to family. He listens to batteries."
    }
   ]
  },
  "mae": {
   "thread": "mae",
   "who": "mae",
   "at": "bar",
   "mark": "MAE",
   "step": "Mae is at the bar on a Sunday. She wants to ask you something.",
   "says": "Do you know these kids? I keep this photo. I don't know why. Ike says I come every year. He says I ate something bad in the famine years and I pay him to forget.",
   "options": [
    {
     "t": "Pay for her last punch.",
     "if": {
      "bats": "mae_last"
     },
     "do": [
      {
       "bats": "-mae_last"
      },
      {
       "open": {
        "beat": "amos_lonnie",
        "after_h": 48
       }
      },
      {
       "close": "mae"
      }
     ],
     "story": "Mae has paid Ike every year to forget what she ate in the famine. You paid for her last punch. She doesn't carry the photo now."
    },
    {
     "t": "Keep the photo, Mae.",
     "do": [
      {
       "close": "mae"
      }
     ],
     "story": "Mae has paid Ike every year to forget what she ate in the famine. You told her to keep the photo."
    }
   ]
  },
  "amos_lonnie": {
   "thread": "mae",
   "who": "amos",
   "at": "yard",
   "mark": "BROTHER AMOS",
   "step": "Brother Amos is asking for you at the chapel yard.",
   "says": "Carla brought me Lonnie. He didn't know his own name. We'll keep him till God does. You paid for the woman's punch. That's between you and Him.",
   "options": [
    {
     "t": "Take care of him.",
     "if": {
      "bats": "carla_ask"
     },
     "do": [
      {
       "bats": "-carla_ask"
      },
      {
       "mood": {
        "faction": "Church",
        "act": "favor"
       }
      },
      {
       "end": "mae_forgets"
      }
     ],
     "story": "Brother Amos took Lonnie in at the chapel yard. You paid for his bed. Mae forgot for good."
    },
    {
     "t": "Not our business.",
     "do": [
      {
       "end": "mae_forgets"
      }
     ],
     "story": "Brother Amos took Lonnie in at the chapel yard. You left it to the Church. Mae forgot for good."
    }
   ]
  }
 },
 "posts": {
  "lonnie_again": {
   "who": "@thestrip",
   "txt": "Lonnie asked the whole bar his own name tonight. Nobody laughed."
  },
  "only_trade": {
   "who": "IKE DORSETT",
   "txt": "New rule at the end of the bar. I only hit out what a man learned wrong. Not what he lived."
  },
  "mae_stew": {
   "who": "@thestewrow",
   "txt": "Mae was at the stew row today. Stood there an hour. Didn't buy anything."
  },
  "lonnie_gone": {
   "who": "CARLA",
   "txt": "Lonnie died in his sleep. Brother Amos took him. Ike didn't come."
  },
  "regulars": {
   "who": "@thestrip",
   "txt": "Line at the end of the bar again. Ike's hands were bleeding by midnight."
  }
 },
 "outcomes": {
  "the_regulars": {
   "title": "Ike hits anybody who pays. The line at the end of the bar is longer every week."
  },
  "only_the_trade": {
   "title": "Ike only hits out what a man learned wrong now. Mae has to live with what she remembers."
  },
  "mae_forgets": {
   "title": "Mae forgot for good. Lonnie went to the Church. Ike still hits for anybody who pays."
  }
 }
}
```
