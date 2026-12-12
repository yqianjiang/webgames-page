const y={rows:4,tiles:8,lives:3,objectives:[16,20,24],gametimeTick:15e3,idleAfter:6e4,retainedAttempts:5e3,maxImportBytes:3e6,revealTimes:[180,440,800,1300],defaultReveal:440,clearDuration:170,reviewAfter:3456e5,practiceMix:{familiar:.7,shaky:.25,new:.05},variantTileChance:.18,focusChance:.48,mastery:{minTries:8,recentTries:12,variety:3,accuracy:.85,streak:4,typicalMs:7500}},H={do:["助动词 do","Do-support"],be:["Be 与主谓一致","Be & agreement"],perfect:["完成时","Perfect aspect"],prep:["介词搭配","Preposition patterns"],form:["动词形式","Verb patterns"],noun:["冠词与数","Articles & countability"],word:["词性","Word forms"],tense:["时态与时间线索","Tense in context"],passive:["被动语态","Passive voice"],phrases:["短语动词","Phrasal verbs"],chunks:["口语搭配","Spoken collocations"],modal:["情态与推测","Modality"],clauses:["从句与条件","Clauses & conditions"],discourse:["衔接与委婉表达","Discourse & tact"]},ft={w:"work",m:"meeting",s:"social",l:"life"},mt=[["do-i","do",1,"Direct present-simple questions with I, you, we or they use do + subject + base verb.","does/is/are","w|Where {} you usually log bugs?|do","m|How often {} we review the queue?|do","s|What {} you normally do after work?|do","l|Which exit {} I normally take for the library?|do","l|When {} the shops usually close on Sundays?|do"],["does","do",1,"With a singular third-person subject, the auxiliary does carries the agreement and the main verb stays in its base form.","do/are/is","w|How {} the app handle time zones?|does","m|How often {} Mia run the planning call?|does","s|Where {} your brother live these days?|does","l|When {} the last train leave on weekdays?|does","l|Which entrance {} the clinic use after six?|does"],["dont","do",1,"Use don’t with I, you, we or they, and doesn’t with a singular third-person subject.","doesn't/don't/isn't/aren't","w|We {} deploy on Fridays as a rule.|don't","m|The agenda {} include a budget update.|doesn't","s|I {} drink coffee after lunch.|don't","l|This ticket {} cover the airport bus.|doesn't","l|These lifts {} go down to the car park.|don't"],["did","do",1,"For an ordinary question about a finished past time, use did and the base form of the verb.","do/does/was/were","w|What {} you change in yesterday's build?|did","m|Who {} we invite to last week's call?|did","s|Where {} you meet Sam last summer?|did","l|How much {} the repair cost last month?|did","l|Which route {} the bus take during yesterday's strike?|did"],["emphatic-do","do",2,"Emphatic do, does or did comes before a base verb and can correct an assumption.","do/does/did/is","w|It looks inactive, but the job {} still run every night.|does|do/is","m|I {} send the notes yesterday. Let me forward them again.|did","s|She {} live nearby. I see her in the park most mornings.|does|do/is","l|We {} need both keys. The front door and the garage use different locks.|do|does/is","w|They {} pay us last week. The money cleared on Friday.|did"],["be-now","be",1,"Present be agrees with its subject. It links the subject to an adjective or forms the present progressive.","am/is/are/be","w|The latest build {} ready to test now.|is","m|Two people {} still on mute.|are","s|I {} free after six today.|am","l|The parcel lockers {} next to the pharmacy.|are","l|Your room {} on the second floor.|is"],["be-past","be",1,"Use was with I or a singular subject and were with you or a plural subject in ordinary past statements.","was/were/am/is/are","w|The staging logs {} empty yesterday morning.|were","m|I {} in a different call when you rang.|was","s|You {} the first person I met at the party.|were","l|Our room {} freezing when we checked in.|was","l|Both platforms {} packed during yesterday's strike.|were"],["be-infinitive","be",1,"After a modal or infinitival to, use the base form be.","am/is/are/been/being","w|The fix should {} ready before lunch.|be","m|We need to {} clear about who's doing what.|be","s|I'll {} there in ten minutes.|be","l|The tap might {} loose.|be","l|You have to {} home to sign for the parcel.|be"],["there","be",2,"In standard there is/are and there was/were, be agrees with the noun phrase that follows.","is/are/was/were","w|There {} two blockers right now.|are","m|There {} just one item on today's agenda.|is~was","s|There {} six of us at dinner last night.|were","l|There {} no hot water when we checked in.|was","l|There {} usually a queue at this time of day.|is~was"],["havent","perfect",1,"After have or haven’t, use the past participle.","decide/finish/receive/hear/figure","m|We haven't {} on a launch date yet.|decided","w|I haven't {} the report yet. I'm still writing the last section.|finished","w|They haven't {} the feedback. The email never arrived.|received","s|I haven't {} from Jo since the party.|heard","l|We haven't {} out why the boiler keeps switching off.|figured"],["has-participle","perfect",1,"Has takes the past participle. Irregular verbs often have a distinct participle.","wrote/went/took/broke/spoke","w|Maya has {} a guide for new starters.|written","m|The chair has already {} to the supplier about the delay.|spoken","s|Ben's away. He has {} to visit his sister.|gone","l|Someone has {} my umbrella from the stand.|taken","l|The latch has {} again. It won't stay shut.|broken"],["had-participle","perfect",2,"Had + past participle places an event before an already established past point.","leave/send/see/lose/speak","w|By the time I spotted the typo, I'd already {} the email.|sent","m|When I joined the call, the guest had already {}.|left","s|I'd never {} her before we got introduced on Friday.|seen","l|When he reached the gate, he realised he'd {} his boarding pass somewhere.|lost","w|By then, she'd {} to both teams and briefed the lead.|spoken"],["been","perfect",2,"Use been in have been + adjective, place expression, or -ing verb.","be/being/was/were","w|I've {} testing the fix since nine.|been","m|The new room has {} free since lunch.|been","s|Have you ever {} to Porto?|been","l|We've {} waiting at the stop for twenty minutes.|been","l|The lift has {} out of order all week.|been"],["since-for","perfect",1,"Use since for a starting point and for for a duration that extends to the present.","since/for/ago/at","w|I've worked here {} 2022.|since","m|We've been on this call {} half an hour.|for","s|I haven't seen them {} we left uni.|since","l|I've lived in this flat {} three years.|for","l|The heating hasn't worked {} Monday.|since"],["perfect-time","tense",2,"Use the simple past with a finished date. An unfinished period or an experience up to now can take the present perfect.","have/has/did/were","w|What {} you merge at four yesterday?|did","m|How many proposals {} we reviewed so far?|have","s|Where {} they go on holiday last June?|did","l|How many times {} the boiler failed since January?|has","l|When {} you last renew your passport?|did"],["background","tense",2,"The past progressive uses was or were + -ing for an ongoing action in the background.","was/were/am/is/are/did","w|At nine last night, I {} still debugging the upload.|was","m|We {} taking notes when the call dropped.|were","s|She {} walking home when she bumped into Jo.|was","l|Both of us {} getting off the bus when the rain started.|were","l|The kettle {} boiling when the power went out.|was"],["stative","tense",2,"In these meanings, own, contain, belong, mean and depend commonly take the simple present.","owning/containing/belonging/meaning/depending","w|Our team {} the domain. The client owns the app.|owns","m|That little padlock {} external guests can't join.|means","s|Does this scarf {} to anyone here?|belong","l|The smaller bottle {} exactly 250 ml.|contains","l|Whether we need a visa {} on our citizenship.|depends"],["timeline","tense",2,"A present form commonly follows future time markers such as as soon as, once, before and when.","will get/will arrive/will end/will see/will cool","w|I'll ping you as soon as I {} the logs.|get","m|Let's start once the client {}.|arrives","s|I'll ask Jo when I {} her tonight.|see","l|Please text me before the film {}.|ends","l|Put the lid on once the soup {} down.|cools"],["responsible","prep",1,"Be responsible for names a duty. Look forward to takes a noun or an -ing form.","at/of/on/in","w|Who's responsible {} keeping the wiki up to date?|for","m|I'm responsible {} sending out the agenda.|for","s|I'm looking forward {} seeing everyone again.|to","l|We're looking forward {} the long weekend.|to","l|The tenant is responsible {} replacing light bulbs.|for"],["familiar","prep",1,"Use familiar with for the person who knows something and depends on for a condition or deciding factor.","at/of/in/for","w|Are you familiar {} this codebase?|with","m|It depends {} how much time we've got.|on","s|I'm not familiar {} that band.|with","l|The price depends {} the length of your stay.|on","l|Are you familiar {} the local bus routes?|with"],["at-on-in","prep",1,"At introduces a clock time, on a named calendar day, and in a month, year or part of the day.","at/in/on/of","w|The automated report runs {} nine every weekday.|at","m|Can we move the review to the slot {} Tuesday morning?|on","s|We met {} October, just after I moved here.|in","l|The bus arrives {} half past seven exactly.|at","l|The bins only get collected {} Fridays.|on"],["object-prep","prep",2,"Object to, insist on, apologise for, and succeed in take a noun or an -ing form.","at/of","w|They objected {} collecting extra personal data.|to","m|She insisted {} seeing the full figures first.|on","s|He apologised {} leaving without saying goodbye.|for","l|We finally succeeded {} getting a signal upstairs.|in","l|I object {} paying extra for a seat I already booked.|to"],["changes-prep","prep",2,"Use prevent someone from doing, provide someone with something, and remind someone of something familiar.","at/in","w|This check prevents old versions of the app {} changing shared settings.|from","m|Can you provide the team {} a copy of the brief?|with","s|That song reminds me {} school discos.|of","l|The lock prevents the window {} opening all the way.|from","l|The hostel provides every guest {} a clean towel.|with"],["adjective-prep","prep",2,"Aware of, eligible for, and consistent with are established adjective patterns.","at/on","w|Are you aware {} the permissions issue?|of","m|That estimate is consistent {} what we saw last quarter.|with","s|I'm aware {} the change of plan. Jo called earlier.|of","l|Are students eligible {} a discount on monthly passes?|for","l|The address you entered isn't consistent {} the one on your ID.|with"],["verb-ing","form",1,"After avoid, finish, keep, mind or suggest in these patterns, use the -ing form.","touch/check/talk/wait/move","w|Avoid {} the settings while the update is running.|touching","m|I suggest {} the demo to next week.|moving","m|Let's finish {} the figures before we send them.|checking","s|Would you mind {} outside for a minute?|waiting","l|The driver kept {} even after we lost the signal.|talking"],["infinitives","form",1,"Decide, agree, offer, manage and afford can take to + base verb.","waiting/helping/arriving/fix/replace","w|I offered {} with the migration.|to help","m|We agreed {} until the tests had passed.|to wait","s|They managed {} before the speeches began.|to arrive","l|The landlord decided {} the broken heater.|to replace","l|I can't afford {} the bike twice in one month.|to fix"],["bare-verb","form",1,"After can, should, must and auxiliary did, use the base form of the main verb.","works/working/worked/checking/checked","w|Could you {} the build logs for me?|check","m|This plan should {} with either vendor.|work","s|Did you {} there over the summer?|work","l|You must {} in before you go through security.|check","l|The old key might still {} in the side door.|work"],["verb-s","form",1,"A simple-present affirmative with a singular third-person subject normally takes an -s or -es form.","work/working/check/checking","w|The job {} the queue every ten minutes.|checks","m|That slot {} for everyone on the review team.|works","s|Jo {} at a bakery on Saturdays.|works","l|The train guard normally {} tickets after the first stop.|checks","l|My spare key only {} on the front door.|works"],["used-to","form",2,"Used to + base verb is a past habit. Be/get used to + -ing expresses familiarity or adjustment.","work/working/get up/getting up/cycle/cycling","w|I'm getting used to {} with two screens.|working|work","m|We used to {} in the office every Monday.|work|working","s|I'm used to {} early, even on holiday.|getting up|Get up","l|We used to {} to school before the road got busier.|cycle|cycling","l|It took me weeks to get used to {} on the right.|cycling|cycle"],["verb-meaning","form",3,"Stop doing ends an activity. Stop to do pauses another activity. Remember to do is a reminder. Remember doing recalls a past event.","posting/to post/pick/to pick/to lock/locking/to meet/meeting","w|As soon as the bot is retired, it'll stop {} status updates altogether.|posting|to post","m|On the way here, we stopped {} up the meeting badges and then carried on to the venue.|to pick|pick","s|I still remember {} you at the picnic years ago.|meeting|to meet","l|If you're last out tonight, remember {} the back door.|to lock|lock","l|Could you remember {} the parcel on your way to work tomorrow?|to post|post"],["a-an","noun",1,"Choose a or an by the initial sound of the following word. These phrases introduce one member of a group.","a/an","w|We need {} one-page brief for each proposal.|a","m|Let's take {} hour to look at the options.|an","s|I met {} university lecturer at the party.|a","l|The flat has {} unusually small kitchen.|an","l|I'm looking for {} European adapter.|a"],["quantity","noun",1,"Use many with plural countable nouns and much with uncountable nouns. A piece of can count an item of advice or information.","many/much/piece/number","w|How {} feedback did we get after the release?|much","m|How {} teams have signed off so far?|many","s|Can I give you a {} of advice?|piece","l|How {} luggage can I take on the coach?|much","l|How {} bags can I check in?|many"],["count-nouns","noun",1,"Advice, equipment, luggage, information and feedback are normally uncountable in these meanings.","advices/equipments/luggages/informations/feedbacks","w|The old {} is going back to the supplier.|equipment","m|Your {} was helpful. We made both changes.|feedback","s|Some friendly {}: book a table before seven.|advice","l|Where can we leave our {} until check-in?|luggage","l|Is there any {} about the replacement bus?|information"],["little-few","noun",2,"Use a few with plural countable nouns and a little with uncountable nouns.","few/little/many/much","w|Can we have a {} more details before we start?|few","m|We only need a {} more time to wrap up.|little","s|I know a {} people who live round here.|few","l|Could I have a {} more water, please?|little","l|There are a {} seats left near the window.|few"],["each-every","noun",2,"Each, every and one of take different complements. Each or every + singular noun, and one of + plural noun.","desk/desks/room/rooms/invite/invites/key/keys","w|Every {} has its own charging cable.|desk|desks","m|One of the {} went to an old address.|invites|invite","s|Each {} has space for two guests.|room|rooms","l|I lost one of the {} to the front door.|keys|key","l|There is a new lock on each {} in the hostel.|room|rooms"],["irregular-plural","noun",2,"Person, child, foot and criterion have the ordinary plurals people, children, feet and criteria.","child/person/foot/criterion/childs/foots/criterions","w|We've agreed on three screening {} for the role.|criteria","m|There are eight {} on the call today.|people","s|Their two {} go to the same school.|children","l|My {} hurt after walking all day.|feet","l|The two main {} are price and distance from the station.|criteria"],["adj-adv","word",1,"Use an adverb to modify an action and an adjective after a linking verb such as look, seem or sound.","careful/carefully/clear/clearly/quiet/quietly","w|Read the notes {} before changing anything.|carefully|careful","m|Could you explain that more {}? I'm still lost.|clearly|clear","s|The cafe looks {} today. Shall we go in?|quiet|quietly","l|Please shut the door {}. The baby is asleep.|quietly|quiet","l|Be {} on those steps. They're wet.|careful|carefully"],["noun-verb","word",2,"In these pairs, advice, practice and choice are nouns. Advise, practise/practice and choose are verbs.","advice/advise/practice/practise/choose/choice","w|The lead gave me some practical {} about code reviews.|advice|advise","m|Could you {} us on which option to take?|advise|advice","s|I need to {} introducing myself in English.|practise~practice|practised/practising","l|It's your {}. Which route would you prefer?|choice|choose","l|You can {} whichever seat is free.|choose|choice"],["ed-ing-adj","word",2,"The -ed adjective commonly describes the person experiencing the feeling, and -ing the thing that causes it.","confusing/confused/frustrating/frustrated/exciting/excited/interesting/interested","w|Different labels for the same button make the layout {} to new users.|confusing|confused","m|I'm {} about the dates. Which one is final?|confused|confusing","s|We're really {} about the trip next week.|excited|exciting","l|Having to re-enter the same details three times is {}.|frustrating|frustrated","s|Are you {} in joining us on Sunday?|interested|interesting"],["depend-word","word",2,"Track where the word is used. After to use a verb, before a noun use an adjective, and after of use a noun or -ing form.","rely/reliable/reliably/reliability","w|We need a {} way of checking these figures.|reliable","m|We need to {} on the results from a second test.|rely","s|Sam is very {}. If he says he'll be there, he will.|reliable","l|The main problem is the {} of the heating. It keeps cutting out.|reliability","l|The ferry runs {} even when it's windy.|reliably"],["passive-be","passive",1,"Be + past participle places the thing affected in subject position.","send/store/hold/make/check","w|A copy is {} on a separate drive every night.|stored","m|The invites are {} by the organiser on Mondays.|sent","s|The festival is {} in the park every summer.|held","l|These bowls are {} by hand.|made","l|Bags are {} at the entrance.|checked"],["passive-modal","passive",2,"A modal passive uses modal + be + past participle.","be/been/being/have","w|Every change must {} approved by another developer.|be","m|The minutes should {} circulated before Friday.|be","s|The picnic might {} moved indoors if it rains.|be","l|The form can {} submitted online.|be","l|These keys must {} returned by noon.|be"],["passive-ing","passive",2,"The progressive passive uses be + being + past participle.","been/be/doing/having","w|The servers are {} patched right now.|being","m|The suppliers were still {} interviewed when we left.|being","s|The room is {} set up for the party as we speak.|being","l|That road is {} resurfaced this week.|being","l|Your flat was {} painted when I walked past.|being"],["passive-perfect","passive",2,"The perfect passive uses have/has/had + been + past participle.","be/being/was/were","w|The duplicate accounts have {} removed.|been","m|Has the room already {} booked?|been","s|Our table had {} given away before we arrived.|been","l|The lifts have {} repaired and are working again.|been","l|All of the parcels have now {} delivered.|been"],["causative","passive",3,"Have/get + object + past participle describes arranging for work to be done or something happening to the object.","check/repair/replace/cut/cleaning","w|We're having the wiring {} before we move in.|checked","m|Let's get the broken microphone {} before the next event.|replaced","s|I had my hair {} yesterday. It's much shorter now.|cut","l|Can I get this zip {} here?|repaired","l|We need to have the windows {} before the handover.|cleaned"],["phrasal-follow","phrases",1,"Follow up on means take further action about something. Get back to means reply later. Look into means investigate.","follow down/get back at/look after","w|Could you {} the cause of the crash and report back?|look into","m|I'll check the diary and {} you with an answer.|get back to","m|We need to {} the open request with the supplier.|follow up on","s|I'll ask Sam and {} you about Saturday.|get back to","l|The council said it would {} why the lights keep going out.|look into"],["phrasal-objects","phrases",2,"A pronoun goes between a separable phrasal verb and its particle in these patterns.","turn off it/bring up it/hand in it/pick up them/write down it","w|The test machine's making a strange noise. Can you {}?|turn it off","m|If the budget comes up at lunch, please don't {} with the client yet.|bring it up","s|They're waiting at the station. Could you {} on your way?|pick them up","l|Once you've signed the form, {} at the front desk.|hand it in","l|That's the door code. Can you {} somewhere safe?|write it down"],["move","phrases",2,"Move on to introduces a new item. Move forward with means proceed with a plan. Move out of means leave a place.","move on with/move out to/move forward of/move out with","m|We've covered costs. Let's {} the next item, timelines.|move on to~move on with","w|Now that the tests pass, we can {} the rollout as planned.|move forward with~move ahead with~move on with","l|We have to {} the flat when our lease ends.|move out of","m|That point's settled. Could we {} the next question?|move on to~move on with","l|They gave us a month to {} the building.|move out of"],["figure","phrases",2,"Figure out and work out can both mean find the answer. Rule out means eliminate a possibility. Find out means discover information.","figure up/work up/rule off/find up","w|Can you {} why the job runs twice?|figure out~work out~find out","m|The logs let us {} a network outage as the cause.|rule out","s|I'll ask at the desk to {} what time they close.|find out","l|We're trying to {} how to reset the meter.|figure out~work out~find out","w|A passing test alone doesn't {} a race condition.|rule out"],["check-phrases","phrases",2,"Check in at a hotel, check in with a person for an update, and check out of a hotel.","check out at/check in out of/check out with","w|I'll {} Mia this afternoon to see how she's getting on.|check in with","m|Can we {} the team tomorrow for a quick status update?|check in with","l|We're due to {} the hotel by ten on Sunday.|check out of","l|You can {} the hotel from three onwards.|check in at~check into","l|Do we need to {} reception when we arrive?|check in at~check in with"],["run-phrases","phrases",2,"Run out of means use up a supply. Run into can mean encounter a person or problem. Run something by someone asks for their opinion.","run out on of/run by into/run into of","w|If you {} a permissions problem, ping me.|run into","m|Can I {} one idea by you before we wrap up?|run","s|Guess who I managed to {} on the way here?|run into","l|We're about to {} washing powder.|run out of","l|If we {} milk, there's a shop round the corner.|run out of"],["phrasal-more","phrases",3,"Narrow down a list, pick up on a cue, and push back on a proposal to challenge it.","narrow off/pick out on/push back of","w|Can we {} the list to three likely causes?|narrow down","m|I had to {} that deadline. We'd never make it.|push back on","s|Did anyone else {} the hint that she wanted to leave?|pick up on","l|We managed to {} our search to two neighbourhoods.|narrow down","s|It took me a while to {} the fact that he was joking.|pick up on"],["meeting-chunks","chunks",1,"Natural meeting collocations include raise a concern, reach an agreement, make a decision and set a deadline.","do/put/take","w|We need to {} a decision on the design today.|make~take","m|Can I {} a concern about the timeline?|raise","m|I'd like us to {} a deadline before we leave.|set","s|We couldn't {} an agreement on where to go.|reach~come to","l|Could we {} an agreement about shared cleaning?|reach~come to"],["work-chunks","chunks",1,"Use give feedback, meet a deadline, take notes and make progress.","perform/construct/manufacture","w|Could you {} me some feedback on this draft?|give","m|Can someone {} notes while I share my screen?|take","w|We managed to {} progress on the login issue today.|make","l|They'll need another person to {} the deadline.|meet~hit","m|We should still be able to {} the deadline.|meet~hit"],["social-chunks","chunks",2,"Natural conversational patterns include keep in touch, catch up with someone, and make yourself at home.","hold in touch/catch up to/take yourself at home","s|It was lovely meeting you. Let's {} after the course ends.|keep in touch~stay in touch","s|Help yourself to a drink and {}.|make yourself at home","s|I'm meeting an old colleague later to {} her over coffee.|catch up with","l|Here's my number so we can {} after I move.|keep in touch~stay in touch","s|Come in and {}. Dinner's almost ready.|make yourself at home"],["life-chunks","chunks",1,"You book an appointment, pay by card, show proof of address, and get a refund.","do/through/evidence for/arrive","l|I'd like to {} an appointment for next week.|book~make~schedule","l|Is it okay if I pay {} card?|by~with|from/of","l|Can a council tax bill count as proof {} address?|of|by/at","l|Where do I go to {} a refund for this ticket?|get~request~claim~ask for|do/arrive","l|Can I {} an appointment online or do I have to call?|book~make~schedule"],["respond-chunks","chunks",2,"Use make sense for intelligibility, make a difference for impact, and take something into account for consideration.","do sense/do a difference/take into accounts","w|This stack trace doesn't {} to me yet.|make sense","m|Would an extra day {} to the quality of the demo?|make a difference","m|We should take the time difference {} when we book the call.|into account~into consideration","s|That explanation does {} now that I've seen the map.|make sense","l|Does it {} if I arrive ten minutes late?|make a difference"],["clarify-chunks","chunks",2,"In other words restates a point. By any chance softens a question. In that case draws a conclusion from new information.","on other words/at any chance/on that case","w|{}: each customer can run one report at a time.|in other words","m|If the room's booked, {} we'll meet upstairs.|in that case","s|Do you know Jo's number, {}?|by any chance","l|Have you seen a grey scarf here, {}?|by any chance","l|Oh, the last bus has already left. {}, I'll walk.|in that case"],["collocations","chunks",3,"Touch base with means reconnect briefly. Iron out means resolve small issues. Take something at face value means accept it as it appears.","touch base to/iron up/at surface value","w|I'll {} the designer before I close the ticket.|touch base with~check in with~catch up with","m|We still need to {} a few details before the handover.|iron out~sort out","m|We can't take those estimates {}. Let's see how they were calculated.|at face value","s|I wanted to {} Jo and see how the move went.|touch base with~check in with~catch up with","l|They helped us {} the last few issues with the lease.|iron out~sort out"],["modal-past","modal",2,"Use modal + have + past participle for these past-oriented meanings.","has/had/been/did/of","w|We should {} backed up the database first.|have","m|She might {} missed the invite. I'll resend it.|have","s|I could {} sworn I left my keys on the table.|have","l|They must {} changed the platform this morning.|have","l|You needn't {} bought milk. We already had some.|have"],["modal-permission","modal",2,"Be allowed to helps talk about permission across tenses. Have to takes the base form after to.","can/allow/allowing/allows","w|Are interns {} to deploy to staging on their own?|allowed","m|Will visitors be {} to join the call from a phone?|allowed","s|We weren't {} to take drinks outside.|allowed","l|Are dogs {} to travel on this bus?|allowed","l|Only residents are {} to park here during the day.|allowed"],["modal-lack","modal",2,"Needn’t takes a base verb. Don’t have to and don’t need to express a lack of necessity.","don't have/mustn't to/needn't to","w|You {} update the file manually. It refreshes itself.|needn't~don't have to~don't need to","m|You {} to stay for the second part. It's optional.|don't have~don't need","s|We {} book ahead. They always have plenty of tables.|needn't~don't have to~don't need to","l|I {} to pay extra. The ticket includes a bag.|don't have~don't need","l|You {} bring towels. The hotel provides them.|needn't~don't have to~don't need to"],["second-if","clauses",2,"For a hypothetical present or future situation, English commonly pairs if + past form with would/could/might + base form.","have/has/knows/can/lives","w|If I {} more time, I'd rewrite the tests, but I don't.|had","m|If we {} get a room, we'd hold the meeting in person.|could","s|If you {} closer, we'd see you more often.|lived","l|If I {} the code, I could let myself in.|knew","l|If the flat {} a balcony, I'd take it.|had"],["third-if","clauses",3,"Use if + had + past participle and would/could/might have + past participle for an unreal past condition.","have/did/was/has","w|If we'd run the tests first, we'd {} caught the bug.|have","m|If she {} seen the reply, she would have joined the call.|had","s|I would {} come if I'd known about it.|have","l|If we'd left earlier, we might {} caught the last train.|have","l|If I {} brought my ID, they would have let me in.|had"],["embedded","clauses",2,"An embedded question uses statement order even after a question opener such as Can you tell me?","is the switch/does it start/is Sam/did the bus go/where is the post office","w|Do you know where {}?|the switch is","m|Could you tell me what time {}?|it starts","s|I wonder where {} right now.|Sam is","l|Do you know which way {}?|the bus went~the bus goes~the bus is going","l|Can you tell me {}?|where the post office is"],["relative","clauses",2,"Use whose for possession, where for place in these clauses, and which after a comma when the antecedent is a thing.","who/where/whose/which/that","w|We spoke to the developer {} laptop had failed.|whose","m|They sent a revised brief, {} was much shorter.|which","s|Is that the cafe {} we first met?|where","l|The agency found a tenant {} references had already been checked.|whose","l|The washing machine, {} is almost new, has stopped spinning.|which"],["whoever","clauses",3,"Whatever is any thing that, whoever is any person who, and whichever selects from a set.","however/whenever/wherever","w|Use {} format works best for you out of these three.|whichever~whatever","m|Let's ask {} wrote the original brief.|whoever","s|Bring {} you'd like to drink.|whatever","l|Take {} bus comes first. Both go to the station.|whichever~whatever","l|Is there a way to contact {} handed in my wallet?|whoever"],["wish","clauses",3,"Wish + past form can describe a present situation you want to be different. Wish + past perfect can express regret about a past event.","can/have tell/tell/knows/will brought","w|I wish we {} run the tests locally, but we need the shared server.|could","m|I wish you'd {} me about the change before I booked the room.|told","s|I wish I {} more people round here.|knew","l|I wish I'd {} a warmer jacket last night.|brought","l|She wishes she {} drive, but she never learnt.|could"],["inversion","clauses",3,"Fronted not until, only then and rarely can trigger inversion of the auxiliary and subject.","I did/we did/the team does/you do","w|Only after the rollback {} realise we'd missed a step.|did we~did i","m|Only then {} understand what the client meant.|did I","w|Rarely {} see a clean build on the first try.|does the team","s|Not until the photos came through {} remember who I'd met.|did I","l|Only when you live here {} notice how early the shops shut.|do you"],["concession","discourse",2,"Despite and in spite of take a noun or -ing. Although and even though introduce a clause.","despite of/although of/in spite","w|{} the warning, we couldn't reproduce the bug.|despite~in spite of","m|{} the call ran over, we finished the agenda.|although~even though~though","s|She went out {} feeling tired.|despite~in spite of","l|{} the station was busy, we found a seat.|although~even though~though","l|The bus ran on time {} the snow.|despite~in spite of"],["hedge","discourse",3,"May well signals a real possibility. I’d rather takes a base verb here. As far as I know marks the limits of your information.","may good/would rather to/as far I know","w|The change {} affect older clients. Let's test it before we ship.|may well~might well~could well","m|I'd {} keep the old date if everyone can still make it.|rather~sooner","s|{}, Jo's still in town this weekend.|as far as I know~as far as I'm aware","l|I'd {} walk. The bus would take longer.|rather~sooner","l|{}, the market is open on bank holidays.|as far as I know~as far as I'm aware"],["condition-link","discourse",3,"Provided that adds a condition. In case prepares for a possibility. Unless means except if.","provided for/in case of/unless of","w|You can share the logs, {} you strip out the email addresses first.|provided that~as long as~provided","m|Let's bring a spare cable {} the adaptor doesn't work.|in case","s|I'll be there at six {} you hear from me first.|unless","l|Take an umbrella {} it rains later.|in case","l|You can leave your bags here {} you pick them up before closing.|provided that~as long as~provided"],["rather-than","discourse",3,"Use rather than to contrast options, instead of before a noun or -ing, and not so much X as Y to shift emphasis.","rather of/instead than/so much than","w|Could we fix the underlying issue {} add another retry?|rather than","m|We could send a short note {} scheduling another call.|instead of~rather than","s|They're casual acquaintances {} close friends.|rather than","l|We took the ferry {} driving all the way around the bay.|instead of~rather than","w|It's not so much a time issue {} a cost issue.|as"],["agreement","discourse",3,"Use so or neither with an inverted matching auxiliary to agree with someone’s statement.","so I do/neither I did/so I am/neither I have","w|“I use shortcuts all the time.” “{}.”|so do I","m|“I didn't catch the last point.” “{}.”|neither did I~nor did I","s|“I'm looking forward to it.” “{}.”|so am I","l|“I haven't got a pen.” “{}.”|neither have I~nor have I","s|“I did a shift at the festival.” “{}.”|so did I"],["reporting","clauses",2,"Tell takes a person directly. Say can introduce what was said without naming the listener.","said/told","w|I {} the manager that the fix was ready.|told","m|Rita {} the demo would take ten minutes, but it took nearly an hour.|said","s|Jo {} me she'd be a bit late for dinner.|told","l|The driver {} we'd have to change buses at the next stop.|said","l|Reception {} us that checkout was at eleven.|told"],["reporting-patterns","form",3,"Warn or advise someone not to do something. Admit and deny accept -ing forms in these patterns.","not do/not touch/to miss/to leave/to log","w|The manual warns you {} the power switch while the update runs.|not to touch","m|They admitted {} the deadline in the first brief.|missing","s|Sam denied {} the door unlocked all night.|leaving","l|The doctor advised me {} any heavy lifting for a week.|not to do","w|The contractor denied {} in as the admin.|logging"],["polite-requests","discourse",2,"Would you mind takes -ing for a request. Would it be possible takes to + verb for a polite request.","to move/move/to open/open/window opening/hold/holding","w|Would you mind {} the ticket to next sprint?|moving|to move/move","m|Would it be possible {} the call for a minute?|to hold|hold/holding","s|Would you mind {} the window a little?|opening|to open/open","l|Would it be possible {} the window from here?|to open|open/opening","m|Would you mind {} this discussion until we've seen the figures?|pausing~holding|to pause/pause"],["a-bit","discourse",2,"A bit and slightly can soften a comparative or an adjective. By far intensifies a superlative.","a few/many/by far","w|Could you make the first step {} clearer?|a bit~a little~slightly","m|That estimate feels {} optimistic. Can we add a buffer?|a bit~a little~slightly","s|That's {} the nicest cafe we've tried so far.|by far","l|The 7:40 is {} earlier than I'd like, but it'll do.|a bit~a little~slightly","w|The first build was {} the fastest of the three.|by far"],["inferring","modal",3,"A possible explanation can use might, may or could. Must marks a strong inference. These phrases keep have before a past participle.","might has/may had/must has/must had/could of","w|The job finished early. It {} skipped some tests, but I haven't checked the log yet.|might have~may have~could have","m|I can't see any chairs in the room. They {} moved the meeting upstairs or cancelled it.|might have~may have~could have~must have","s|His coat's gone and he isn't anywhere inside. He {} left already.|must have~might have~may have~could have","l|My card still works here. The machine at the station {} been faulty.|must have~might have~may have~could have","l|The parcel isn't on the step. It {} been left with a neighbour.|might have~may have~could have~must have"],["relative-reduced","clauses",3,"An -ing phrase can describe who is doing something. A past participle phrase can describe what was done to something.","wait/sit/sign/submit/leave","w|The patches {} before noon will go into today's build.|submitted","m|Could the people {} by the window speak up a little?|sitting","s|The person {} outside is my friend from work.|waiting","l|Any bikes {} in the hallway will be moved.|left","l|Documents {} in the doctor's office can be collected at reception.|signed"],["extent","discourse",3,"Use to a certain extent or to some extent to qualify how much you agree. On the whole summarises a general impression.","at a certain extent/on some extent/in the whole/at the whole","w|I agree {}. The new checks help, but they still miss some cases.|to some extent~to a certain extent","m|{}, the pilot went well. We had a couple of minor hiccups.|on the whole~overall","s|I can see what you mean {}, though I wouldn't put it quite like that.|to some extent~to a certain extent","l|{}, I like living here. It's the noise that gets to me.|on the whole~overall","w|The change worked {}. Most requests got faster, though a few got slower.|to some extent~to a certain extent"],["clefts","clauses",3,"What can introduce the thing identified by the rest of the sentence. Use it was X who/that to emphasise a person or thing.","who/which/which it/what it","w|{} we need right now is a copy of the error log.|what~all","m|It was the late change in scope {} caused most of the delay.|that~which","s|It was Jo {} introduced us at the picnic.|who~that","l|{} I like about this flat is how much light it gets.|what","l|It was the second bus {} broke down, after we'd switched at the station.|that~which"],["suspect-of","prep",3,"Suspect or accuse someone of doing something. Apologise to someone for doing something.","to/at","w|I suspected both machines {} using the same network address.|of","m|Nobody accused you {} changing the deadline on purpose.|of","s|She apologised to us {} leaving the table so suddenly.|for","l|They suspected a faulty tap {} causing the leak upstairs.|of","l|He apologised to his neighbours {} making noise after midnight.|for"],["speak-up","phrases",2,"Speak up can mean voice a concern or speak more loudly. Bring something up means introduce it into a conversation.","speak over about/bring it at/speak it up","w|If something seems unsafe, please {} about it straight away.|speak up","m|I didn't want to {} with the client still in the room.|bring it up","s|Could you {} a bit? I can barely hear you over the music.|speak up","w|Nobody knew the deadline was unrealistic until someone decided to {}.|speak up","l|If the loud music starts again, we should {} with the building manager.|bring it up"]],Q=e=>e.trim().replaceAll("’","'").toLowerCase(),de=e=>e.replace(/\bi\b/g,"I"),Ke=e=>e&&e[0].toUpperCase()+e.slice(1),xe=mt.flatMap(([e,o,t,a,s,...n])=>n.map((i,r)=>{const[g,b,p,I]=i.split("|"),[k,...M]=p.split("~").map(Q),T=[k,...M],u=b.indexOf("{}"),w=de(k),l=u===0||/[.!?] [“"]?$/.test(b.slice(0,u))||b.slice(0,u).endsWith("“")?Ke(w):w;return{id:`${e}-${r+1}`,full:b.replace("{}",l),blank:{start:u,end:u+l.length},answers:T,distractors:(I??s).split("/").map(Q).filter(d=>!T.includes(d)),topic:o,difficulty:t,scene:ft[g],explanation:a,rule:e}})),D=new Map(xe.map(e=>[e.id,e])),gt=7,wt=12;function Je(e,o,t=0){let a=-1,s=1/0;for(const[n,i]of e.entries()){if(i.closest('[aria-disabled="true"]'))continue;const r=i.getBoundingClientRect();if(o.x<r.left-t||o.x>r.right+t||o.y<r.top-t||o.y>r.bottom+t)continue;const g=Math.hypot(r.x+r.width/2-o.x,r.y+r.height/2-o.y);g<s&&(a=n,s=g)}return a}function yt({board:e,tiles:o,slots:t,canStart:a,onLift:s,onDrop:n,reducedMotion:i}){let r=null,g=-1,b=null;function p(){b?.ghost.remove(),b?.source.removeAttribute("data-lifted"),b=null}function I(u,w){u.target!==w&&(t[u.target]?.removeAttribute("data-drop-target"),t[w]?.setAttribute("data-drop-target",""),u.target=w)}function k(u,w=!1){const l=r;if(!l)return!1;r=null;const d=o[l.tile],c=l.target;I(l,-1),d.hasPointerCapture(l.pointer)&&d.releasePointerCapture(l.pointer);const{ghost:v}=l;if(!v)return!1;if(g=l.tile,e.removeAttribute("data-dragging"),d.removeAttribute("data-lifted"),!(u&&c>=0&&n(c,l.tile))&&w&&!i()&&!e.hidden&&v.animate){const S=d.getBoundingClientRect();p(),d.setAttribute("data-lifted",""),b={ghost:v,source:d};const W=v.animate([{transform:v.style.transform},{transform:`translate3d(${S.left}px, ${S.top}px, 0)`}],{duration:150,easing:"cubic-bezier(.2,.75,.3,1)",fill:"forwards"}),L=()=>{b?.ghost===v&&p()};W.finished.then(L,L)}else v.remove();return!0}for(const[u,w]of o.entries()){w.addEventListener("pointerdown",d=>{r||!d.isPrimary||d.button!==0||!a(u)||(g=-1,p(),r={pointer:d.pointerId,tile:u,start:{x:d.clientX,y:d.clientY},offset:d.pointerType==="touch"?28:0,ghost:null,target:-1},w.setPointerCapture(d.pointerId))}),w.addEventListener("pointermove",d=>{const c=r;if(!(!c||c.pointer!==d.pointerId)){if(!c.ghost){if(Math.hypot(d.clientX-c.start.x,d.clientY-c.start.y)<gt)return;c.ghost=document.createElement("div"),c.ghost.className="cc-tile cc-drag-ghost",c.ghost.setAttribute("aria-hidden","true"),c.ghost.textContent=w.textContent;const v=getComputedStyle(w);for(const x of["--brick-face","--brick-edge","--brick-shine","font-size"])c.ghost.style.setProperty(x,v.getPropertyValue(x));c.ghost.style.width=`${w.offsetWidth}px`,c.ghost.style.height=`${w.offsetHeight}px`,document.body.append(c.ghost),w.setAttribute("data-lifted",""),e.setAttribute("data-dragging",""),s()}M(c,d)}}),w.addEventListener("pointerup",d=>{if(r?.pointer!==d.pointerId)return;const c={x:d.clientX,y:d.clientY};r.ghost&&M(r,d),k(c,!0)});const l=d=>{r?.pointer===d.pointerId&&k()};w.addEventListener("pointercancel",l),w.addEventListener("lostpointercapture",l),w.addEventListener("contextmenu",d=>d.preventDefault()),w.addEventListener("click",d=>{d.detail===0||g!==u||(g=-1,d.stopImmediatePropagation())},!0)}function M(u,w){const l=u.ghost,d={x:w.clientX,y:w.clientY},c={x:d.x,y:d.y-u.offset},v=Je(t,d),x=v<0?Je(t,c,wt):v;I(u,x);const S=t[x]?.getBoundingClientRect(),W=S?S.x+S.width/2:c.x,L=S?S.y+S.height/2:c.y,V=S||i()?"":" rotate(-7deg)";l.style.transform=`translate3d(${W-l.offsetWidth/2}px, ${L-l.offsetHeight/2}px, 0)${V}`}const T=()=>{const u=k();return p(),u};return window.addEventListener("blur",T),T}const Ze=e=>(e.outcome==="correct"||e.outcome==="incorrect")&&!e.hint,bt=e=>e.length?e.reduce((o,t)=>o+t,0)/e.length:0,re=e=>bt(e.map(o=>+(o.outcome==="correct")));function Le(e){const o=[...e].sort((a,s)=>a-s),t=Math.floor(o.length/2);return o.length?(o[t]+o[Math.floor((o.length-1)/2)])/2:0}function Te(e){const o=e.filter(Ze),t=o.slice(-12),a=t.filter(p=>p.outcome==="correct");let s=0;for(let p=t.length-1;t[p]?.outcome==="correct";p--)s++;const n=Le(a.map(p=>p.reactionMs)),i=new Set(a.map(p=>p.questionId)).size,r=new Set(a.map(p=>D.get(p.questionId)?.scene)).size,g=re(t),b=o.length>=y.mastery.minTries&&i>=y.mastery.variety&&r>=2&&g>=y.mastery.accuracy&&s>=y.mastery.streak&&n<=y.mastery.typicalMs;return{count:o.length,accuracy:re(o),recentAccuracy:g,reaction:n,streak:s,stable:b,variety:i,contexts:r,last:o.at(-1)?.time??0}}function K(e,o){const t=new Map;for(const a of e){const s=o(a),n=t.get(s);n?n.push(a):t.set(s,[a])}return t}const kt=K(xe,e=>e.rule);function Oe(e){return K(e,o=>D.get(o.questionId)?.rule)}function vt(e,o,t){const a=e.map(o);let s=t()*a.reduce((n,i)=>n+i,0);for(const[n,i]of e.entries())if(s-=a[n],s<0)return i;return e[e.length-1]}function It({size:e,focus:o,attempts:t,previous:a=[],random:s=Math.random,now:n=Date.now()}){const i=Oe(t),r=new Set(t.slice(-e*2).map(k=>k.questionId)),g=new Set(a),b=new Map,p=new Set,I=[...kt].map(([k,M])=>{const T=M[0],u=Te(i.get(k)??[]),w=u.stable?"familiar":!u.count&&T.difficulty===3?"new":T.difficulty===1&&(!u.count||u.recentAccuracy>=.75&&u.reaction<=y.mastery.typicalMs)?"familiar":"shaky",l=u.stable?n-u.last>y.reviewAfter?.9:.28:u.count>1?1+.8*(1-u.recentAccuracy):1;return{rule:k,bank:M,sample:T,skill:u,lane:w,urgency:l}});for(let k=0;k<Math.min(e,xe.length);k++){const M=k<y.rows,T=I.map(A=>({...A,bank:A.bank.filter(O=>!p.has(O.id)&&!g.has(O.id))})).filter(A=>A.bank.length&&(!M||A.sample.difficulty===1)),u=I.map(A=>({...A,bank:A.bank.filter(O=>!p.has(O.id))})).filter(A=>A.bank.length),w=T.length?T:u,l=y.practiceMix,d=s(),c=M||d<l.familiar?"familiar":d<l.familiar+l.shaky?"shaky":"new",v=w.filter(A=>A.lane===c),x=v.length?v:w,S=x.filter(A=>A.sample.topic===o),W=s()<y.focusChance&&S.length,L=vt(W?S:x,A=>{const O=b.get(A.rule)??0,ge=A.skill.count>1&&A.skill.recentAccuracy<.65?1/A.sample.difficulty:1;return A.urgency*ge/(1+O*4)},s),V=L.bank.filter(A=>!r.has(A.id)),se=V.length?V:L.bank;p.add(se[Math.floor(s()*se.length)].id),b.set(L.rule,(b.get(L.rule)??0)+1)}return[...p]}function xt(e){const o=new Map;for(const t of e.slice(-160))t.outcome==="incorrect"&&o.set(t.choice,(o.get(t.choice)??0)+1);return o}function Tt(e){const o=e.filter(Ze),t=o.slice(-40),a=o.slice(-80,-40),s=K(o,n=>n.topic);return{recent:t,earlier:a,accuracy:re(o),recentAccuracy:re(t),earlierAccuracy:re(a),recentMs:Le(t.filter(n=>n.outcome==="correct").map(n=>n.reactionMs)),earlierMs:Le(a.filter(n=>n.outcome==="correct").map(n=>n.reactionMs)),topics:Object.keys(Object.fromEntries(s)).map(n=>{const i=n;return{topic:i,...Te(s.get(i)??[])}})}}const Ge=Object.keys(H),At=e=>y.objectives[Math.min(e-1,y.objectives.length-1)];function ke(e,o){const t=[],a=new Set;function s(n){if(n===e.length)return!0;for(const[i,r]of o.entries())if(!(r===null||a.has(i)||!e[n].answers.includes(Q(r)))){if(a.add(i),t[n]=i,s(n+1))return!0;a.delete(i)}return!1}return s(0)?t:null}function ve(e){return e.flatMap(o=>{const t=o&&D.get(o);return t?[t]:[]})}function We(e,o){for(let t=e.length-1;t>0;t--){const a=Math.floor(o()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function et(e,o,t,a=Math.random){if(!e.length)return Array(y.tiles).fill(null);let s=ke(e,o),n=[];if(!s){const l=Array.from({length:1<<e.length},(d,c)=>e.filter((v,x)=>c&1<<x)).sort((d,c)=>d.length-c.length);for(const d of l)if(s=ke(e,[...o,...d.map(c=>c.answers[0])]),!!s){n=d;break}}if(!s)throw new Error("Could not allocate answers for all live rows");const i=new Set(s.filter(l=>l<o.length)),r=new Set(e.flatMap(l=>l.distractors)),g=xt(t),b=[...r].map(l=>({tile:l,order:a()**(1/(1+Math.min(3,g.get(l)??0)))})).sort((l,d)=>d.order-l.order).map(l=>l.tile),p=new Set(o.filter((l,d)=>l&&i.has(d))),I=o.map((l,d)=>i.has(d)?l:!l||!r.has(l)||p.has(l)?null:(p.add(l),l)),k=We(I.flatMap((l,d)=>l===null?[d]:[]),a);if(k.length<n.length)for(const[l,d]of I.entries()){if(k.length===n.length)break;d&&!i.has(l)&&(I[l]=null,p.delete(d),k.push(l))}for(const[l,d]of n.entries())I[k[l]]=d.answers[0];const M=new Set(I),T=b.filter(l=>!M.has(l)),u=We([...new Set(e.flatMap(l=>l.answers.slice(1)))].filter(l=>!M.has(l)),a);if(u.length&&a()<y.variantTileChance){const l=u[0],d=T.indexOf(l);d>=0&&T.splice(d,1),T.unshift(l)}const w=We([...r],a);for(const[l,d]of k.slice(n.length).entries())I[d]=T[l]??w[(l-T.length)%w.length]??e[0].answers[0];return I}function Ct(e,o,t,a=Math.random){const s=t?.level===e?t.focus:Ge[(e-1)%Ge.length],n=It({size:At(e),focus:s,attempts:o,previous:t?.deck,random:a}),i=n.slice(0,y.rows),r=et(ve(i),Array(y.tiles).fill(null),o,a);return{level:e,startedAt:Date.now(),focus:s,deck:n,rows:i,tiles:r,next:i.length,cleared:0,lives:y.lives,combo:0,bestCombo:0,status:"playing"}}function Mt(e,o,t,a,s=Math.random){const n=e.rows[o],i=n&&D.get(n),r=e.tiles[t];if(e.status!=="playing"||!i||!r)return null;const g=Q(r);if(!i.answers.includes(g)){if(!i.distractors.includes(g))return{outcome:"ungraded",game:e,question:i,choice:g};const u=e.lives-1;return{outcome:"incorrect",game:{...e,lives:u,combo:0,status:u?"playing":"lost"},question:i,choice:g}}const b=[...e.tiles];b[t]=null;const p=[...e.rows];if(p[o]=null,!ke(ve(p),b))return{outcome:"strategy",game:e,question:i,choice:g};const I=e.deck[e.next];p[o]=I??null;const k=e.cleared+1,M=e.combo+1;return{outcome:"correct",game:{...e,rows:p,cleared:k,combo:M,next:e.next+ +!!I,bestCombo:Math.max(M,e.bestCombo),status:k===e.deck.length?"won":"playing",tiles:et(ve(p),b,a,s)},question:i,choice:g}}const St=e=>(o,t)=>e==="en"?t:o,Wt=`
app|应用程序
price|价格
log bugs|记录程序缺陷
log|记录；日志
logs|日志
bug,bugs|程序缺陷
review,reviewed,reviews|审阅；复盘
queue|队列；排队的人
exit|出口
handle|处理
time zones|时区
planning call|计划会议
agenda|议程
budget|预算
deploy|部署
as a rule|通常；一般来说
cover,covered|涵盖；包含
lift,lifts|电梯
car park|停车场
build|构建版本
repair repaired|维修
route,routes|路线
strike|罢工
inactive|未运行的
job|任务；工作
forward|转发
nearby|附近
cleared|到账；已清除
latest|最新的
on mute|静音
parcel,parcels|包裹
parcel lockers|快递柜
lockers|储物柜
pharmacy|药店
staging|预发布环境
rang|打电话；响铃
freezing|很冷
checked in|办理了入住或登记
check in|办理入住或登记
check-in|登记；入住
checkout|退房
platform,platforms|站台
packed|挤满人的
sign,signed|签名
blockers|阻碍进展的问题
item|事项；条目
launch date|上线日期
launch|上线；推出
report|报告
section|章节；部分
feedback|反馈
boiler|锅炉；热水炉
switching off|自动关掉；停止运行
new starters|新入职员工
chair|主持人；椅子
supplier suppliers|供应商
delay|延误
umbrella|雨伞
latch|门闩；卡扣
typo|打字错误
spotted|发现；看见
introduced|被介绍认识
boarding pass|登机牌
gate|登机口；大门
realise,realised|意识到
briefed|向某人简要说明了情况
lead|负责人
out of order|出故障
uni|大学
heating|供暖
merge|合并代码
proposals,proposal|提案
so far|到目前为止
renew|续办；更新有效期
passport|护照
debugging|调试
upload|上传
dropped|中断；掉落
bumped into|偶然遇到
kettle|水壶
boiling|沸腾的；正在烧开
power went out|停电
domain|域名；领域
padlock|挂锁；锁形图标
external guests|外部访客
scarf|围巾
exactly|正好；准确地
visa|签证
citizenship|国籍；公民身份
ping|发条消息联系
lid|盖子
responsible|负责的
wiki|可共同编辑的知识库
up to date|保持最新
sending out|发送；分发
looking forward|期待
tenant|租客
replacing|更换
light bulbs|灯泡
familiar|熟悉的
codebase|代码库
band|乐队
length|长度；时长
local|当地的；本地的
automated|自动生成或运行的
slot|时段；空位
half past|……点半
bins|垃圾桶
object,objected|表示反对
collecting|收集
personal data|个人数据
insisted|坚持
figures|数字；数据
apologised|道歉
goodbye|再见；告别
succeeded|成功
signal|信号
extra|额外的
book,booked|预订
prevents|防止
versions|版本
shared settings|共享设置
brief|简要说明；需求简报
discos|迪斯科舞会
all the way|完全；一路
hostel|青年旅舍
guest,guests|客人
towel towels|毛巾
aware|知晓的
permissions|权限
estimate,estimates|估算
consistent|一致的
quarter|季度
eligible|符合资格的
discount|折扣
monthly pass|月票
passes|通行证；车票
address,addresses|地址
entered|输入；进入
avoid|避免
demo|演示
migration|迁移
managed|设法做到
speeches|致辞；演讲
landlord|房东
heater|取暖器
afford|负担得起
vendor|供应商
go through security|通过安检
guard|乘务员；保安
spare|备用的
bakery|面包店
getting used|逐渐习惯
screens,screen|屏幕
busier|更繁忙
cycling|骑自行车
bot|自动程序
retired|停用；退休
status updates|状态更新
altogether|完全；彻底
badges|证件；徽章
venue|场地
picnic|野餐
one-page|一页纸的
university|大学
lecturer|讲师
flat|公寓
unusually|异常地；不同寻常地
adapter,adaptor|转接器
release|发布
luggage|行李
coach|长途客车
equipment|设备
replacement bus|代班巴士
replacement|替代品；替换
wrap up|结束；收尾
charging cable|充电线
invites|邀请；邀请函
screening|筛选
role|职位；角色
station|车站
notes|笔记；记录
shut|关上
connection|连接
practical|实用的
layout|布局
labels|标签
re-enter|重新输入
details|细节
reliable,reliably|可靠的；稳定地
ferry|渡轮
windy|有风的
separate|独立的；分开的
organiser|组织者
by hand|手工
approved|批准
minutes|会议纪要；分钟
circulated|分发；传阅
submitted|提交
patched|打了补丁
suppliers|供应商
interviewed|面试；访谈
set up|布置；设置好
as we speak|就在此时
resurfaced|重新铺设路面
duplicate|重复的
accounts|账户
repaired|修好
delivered|送达
wiring|线路
microphone|麦克风
zip|拉链
handover|交接
report back|汇报结果
diary|日程本；日记
open request|尚未处理的请求
crash|崩溃
council|地方议会；市政部门
permissions problem|权限问题
permissions issue|权限问题
budget comes up|谈到预算
front desk|前台
door code|门禁密码
rollout|逐步推出；上线部署
lease|租约
timelines,timeline|时间安排
outage|服务中断；故障
network|网络
reset|重置
meter|计量表
race condition|竞态条件
get on,getting on|进展如何
status update|进度更新
reception|前台；接待处
washing powder|洗衣粉
round the corner|拐角处；就在附近
deadline|截止日期
hint|暗示
neighbourhoods|街区
concern|顾虑
agreement|协议；共识
draft|草稿
keep in touch|保持联系
help yourself|请自便；请随意取用
old colleague|以前的同事
colleague|同事
appointment|预约
council tax bill|地方税账单
proof|证明
refund|退款
stack trace|堆栈跟踪
time difference|时差
by any chance|冒昧问一下；碰巧
in other words|换句话说
in that case|那样的话
face value|表面价值；字面意思
backed up|备份了
database|数据库
resend|重新发送
sworn|敢肯定；发誓
interns|实习生
residents|住户；居民
manually|手动地
refreshes|刷新
optional|可选的
shared server|共享服务器
rewrite|重写
rollback|回滚
supplier|供应商
revised|修改过的
references|推荐信；证明材料；参考资料
switched|换乘；切换
spinning|转动
washing machine|洗衣机
learnt|学会；得知
rarely|很少
clean build|干净的构建；一次无误的构建
reproduce|复现
ran over|超时
bank holidays|公共假日
strip out|去除
underlying|底层的；根本的
retry|重试
acquaintances|熟人
around the bay|绕过海湾
issue,issues|问题
shortcuts|快捷键；捷径
shift|班次
denied|否认
manual|使用手册
power switch|电源开关
heavy lifting|搬重物
contractor|承包商；外包人员
admin|管理员
sprint|开发迭代周期
hold|暂停；握住；举行
optimistic|乐观的
buffer|缓冲余量
faulty|有故障的
patches|补丁
hallway|走廊
pilot|试运行
minor|轻微的；较小的
hiccups|小问题；小插曲
error log|错误日志
scope|范围
suspected|怀疑
network address|网络地址
on purpose|故意
leak|漏水；泄漏
neighbours,neighbour|邻居
barely|几乎不
unrealistic|不切实际的
unsafe|不安全的
building manager|楼宇管理员
straight away|马上
about to|即将
accused|指责；指控
affect|影响
admitted|承认
advice|建议
advised|建议过
ahead|在前面；提前
agency|中介机构
arrive,arrived,arrives|到达
balcony|阳台
bay|海湾
bottle|瓶子
bowl,bowls|碗
budget update|预算更新
bulbs|灯泡
cable|线缆
cancelled|取消了
casual|不太熟的；随意的
cause,caused,causing,causes|导致；原因
charging|充电
clinic|诊所
collected|收走；收集
contact|联系
corner|拐角；角落
cost,costs|花费；费用
customer|客户
developer|开发人员
designer|设计人员
distance|距离
documents|文件
entrance|入口
explain,explanation|解释
festival|节日；节庆活动
form|表格；形式
format|格式
garage|车库
guide|指南
helpful|有帮助的
indoors|室内
invite|邀请
joking|开玩笑
joining|参加；加入
laptop|笔记本电脑
label|标签
locked,lock,locks|锁上；锁
loose|松动的
lovely|愉快的；可爱的
market|集市；市场
midnight|午夜
mute|静音
network outage|网络中断
noise|噪音
noon|中午
onwards|从……往后
option,options|选项
outside|外面
pay,paying|支付
pen|笔
phone|电话
planning|规划；安排
plenty|充足
powder|粉末
prefer|更喜欢
progress|进展
provide,provides|提供
purpose|目的
quality|质量
removed|移除
reply|回复
request,requests|请求
returned|退还；返回
room|房间
scheduling|安排时间
search|搜索；寻找
seat,seats|座位
security|安检；安全
server,servers|服务器
settings|设置
settled|解决了；敲定了
share,shared|分享；共享
ship|发布；运送
shop,shops|商店
side door|侧门
skipped|跳过了
spare key|备用钥匙
stand|支架；架子
started|开始了
step,steps|台阶；步骤
strange|奇怪的
suddenly|突然
suggest|建议
switch|切换；开关
table|桌子；表格
tap|水龙头；轻点
tax|税
ticket,tickets|车票；工单
tired|累的
trace|追踪；跟踪信息
train|火车
travel|旅行
trip|旅行；行程
twice|两次
unlocked|没锁的；解锁了
update,updates|更新
upstairs|楼上
visitors|访客
wallet|钱包
warns,warning|警告；提醒
washing|洗涤
weekdays,weekday|工作日
wet|湿的
yesterday|昨天
caught|赶上；接住
introducing|介绍；引荐
calculated|计算
clearer|更清楚
earlier|更早
either|两者中的任意一个
whichever|无论选哪个
whether|是否
yet|还；已经（疑问句）
once|一旦；一次
unless|除非
began|开始了
agreed|同意了
missed|错过了
left|离开了；剩下的
over the summer|整个夏天；在暑假期间
went|去了
brought|带来了
bought|买了
meant|意思是；本意是
read|阅读
usually|通常
might|可能
minute|分钟
rather|宁愿；相当
loud|响亮的
faster|更快
likely|很可能
almost|几乎
party|聚会
meeting|会议
proof of address|地址证明
last night|昨晚
half an hour|半小时
long weekend|长周末
front door|正门
`;function Et(e){const o=new Map;for(const t of e.trim().split(`
`)){const[a,s]=t.split("|");for(const n of a.split(","))o.set(Q(n),s)}return o}const qt=Et(Wt),Lt={"be-past-1":{"staging logs":"预发布环境的日志"},"be-past-5":{platforms:"火车站台"},"emphatic-do-5":{cleared:"款项到账了"},"has-participle-2":{chair:"会议主持人"},"background-2":{dropped:"通话中断了"},"stative-1":{domain:"网站域名"},"familiar-3":{band:"乐队"},"familiar-4":{stay:"住宿"},"at-on-in-2":{slot:"预约时段"},"object-prep-2":{figures:"数字；数据"},"changes-prep-2":{brief:"项目简报"},"adj-adv-2":{lost:"没听明白"},"verb-s-2":{slot:"时间段"},"irregular-plural-2":{call:"电话会议"},"agreement-5":{shift:"一班工作"},"reporting-patterns-2":{brief:"项目简报"},"polite-requests-1":{ticket:"开发工单"},"relative-reduced-1":{build:"软件构建版本"},"clefts-2":{scope:"项目范围"}};function $t(e,o){const t=[...e.matchAll(/[a-z]+(?:[-'’][a-z]+)*/gi)],a=Lt[o],s=[];let n=0;for(let i=0;i<t.length;){const r=t[i].index;n<r&&s.push({text:e.slice(n,r)});let g=Math.min(i+4,t.length-1);for(;;){const b=t[g].index+t[g][0].length,p=e.slice(r,b),I=Q(p),k=a?.[I]??qt.get(I);if(k||g===i){s.push({text:p,term:I,meaning:k}),i=g+1,n=b;break}g--}}return n<e.length&&s.push({text:e.slice(n)}),s}function h(e,o,t){const a=document.createElement(e);return o!==void 0&&(a.textContent=o),t&&(a.className=t),a}const jt=K(xe,e=>e.topic),te=e=>`${Math.round(e*100)}%`,Ee=e=>`${(e/1e3).toFixed(1)} s`,ie=e=>{const o=h("section",void 0,"cc-panel");return o.append(h("h2",e)),o},Pt={do:"Ask a colleague three follow-up questions about how they work now and what they did last week.",be:"Describe where your team is today and where everyone was yesterday.",perfect:"Give a stand-up update with two things you’ve finished and two you haven’t started yet.",prep:"Introduce yourself by describing what you’re responsible for and what you’re familiar with.",form:"Say what you plan to do this week and what you’re getting used to.",noun:"Describe what’s in your bag and what equipment you still need.",word:"Give someone advice and describe how to act on it clearly.",tense:"Tell someone what you were doing when your last meeting was interrupted.",passive:"Give a handover update about what has been checked and what still needs to be fixed.",phrases:"Explain a problem you ran into and how you figured it out.",chunks:"Practise asking for a change, giving a reason, and agreeing on the next step.",modal:"Make two guesses about why a colleague missed a call.",clauses:"Say what you’d change about last week if you could do it again.",discourse:"Restate a colleague’s point, add a caveat, and suggest what to do next."};function tt(e,o,t){const a=h("ul",void 0,"cc-mistakes"),s=e.filter(i=>i.outcome==="incorrect"),n=[...K([...s].reverse(),i=>`${i.questionId}|${i.choice}`).values()].sort((i,r)=>r.length-i.length).slice(0,t);for(const[i,...r]of n){const g=D.get(i.questionId),b=h("li"),p=h("strong",g.full);p.lang="en";const I=o(`误选 ${i.choice} · ${r.length+1} 次`,`Picked ${i.choice} · ×${r.length+1}`),k=h("small",g.explanation);k.lang="en",b.append(p,h("span",I),k),a.append(b)}return a}function Rt(e,o,t){const a=Tt(o.attempts),s=ie(t("最近变化","Recent practice")),n=h("dl",void 0,"cc-summary"),i=Math.floor(o.playedMs/6e4),r=[[t("累计游玩","Play time"),i>=1?t(`${i} 分钟`,`${i} min`):`${Math.floor(o.playedMs/1e3)} s`],[t("记录内正确率","Recorded accuracy"),a.recent.length?te(a.accuracy):"–"],[t("最近正确率","Recent accuracy"),a.recent.length?te(a.recentAccuracy):"–"],[t("最近答对用时","Recent correct median"),a.recentMs?Ee(a.recentMs):"–"]];for(const[c,v]of r){const x=h("div");x.append(h("dt",c),h("dd",v)),n.append(x)}if(s.append(n),a.earlier.length>=10){const c=t(`前一组 ${a.earlier.length} 次：${te(a.earlierAccuracy)} · ${a.earlierMs?Ee(a.earlierMs):"–"}。`,`Previous ${a.earlier.length} picks: ${te(a.earlierAccuracy)} · ${a.earlierMs?Ee(a.earlierMs):"–"}.`);s.append(h("p",c))}const g=ie(t("语法与搭配","Grammar and collocations")),b=Oe(o.attempts),p=new Map(a.topics.map(c=>[c.topic,c])),I=[];for(const[c,v]of jt){const x=h("details"),S=K(v,P=>P.rule),W=p.get(c),L=[...S.values()].map(([P])=>({question:P,stats:Te(b.get(P.rule)??[])})),V=L.filter(P=>P.stats.stable).length,se=L.filter(P=>P.stats.count&&!P.stats.stable).length,A=W?.count?t(`${V}/${L.length} 已熟练 · ${se} 练习中`,`${V}/${L.length} fluent · ${se} in practice`):t("待练习","Unseen"),O=h("summary",t(H[c][0],H[c][1]));O.append(h("small",A));const ge=h("ul",void 0,"cc-rule-list");for(const{question:P,stats:we}of L){const ze=h("li"),Fe=h("span",P.full);Fe.lang="en";const pt=we.stable?t("已熟练","Fluent"):we.count?t(`练习中 · ${te(we.recentAccuracy)}`,`In practice · ${te(we.recentAccuracy)}`):t("待练习","Unseen");ze.append(Fe,h("small",pt)),ge.append(ze)}x.append(O,ge),g.append(x),W&&W.count>=3&&W.recentAccuracy<.85&&I.push({topic:c,misses:Math.round(W.count*(1-W.accuracy))})}const k=ie(t("高频误选","Frequent misses")),M=[...K(o.attempts.filter(c=>c.outcome==="incorrect"),c=>`${c.topic}|${c.choice}`).values()].sort((c,v)=>v.length-c.length).slice(0,4);if(M.length){const c=h("ul",void 0,"cc-rule-list");for(const v of M){const{topic:x,choice:S}=v.at(-1),W=h("li");W.append(h("span",`${t(H[x][0],H[x][1])} · ${S}`),h("small",`×${v.length}`)),c.append(W)}k.append(c,tt(o.attempts,t,5))}else k.append(h("p",t("误选的语块会出现在这里。","Missed choices will appear here.")));const T=ie(t("练过的语块","Practised chunks")),u=new Map;for(const c of[...o.attempts].reverse())c.outcome==="correct"&&!u.has(c.choice)&&u.set(c.choice,c.questionId);const w=h("ul",void 0,"cc-rule-list");for(const[c,v]of u){const x=D.get(v),S=x.full.slice(0,x.blank.start)+de(c)+x.full.slice(x.blank.end),W=h("li");W.lang="en",W.append(h("strong",de(c)),h("span",x.blank.start===0?S[0].toUpperCase()+S.slice(1):S)),w.append(W)}if(u.size){const c=h("details");c.append(h("summary",t(`查看 ${u.size} 个语块`,`View ${u.size} chunks`)),w),T.append(c)}else T.append(h("p",t("消除句子后，就能在这里回看用过的语块。","Cleared sentences will add their chunks here.")));const l=ie(t("口语练习线索","Speaking prompts")),d=h("ul",void 0,"cc-mistakes");for(const{topic:c}of I.sort((v,x)=>x.misses-v.misses).slice(0,3)){const v=h("li"),x=h("span",Pt[c]);x.lang="en",v.append(h("strong",t(H[c][0],H[c][1])),x),d.append(v)}l.append(d.children.length?d:h("p",t("累积一些练习记录后，这里会推荐适合口头复述的场景。","Speaking prompts will appear after there’s enough practice history."))),e.replaceChildren(s,g,k,T,l)}function Xe(e,o,t){const a=h("span");for(const s of $t(o,t)){if(!s.term){a.append(document.createTextNode(s.text));continue}const n=h("span",s.text,"cc-word");n.dataset.lookup=s.meaning??"",a.append(n)}e.append(a)}function Dt(e,o){let t=null,a=!1;const s=()=>{t=null};return e.addEventListener("pointerdown",n=>{if(!n.isPrimary||n.button!==0)return;a=!1;const i=n.target.closest(".cc-word");i&&i.closest('.cc-row[aria-disabled="false"]')&&(t={pointer:n.pointerId,x:n.clientX,y:n.clientY,time:performance.now(),word:i})}),window.addEventListener("pointermove",n=>{t?.pointer===n.pointerId&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>9&&s()}),window.addEventListener("pointerup",n=>{if(t?.pointer!==n.pointerId)return;const i=t;s(),!(Math.hypot(n.clientX-i.x,n.clientY-i.y)>9)&&performance.now()-i.time>=425&&i.word.isConnected&&(a=o(i.word))},!0),window.addEventListener("pointercancel",s),window.addEventListener("blur",s),e.addEventListener("contextmenu",n=>{(t||n.target.closest(".cc-word"))&&n.preventDefault()}),e.addEventListener("click",n=>{!a||n.detail===0||(a=!1,n.stopImmediatePropagation())},!0),s}function Ot(e){if(e.active?.state==="activated")return Promise.resolve(e.active);const o=e.installing??e.waiting??e.active;return o?new Promise(t=>{const a=()=>{o.state!=="activated"&&o.state!=="redundant"||(o.removeEventListener("statechange",a),t(o.state==="activated"?o:null))};o.addEventListener("statechange",a),a()}):Promise.resolve(null)}async function Bt(e){if(!("serviceWorker"in navigator)||!window.isSecureContext)return!1;try{const o=await navigator.serviceWorker.register(`${e}offline.js`,{scope:e}),t=await Ot(o);if(!t)return!1;const a=new MessageChannel;return await new Promise(s=>{const n=window.setTimeout(()=>{a.port1.close(),s(!1)},12e3);a.port1.onmessage=i=>{window.clearTimeout(n),a.port1.close(),s(i.data==="ready")},t.postMessage({type:"prepare"},[a.port2])})}catch{return!1}}const Be="webgames:chunk-crush:v1",ot=1,nt=Number.MAX_SAFE_INTEGER-1,Nt=864e5,Ut=["correct","incorrect","strategy","ungraded"];function at(){return{game:null,settings:{sound:!1,reduced:!1,reveal:y.defaultReveal},attempts:[],playedMs:0}}const he=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function j(e,o,t){return typeof e=="number"&&Number.isSafeInteger(e)&&e>=o&&e<=t}const $e=e=>typeof e=="string"&&e.length>0&&e.length<=100&&Q(e)===e,je=e=>typeof e=="string"&&D.has(e),st=e=>typeof e=="string"&&Object.hasOwn(H,e);function Ht(e){if(!he(e)||!j(e.level,1,nt)||!j(e.startedAt,0,Number.MAX_SAFE_INTEGER)||!st(e.focus)||!Array.isArray(e.deck)||!j(e.deck.length,y.rows,D.size)||!e.deck.every(je)||new Set(e.deck).size!==e.deck.length)return!1;const o=e.deck.length;if(!Array.isArray(e.rows)||e.rows.length!==y.rows||!e.rows.every(i=>i===null||je(i))||!Array.isArray(e.tiles)||e.tiles.length!==y.tiles||!e.tiles.every(i=>i===null||$e(i))||!j(e.next,y.rows,o)||!j(e.cleared,0,o)||!j(e.lives,0,y.lives)||!j(e.combo,0,e.cleared)||!j(e.bestCombo,e.combo,e.cleared))return!1;const{deck:t,next:a}=e,s=e.rows.filter(i=>i!==null),n=e.cleared===o?"won":e.lives===0?"lost":"playing";return e.status!==n||n==="won"&&e.lives===0||new Set(s).size!==s.length||s.length!==Math.min(y.rows,o-e.cleared)||e.next!==e.cleared+s.length||s.some(i=>!t.slice(0,a).includes(i))?!1:(n==="won"?e.tiles.every(i=>i===null):e.tiles.every($e))&&ke(ve(e.rows),e.tiles)!==null}function Yt(e){if(!he(e)||!je(e.questionId)||!st(e.topic)||!$e(e.choice)||!Ut.some(t=>t===e.outcome)||!j(e.time,0,Number.MAX_SAFE_INTEGER)||!j(e.reactionMs,0,Nt)||!j(e.level,1,nt)||typeof e.hint!="boolean")return!1;const o=D.get(e.questionId);return o.topic!==e.topic?!1:e.outcome==="correct"||e.outcome==="strategy"?o.answers.includes(e.choice):e.outcome==="incorrect"?o.distractors.includes(e.choice):!o.answers.includes(e.choice)&&!o.distractors.includes(e.choice)}function zt(e){return he(e)&&typeof e.sound=="boolean"&&typeof e.reduced=="boolean"&&y.revealTimes.some(o=>o===e.reveal)}function Ne(e){if(e.length>y.maxImportBytes)throw new Error("Save is too large");const o=JSON.parse(e);if(!he(o)||o.format!=="chunk-crush"||o.version!==ot||!he(o.save))throw new Error("Unsupported save");const{game:t,settings:a,attempts:s,playedMs:n}=o.save;if(t!==null&&!Ht(t)||!zt(a)||!j(n,0,Number.MAX_SAFE_INTEGER)||!Array.isArray(s)||s.length>y.retainedAttempts||!s.every(Yt))throw new Error("Invalid save");return{game:t,settings:a,attempts:s,playedMs:n}}function it(e,o=!1){const t={format:"chunk-crush",version:ot,save:e};if(!o)return JSON.stringify(t);const a=[...Oe(e.attempts)].flatMap(([s,n])=>s?[{rule:s,...Te(n)}]:[]);return JSON.stringify({...t,exportedAt:new Date().toISOString(),mastery:a},null,2)}function Ft(e){const o=e.getItem(Be);return o===null?at():Ne(o)}function Jt(e,o){e.setItem(Be,it(o))}const z=document.querySelector("[data-chunk-crush]"),f=e=>document.getElementById(e),C=St(z.dataset.lang),le=z.dataset.path,Gt=f("home"),pe=f("game"),Xt=f("profile"),ne=f("settings"),U=f("word-lookup"),$=f("result"),Ie=f("replace-save"),Ae=f("start"),Ve=f("meter"),_e=f("feedback"),ue=f("storage-warning"),rt=matchMedia("(prefers-reduced-motion: reduce)"),Vt=C("拖入空槽 · 长按句中单词查词","Drag to fill · Hold a word to look it up");let m=at(),Z=!1;try{m=Ft(window.localStorage)}catch{ue.hidden=!1,Z=!0}let R=!1,F=null,J=null,ce=null,E=null,Pe=0,Re=0,N="",_,G=0,qe=0,oe=0;const Y=new Map;function X(){try{Jt(window.localStorage,m),ue.hidden=!0,Z=!1}catch{ue.hidden=!1}}function q(e=!1,o=performance.now()){if(G){const a=Math.max(0,Math.min(o,qe+y.idleAfter)-G);m.playedMs+=Math.round(a),oe+=a}e&&(qe=o),G=R&&location.hash!=="#profile"&&!document.hidden&&!ne.open&&!U.open&&!$.open&&m.game?.status==="playing"&&o<qe+y.idleAfter?o:0}const lt=["orange","mint","blue","yellow","coral","yellow","mint","blue"],fe=Array.from({length:y.rows},(e,o)=>{const t=h("button",void 0,"cc-row");t.type="button",t.lang="en";const a=h("span","","cc-fragment cc-fragment-before"),s=h("span","","cc-blank"),n=h("span","","cc-fragment cc-fragment-after"),i=h("span",void 0,"cc-clear-effect");i.setAttribute("aria-hidden","true");for(let r=0;r<7;r++)i.append(h("i"));return t.append(a,s,n,i),t.addEventListener("click",()=>_t(o)),f("rows").append(t),{button:t,before:a,blank:s,after:n,questionId:null}}),ct=Array.from({length:y.tiles},(e,o)=>{const t=h("button","","cc-tile");return t.type="button",t.dataset.brick=lt[o],t.addEventListener("click",()=>Qt(o)),f("tiles").append(t),t}),ae=yt({board:pe,tiles:ct,slots:fe.map(e=>e.blank),canStart:e=>!E&&m.game?.status==="playing"&&!!m.game.tiles[e],onLift:()=>{q(!0),Me(),N="",B()},onDrop:Ue,reducedMotion:()=>z.hasAttribute("data-reduced")});function dt(e){if(pe.hidden||U.open||$.open||ne.open||E||m.game?.status!=="playing")return!1;ae(),q();const o=f("lookup-entries");if(e.length){const t=h("dl",void 0,"cc-lookup-list"),a=new Set;for(const s of e){const n=s.textContent??"",i=s.dataset.lookup||C("本地词表暂未收录这个词。","This word is not in the offline glossary yet."),r=`${n.toLowerCase()}|${i}`;if(a.has(r))continue;a.add(r);const g=h("div"),b=h("dt",n);b.lang="en";const p=h("dd",i);s.dataset.lookup&&(p.lang="zh-CN"),g.append(b,p),t.append(g)}o.replaceChildren(t)}else o.replaceChildren(h("p",C("当前句中没有已收录的词。","No glossary entries in the current sentences.")));return U.showModal(),G=0,!0}const Ce=Dt(f("rows"),e=>dt([e]));f("words-open").addEventListener("click",()=>{dt(Array.from(pe.querySelectorAll('.cc-row[aria-disabled="false"] .cc-word[data-lookup]:not([data-lookup=""])')))});U.addEventListener("close",()=>q(!0));function B(){const e=m.game;if(!e)return;f("level").textContent=C(`第 ${e.level} 关`,`Level ${e.level}`),f("count").textContent=`${e.cleared} / ${e.deck.length}`,Ve.max=e.deck.length,Ve.value=e.cleared;const o=f("hearts");o.setAttribute("aria-label",C(`剩余 ${e.lives} 条生命`,`${e.lives} lives remaining`)),o.setAttribute("role","img"),o.childElementCount!==y.lives&&o.replaceChildren(...Array.from({length:y.lives},()=>h("span","♥"))),Array.from(o.children).forEach((s,n)=>s.classList.toggle("cc-empty-heart",n>=e.lives)),f("combo").textContent=`×${e.combo}`,f("combo").parentElement.classList.toggle("cc-hot",e.combo>=3);const t=new Set(e.rows);for(const s of Y.keys())t.has(s)||Y.delete(s);for(const[s,n]of fe.entries()){const i=E?.row===s?E:null,r=i?.question??D.get(e.rows[s]??"");if(n.button.toggleAttribute("data-empty",!r),n.button.toggleAttribute("data-correct",!!i),n.button.toggleAttribute("data-clearing",!!i?.clearing),i?n.blank.dataset.brick=lt[i.tile]:delete n.blank.dataset.brick,n.button.toggleAttribute("data-wrong",ce===s),n.button.toggleAttribute("data-selected",F===s),n.button.setAttribute("aria-pressed",String(F===s)),n.button.setAttribute("aria-disabled",String(!r||!!E||e.status!=="playing")),n.button.tabIndex=r?0:-1,!r){n.questionId=null,n.before.textContent="",n.blank.textContent="",n.after.textContent="",n.button.removeAttribute("aria-label");continue}!i&&!Y.has(r.id)&&Y.set(r.id,oe);const g=r.full.slice(0,r.blank.start),b=r.full.slice(r.blank.end),p=de(i?.choice??""),I=p&&/[A-Z]/.test(r.full[r.blank.start])?Ke(p):p,k=g.trim(),M=b.trim();n.questionId!==r.id&&(n.questionId=r.id,n.before.replaceChildren(),n.after.replaceChildren(),Xe(n.before,k,r.id),Xe(n.after,M,r.id),n.before.hidden=!k,n.after.hidden=!M),n.blank.textContent=I;const T=w=>{if(!w)return"";const l=Math.max(...w.split(/\s+/).map(c=>c.length));return`minmax(${Math.min(5.2,Math.max(1.9,l*.58+.6))}rem, ${Math.pow(w.length,.8)}fr)`};n.button.style.gridTemplateColumns=[T(k),"var(--socket-width)",T(M)].filter(Boolean).join(" ");const u=Math.max(1,...I.split(/\s+/).map(w=>w.length));n.blank.style.setProperty("--tile-longest",String(u)),n.button.setAttribute("aria-label",`${g}${I||"blank"}${b}`)}for(const[s,n]of ct.entries()){const i=E?n.textContent:e.tiles[s],r=i?de(i):"";if(n.textContent!==r){n.textContent=r;const g=Math.max(1,...r.split(/\s+/).map(b=>b.length));n.style.setProperty("--tile-longest",String(g))}n.toggleAttribute("data-used",E?.tile===s),n.toggleAttribute("data-selected",J===s),n.setAttribute("aria-pressed",String(J===s)),n.setAttribute("aria-disabled",String(!i||!!E||e.status!=="playing")),n.tabIndex=i?0:-1}const a=N||Vt;_e.textContent!==a&&(_e.textContent=a)}function Me(){F=null,J=null}function Se(){ae(),Ce(),U.open&&U.close(),Me(),window.clearTimeout(Pe),window.clearTimeout(Re),E=null,ce=null,N=""}function Qe(e,o){if(!(!m.settings.sound||!window.AudioContext))try{_??=new AudioContext,_.state==="suspended"&&_.resume().catch(()=>{});const t=_.createOscillator(),a=_.createGain(),s=_.currentTime,n=e==="correct"?390*2**(Math.min(o,8)/12):205;t.type="sine",t.frequency.setValueAtTime(n,s),t.frequency.exponentialRampToValueAtTime(n*(e==="correct"?1.5:.72),s+.12),a.gain.setValueAtTime(.001,s),a.gain.exponentialRampToValueAtTime(.095,s+.018),a.gain.exponentialRampToValueAtTime(.001,s+.17),t.connect(a).connect(_.destination),t.start(s),t.stop(s+.18)}catch{}}function Ue(e,o){const t=m.game;if(!t||E)return!1;const a=Mt(t,e,o,m.attempts);if(!a)return!1;q(!0);const s=Math.min(864e5,Math.round(oe-(Y.get(a.question.id)??oe)));if(m.attempts.push({time:Date.now(),questionId:a.question.id,topic:a.question.topic,choice:a.choice,outcome:a.outcome,reactionMs:s,level:t.level,hint:!1}),m.attempts.length>y.retainedAttempts&&m.attempts.shift(),m.game=a.game,X(),Me(),window.clearTimeout(Re),ce=null,a.outcome==="correct"){E={row:e,tile:o,question:a.question,choice:a.choice,clearing:!1},N=a.game.combo>=2?`Combo ×${a.game.combo}!`:C("配对成功！","Matched!"),Qe("correct",a.game.combo);const n=()=>{q(),E=null,B(),a.game.rows[e]&&!z.hasAttribute("data-reduced")&&fe[e].button.animate?.([{opacity:.35,transform:"translateY(-7px)"},{opacity:1,transform:"translateY(0)"}],{duration:150,easing:"ease-out"}),a.game.status==="won"&&R&&location.hash!=="#profile"&&De()};Pe=window.setTimeout(()=>{if(E){if(z.hasAttribute("data-reduced")){n();return}E.clearing=!0,B(),Pe=window.setTimeout(n,y.clearDuration)}},m.settings.reveal)}else a.outcome==="incorrect"?(N=C("这个搭配不合适，失去一条生命。","That chunk doesn’t fit. One life lost."),ce=e,Qe("incorrect",0),Re=window.setTimeout(()=>{ce=null,B(),a.game.status==="lost"&&R&&location.hash!=="#profile"&&De()},z.hasAttribute("data-reduced")?80:300)):N=a.outcome==="strategy"?C("这个表达成立。先把语块留给另一句。","That phrase works. Save the tile for another sentence first."):C("这个组合未计分。试试另一句或换个语块。","This pair is ungraded. Try a different sentence or tile.");return B(),a.outcome==="correct"}function _t(e){if(!(E||!m.game?.rows[e]||m.game.status!=="playing")){if(q(!0),J!==null)return Ue(e,J);F=F===e?null:e,N=F===null?"":C("选择要放入空位的语块","Pick a tile for this slot"),B()}}function Qt(e){if(!(E||!m.game?.tiles[e]||m.game.status!=="playing")){if(q(!0),F!==null)return Ue(F,e);J=J===e?null:e,N=J===null?"":C("选择语块要放入的句子","Pick a sentence for this tile"),B()}}function De(){const e=m.game;if(!e||e.status==="playing"||$.open)return;q();const o=e.status==="won";$.toggleAttribute("data-win",o),f("result-mark").textContent=o?"✦":"↻",f("result-title").textContent=o?C("关卡清空！","Board cleared!"):C("再试一局？","One more try?"),f("result-stats").textContent=C(`消除 ${e.cleared}/${e.deck.length} 句 · 最高连击 ×${e.bestCombo}`,`${e.cleared}/${e.deck.length} cleared · Best combo ×${e.bestCombo}`),f("next").textContent=o?C("下一关 →","Next level →"):C("重试本关 →","Retry level →");const t=m.attempts.filter(n=>n.level===e.level&&n.time>=e.startedAt),a=f("review"),s=tt(t,C,12);f("review-list").replaceWith(s),s.id="review-list",a.hidden=!s.children.length,a.open=!1,$.showModal()}function ht(e){q(),Se(),Y.clear(),oe=0,m.game=Ct(e,m.attempts,m.game??void 0),X()}function He(){q(),R=!1,G=0,Se(),$.open&&$.close(),location.hash&&history.replaceState(null,"",le),ee(),Ae.focus(),Z||X()}function ee(){const e=location.hash==="#profile";Gt.hidden=e||R,pe.hidden=e||!R,Xt.hidden=!e,f("site-footer").hidden=R&&!e,f("profile-link").hidden=e,e?(ae(),Ce(),U.open&&U.close(),Rt(f("report"),m,C),f("profile-title").focus()):R?(B(),E||De()):Ae.firstChild.textContent=m.game?C("继续游戏 ","Continue "):C("开始游戏 ","Play "),q(!0)}function me(){f("sound").checked=m.settings.sound,f("reduce").checked=m.settings.reduced,f("reveal").value=String(m.settings.reveal),z.style.setProperty("--clear-duration",`${y.clearDuration}ms`),z.toggleAttribute("data-reduced",m.settings.reduced||rt.matches)}const ut=f("reveal");for(const e of y.revealTimes)ut.append(new Option(`${e/1e3} s`,String(e)));ne.addEventListener("change",()=>{m.settings={sound:f("sound").checked,reduced:f("reduce").checked,reveal:Number(ut.value)},me(),X()});rt.addEventListener("change",me);f("settings-open").addEventListener("click",()=>{ae(),Ce(),q(),ne.showModal(),G=0});ne.addEventListener("close",()=>q(!0));f("next").addEventListener("click",()=>{const e=m.game;e&&($.close(),ht(e.level+ +(e.status==="won")),ee(),fe[0].button.focus({preventScroll:!0}))});f("result-home").addEventListener("click",He);f("home-open").addEventListener("click",He);$.addEventListener("cancel",e=>{e.preventDefault(),He()});Ae.addEventListener("click",()=>{R=!0,m.game||ht(1),Kt()});function Kt(){ee(),$.open||fe.find(e=>e.button.tabIndex===0)?.button.focus({preventScroll:!0})}addEventListener("hashchange",()=>ee());addEventListener("keydown",e=>{e.key==="Escape"&&!pe.hidden&&!ne.open&&!U.open&&!$.open&&!e.defaultPrevented&&(ae(),Me(),N="",B())});addEventListener("storage",e=>{if(!(e.key!==Be||!e.newValue))try{const o=Ne(e.newValue),t=JSON.stringify(o.game)!==JSON.stringify(m.game);G=0,m=o,Z=!1,ue.hidden=!0,t&&(Y.clear(),Se(),$.open&&$.close()),me(),ee()}catch{ue.hidden=!1}});document.addEventListener("visibilitychange",()=>{document.hidden&&(ae(),Ce());const e=m.playedMs;q(!document.hidden),m.playedMs!==e&&!Z&&X()});addEventListener("pagehide",()=>{const e=m.playedMs;q(),m.playedMs!==e&&!Z&&X()});window.setInterval(()=>{const e=m.playedMs;q(),m.playedMs!==e&&!Z&&X()},y.gametimeTick);const Ye=f("save-feedback");f("export").addEventListener("click",()=>{q();const e=new Blob([it(m,!0)],{type:"application/json"}),o=URL.createObjectURL(e),t=h("a");t.href=o,t.download="chunk-crush-save.json",document.body.append(t),t.click(),t.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),5e3),Ye.textContent=C("已生成存档文件。","Save file created.")});const ye=f("import-file");let be=null;f("import").addEventListener("click",()=>ye.click());ye.addEventListener("change",async()=>{const e=ye.files?.[0];if(ye.value="",!!e)try{if(e.size>y.maxImportBytes)throw new Error("Save too large");be=Ne(await e.text()),Ie.returnValue="cancel",Ie.showModal()}catch{Ye.textContent=C("无法读取这份存档，请选择 Chunk Crush 导出的 JSON。","Choose a valid JSON file exported by Chunk Crush.")}});Ie.addEventListener("close",()=>{Ie.returnValue==="replace"&&be&&(m=be,R=!1,G=0,oe=0,Y.clear(),Se(),me(),X(),ee(),Ye.textContent=C("存档已导入。","Save imported.")),be=null});location.pathname!==le&&location.pathname===le.slice(0,-1)&&history.replaceState(history.state,"",`${le}${location.search}${location.hash}`);Ae.disabled=!1;me();ee();Bt(le).then(e=>{e&&(f("offline").textContent=C("可离线游玩 · 存档保存在此浏览器","Ready offline · Progress stays in this browser"))});
