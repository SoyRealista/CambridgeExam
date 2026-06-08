import type { LevelContent } from './types'

export const b2: LevelContent = {
  level: 'B2',
  name: 'B2 First',
  cefr: 'CEFR B2 · FCE',
  blurb: 'Upper-intermediate English. Follow complex texts, argue a point of view and communicate fluently.',
  color: '#1d3557',

  reading: [
    {
      id: 'b2-r1',
      title: 'The return of the night train',
      intro: 'Read the article and answer the questions.',
      passage:
        'For decades, sleeper trains seemed destined to disappear, pushed aside by cheap flights and high-speed rail. Yet across Europe they are making a surprising comeback. New routes now connect cities that travellers once assumed could only be reached by plane.\n\nThe revival is driven partly by environmental concern. A growing number of passengers, uneasy about the carbon cost of flying, are willing to trade speed for a clearer conscience — and a more relaxed journey. Falling asleep in one capital and waking in another, with no airport queues, has an undeniable charm.\n\nStill, the romance comes with practical hurdles. Operating night trains is expensive: the carriages are costly to maintain and earn money for only part of the day. Critics argue that without government support the trend may stall. Supporters counter that, as more travellers demand greener options, demand will eventually make the routes profitable.',
      questions: [
        { id: 'b2-r1-q1', text: 'Why were sleeper trains expected to disappear?', options: ['Too slow for travellers', 'Cheap flights and high-speed rail replaced them', 'Governments banned them', 'They were uncomfortable'], answer: 1, explanation: '"pushed aside by cheap flights and high-speed rail".' },
        { id: 'b2-r1-q2', text: 'What is the main reason for the comeback?', options: ['They are faster than planes', 'Tickets are cheap', 'Environmental concern', 'Airports have closed'], answer: 2, explanation: '"driven partly by environmental concern".' },
        { id: 'b2-r1-q3', text: 'What practical problem is mentioned?', options: ['Slower than before', 'Carriages are expensive and earn money only part of the day', 'Not enough drivers', 'Passengers dislike sleeping on trains'], answer: 1, explanation: '"costly to maintain and earn money for only part of the day".' },
        { id: 'b2-r1-q4', text: 'What do supporters believe?', options: ['Governments will never help', 'Demand for greener travel will make routes profitable', 'Flights should be banned', 'The trend has ended'], answer: 1, explanation: '"demand will eventually make the routes profitable".' },
        { id: 'b2-r1-q5', text: '"Trade speed for a clearer conscience" suggests passengers…', options: ['pay more for faster trains', 'accept a slower journey to feel better about the environment', 'prefer flying', 'dislike long journeys'], answer: 1, explanation: 'They give up speed for an environmental benefit.' },
      ],
    },
    {
      id: 'b2-r2',
      title: 'Why we procrastinate',
      intro: 'Read the article and answer the questions.',
      passage:
        'Most of us assume that procrastination is simply a problem of poor time management. If only we planned better, the thinking goes, we would stop leaving everything until the last minute. Yet psychologists increasingly argue that the real cause lies elsewhere — in our emotions.\n\nWhen a task makes us anxious or bored, we instinctively avoid it, choosing instead something that offers immediate comfort, such as checking our phones. The relief is real but brief; the task remains, and guilt soon follows. In this sense, procrastination is less a failure of organisation than a way of managing unpleasant feelings.\n\nThe practical implication is encouraging. Rather than buying yet another planner, we might do better to make the dreaded task feel less threatening — breaking it into tiny steps, or simply forgiving ourselves for past delays, which research suggests makes future procrastination less likely.',
      questions: [
        { id: 'b2-r2-q1', text: 'What do most people assume causes procrastination?', options: ['Laziness', 'Poor time management', 'Lack of sleep', 'Too much work'], answer: 1, explanation: '"a problem of poor time management".' },
        { id: 'b2-r2-q2', text: 'What do psychologists say is the real cause?', options: ['Bad planning', 'Our emotions', 'Technology', 'Tiredness'], answer: 1, explanation: '"the real cause lies ... in our emotions".' },
        { id: 'b2-r2-q3', text: 'Why do we check our phones instead of working?', options: ['It is useful', 'It offers immediate comfort', 'It is required', 'It saves time'], answer: 1, explanation: '"something that offers immediate comfort".' },
        { id: 'b2-r2-q4', text: 'What does the writer recommend?', options: ['Buying a planner', 'Making the task feel less threatening', 'Working longer hours', 'Avoiding difficult tasks'], answer: 1, explanation: '"make the dreaded task feel less threatening".' },
        { id: 'b2-r2-q5', text: 'According to research, forgiving yourself…', options: ['increases guilt', 'makes future procrastination less likely', 'has no effect', 'wastes time'], answer: 1, explanation: '"makes future procrastination less likely".' },
      ],
    },
    {
      id: 'b2-r3',
      title: 'The rise of the side hustle',
      intro: 'Read the article and answer the questions.',
      passage:
        'A growing number of people no longer rely on a single job. Alongside their main employment, they run a "side hustle" — a small business or freelance activity that brings in extra income. From selling handmade jewellery online to tutoring at weekends, these ventures have become remarkably common.\n\nFor some, the motivation is purely financial; wages have not kept pace with the cost of living, and a side income provides a useful cushion. For others, however, the appeal is creative freedom. A side hustle allows people to pursue a passion that their main job does not satisfy, without the risk of giving up a steady salary.\n\nCritics warn that the trend can blur the line between work and rest, leaving people permanently busy. Yet supporters insist that, managed sensibly, a side hustle offers both security and a welcome sense of control over one’s own time.',
      questions: [
        { id: 'b2-r3-q1', text: 'What is a "side hustle"?', options: ['A second full-time job', 'A small business alongside main work', 'A hobby with no income', 'A type of investment'], answer: 1, explanation: '"a small business or freelance activity ... extra income".' },
        { id: 'b2-r3-q2', text: 'Why do some people start one for money?', options: ['They are unemployed', 'Wages have not kept pace with costs', 'They want to retire', 'They dislike their job'], answer: 1, explanation: '"wages have not kept pace with the cost of living".' },
        { id: 'b2-r3-q3', text: 'What non-financial appeal is mentioned?', options: ['Travel', 'Creative freedom', 'Fame', 'Free time'], answer: 1, explanation: '"the appeal is creative freedom".' },
        { id: 'b2-r3-q4', text: 'What do critics warn about?', options: ['It costs too much', 'It blurs the line between work and rest', 'It is illegal', 'It never makes money'], answer: 1, explanation: '"blur the line between work and rest".' },
        { id: 'b2-r3-q5', text: 'What do supporters say, if it is managed sensibly?', options: ['It guarantees wealth', 'It offers security and control over one’s time', 'It replaces a main job', 'It is risk-free'], answer: 1, explanation: '"both security and a welcome sense of control".' },
      ],
    },
    {
      id: 'b2-r4',
      title: 'The problem with perfect photos',
      intro: 'Read the article and answer the questions.',
      passage:
        'Travel today often seems to revolve around the perfect photograph. Famous landmarks are surrounded by crowds holding up phones, each person waiting for the ideal shot to share online. Some destinations have even introduced limits on visitors, exhausted by the sheer numbers chasing the same image.\n\nThis obsession changes the experience itself. Researchers have found that people who constantly photograph an event often remember it less clearly than those who simply watch. The camera, it seems, becomes a substitute for paying attention rather than a way of preserving a memory.\n\nNone of this means we should stop taking pictures altogether. The advice from psychologists is more moderate: take a photo if you wish, then put the phone away and experience the moment directly. The memory you keep may turn out to be far richer than any image.',
      questions: [
        { id: 'b2-r4-q1', text: 'What does modern travel often revolve around?', options: ['Food', 'The perfect photograph', 'Shopping', 'Meeting locals'], answer: 1, explanation: '"the perfect photograph".' },
        { id: 'b2-r4-q2', text: 'Why have some destinations limited visitors?', options: ['Bad weather', 'Exhausted by the numbers chasing the same image', 'High prices', 'Construction work'], answer: 1, explanation: '"exhausted by the sheer numbers".' },
        { id: 'b2-r4-q3', text: 'What did researchers find about constant photographers?', options: ['They enjoy more', 'They remember the event less clearly', 'They travel more', 'They spend more'], answer: 1, explanation: '"remember it less clearly".' },
        { id: 'b2-r4-q4', text: 'The camera becomes…', options: ['a way of preserving memory', 'a substitute for paying attention', 'a tool for sharing', 'a source of income'], answer: 1, explanation: '"a substitute for paying attention".' },
        { id: 'b2-r4-q5', text: 'What is the psychologists’ advice?', options: ['Never take photos', 'Take a photo, then experience the moment directly', 'Take as many as possible', 'Hire a photographer'], answer: 1, explanation: '"put the phone away and experience the moment".' },
      ],
    },
    {
      id: 'b2-r5',
      title: 'Learning a language as an adult',
      intro: 'Read the article and answer the questions.',
      passage:
        'It is widely believed that children learn languages effortlessly while adults struggle. There is some truth in this, but the picture is more complicated than the myth suggests. Adults actually learn certain things faster: they grasp grammar rules quickly and already understand how language works.\n\nWhere adults tend to fall behind is pronunciation and, crucially, confidence. Afraid of making mistakes, many adult learners stay silent, which is precisely the wrong strategy. Speaking, even badly, is how fluency develops. Children succeed partly because they are not embarrassed to get things wrong.\n\nThe lesson is clear. Adults possess real advantages, but only if they are willing to imitate children in one respect: treating errors not as failures but as a normal, even necessary, part of learning.',
      questions: [
        { id: 'b2-r5-q1', text: 'What is the common belief?', options: ['Adults learn faster', 'Children learn languages effortlessly', 'Nobody can learn as an adult', 'Grammar is impossible'], answer: 1, explanation: '"children learn languages effortlessly while adults struggle".' },
        { id: 'b2-r5-q2', text: 'What do adults learn faster?', options: ['Pronunciation', 'Grammar rules', 'Accents', 'Slang'], answer: 1, explanation: '"they grasp grammar rules quickly".' },
        { id: 'b2-r5-q3', text: 'Where do adults fall behind?', options: ['Vocabulary', 'Pronunciation and confidence', 'Reading', 'Listening'], answer: 1, explanation: '"pronunciation and ... confidence".' },
        { id: 'b2-r5-q4', text: 'Why do many adults stay silent?', options: ['They are lazy', 'They are afraid of making mistakes', 'They have no time', 'They prefer writing'], answer: 1, explanation: '"Afraid of making mistakes".' },
        { id: 'b2-r5-q5', text: 'What should adults imitate in children?', options: ['Their memory', 'Treating errors as normal', 'Their age', 'Their schedule'], answer: 1, explanation: '"treating errors ... as a normal part of learning".' },
      ],
    },
    {
      id: 'b2-r6',
      title: 'The four-day week',
      intro: 'Read the article and answer the questions.',
      passage:
        'Could working four days a week instead of five make us more productive? A number of companies have tried it, and the early results are intriguing. In several trials, staff produced the same amount of work — sometimes more — despite spending less time at their desks.\n\nThe explanation appears to lie in focus. When time is limited, employees waste less of it on unnecessary meetings and distractions. An extra day off also leaves them better rested and more motivated when they return.\n\nThe idea is not without problems. Some industries, particularly those providing round-the-clock services, find it far harder to apply. Nevertheless, supporters argue that the traditional five-day week is simply a habit, not a law of nature, and that it may be time to rethink it.',
      questions: [
        { id: 'b2-r6-q1', text: 'What surprising result did trials show?', options: ['Less work was done', 'The same or more work in less time', 'Staff quit', 'Costs rose sharply'], answer: 1, explanation: '"the same amount of work — sometimes more".' },
        { id: 'b2-r6-q2', text: 'What explains the result?', options: ['More overtime', 'Better focus and fewer distractions', 'New technology', 'Lower pay'], answer: 1, explanation: '"the explanation appears to lie in focus".' },
        { id: 'b2-r6-q3', text: 'How does the extra day off help?', options: ['It saves money', 'Staff are better rested and more motivated', 'It reduces salaries', 'It adds meetings'], answer: 1, explanation: '"better rested and more motivated".' },
        { id: 'b2-r6-q4', text: 'Which industries find it harder?', options: ['Offices', 'Round-the-clock services', 'Schools', 'Factories'], answer: 1, explanation: '"those providing round-the-clock services".' },
        { id: 'b2-r6-q5', text: 'What do supporters say about the five-day week?', options: ['It is a law of nature', 'It is just a habit', 'It is the most efficient', 'It cannot be changed'], answer: 1, explanation: '"simply a habit, not a law of nature".' },
      ],
    },
    {
      id: 'b2-r7',
      title: 'Saving the bees',
      intro: 'Read the article and answer the questions.',
      passage:
        'Bees may be small, but their importance is enormous. They pollinate a huge proportion of the crops we depend on, which means that a decline in bee numbers is not merely an environmental worry but a threat to our food supply.\n\nIn recent years, populations have fallen alarmingly, blamed on a combination of pesticides, disease and the loss of wild flowers. The good news is that ordinary people can help. Planting flowers that bees love, avoiding chemical sprays in gardens and even leaving a patch of grass uncut can make a real difference.\n\nCities, surprisingly, are proving valuable. With their parks and gardens, and fewer pesticides than farmland, urban areas can offer bees a safer home than the countryside many of us imagine to be ideal.',
      questions: [
        { id: 'b2-r7-q1', text: 'Why are bees so important?', options: ['They make money', 'They pollinate crops we depend on', 'They are rare', 'They are beautiful'], answer: 1, explanation: '"they pollinate a huge proportion of the crops".' },
        { id: 'b2-r7-q2', text: 'A decline in bees threatens…', options: ['tourism', 'our food supply', 'jobs', 'the weather'], answer: 1, explanation: '"a threat to our food supply".' },
        { id: 'b2-r7-q3', text: 'What is one cause of the decline?', options: ['Too much rain', 'Pesticides', 'Tourism', 'Cold winters'], answer: 1, explanation: '"a combination of pesticides, disease and the loss of wild flowers".' },
        { id: 'b2-r7-q4', text: 'How can ordinary people help?', options: ['Buy honey', 'Plant flowers bees love', 'Keep bees indoors', 'Move to the country'], answer: 1, explanation: '"Planting flowers that bees love".' },
        { id: 'b2-r7-q5', text: 'Why are cities surprisingly good for bees?', options: ['They are warmer', 'Parks and fewer pesticides', 'More people', 'Taller buildings'], answer: 1, explanation: '"parks and gardens, and fewer pesticides".' },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'b2-u1',
      title: 'Use of English (1)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'No sooner ____ I arrived than the meeting began.', options: ['have', 'had', 'did', 'was'], answer: 1, explanation: 'Inversion: "No sooner had + past participle".' },
        { text: 'I would rather you ____ smoke in here.', options: ['don’t', 'didn’t', 'won’t', 'not'], answer: 1, explanation: '"would rather + subject + past simple".' },
        { text: 'The new policy will come into ____ next month.', options: ['action', 'effect', 'place', 'force'], answer: 1, explanation: '"come into effect".' },
        { text: 'She passed the exam ____ having studied little.', options: ['although', 'despite', 'however', 'even'], answer: 1, explanation: '"despite + -ing".' },
        { text: 'It’s high time we ____ a decision.', options: ['make', 'made', 'making', 'to make'], answer: 1, explanation: '"It’s high time + past simple".' },
        { text: 'Not until the lights went out ____ how late it was.', options: ['I realised', 'did I realise', 'I did realise', 'realised I'], answer: 1, explanation: 'Negative fronting forces inversion.' },
      ],
    },
    {
      id: 'b2-u2',
      title: 'Use of English (2)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Hardly ____ sat down when the phone rang.', options: ['I had', 'had I', 'did I', 'I have'], answer: 1, explanation: 'Inversion after "Hardly".' },
        { text: 'He’s not used to ____ in public.', options: ['speak', 'speaking', 'spoke', 'speaks'], answer: 1, explanation: '"used to + -ing".' },
        { text: 'The harder you work, ____ you progress.', options: ['the fast', 'the faster', 'faster', 'more fast'], answer: 1, explanation: 'Double comparative: "the faster".' },
        { text: 'I object ____ being treated like this.', options: ['for', 'to', 'about', 'of'], answer: 1, explanation: '"object to + -ing".' },
        { text: 'Only after the show ____ the truth.', options: ['we learned', 'did we learn', 'we did learn', 'learned we'], answer: 1, explanation: 'Inversion after "Only after".' },
        { text: 'She made me ____ the whole story again.', options: ['to tell', 'tell', 'telling', 'told'], answer: 1, explanation: '"make + object + bare infinitive".' },
      ],
    },
    {
      id: 'b2-u3',
      title: 'Phrasal verbs',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'The concert was ____ off due to bad weather.', options: ['called', 'put', 'taken', 'made'], answer: 0, explanation: '"call off" = cancel.' },
        { text: 'We need to ____ up with a better plan.', options: ['come', 'put', 'get', 'take'], answer: 0, explanation: '"come up with" = think of.' },
        { text: 'Don’t ____ up so easily — keep trying.', options: ['give', 'put', 'take', 'turn'], answer: 0, explanation: '"give up" = quit.' },
        { text: 'I can’t ____ out what this word means.', options: ['work', 'take', 'put', 'come'], answer: 0, explanation: '"work out" = understand.' },
        { text: 'She ____ down the job offer.', options: ['turned', 'put', 'took', 'got'], answer: 0, explanation: '"turn down" = reject.' },
        { text: 'The plane ____ off on time.', options: ['took', 'got', 'put', 'came'], answer: 0, explanation: '"take off" = leave the ground.' },
      ],
    },
    {
      id: 'b2-u4',
      title: 'Word formation',
      instructions: 'Choose the correct form of the word in brackets.',
      items: [
        { text: 'The team showed great ____ (determine).', options: ['determine', 'determined', 'determination', 'determining'], answer: 2, explanation: 'Noun "determination".' },
        { text: 'It was an ____ decision (responsible).', options: ['responsible', 'irresponsible', 'responsibly', 'responsibility'], answer: 1, explanation: 'Negative adjective "irresponsible".' },
        { text: 'Their advice was extremely ____ (help).', options: ['help', 'helpful', 'helpless', 'helping'], answer: 1, explanation: 'Adjective "helpful".' },
        { text: 'He spoke with great ____ (confident).', options: ['confident', 'confidently', 'confidence', 'confide'], answer: 2, explanation: 'Noun "confidence".' },
        { text: 'The new system is far more ____ (efficiency).', options: ['efficient', 'efficiently', 'efficiency', 'efficiencies'], answer: 0, explanation: 'Adjective "efficient".' },
        { text: 'We were impressed by her ____ (create).', options: ['create', 'creative', 'creativity', 'creatively'], answer: 2, explanation: 'Noun "creativity".' },
      ],
    },
    {
      id: 'b2-u5',
      title: 'Key word transformations (meaning)',
      instructions: 'Choose the option closest in meaning to the first sentence.',
      items: [
        { text: '"They cancelled the match." = The match was ____.', options: ['called off', 'put on', 'taken up', 'set off'], answer: 0, explanation: '"call off" = cancel.' },
        { text: '"It’s not necessary to book." = You ____ book.', options: ['mustn’t', 'don’t have to', 'can’t', 'shouldn’t'], answer: 1, explanation: '"don’t have to" = no necessity.' },
        { text: '"Maybe she forgot." = She ____ have forgotten.', options: ['must', 'might', 'can’t', 'should'], answer: 1, explanation: '"might have" = possibility.' },
        { text: '"I regret not calling." = I wish I ____ called.', options: ['have', 'had', 'would', 'did'], answer: 1, explanation: '"wish + past perfect" for past regret.' },
        { text: '"Someone is repairing my car." = I ____ my car repaired.', options: ['am having', 'have', 'do', 'make'], answer: 0, explanation: 'Causative "have something done".' },
        { text: '"It was a mistake to go." = We ____ have gone.', options: ['mustn’t', 'shouldn’t', 'couldn’t', 'wouldn’t'], answer: 1, explanation: '"shouldn’t have" = criticism of a past action.' },
      ],
    },
    {
      id: 'b2-u6',
      title: 'Open cloze',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        { text: 'It was such a long film ____ I fell asleep.', options: ['so', 'that', 'which', 'than'], answer: 1, explanation: '"such ... that".' },
        { text: '____ of the two answers is correct.', options: ['Both', 'Neither', 'All', 'Either'], answer: 1, explanation: '"Neither" + singular verb.' },
        { text: 'She works hard ____ to succeed.', options: ['so as', 'in order', 'because', 'despite'], answer: 1, explanation: '"in order to" expresses purpose.' },
        { text: 'I’ll help you ____ you ask me.', options: ['unless', 'provided', 'despite', 'although'], answer: 1, explanation: '"provided (that)" = on condition.' },
        { text: 'There’s no point ____ about it now.', options: ['to worry', 'worrying', 'worry', 'worried'], answer: 1, explanation: '"no point + -ing".' },
        { text: 'He talks as ____ he knew everything.', options: ['if', 'though', 'like', 'that'], answer: 1, explanation: '"as though" + unreal past.' },
      ],
    },
    {
      id: 'b2-u7',
      title: 'Collocations & fixed phrases',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Let’s make a ____ to meet weekly.', options: ['decision', 'choice', 'point', 'mind'], answer: 0, explanation: '"make a decision".' },
        { text: 'I need to ____ a complaint about the service.', options: ['do', 'make', 'take', 'give'], answer: 1, explanation: '"make a complaint".' },
        { text: 'She ____ a lot of attention to detail.', options: ['gives', 'makes', 'pays', 'takes'], answer: 2, explanation: '"pay attention".' },
        { text: 'They finally ____ an agreement.', options: ['reached', 'arrived', 'got', 'made'], answer: 0, explanation: '"reach an agreement".' },
        { text: 'Try to ____ an effort to be on time.', options: ['do', 'make', 'take', 'give'], answer: 1, explanation: '"make an effort".' },
        { text: 'It’s important to ____ risks sometimes.', options: ['do', 'make', 'take', 'have'], answer: 2, explanation: '"take risks".' },
      ],
    },
  ],

  listening: [
    {
      id: 'b2-l1',
      title: 'A radio interview about volunteering',
      intro: 'You will hear part of a radio interview.',
      transcript:
        'Presenter: Today I’m speaking with Maya, who spent six months volunteering at a wildlife centre. Maya, what surprised you most? Maya: Honestly, how much physical work it involved. I imagined I’d be cuddling baby animals, but most days I was cleaning enclosures and preparing food before sunrise. Presenter: Did you ever want to give up? Maya: There were tough mornings, of course, but seeing an injured bird fly off after weeks of care made every early start worth it. My advice to anyone thinking about it is simple: go in with realistic expectations, and you’ll get far more out of it.',
      questions: [
        { id: 'b2-l1-q1', text: 'What surprised Maya most?', options: ['The danger', 'The physical work', 'The few animals', 'The short days'], answer: 1, explanation: '"how much physical work".' },
        { id: 'b2-l1-q2', text: 'What had Maya expected to do?', options: ['Cuddle baby animals', 'Work in an office', 'Train volunteers', 'Lead tours'], answer: 0, explanation: '"cuddling baby animals".' },
        { id: 'b2-l1-q3', text: 'What made it worthwhile?', options: ['Good pay', 'A recovered bird flying away', 'Meeting people', 'A certificate'], answer: 1, explanation: '"seeing an injured bird fly off".' },
        { id: 'b2-l1-q4', text: 'What advice does Maya give?', options: ['Avoid early mornings', 'Have realistic expectations', 'Only volunteer in summer', 'Bring food'], answer: 1, explanation: '"realistic expectations".' },
      ],
    },
    {
      id: 'b2-l2',
      title: 'A talk on healthy sleep',
      intro: 'You will hear a short talk.',
      transcript:
        'Most adults need around seven to eight hours of sleep, yet many of us treat sleep as the first thing to sacrifice when we’re busy. That’s a mistake. Poor sleep affects not just our mood but our memory and even our immune system. The single most effective change you can make isn’t buying an expensive mattress — it’s going to bed and waking up at the same time every day, including weekends. Your body loves routine more than you might think.',
      questions: [
        { id: 'b2-l2-q1', text: 'How much sleep do most adults need?', options: ['5–6 hours', '7–8 hours', '9–10 hours', '4 hours'], answer: 1, explanation: '"seven to eight hours".' },
        { id: 'b2-l2-q2', text: 'What do many people do when busy?', options: ['Sleep more', 'Sacrifice sleep first', 'Exercise', 'Eat less'], answer: 1, explanation: '"the first thing to sacrifice".' },
        { id: 'b2-l2-q3', text: 'What does poor sleep affect?', options: ['Only mood', 'Mood, memory and immune system', 'Only weight', 'Nothing serious'], answer: 1, explanation: '"mood ... memory ... immune system".' },
        { id: 'b2-l2-q4', text: 'What is the most effective change?', options: ['A new mattress', 'A consistent sleep schedule', 'Less coffee', 'A dark room'], answer: 1, explanation: '"same time every day".' },
      ],
    },
    {
      id: 'b2-l3',
      title: 'Two colleagues discuss a project',
      intro: 'You will hear two colleagues talking.',
      transcript:
        'Sam: Have you finished the report for Thursday? Jo: Almost. I’m just waiting for the sales figures from marketing. Sam: They’re always late with those. Do you want me to chase them? Jo: That would be great, thanks. Honestly, I’m more worried about the presentation than the report. I hate speaking in front of clients. Sam: You’ll be fine — you know the material better than anyone.',
      questions: [
        { id: 'b2-l3-q1', text: 'What is Jo waiting for?', options: ['Approval', 'Sales figures', 'A meeting', 'An email reply'], answer: 1, explanation: '"waiting for the sales figures".' },
        { id: 'b2-l3-q2', text: 'What does Sam offer to do?', options: ['Write the report', 'Chase marketing', 'Give the presentation', 'Cancel the meeting'], answer: 1, explanation: '"Do you want me to chase them?"' },
        { id: 'b2-l3-q3', text: 'What worries Jo most?', options: ['The report', 'The presentation', 'The deadline', 'The figures'], answer: 1, explanation: '"more worried about the presentation".' },
        { id: 'b2-l3-q4', text: 'How does Sam reassure Jo?', options: ['Offers to do it', 'Says Jo knows the material best', 'Cancels it', 'Says it’s easy'], answer: 1, explanation: '"you know the material better than anyone".' },
      ],
    },
    {
      id: 'b2-l4',
      title: 'A podcast about reading',
      intro: 'You will hear someone talk about reading habits.',
      transcript:
        'People often tell me they’d love to read more but simply don’t have the time. My response is always the same: you don’t need more time, you need a smaller goal. Ten pages a day sounds like nothing, yet over a year that adds up to a dozen books. The trick is to attach reading to something you already do — a few pages with your morning coffee, or before you turn off the light. Make it a habit, not a project.',
      questions: [
        { id: 'b2-l4-q1', text: 'What do people often say?', options: ['They hate reading', 'They have no time to read', 'They read too much', 'Books are expensive'], answer: 1, explanation: '"don’t have the time".' },
        { id: 'b2-l4-q2', text: 'What does the speaker suggest you need?', options: ['More time', 'A smaller goal', 'A new book', 'A library card'], answer: 1, explanation: '"you need a smaller goal".' },
        { id: 'b2-l4-q3', text: 'How many books can ten pages a day add up to?', options: ['Three', 'A dozen', 'Fifty', 'Two'], answer: 1, explanation: '"a dozen books".' },
        { id: 'b2-l4-q4', text: 'What is the trick?', options: ['Read fast', 'Attach reading to an existing habit', 'Buy more books', 'Join a club'], answer: 1, explanation: '"attach reading to something you already do".' },
      ],
    },
    {
      id: 'b2-l5',
      title: 'A weather and travel update',
      intro: 'You will hear a travel announcement.',
      transcript:
        'Here’s your travel update. Heavy snow overnight has caused major delays on the northern motorway, so drivers are advised to allow extra time or use the coast road instead. Train services are running normally, though the early Manchester service is about fifteen minutes behind schedule. Conditions should improve by midday as temperatures rise.',
      questions: [
        { id: 'b2-l5-q1', text: 'What caused the delays?', options: ['Heavy rain', 'Heavy snow', 'An accident', 'Roadworks'], answer: 1, explanation: '"Heavy snow overnight".' },
        { id: 'b2-l5-q2', text: 'What are drivers advised to do?', options: ['Stay home', 'Allow extra time or use the coast road', 'Take the train', 'Drive faster'], answer: 1, explanation: '"allow extra time or use the coast road".' },
        { id: 'b2-l5-q3', text: 'What is happening with trains?', options: ['All cancelled', 'Running normally, one slightly late', 'Very delayed', 'Free today'], answer: 1, explanation: '"running normally, though the early Manchester service is ... late".' },
        { id: 'b2-l5-q4', text: 'When should conditions improve?', options: ['By evening', 'By midday', 'Tomorrow', 'Not today'], answer: 1, explanation: '"improve by midday".' },
      ],
    },
    {
      id: 'b2-l6',
      title: 'An interview with a chef',
      intro: 'You will hear part of an interview.',
      transcript:
        'Interviewer: What’s the biggest mistake home cooks make? Chef: Without a doubt, rushing. Good food takes patience — people turn the heat up too high and burn things, or they don’t let meat rest before cutting it. My second tip is to taste constantly. Most dishes fail not because of a bad recipe but because nobody checked the seasoning along the way.',
      questions: [
        { id: 'b2-l6-q1', text: 'What is the biggest mistake?', options: ['Using cheap food', 'Rushing', 'Too much salt', 'Wrong recipes'], answer: 1, explanation: '"Without a doubt, rushing".' },
        { id: 'b2-l6-q2', text: 'What happens when the heat is too high?', options: ['Food is healthy', 'Things burn', 'It tastes better', 'It cooks evenly'], answer: 1, explanation: '"turn the heat up too high and burn things".' },
        { id: 'b2-l6-q3', text: 'What is the second tip?', options: ['Buy good knives', 'Taste constantly', 'Cook fast', 'Use more oil'], answer: 1, explanation: '"taste constantly".' },
        { id: 'b2-l6-q4', text: 'Why do most dishes fail?', options: ['Bad recipes', 'Nobody checked the seasoning', 'Cheap pans', 'Wrong oven'], answer: 1, explanation: '"nobody checked the seasoning".' },
      ],
    },
    {
      id: 'b2-l7',
      title: 'A student talks about studying abroad',
      intro: 'You will hear a student describe an experience.',
      transcript:
        'Studying in Spain was the best decision I’ve made, though it wasn’t easy at first. For the first few weeks I felt homesick and could barely follow conversations. What changed everything was joining a local football team — suddenly I had friends, and my Spanish improved faster than in any classroom. My advice to anyone going abroad: don’t spend all your time with people from your own country.',
      questions: [
        { id: 'b2-l7-q1', text: 'How did the student feel at first?', options: ['Excited', 'Homesick', 'Bored', 'Confident'], answer: 1, explanation: '"I felt homesick".' },
        { id: 'b2-l7-q2', text: 'What changed everything?', options: ['A new teacher', 'Joining a football team', 'Moving house', 'A language app'], answer: 1, explanation: '"joining a local football team".' },
        { id: 'b2-l7-q3', text: 'What improved quickly?', options: ['Cooking', 'Spanish', 'Football skills', 'Grades'], answer: 1, explanation: '"my Spanish improved faster".' },
        { id: 'b2-l7-q4', text: 'What is the advice?', options: ['Study harder', 'Don’t only mix with people from your own country', 'Stay home', 'Take more classes'], answer: 1, explanation: '"don’t spend all your time with people from your own country".' },
      ],
    },
  ],

  writing: [
    { id: 'b2-w1', part: 'Essay', prompt: 'In your English class you have been talking about transport. Write an essay.\n\n"Cities should make public transport free for everyone." Do you agree? Include: cost, traffic, and one idea of your own.', minWords: 140, maxWords: 190, checklist: ['Introduced the topic and a clear position.', 'Discussed cost, traffic and my own idea.', 'Linking expressions used.', 'Clear conclusion with my opinion.', 'Range of vocabulary and complex sentences.', 'Within 140–190 words.'] },
    { id: 'b2-w2', part: 'Review', prompt: '"Reviews wanted! Tell us about a restaurant you visited recently. Would you recommend it?" Write your review.', minWords: 140, maxWords: 190, checklist: ['Described the restaurant clearly.', 'Gave opinions with reasons.', 'Descriptive and evaluative language.', 'Clear recommendation.', 'Engaging tone.'] },
    { id: 'b2-w3', part: 'Essay', prompt: 'Write an essay.\n\n"Young people today spend too much time online." Do you agree? Include: education, social life, and one idea of your own.', minWords: 140, maxWords: 190, checklist: ['Clear position in the introduction.', 'Three areas discussed.', 'Linkers and cohesion.', 'Balanced argument.', 'Strong conclusion.'] },
    { id: 'b2-w4', part: 'Email/Letter', prompt: 'You saw an advert for a summer job at an international camp but need more details. Write an email to the organisers.\n\n• Ask about the dates and pay.\n• Explain your relevant experience.\n• Ask about accommodation.', minWords: 140, maxWords: 190, checklist: ['Appropriate semi-formal register.', 'Asked clear questions.', 'Described relevant experience.', 'Logical paragraphs.', 'Polite opening and closing.'] },
    { id: 'b2-w5', part: 'Review', prompt: '"Send us a review of a film or TV series you enjoyed recently. Tell other readers why they should watch it." Write your review.', minWords: 140, maxWords: 190, checklist: ['Named the film/series and gave context.', 'Described it without too many spoilers.', 'Gave a clear opinion with reasons.', 'Made a recommendation.', 'Lively, engaging style.'] },
    { id: 'b2-w6', part: 'Article', prompt: '"What makes a good friend? Send us your article." Write your article for the magazine.', minWords: 140, maxWords: 190, checklist: ['Catchy title or opening.', 'Developed two or three ideas.', 'Examples to support points.', 'Personal, engaging tone.', 'Clear conclusion.'] },
    { id: 'b2-w7', part: 'Essay', prompt: 'Write an essay.\n\n"It is better to live in a small town than a big city." Do you agree? Include: cost of living, opportunities, and one idea of your own.', minWords: 140, maxWords: 190, checklist: ['Clear thesis.', 'Three areas covered.', 'Cohesive devices.', 'Considered both sides.', 'Conclusion restates opinion.'] },
  ],

  speaking: [
    { id: 'b2-s1', part: 'Interview', instructions: 'Give extended answers with reasons, examples and a range of structures.', secondsPerPrompt: 30, prompts: ['How do you usually keep in touch with friends and family?', 'What kind of holidays do you enjoy most, and why?', 'Do you think people read less than they used to? Why?', 'How important is it to learn about other cultures?'] },
    { id: 'b2-s2', part: 'Long turn', instructions: 'Compare two situations and say which you would prefer. Speak for about a minute.', secondsPerPrompt: 60, prompts: ['Compare studying alone at home with studying in a library. Which helps people learn more, and why?'] },
    { id: 'b2-s3', part: 'Discussion', instructions: 'Develop your ideas with reasons and examples.', secondsPerPrompt: 45, prompts: ['Should everyone learn a second language? Why or why not?', 'How might the way we travel change in the next twenty years?'] },
    { id: 'b2-s4', part: 'Long turn', instructions: 'Compare and contrast, then give your view. Speak for about a minute.', secondsPerPrompt: 60, prompts: ['Compare celebrating a birthday with a big party and celebrating quietly with family. What might people enjoy about each?'] },
    { id: 'b2-s5', part: 'Interview', instructions: 'Talk about work, ambitions and learning.', secondsPerPrompt: 30, prompts: ['What skills do you think are most useful for the future?', 'Would you prefer to work for a company or be your own boss? Why?', 'How do you prefer to learn something new?', 'Is success more about luck or hard work?'] },
    { id: 'b2-s6', part: 'Discussion — environment', instructions: 'Give opinions and respond to the questions fully.', secondsPerPrompt: 45, prompts: ['What can individuals do to protect the environment?', 'Should governments or individuals be more responsible for it?', 'How can we encourage people to waste less?'] },
    { id: 'b2-s7', part: 'Collaborative task', instructions: 'A school has some money to improve student life. Discuss the options and decide on the best two.', secondsPerPrompt: 90, prompts: ['Discuss: better sports facilities, free language classes, a quiet study space, more school trips, a student café. Which two would improve student life most, and why?'] },
  ],
}
