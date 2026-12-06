#!/usr/bin/env python3
"""THE ROAD EVENTS, REWRITTEN (WORDS FOUR 12/6/26; VAMILY rules 539, 552, 553, 537(d); ask rows 960, 974, 976).
Research first (rule 556): records/BOHEMIA_WORDS_FOUR_HOW_PEOPLE_TALK_THE_RESEARCH_12_6_26.md. The voice: laws/BOHEMIA_LAW_THE_VOICE_11_17_26.md.

Every stranger's line (says) and every answer after his choice (fx ... say) in records/target/BOHEMIA_ROAD_EVENTS.json that this
table names. HIS ANSWERS FIRST (notes are rulings, 7/19; 553(b)): where he wrote the line, said YES to it or YES to our try, that is
the line word for word, only his voice-to-text slips fixed. A line under a homework card still WAITING for his answer is not
touched (the card must show the game's own line: the dealer 9.2, the smiling man 9.4). Everything else: plain whole English a person
would say, the Spanish thinned (rule 355(a): never more), curses where that person would (553), the player's buttons untouched.
Only words change; the fill slots ({man}, {boss}, {town}...) and every number stay as the event's rules need them.

   python3 tools/bohemia_words_four_road.py           write the lines, mark them, open the two road mouths
   python3 tools/bohemia_words_four_road.py --check   exit 1 if the file does not hold these lines
"""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
FILE = 'records/target/BOHEMIA_ROAD_EVENTS.json'
MARKS = 'records/words_two/the_voice_marks.json'
SWITCH = 'records/words_two/the_voice_switch.json'
GO = {'said': 'All the broken English in this game needs to be fixed, bro. All of it.', 'from': 'records/BOHEMIA_EVERYTHING_HE_ASKED_10_24_26.md',
      'date': '12/6', 'by': "WORDS FOUR, rules 539, 552, 553 (553(b): rule 465's freeze lifted, newest wins)"}
SAYS_M, ANS_M = 'road: what the stranger says', 'road: the answer after his choice'

# event id -> {'says': line, (opt index, 'path.to.say'): line}; the reading of each (scary kind, second word) after it
R = {
 'ev_the_hungry_kid': {
   'says': ("Hey bro, I haven't eaten in two fucking days. My brother hasn't eaten in three fucking days, man. Can you guys please help me and my brother out? I know how to shine and clean some of your equipment I see.", 'desperate', 'asking'),   # HIS, card 1.1
   (0, 'say'): ("Thank you, man. I don't forget faces, and neither does my brother.", 'desperate', 'happy'),
   (1, 'say'): ("Five? Holy shit. That's a can at the post. Thank you, man.", 'desperate', 'happy'),
   (2, 'say'): ("Yeah. Everybody keeps walking.", 'desperate', 'serious')},
 'ev_the_kid_comes_back': {
   'says': ("You fed my little brother, so I'm telling you straight. Three men with a rifle are sitting on the next bend. I know a way around, and if you want, I'll walk with you.", 'a threat', 'serious'),
   (0, 'say'): ("I'm Teo. I carry, I keep watch, and I don't complain. Let's go.", 'desperate', 'confident'),
   (1, 'say'): ("Through the culvert. There's a dead man's pack down there with six batteries in it. They're yours.", 'eerie', 'serious'),
   (2, 'say'): ("Your call, man. Watch that fucking bend.", 'a threat', 'serious')},
 'ev_the_broken_truck': {
   'says': ("My axle's shot to hell, honey. I've got the part, but I don't have the arms. Give me one hour of your boys lifting and I owe you. A trucker always pays back, ask anybody.", 'desperate', 'asking'),
   (0, 'say'): ("That's it, that's it! I run the Primm road. You'll see me again.", 'desperate', 'happy'),
   (1, 'say'): ("Ten. Fine, that's fair. Nobody lifts for free anymore.", 'cold', 'serious'),
   (2, 'say'): ("Nobody has time. That's why the damn trucks stopped.", 'cold', 'serious')},
 'ev_the_trucker_pays_back': {
   'says': ("Look who it is! My arms! I've been looking for you. A crate of beans fell off the back of my own damn truck, if you know what I mean.", 'cold', 'funny'),
   (0, 'say'): ("That's six nights of food for your boys. Now we're square. Until next time.", 'cold', 'happy'),
   (1, 'say'): ("Twenty-five, and don't you dare tell my husband.", 'cold', 'funny')},
 'ev_the_lost_drone': {
   'says': ("(a delivery drone lies face-down in the dirt, its little speaker looping) Your package is on its way. Your package is... (the box under it is sealed with the Network's tape.)", 'eerie', None),
   (1, 'say'): ("(the drone's speaker crackles) Thank you for your delivery. (somewhere, somebody logs your face.)", 'eerie', None),
   (2, 'say'): ("Your package is on its way. Your package is...", 'eerie', None)},
 'ev_the_drone_owners': {
   'says': ("Every drone has a camera, asshole. We saw you open our box. Give back the eighteen and a little for the trouble, or my friends up there come down.", 'a threat', 'confident'),
   (0, 'say'): ("Smart. The Network forgets fast when it gets paid.", 'cold', 'confident'),
   (1, 'fight.win.say'): ("Fuck this! Grab what you can and run!", 'desperate', None)},
 'ev_the_network_remembers': {
   'says': ("You're the one who walked our drone home? Honest people are as rare as rain. The Network pays honest people. Here.", 'cold', 'happy'),
   (0, 'say'): ("Twenty. And your name is good on our wire now.", 'cold', 'happy'),
   (1, 'say'): ("News? The Reds move water on the night of the full moon. And here's eight batteries, because I like you.", 'cold', 'serious')},
 'ev_the_toll_kids': {
   'says': ("This road's ours today, my loves. Five batteries a head. Or ten for the whole lot of you, because you look like shit and I feel sorry for you.", 'a threat', 'funny'),   # his YES on our try, card 8.6
   (0, 'say'): ("Thank you, gorgeous. Next time you pass, you pass free.", 'cold', 'funny'),
   (1, 'fight.lose.say'): ("They took the ten anyway, and your hat.", 'cold', 'funny'),
   (2, 'say'): ("The long way is free. It's also long as hell.", 'cold', 'funny')},
 'ev_the_toll_remembers': {
   'says': ("My ugly friends who pay! Go, go, the road is free for you. And here's a gift. The men at the overpass are new and scared, and scared men sell cheap.", 'cold', 'happy'),
   (0, 'say'): ("And here's five back, because I'm in a good mood. Don't get used to it.", 'cold', 'happy'),
   (1, 'say'): ("(an overpass man, shaking) Here's five nights of food for eight batteries. Take it and get the fuck away from us.", 'desperate', None)},
 'ev_the_sick_man': {
   'says': ("I've had a fever for three days. My wife went for the clinic, and she didn't come back. If you've got water, just a little. If you don't, then tell her I waited.", 'desperate', 'asking'),
   (0, 'say'): ("God bless you. Her name is Lupe. Lupe Ortiz.", 'desperate', 'serious'),
   (1, 'say'): ("That stranger was lost before you guys came and saved the day. What do you want, a fucking cookie?", 'cold', 'funny'),   # HIS, card 3.3
   (2, 'say'): ("I'll tell her some people came by. That's something.", 'desperate', 'serious')},
 'ev_the_sick_mans_wife': {
   'says': ("You're them. He told me. He lived, do you hear me? He lived. I don't have much. I sew. Let me give you something I made.", 'desperate', 'happy'),
   (0, 'say'): ("It's a knife, in a sheath I stitched from his old belt. Cut good things with it.", 'desperate', 'serious'),
   (1, 'say'): ("Then I'll tell everybody in town what you did. Maybe that's worth more.", 'desperate', 'happy')},
 'ev_the_runway_stall': {
   'says': ("Darling, the world ended, but you don't gotta dress like it. We got some real Balenciaga from some of the corpses in the Forum Shops.", 'eerie', 'funny'),   # HIS, card 2.10
   (0, 'say'): ("The knife. Tragic. But it matches nothing, so it matches everything.", 'cold', 'funny'),
   (1, 'say'): ("Food! Fashion has to eat too, my love. Here's six batteries and my blessing.", 'cold', 'funny'),
   (2, 'say'): ("Nobody buys today. Everybody dies ugly.", 'cold', 'funny')},
 'ev_the_coyote_kid': {
   'says': ("There's coyotes on you, big fucking ones, the lab kind. They've been following you since the wash. Give me three batteries and I'll show you where they sleep. You kill them, and the skins sell.", 'a threat', 'serious'),
   (0, 'fight.lose.say'): ("Shit, they got into the wagon on the way out.", 'desperate', None),
   (1, 'say'): ("Okay. They're still following you, though.", 'eerie', 'serious')},
 'ev_the_preacher': {
   'says': ("The dollar was a false god, and it died like one. Now everybody worships the battery. Brothers, give one battery to the Church, and the Church will remember your face at the gate.", 'cold', 'political'),
   (0, 'say'): ("Five. Bless you. The sisters will say your name tonight.", 'cold', 'happy'),
   (1, 'say'): ("...and on the eighth day the screens went dark, and man looked up. Thank you for listening. Nobody listens anymore.", 'eerie', 'serious')},
 'ev_the_water_thief': {
   (0, 'chance.yes.say'): ("They walk right past. She climbs out and leaves you three jugs. That's three nights of water.", 'desperate', 'happy'),
   (1, 'say'): ("The pump men pay you twelve batteries. She doesn't look at you once.", 'cold', None)},
 'ev_the_static_radio': {
   'says': ("(a radio taped to a pole plays a weather report from before. Sunny. Seventy-two. The dollar is up. Then the same report again. Somebody has been changing its batteries.)", 'eerie', None),
   (0, 'say'): ("Four batteries. The report stops on 'the dollar is'. The quiet is worse.", 'eerie', None)},
 'ev_the_radio_keeper': {
   'says': ("You took the batteries out of my fucking radio. My wife recorded that report the morning before she died. That's the last of her voice I've got. Put four back, or I swear to God I follow you till one of us is dead.", 'a threat', 'serious'),   # his YES on our try, card 6.3
   (0, 'say'): ("Eight. She'll talk for two more weeks. Thank you. Go with God.", 'desperate', 'serious'),
   (1, 'fight.win.say'): ("He doesn't follow you. But you hear that fucking report in your head all night.", 'eerie', None)},
 'ev_the_deserters': {
   'says': ("We quit the Reds. They had us shooting water thieves, kids, fucking everybody. We can fight. Take us or don't, but if the Reds hear you saw us, we're dead men.", 'desperate', 'asking'),   # his YES on our try, card 6.4
   (0, 'say'): ("I'm Benny. My brother goes his own way. The Reds will hear about this. They always hear.", 'desperate', 'serious'),
   (1, 'say'): ("(a Red sergeant, counting out twenty) Good. These two little shits ran from us a week ago.", 'cold', None),
   (2, 'say'): ("Thank you. We were never here.", 'desperate', 'serious')},
 'ev_the_casino_chip': {
   (0, 'chance.yes.say'): ("King. The damn king. Take it before I change my mind.", 'cold', 'funny'),
   (0, 'chance.no.say'): ("Seven. It's a bad night for sevens. Thank you very much.", 'cold', 'funny'),
   (1, 'say'): ("The lights were on twenty-four hours a day, and nobody looked up. Now everybody looks up. Go on.", 'eerie', 'serious')},
 'ev_the_wedding': {
   'says': ("Come on, come on! It's a wedding! Two families stop fighting today. Eat and drink, and if you have a gift, the gift table is the truck bed.", 'desperate', 'happy'),
   (0, 'say'): ("Ten! Then you eat like family. Take a plate for the road. The whole town will hear about it.", 'desperate', 'happy'),
   (1, 'say'): ("Eat, eat! Nobody counts at a wedding. Well, my aunt counts.", 'desperate', 'funny'),
   (2, 'say'): ("Next time, then. There's always another wedding. Or a funeral.", 'eerie', 'funny')},
 'ev_the_cave_cat': {
   'says': ("It's a lab cat. An American lion, they said, grown from a bone in Tule Springs. It took my arm and my partner. It sleeps in the wash. Kill it and the reward is yours. I just want to see that fucking thing dead.", 'desperate', 'asking'),
   (0, 'fight.win.say'): ("Thirty batteries. That's my whole savings. Thank you. Thank you.", 'desperate', 'happy'),
   (0, 'fight.lose.say'): ("It's still out there, and now it knows you.", 'eerie', None),
   (1, 'say'): ("It will be. Sooner or later it's everybody's fight.", 'eerie', 'serious')},
 'ev_the_scrap_pile': {
   'says': ("There's good copper in this one, but I need four hands. Help me pull it and we split it. It's an hour of work. Trades rules, half and half.", 'cold', 'asking'),
   (0, 'say'): ("Half and half is ten each. The Trades will hear that you work clean.", 'cold', 'happy'),
   (1, 'say'): ("You fucking rats! I know your faces! The whole Trades will know them!", 'a threat', None),
   (2, 'say'): ("Fine, that's more for me.", 'cold', 'serious')},
 'ev_the_night_walker': {
   'says': ("Don't be scared. I'm a nurse. I walk at night because the days are too hot. I have bandages and nobody to give them to. Can I walk with you to the next town?", 'desperate', 'asking'),
   (1, 'say'): ("Those bandages are worth eight batteries at any post. That's a fair trade at night.", 'cold', 'serious')},
 'ev_the_stuck_child': {
   'says': ("Help! My foot is stuck in the grate and the rain is coming. If I don't drown, it will be the raiders that get me. Please, fucking just help me.", 'desperate', 'asking'),   # HIS, card 5.4
   (0, 'say'): ("(a neighbour, leaning on her fence) That little girl ran home without even saying thanks. What, you want a fucking parade? Relax. The whole town already knows it was you who dug her out.", 'cold', 'funny'),   # his YES on our try, card 7.11
   (1, 'chance.yes.say'): ("I'm out! Thank you, thank you!", 'desperate', 'happy'),
   (1, 'chance.no.say'): ("It doesn't give. You dig her out anyway, and it takes forty-five minutes.", 'desperate', None)},
 'ev_the_cartel_checkpoint': {
   'says': ("Aye, tough guy. Let's see everything right now, or we cut your fucking head off. Or you can pay the tax and get the fuck out my face.", 'a threat', 'confident'),   # HIS, card 1.6
   (0, 'say'): ("That's eight batteries and a night of food. Go on through, and have a nice fucking day.", 'a threat', 'funny'),
   (1, 'chance.yes.say'): ("(the boss laughs) You got balls. Go. Nobody pays today.", 'a threat', 'funny'),
   (1, 'chance.no.fight.win.say'): ("Their cash box has twenty-five in it. The cartel will want it back.", 'a threat', None),
   (1, 'chance.no.fight.lose.say'): ("They take twenty, and they take their time making a point.", 'a threat', None),
   (2, 'say'): ("Long way around. Smart, maybe.", 'cold', None)},
 'ev_the_dog': {
   'says': ("Chato smells water. Four legs, three legs, he smells it better than any machine. Two batteries and he finds you a cistern nobody knows about.", 'desperate', 'asking'),
   (0, 'say'): ("There's a cistern under a gas station, with four nights of clean water. Chato wants a scratch.", 'desperate', 'happy')},
 'ev_the_mirror_man': {
   (0, 'chance.yes.say'): ("The screen shows static, then a picture of a stash under a billboard. It's real, and there are ten batteries in it.", 'eerie', None)},
 'ev_the_blue_patrol': {
   'says': ("Raiders hit a farm west of here. The family's still in the house. We're one gun short. Ride with us one hour and I'll pay you out of my own pocket, and the Blues don't forget who stood with us.", 'desperate', 'leader'),   # his YES on our try, card 6.2
   (0, 'fight.win.say'): ("Twenty batteries, like I said. The Blues remember who stood with us.", 'cold', 'leader'),
   (0, 'fight.lose.say'): ("Shit. The raiders got away. It's not all on you.", 'desperate', 'serious'),
   (1, 'say'): ("Busy. Everybody's busy until it's their farm burning.", 'cold', 'serious')},
 'ev_the_rodeo_man': {
   'says': ("My boss's ranch out by Moapa is dust. The cattle went when the feed trucks stopped coming. All I got left is this whip, braided by hand. It cracks louder than a pistol and it doesn't need bullets. Sixty batteries. In town they'd want a hundred.", 'desperate', 'asking'),
   (0, 'say'): ("Take care of it. It took my grandfather a whole winter.", 'desperate', 'serious'),
   (1, 'say'): ("Food. Okay. I can't braid food. It's yours.", 'desperate', 'serious'),
   (2, 'say'): ("Yeah. Nobody needs a cowboy in a city with no cows.", 'desperate', 'funny')},
 'ev_the_pool_hall_kid': {
   'says': ("The Golden Cue closed for good, so we make spears out of the cues. Two cues taped long with a knife on the tip. It reaches two houses, man, and it keeps a fucking dog off you. Twelve batteries. In the market it's seventeen.", 'cold', 'confident'),
   (1, 'say'): ("Four for the tape and the blade. Your tape job is ugly as shit, but it holds.", 'cold', 'funny')},
 'ev_the_spark': {
   'says': ("Nobody hires me. They see the vest and cross the street. Look, I'm not fucking crazy. It's four cells wired to a switch. If I go down, the switch lets go, and whoever is standing on me goes with me. You want a man nobody wants to get close to? Twelve batteries and I walk with you.", 'a threat', 'confident'),
   (0, 'say'): ("Good. Walk in front of me, not behind me. Everybody learns that the first day.", 'a threat', 'funny'),
   (1, 'say'): ("Home. Yeah. I'll eat first and think about home after.", 'desperate', 'serious'),
   (2, 'say'): ("Like everybody. It's okay. I'm used to the street.", 'desperate', 'serious')},
 'ev_the_broken_delivery': {
   'says': ("Hey! We're the {party} delivery to {toward|the next town}. The fucking axle went, and the convoy up the road doesn't stop for anybody. I've got medicine for a whole valley in the back and two guys with bats. Help me push it to the convoy and they'll pay you, I swear on my mother.", 'desperate', 'asking'),
   (0, 'say'): ("(the convoy boss, counting out eighteen) There. Now get off my fucking convoy.", 'cold', None),
   (1, 'fight.win.say'): ("You took the antibiotics and a box of crackers. The {party} will hear about this.", 'cold', None),
   (1, 'fight.lose.say'): ("Those two guys with bats could fight. You were wrong about them.", 'a threat', 'funny'),
   (2, 'say'): ("Yeah. The convoy left us too.", 'desperate', 'serious')},
 'ev_the_convoy_robbers': {
   'says': ("Shh. Get the fuck down. That's the {party} convoy coming, headed to {toward|wherever}. We hit it at the bend. You want a share? Hold the back, and nobody who matters gets hurt.", 'a threat', 'confident'),
   (1, 'say'): ("(the convoy boss) Twelve for the warning. And that skinny asshole in the bushes saw your face.", 'a threat', 'serious'),
   (2, 'say'): ("Smart. You never saw me.", 'a threat', 'confident')},
 'ev_the_robbers_remember': {
   'says': ("You. You're the motherfucker who warned the {party}. Two of my guys are in their pen now because of you. I'm not here to kill you. I'm here for what they cost me, and that's twenty.", 'a threat', 'serious'),
   (0, 'say'): ("Twenty. Now we're nothing to each other. That's the best thing I can be.", 'cold', 'serious'),
   (2, 'say'): ("Ha. With the {party}. Okay, man. You're funny. I'll be around.", 'a threat', 'funny')},
 'ev_the_cairn': {
   'says': ("Count the stones, friend. There's one for every car that tried the pass after the dollar went. Fifty-one. The ones that made it don't get a stone. Leave a battery on the pile and you make it down. Everybody who left one made it down. I counted them too.", 'eerie', 'serious'),
   (0, 'say'): ("Good. Keep left at the burned bus. Right goes to the drop.", 'eerie', 'serious'),
   (1, 'chance.no.fight.win.say'): ("Two coyotes, thin as wire, come off the rocks. When it's over, the stone man adds two stones.", 'eerie', None)},
 'ev_the_last_bus': {
   'says': ("We're going over to Pahrump. My cousin says there's well water there and nobody counts it. I've got thirty-two people on this bus. The brakes are cooked to shit from the grade, and the next part is downhill. You got a man who knows brakes? We'll pay what we have.", 'desperate', 'asking'),
   (0, 'say'): ("Here's twelve batteries and two bags of tortillas. Thirty-two people are waving at you out the back window.", 'desperate', 'happy'),
   (1, 'say'): ("Fourteen. We needed brakes more than food, but okay.", 'desperate', 'serious'),
   (2, 'say'): ("Okay. We'll go slow. Pray for slow.", 'desperate', 'serious')},
 'ev_the_rock_tax': {
   'says': ("The pass is ours. Nobody else clears the rockslides, so everybody pays the rock tax. Five batteries. Or pick up a shovel. We've got a slide right there, and two hours of digging gets you through free.", 'cold', 'political'),
   (0, 'say'): ("Five. Mutual aid, friend. The rocks don't give a shit who's in charge.", 'cold', 'political'),
   (1, 'say'): ("You dug good. Here's four for the extra rocks. Nobody owns this pass, and everybody works it.", 'cold', 'political')},
 'ev_the_raid_wagon': {
   'says': ("The {raider} hit the {raided} town last night. Those bastards took the water, the cells, and my cousin's truck. They're walking home with it right now. You can see their dust. I'm going to my sister's. You got a little food for the road?", 'desperate', 'asking'),
   (0, 'say'): ("God bless you. Everybody from the {raided} town remembers the ones who gave.", 'desperate', 'happy'),
   (1, 'fight.win.say'): ("(Lupe's cousin, out of breath) You got my truck back, and twenty-eight batteries off those bastards? God bless you.", 'desperate', 'happy'),
   (2, 'say'): ("Yeah. Everybody's walking today.", 'desperate', 'serious')},
 'ev_the_looter': {
   'says': ("The {raider} already took the good shit, and they left the doors open. Everybody's in there taking what's left. There's a pharmacy nobody found yet, man. You want in?", 'cold', 'confident'),
   (1, 'say'): ("Put it back for who? For the {raider}? They'll be back next week for the fucking TV.", 'cold', 'funny')},
 'ev_the_egg_tape': {
   'says': ("Listen to this. Somebody tapes cassettes to the fences. It's the same voice every time, reading the price of eggs, and every week the price is higher. This one says a dozen eggs, one hundred ninety dollars. Dollars, bro. Who the hell is still counting in dollars?", 'eerie', 'serious'),
   (0, 'say'): ("After the eggs comes milk. After the milk, ten seconds of a crowd breathing. Then the date, and the date is next week.", 'eerie', None),
   (2, 'say'): ("Yeah. Don't listen. That's what I should have done.", 'eerie', 'serious')},
 'ev_the_buffet_sign': {
   'says': ("It comes on every night at the same time and says the buffet is nine ninety-nine. Somebody still pays for the cell. My boy watches it for the food. He thinks if he watches long enough, they'll open.", 'desperate', 'serious'),
   (1, 'say'): ("There were six batteries in the cell. The sign goes dark. The boy doesn't cry. He just keeps looking at it.", 'eerie', None)},
 'ev_the_debt_follows': {
   'says': ("Your crew owes. Not you. One of your men signed for a loan with the Mob before he walked with you. It's forty batteries plus interest, and a debt doesn't care who you work for now. Pay half today and we write it closed, or we take him.", 'cold', 'confident'),
   (0, 'say'): ("Closed. Clean. I'll write your name in the good column.", 'cold', 'confident'),
   (1, 'say'): ("Sensible. He'll work it off. They always do, eventually.", 'cold', 'confident'),
   (2, 'say'): ("We always find you. It's sixty next time. The ledger doesn't sleep.", 'cold', 'confident')},
 'ev_the_three_oclock_bell': {
   'says': ("Too many people died during the crash and they did not get to connect with God. Nobody sent them off, so when I can, I burden this duty. Pray with me tonight, hijo, it will only be a minute.", 'eerie', 'serious'),   # HIS, card 1.16
   (0, 'say'): ("Thirty-one doors. He says each number out loud. Nobody opens one.", 'eerie', None),
   (1, 'say'): ("That's one candle for each house, and that's tonight's street. Thank you.", 'eerie', 'serious')},
 'ev_the_lake_water': {
   'says': ("Lake water! It's from Lake Mead, the deep intake, the third straw, and it's boiled twice. It's three batteries a jug. Out here food and water are the same thing, friend, you know that.", 'desperate', 'confident'),
   (1, 'say'): ("It's lower every year. The first straw's been sucking air since 2022, the second since 2027. The third is the last one. After that we drink the river, and the river belongs to Arizona.", 'eerie', 'serious'),
   (2, 'say'): ("Okay. The sun will sell it to you later, and it charges more.", 'cold', 'funny')},
 'ev_the_short_box': {
   'says': ("Boss. I gotta be honest. My nephew is on an oxygen machine in Henderson. I grabbed extra batteries.", 'desperate', 'serious')},   # HIS, card 1.11
 'ev_the_swollen_cans': {
   'says': ("Six of the cans from the last town are swelling at the ends. My grandmother said a can that swells will kill you, and she lived through the last time the money went bad.", 'desperate', 'serious'),
   (0, 'say'): ("Three nights of food go into a ditch. Nobody gets sick.", 'cold', None),
   (1, 'chance.no.say'): ("{man} is sick all night with cramps, then double vision. {man} will be weak for days.", 'desperate', None)},
 'ev_the_old_job': {
   (0, 'say'): ("{man} draws the side door, the loading dock, and the bend in the road in the dirt for everybody. {place} is on your map now.", 'cold', None)},
 'ev_the_last_canteen': {
   'says': ("I'm going to break {other}'s face unless you solve this shit right now.", 'a threat', 'serious')},   # HIS, card 2.12
 'ev_the_plasma_van': {
   'says': ("We pay four batteries a pint, right there on the cot. We test you first. The hospitals on the Strip buy everything we take. {man} there looks healthy. He'll be up and walking again by tomorrow.", 'cold', 'confident'),
   (0, 'say'): ("After an hour on a cot, {man} comes back pale and four batteries heavier, and will be slow for a day.", 'cold', None),
   (1, 'say'): ("(the man in the van shrugs) Suit yourself. There's a line behind you.", 'cold', None)},
 'ev_the_rent_crew': {
   'says': ("The bank sold the whole street to a man with a crew, and now the crew collects rent in batteries. Three a week. I paid it for three years. This week I don't have it, so they're taking my fucking door off.", 'desperate', 'serious')},
 'ev_the_green_pool': {
   'says': ("Every house on this street was foreclosed in the first crash, and nobody ever drained the pools. Now they're the only water for a mile, green and full of mosquitoes. You can have some if you carry it.", 'desperate', 'serious'),
   (1, 'chance.no.say'): ("{man} is burning up by night. Maybe it was the mosquitoes, maybe the water.", 'desperate', None)},
 'ev_the_timeshare_man': {
   'says': ("Folks! Ninety minutes of your time and breakfast is on us. Real eggs, from real chickens, out back. Vacation ownership is still the smartest money in Nevada. Ask me about week thirty-two.", 'eerie', 'funny')},   # his YES on our try, card 8.14
 'ev_the_picket_line': {
   'says': ("The casino pays us in its own chips now. They're good at its buffet and its store and nowhere else, and the buffet doubled its damn prices. So we stopped working. Don't cross the line. If you have food, we're on day nineteen.", 'desperate', 'political')},
 'ev_the_dead_atm': {
   'says': ("It still has power, from a battery inside, I think. Every morning I put my card in, and it says my balance is zero. Every morning I believe it a little less. Open it if you want. I just want to see it say something else.", 'eerie', 'serious'),
   (0, 'say'): ("Inside are forty thousand in twenties and the machine's own battery, still good. You take the battery. The screen goes dark in the middle of a word.", 'eerie', None)},
 'ev_the_solar_cart': {
   (1, 'say'): ("Food, not batteries. He eats the first can before he lets go of the cart.", 'desperate', None)},
 'ev_the_water_tank': {
   (0, 'say'): ("He takes six batteries and shakes your hand. He shows you how to bleed the air out of the line before he goes.", 'cold', None)},
 'ev_the_seed_library': {
   (0, 'say'): ("That's three batteries for the library, she says, and she writes your name on the card in pencil. It's due back next year.", 'cold', 'funny'),
   (1, 'say'): ("It's two hours with a drawer under each arm. At {town} she sets the catalogue on a table and opens for business.", 'cold', 'happy')},
 'ev_the_runaway_cook': {
   (0, 'say'): ("With a stick he draws the gate, the yard, and the room where {boss} sleeps in the dirt. Then he's gone up the wash.", 'eerie', None)},
 'ev_the_leaderless': {
   (0, 'say'): ("He takes three nights of food up front. He hands you his rifle to hold while he eats, and asks for it back after.", 'cold', None)},
 'ev_the_clients_runner': {
   'says': ("{job_from} sent me about your job, the {job}. They need it sooner than you said. If you push, they'll remember it. If you don't, they'll remember that too.", 'cold', 'serious')},
 'ev_the_rival_crew': {
   'says': ("Heard {job_from} gave you their job, the {job}. They gave it to us first, before you came along. Walk away and nobody gets hurt. Or pay us to walk away. Your fucking call.", 'a threat', 'confident'),
   (0, 'say'): ("Four batteries go in his saddlebag. The motorbike goes the other way, and so does his crew.", 'cold', None)},
 'ev_the_tribute_box': {
   (1, 'say'): ("There are six batteries in the box. The man walks off. In {town} they say you took over where {boss} stopped.", 'cold', None)},
 'ev_the_empty_place': {
   (0, 'say'): ("It takes two hours with a crowbar. The sign goes on the cart to your place, and the squatters stop arguing.", 'cold', None)},
 'ev_the_second_chance': {
   'says': ("The job in {deed_town} went bad. It happens to everybody once. There's a smaller one tonight. The pump on the east side needs a crew to sit on it for four hours. Do it, and we'll talk to you again.", 'cold', 'leader'),
   (0, 'say'): ("You sit four quiet hours on the pump. The elder gives you three batteries and a nod. {deed_town} will talk to you again.", 'cold', 'happy')},
 'ev_the_basket': {
   'says': ("You did right by {deed_town}. People there won't say it to your face, so I came out to say it. And I brought this, bread from the oven behind the church, and peppers.", 'desperate', 'happy'),
   (0, 'say'): ("That's four nights of bread and peppers. She waves the whole way back to {deed_town}.", 'desperate', 'happy')},
 'ev_the_volunteer': {
   (0, 'say'): ("He takes two nights of food up front and shakes everybody's hand, twice.", 'desperate', 'happy')},
 'ev_the_warning': {
   (0, 'say'): ("It's an hour and a half the long way. From the hill you can see them under the overpass, still waiting.", 'eerie', None)},
 'ev_the_good_price': {
   (0, 'say'): ("That's five nights of beans and rice off the mule, for three batteries.", 'cold', None)},
 'ev_the_pit_fighter': {
   'says': ("So you're the crew. In the pit they say there's {company_men} of you and not one of you motherfuckers could take me one on one. Me and my brother will take on your best, right here. You win, I tell the pit I lost. I win, I tell them louder.", 'a threat', 'confident'),
   (0, 'fight.win.say'): ("(he gets up spitting blood and laughing) Okay. Okay, motherfucker. I'll tell them.", 'a threat', 'funny')},
 'ev_the_bend_clears': {
   'says': ("Hey! Big crew! Relax! The men on the next bend were waiting for a cart, not for you. Give us a minute and the road is yours. Nobody's fucking dying today, right?", 'desperate', 'asking')},
}


# lines other lanes added to these two mouths after the freeze (11/20), read and kept as they are: marked, not rewritten
READ = {SAYS_M: [
  ("Whoa, whoa. There's {company_men} of you, all carrying. Nah. This toll ain't for a crew like yours, boss. We were waiting on somebody smaller. We're gone.", 'desperate', 'funny'),
  ("Everybody on the 95 talks about your crew. You're {company_men} deep and nobody fucks with you. Take me. I carry water, I dig, I learn the rest. I'm not going back to {town}.", 'desperate', 'asking')],
 ANS_M: [
  ("They roll the drums into the ditch and walk off the road without turning their backs on you.", 'a threat', None),
  ("Closed. Sure. Whatever you say. They go, and by night {town} hears a crew made the toll men walk.", 'cold', 'funny'),
  ("He eats like he hasn't in a week. Then he picks up the heaviest pack without being asked.", 'desperate', None),
  ("He argues. Then he goes, walking backwards a while, watching your crew.", 'desperate', None),
  ("They walk off with the wrench and a story. The pit will be loud tonight.", 'a threat', None),
  ("Then the pit says you were scared. He walks off swinging the wrench.", 'a threat', None),
  ("Five men come down off the overpass and walk out into the scrub, looking back the whole way.", 'a threat', None),
  ("They were waiting for a cart. They got you.", 'a threat', 'funny'),
  ("They had the high ground and they used it.", 'a threat', None)]}
# his own lines, by the card that holds his words and the voice-to-text slips fixed in the game (THE VOICE HOLDS H7 holds them)
HIS = {('ev_the_stuck_child', 'says'): ('words-two-hw05-04-curse-a-little-girl-11-21', [['great', 'grate']])}


def J(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return json.load(f)


def at(o, path):
    for k in path.split('.'):
        o = o[k]
    return o


def put(o, path, v):
    ks = path.split('.')
    for k in ks[:-1]:
        o = o[k]
    o[ks[-1]] = v


def main():
    D = J(FILE)
    E = {e['id']: e for e in D['events']}
    miss = [k for k in R if k not in E]
    if miss:
        print('events not in the file:', miss)
        return 1
    if '--check' in sys.argv:
        bad = []
        for eid, ch in R.items():
            for k, v in ch.items():
                now = E[eid]['says'] if k == 'says' else at(E[eid]['opts'][k[0]]['fx'], k[1])
                if now != v[0]:
                    bad.append(eid + ' ' + str(k))
        print('the road holds the rewrite' if not bad else 'NOT the rewrite: ' + ', '.join(bad[:8]))
        return 1 if bad else 0
    raw = open(os.path.join(ROOT, FILE), encoding='utf-8').read()
    marks = {SAYS_M: [], ANS_M: []}
    for eid, ch in R.items():
        for k, (line, sc, se) in ch.items():
            old = E[eid]['says'] if k == 'says' else at(E[eid]['opts'][k[0]]['fx'], k[1])
            jo, jn = json.dumps(old, ensure_ascii=False), json.dumps(line, ensure_ascii=False)
            a = raw.index('"id": "%s"' % eid)
            b = raw.find('"id": "ev_', a + 8)
            b = len(raw) if b < 0 else b
            seg = raw[a:b]
            if old != line:
                if seg.count(jo) < 1:
                    print('not found:', eid, k, old[:60])
                    return 1
                seg = seg.replace(jo, jn, 1)
                raw = raw[:a] + seg + raw[b:]
            mk = {'line': line, 'scary': sc, 'second': se, 'by': 'WORDS FOUR 12/6'}
            if (eid, k) in HIS:
                mk['his'], mk['slips'] = HIS[(eid, k)]
            (marks[SAYS_M] if k == 'says' else marks[ANS_M]).append(mk)
    for m, rows in READ.items():
        marks[m] += [{'line': l, 'scary': sc, 'second': se, 'by': 'WORDS FOUR 12/6, read and kept'} for l, sc, se in rows]
    json.loads(raw)
    with open(os.path.join(ROOT, FILE), 'w', encoding='utf-8') as f:
        f.write(raw)
    M = J(MARKS)
    for m, rows in marks.items():
        seen, keep = set(), []
        for x in rows:
            if x['line'] not in seen:
                seen.add(x['line'])
                keep.append(x)
        M[m] = keep
    with open(os.path.join(ROOT, MARKS), 'w', encoding='utf-8') as f:
        json.dump(M, f, indent=1, ensure_ascii=False)
        f.write('\n')
    S = J(SWITCH)
    S['open'] = [g for g in S.get('open') or [] if g.get('mouth') not in (SAYS_M, ANS_M)] + [dict(GO, mouth=SAYS_M), dict(GO, mouth=ANS_M)]
    with open(os.path.join(ROOT, SWITCH), 'w', encoding='utf-8') as f:
        json.dump(S, f, indent=1, ensure_ascii=False)
        f.write('\n')
    print('the road: %d stranger lines, %d answers rewritten and marked; both mouths open on his word' % (len(marks[SAYS_M]), len(marks[ANS_M])))
    return 0


if __name__ == '__main__':
    sys.exit(main())
