import type { LevelContent } from './types'

export const c1: LevelContent = {
  level: 'C1',
  name: 'C1 Advanced',
  cefr: 'CEFR C1 · CAE',
  blurb: 'Advanced English. Understand demanding texts, use language flexibly and express ideas precisely.',
  color: '#6a0572',

  reading: [
    {
      id: 'c1-r1',
      title: 'The paradox of choice',
      intro: 'Read the extract and answer the questions.',
      passage:
        'It is an article of faith in modern economies that more choice is always better. Yet a growing body of research suggests the relationship is far from straightforward. When confronted with an overwhelming array of options, consumers frequently become paralysed, postponing decisions or abandoning them altogether.\n\nThe phenomenon, sometimes called "choice overload", does not merely affect trivial purchases. Studies of retirement savings, for instance, have found that participation falls as the number of available plans rises — precisely the opposite of what conventional economic theory would predict. Faced with complexity, people retreat to inaction, which is rarely in their interest.\n\nNone of this implies that choice is undesirable. Rather, it underlines the importance of how options are presented. Thoughtful curation — narrowing the field to a manageable set of well-explained alternatives — can leave people both more satisfied and more decisive. The lesson, perhaps, is that the art lies not in offering everything, but in offering enough.',
      questions: [
        { id: 'c1-r1-q1', text: 'What does the research challenge?', options: ['That consumers are rational', 'That more choice is always better', 'The value of saving', 'Economic forecasts'], answer: 1, explanation: 'Questions the "article of faith".' },
        { id: 'c1-r1-q2', text: 'What happens to retirement-plan participation as options increase?', options: ['It rises', 'It stays the same', 'It falls', 'It is unpredictable'], answer: 2, explanation: '"participation falls as the number ... rises".' },
        { id: 'c1-r1-q3', text: '"Retreat to inaction" suggests people…', options: ['decide quickly', 'do nothing when overwhelmed', 'ask for help', 'choose the cheapest'], answer: 1, explanation: 'They fail to act.' },
        { id: 'c1-r1-q4', text: 'What does the writer recommend?', options: ['Removing choice', 'Offering as many options as possible', 'Curating a manageable set', 'Letting experts decide'], answer: 2, explanation: '"Thoughtful curation".' },
        { id: 'c1-r1-q5', text: 'The tone is best described as…', options: ['Alarmed', 'Measured and analytical', 'Sarcastic', 'Nostalgic'], answer: 1, explanation: 'Weighs evidence calmly.' },
      ],
    },
    {
      id: 'c1-r2',
      title: 'In praise of boredom',
      intro: 'Read the extract and answer the questions.',
      passage:
        'We have, it seems, declared war on boredom. The moment a queue forms or a conversation lulls, hands reach instinctively for phones, as though a few unoccupied seconds were a danger to be neutralised. This impulse is understandable, yet there is reason to think we have lost something valuable.\n\nBoredom, far from being merely unpleasant, performs a function. It is the mind’s way of signalling that the present activity is unrewarding, nudging us towards something more meaningful. More intriguingly, the unfocused, wandering state it produces appears to be fertile ground for creativity; some of our best ideas arrive precisely when we are doing nothing in particular.\n\nBy filling every spare moment with stimulation, we may be starving ourselves of these quiet, generative intervals. The remedy is not to seek out tedium for its own sake, but to resist the reflex to banish it the instant it appears.',
      questions: [
        { id: 'c1-r2-q1', text: 'What does the writer observe about modern behaviour?', options: ['We read more', 'We instinctively reach for phones to avoid empty moments', 'We talk more', 'We are calmer'], answer: 1, explanation: '"hands reach instinctively for phones".' },
        { id: 'c1-r2-q2', text: 'What function does boredom perform?', options: ['It harms the mind', 'It signals an unrewarding activity', 'It causes stress', 'It wastes time'], answer: 1, explanation: '"signalling that the present activity is unrewarding".' },
        { id: 'c1-r2-q3', text: 'What is the surprising link the writer notes?', options: ['Boredom and illness', 'Boredom and creativity', 'Boredom and memory', 'Boredom and sleep'], answer: 1, explanation: '"fertile ground for creativity".' },
        { id: 'c1-r2-q4', text: 'By filling every moment, we may be…', options: ['saving time', 'starving ourselves of generative intervals', 'becoming smarter', 'relaxing'], answer: 1, explanation: '"starving ourselves of these quiet, generative intervals".' },
        { id: 'c1-r2-q5', text: 'The writer’s recommended remedy is to…', options: ['seek out tedium deliberately', 'resist the reflex to banish boredom', 'use phones more wisely', 'avoid queues'], answer: 1, explanation: '"resist the reflex to banish it".' },
      ],
    },
    {
      id: 'c1-r3',
      title: 'The myth of the lone genius',
      intro: 'Read the extract and answer the questions.',
      passage:
        'The popular image of scientific discovery features a solitary genius struck by sudden inspiration. It is a seductive story, but a misleading one. History’s great breakthroughs were rarely the work of isolated individuals; far more often, they emerged from networks of collaborators building patiently on one another’s work.\n\nEven figures celebrated as singular geniuses depended heavily on their contemporaries. The romantic myth persists partly because it makes for a better narrative — a single hero is easier to remember than a diffuse collective — and partly because institutions like to attach discoveries to names they can honour.\n\nThe consequences are not trivial. By overvaluing the lone individual, we may underfund the collaborative structures that actually produce progress, and discourage the very cooperation on which future breakthroughs depend.',
      questions: [
        { id: 'c1-r3-q1', text: 'What is the "popular image" of discovery?', options: ['Teamwork', 'A solitary genius with sudden inspiration', 'Slow trial and error', 'Government funding'], answer: 1, explanation: '"a solitary genius struck by sudden inspiration".' },
        { id: 'c1-r3-q2', text: 'How did great breakthroughs usually emerge?', options: ['From isolated individuals', 'From networks of collaborators', 'By accident', 'From competition'], answer: 1, explanation: '"networks of collaborators".' },
        { id: 'c1-r3-q3', text: 'Why does the myth persist?', options: ['It is accurate', 'It makes a better narrative and suits institutions', 'Scientists prefer it', 'It is taught in schools'], answer: 1, explanation: '"makes for a better narrative ... institutions like to attach discoveries to names".' },
        { id: 'c1-r3-q4', text: 'What is a consequence of overvaluing the individual?', options: ['More cooperation', 'Underfunding collaborative structures', 'Faster progress', 'Better narratives'], answer: 1, explanation: '"underfund the collaborative structures".' },
        { id: 'c1-r3-q5', text: 'The writer’s overall purpose is to…', options: ['celebrate famous scientists', 'correct a misleading belief', 'describe a discovery', 'criticise institutions only'], answer: 1, explanation: 'The passage dismantles "a misleading" myth.' },
      ],
    },
    {
      id: 'c1-r4',
      title: 'The economics of attention',
      intro: 'Read the extract and answer the questions.',
      passage:
        'In an age of infinite content, the scarce resource is no longer information but attention. Companies whose products are nominally free — social networks, video platforms, news sites — in fact extract a price, paid not in money but in the hours and focus of their users. The business model is straightforward: capture attention, then sell it to advertisers.\n\nThis creates an awkward incentive. To maximise the time we spend, such platforms are engineered to be compelling, even compulsive, exploiting well-documented quirks of human psychology. The result is technology designed less to serve our stated goals than to override them.\n\nRecognising this does not require us to abandon these tools, many of which are genuinely useful. It does, however, invite a more sceptical relationship with them — and a clearer sense that, when a service costs nothing, our attention is the product being sold.',
      questions: [
        { id: 'c1-r4-q1', text: 'What is the scarce resource described?', options: ['Money', 'Information', 'Attention', 'Time off'], answer: 2, explanation: '"the scarce resource is no longer information but attention".' },
        { id: 'c1-r4-q2', text: 'How do "free" platforms make money?', options: ['Subscriptions', 'Selling users’ attention to advertisers', 'Donations', 'Government grants'], answer: 1, explanation: '"capture attention, then sell it to advertisers".' },
        { id: 'c1-r4-q3', text: 'What "awkward incentive" is created?', options: ['Lower prices', 'Making platforms compulsive to maximise time spent', 'Better privacy', 'Less advertising'], answer: 1, explanation: '"engineered to be compelling, even compulsive".' },
        { id: 'c1-r4-q4', text: 'The technology is designed to…', options: ['serve our goals', 'override our stated goals', 'save us time', 'reduce screen time'], answer: 1, explanation: '"override them".' },
        { id: 'c1-r4-q5', text: 'What does the writer invite us to do?', options: ['Abandon all such tools', 'Adopt a more sceptical relationship with them', 'Pay for everything', 'Use them more'], answer: 1, explanation: '"a more sceptical relationship".' },
      ],
    },
    {
      id: 'c1-r5',
      title: 'The vanishing dark',
      intro: 'Read the extract and answer the questions.',
      passage:
        'For almost all of human history, the night sky was a familiar presence, its stars a source of wonder, navigation and myth. Today, a majority of people live under skies so washed out by artificial light that the Milky Way is invisible to them. Light pollution, the least discussed form of environmental degradation, has quietly erased one of nature’s great spectacles.\n\nThe costs extend beyond aesthetics. Excessive night-time lighting disrupts the behaviour of countless species, from migrating birds to nesting turtles, and growing evidence links it to disturbances in human sleep. Much of this light, moreover, is simply wasted — flung uselessly upward instead of illuminating the ground below.\n\nThe encouraging news is that, unlike most pollution, this kind disappears the instant its source is switched off. Better-designed lighting could restore the night sky to millions, at no cost to safety and considerable benefit to both wildlife and our own wellbeing.',
      questions: [
        { id: 'c1-r5-q1', text: 'What can a majority of people no longer see?', options: ['The moon', 'The Milky Way', 'The sun', 'Clouds'], answer: 1, explanation: '"the Milky Way is invisible to them".' },
        { id: 'c1-r5-q2', text: 'How does the writer describe light pollution?', options: ['The most discussed', 'The least discussed form of environmental degradation', 'Harmless', 'Impossible to fix'], answer: 1, explanation: '"the least discussed form".' },
        { id: 'c1-r5-q3', text: 'What is one ecological cost mentioned?', options: ['Warmer nights', 'Disrupting species like birds and turtles', 'More insects', 'Brighter stars'], answer: 1, explanation: '"disrupts the behaviour of countless species".' },
        { id: 'c1-r5-q4', text: 'Why is much of the light "wasted"?', options: ['It is too dim', 'It is flung uselessly upward', 'It is too expensive', 'It is the wrong colour'], answer: 1, explanation: '"flung uselessly upward".' },
        { id: 'c1-r5-q5', text: 'Why is the writer optimistic?', options: ['It is cheap to ignore', 'This pollution disappears when the source is switched off', 'Stars are returning naturally', 'Cities are shrinking'], answer: 1, explanation: '"disappears the instant its source is switched off".' },
      ],
    },
    {
      id: 'c1-r6',
      title: 'The trouble with multitasking',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Multitasking has acquired the status of a virtue, a skill to be listed proudly on a résumé. The reality is less flattering. What we call multitasking is, for the most part, rapid switching between tasks, and each switch carries a hidden cost: a moment of disorientation as the mind reorients itself, and a residue of the previous task that lingers and interferes.\n\nStudies consistently show that people who believe themselves to be excellent multitaskers tend, paradoxically, to be among the worst at it. Their confidence appears to stem not from genuine ability but from a reduced capacity to filter out distraction — the very weakness that draws them to juggle tasks in the first place.\n\nThe practical upshot is unfashionable but liberating. Doing one thing at a time, far from being a quaint inefficiency, is very often the fastest route to doing it well.',
      questions: [
        { id: 'c1-r6-q1', text: 'How is multitasking usually regarded?', options: ['As a weakness', 'As a virtue and a skill', 'As impossible', 'As old-fashioned'], answer: 1, explanation: '"the status of a virtue".' },
        { id: 'c1-r6-q2', text: 'What is multitasking really, according to the text?', options: ['Doing many things at once', 'Rapid switching between tasks', 'A natural talent', 'A modern invention'], answer: 1, explanation: '"rapid switching between tasks".' },
        { id: 'c1-r6-q3', text: 'What is the "hidden cost" of switching?', options: ['Boredom', 'Disorientation and interference from the previous task', 'Tiredness', 'Forgetting'], answer: 1, explanation: '"a moment of disorientation ... a residue ... that lingers".' },
        { id: 'c1-r6-q4', text: 'What paradox do studies reveal?', options: ['Good multitaskers are humble', 'Self-described great multitaskers are often the worst', 'Everyone is equal', 'Confidence improves ability'], answer: 1, explanation: '"the worst at it".' },
        { id: 'c1-r6-q5', text: 'What is the "liberating" conclusion?', options: ['Multitask more', 'Doing one thing at a time is often fastest', 'Avoid all tasks', 'Confidence is key'], answer: 1, explanation: '"the fastest route to doing it well".' },
      ],
    },
    {
      id: 'c1-r7',
      title: 'Nostalgia reconsidered',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Nostalgia was once regarded with suspicion, even diagnosed as a medical disorder afflicting homesick soldiers. For much of the twentieth century it retained a faintly negative reputation: a sentimental, backward-looking indulgence, the refuge of those unable to face the present.\n\nRecent psychology tells a different story. Far from being a weakness, nostalgia appears to serve us well. Recalling cherished moments tends to lift mood, strengthen our sense of identity and remind us of the relationships that give life meaning. It is, in short, a resource we draw on, often unconsciously, in difficult times.\n\nThis is not to say that all reminiscence is healthy. Dwelling endlessly on an idealised past can blind us to present possibilities. But used in moderation, a backward glance need not be an escape from life; it can be a way of anchoring ourselves more firmly within it.',
      questions: [
        { id: 'c1-r7-q1', text: 'How was nostalgia once regarded?', options: ['As healthy', 'With suspicion, even as a disorder', 'As fashionable', 'As neutral'], answer: 1, explanation: '"diagnosed as a medical disorder".' },
        { id: 'c1-r7-q2', text: 'What does recent psychology suggest?', options: ['It is harmful', 'It serves us well', 'It is meaningless', 'It causes illness'], answer: 1, explanation: '"nostalgia appears to serve us well".' },
        { id: 'c1-r7-q3', text: 'What is one benefit mentioned?', options: ['Better eyesight', 'Strengthening our sense of identity', 'More energy', 'Improved memory of facts'], answer: 1, explanation: '"strengthen our sense of identity".' },
        { id: 'c1-r7-q4', text: 'What is the danger of nostalgia?', options: ['It is too rare', 'Dwelling on an idealised past blinds us to the present', 'It improves mood too much', 'It strengthens relationships'], answer: 1, explanation: '"blind us to present possibilities".' },
        { id: 'c1-r7-q5', text: 'The writer concludes that, in moderation, nostalgia can…', options: ['be an escape from life', 'anchor us more firmly within life', 'replace the present', 'cause disorders'], answer: 1, explanation: '"anchoring ourselves more firmly within it".' },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'c1-u1',
      title: 'Advanced Use of English (1)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Little ____ that his decision would change everything.', options: ['he knew', 'did he know', 'he did know', 'knew he'], answer: 1, explanation: 'Fronting "Little" forces inversion.' },
        { text: 'The proposal was rejected on the ____ that it was too costly.', options: ['grounds', 'reasons', 'basis', 'terms'], answer: 0, explanation: '"on the grounds that".' },
        { text: 'Were it not ____ your help, we would have failed.', options: ['by', 'for', 'of', 'with'], answer: 1, explanation: '"Were it not for".' },
        { text: 'She takes after her mother ____ her sense of humour.', options: ['in respect of', 'in terms of', 'as far as', 'with regard'], answer: 1, explanation: '"in terms of".' },
        { text: 'Such ____ the demand that tickets sold out in minutes.', options: ['was', 'were', 'had', 'is'], answer: 0, explanation: 'Inversion with "Such" + singular.' },
        { text: 'He would sooner resign ____ compromise his principles.', options: ['that', 'than', 'as', 'to'], answer: 1, explanation: '"would sooner ... than".' },
      ],
    },
    {
      id: 'c1-u2',
      title: 'Advanced Use of English (2)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'On no account ____ the door be left unlocked.', options: ['should', 'must', 'has', 'will'], answer: 0, explanation: 'Inversion after "On no account".' },
        { text: 'It is essential that he ____ present at the meeting.', options: ['is', 'be', 'was', 'will be'], answer: 1, explanation: 'Subjunctive after "essential that".' },
        { text: 'Rarely ____ such a talented performer.', options: ['we see', 'do we see', 'we do see', 'see we'], answer: 1, explanation: 'Inversion after "Rarely".' },
        { text: 'Much ____ I admire her, I disagree.', options: ['although', 'as', 'though', 'despite'], answer: 1, explanation: '"Much as" = although.' },
        { text: 'The plan failed, ____ came as no surprise.', options: ['that', 'which', 'what', 'this'], answer: 1, explanation: 'Non-defining relative referring to the clause: "which".' },
        { text: 'Had I known, I ____ differently.', options: ['would act', 'would have acted', 'will act', 'had acted'], answer: 1, explanation: 'Third conditional with inversion.' },
      ],
    },
    {
      id: 'c1-u3',
      title: 'Word formation',
      instructions: 'Choose the correct form of the word in brackets.',
      items: [
        { text: 'The findings were largely ____ (conclude).', options: ['conclusion', 'conclusive', 'inconclusive', 'concluding'], answer: 2, explanation: 'Negative adjective "inconclusive" fits the sense.' },
        { text: 'His argument lacked ____ (coherent).', options: ['coherent', 'coherence', 'coherently', 'incoherent'], answer: 1, explanation: 'Noun "coherence".' },
        { text: 'They acted with great ____ (sensitive).', options: ['sensitive', 'sensitively', 'sensitivity', 'sensible'], answer: 2, explanation: 'Noun "sensitivity".' },
        { text: 'The report was widely ____ (criticism).', options: ['critic', 'criticise', 'criticised', 'critical'], answer: 2, explanation: 'Passive verb "criticised".' },
        { text: 'It was a remarkably ____ (persuade) speech.', options: ['persuade', 'persuasion', 'persuasive', 'persuaded'], answer: 2, explanation: 'Adjective "persuasive".' },
        { text: 'There is little ____ (justify) for the delay.', options: ['justify', 'justified', 'justification', 'justly'], answer: 2, explanation: 'Noun "justification".' },
      ],
    },
    {
      id: 'c1-u4',
      title: 'Collocations & idioms',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'The new evidence cast ____ on his account.', options: ['doubt', 'shade', 'light', 'eye'], answer: 0, explanation: '"cast doubt on".' },
        { text: 'Let’s not jump to ____.', options: ['answers', 'conclusions', 'decisions', 'results'], answer: 1, explanation: '"jump to conclusions".' },
        { text: 'The two reports are at ____ with each other.', options: ['odds', 'ends', 'fault', 'risk'], answer: 0, explanation: '"at odds with".' },
        { text: 'She took the criticism in her ____.', options: ['step', 'stride', 'pace', 'walk'], answer: 1, explanation: '"take something in one’s stride".' },
        { text: 'That argument doesn’t hold ____.', options: ['water', 'air', 'ground', 'weight'], answer: 0, explanation: '"hold water" = be logical.' },
        { text: 'The decision set a dangerous ____.', options: ['example', 'precedent', 'model', 'rule'], answer: 1, explanation: '"set a precedent".' },
      ],
    },
    {
      id: 'c1-u5',
      title: 'Key word transformations (meaning)',
      instructions: 'Choose the option closest in meaning to the first sentence.',
      items: [
        { text: '"He only succeeded because of luck." = But ____ luck, he would have failed.', options: ['for', 'despite', 'unless', 'without'], answer: 0, explanation: '"But for" = if not for.' },
        { text: '"I’m sure she didn’t see us." = She ____ have seen us.', options: ['mustn’t', 'can’t', 'shouldn’t', 'wouldn’t'], answer: 1, explanation: '"can’t have" = certainty it didn’t happen.' },
        { text: '"They made him resign." = He ____ to resign.', options: ['was made', 'made', 'was let', 'had'], answer: 0, explanation: 'Passive of "make" takes "to".' },
        { text: '"It was wrong of you to lie." = You ____ have lied.', options: ['mustn’t', 'shouldn’t', 'couldn’t', 'needn’t'], answer: 1, explanation: '"shouldn’t have" criticises a past action.' },
        { text: '"Nobody expected the result." = The result took everyone by ____.', options: ['shock', 'surprise', 'storm', 'force'], answer: 1, explanation: '"take by surprise".' },
        { text: '"It’s possible that he forgot." = He ____ have forgotten.', options: ['must', 'may', 'can’t', 'should'], answer: 1, explanation: '"may have" = possibility.' },
      ],
    },
    {
      id: 'c1-u6',
      title: 'Open cloze',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        { text: 'It remains to be ____ whether the plan will work.', options: ['seen', 'known', 'said', 'told'], answer: 0, explanation: '"remains to be seen".' },
        { text: 'He succeeded by ____ of sheer hard work.', options: ['virtue', 'means', 'way', 'cause'], answer: 0, explanation: '"by virtue of".' },
        { text: '____ all likelihood, they will arrive late.', options: ['By', 'In', 'On', 'At'], answer: 1, explanation: '"In all likelihood".' },
        { text: 'The decision was, ____ and large, a sensible one.', options: ['by', 'in', 'at', 'on'], answer: 0, explanation: '"by and large".' },
        { text: 'She had no ____ but to agree.', options: ['way', 'option', 'choice', 'chance'], answer: 2, explanation: '"no choice but to".' },
        { text: 'The results were, if ____, even better than hoped.', options: ['anything', 'something', 'nothing', 'everything'], answer: 0, explanation: '"if anything" = if at all.' },
      ],
    },
    {
      id: 'c1-u7',
      title: 'Linkers & discourse markers',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'The data is limited; ____, some patterns are clear.', options: ['therefore', 'nonetheless', 'thus', 'hence'], answer: 1, explanation: 'Contrast: "nonetheless".' },
        { text: 'He is, ____, the most qualified candidate.', options: ['by far', 'so far', 'as far', 'thus far'], answer: 0, explanation: '"by far" + superlative.' },
        { text: '____ the cost, the project went ahead.', options: ['Despite', 'Although', 'However', 'Whereas'], answer: 0, explanation: '"Despite + noun".' },
        { text: 'The plan is risky; ____, it may be our only option.', options: ['that is', 'in other words', 'having said that', 'for instance'], answer: 2, explanation: '"Having said that" introduces a concession.' },
        { text: 'Profits rose, ____ costs were rising too.', options: ['even though', 'so that', 'in case', 'as if'], answer: 0, explanation: 'Concession: "even though".' },
        { text: 'The findings are, ____, preliminary.', options: ['admittedly', 'consequently', 'accordingly', 'thereby'], answer: 0, explanation: '"admittedly" concedes a point.' },
      ],
    },
  ],

  listening: [
    {
      id: 'c1-l1',
      title: 'A lecture on creativity',
      intro: 'You will hear part of a talk.',
      transcript:
        'Good afternoon. We tend to picture creativity as a sudden flash of inspiration — the lightbulb moment. But research paints a rather different picture. In study after study, the most original ideas emerge not from a single burst of genius, but from sustained, almost tedious effort: generating dozens of mediocre ideas before stumbling on a good one. What separates highly creative people, it turns out, is not that their first idea is better, but that they refuse to stop at it. They tolerate uncertainty long enough for something genuinely novel to surface. So if you take one thing away today, let it be this: creativity is less about waiting for inspiration and more about outlasting frustration.',
      questions: [
        { id: 'c1-l1-q1', text: 'What belief does the speaker challenge?', options: ['That it can be taught', 'That it comes from a sudden flash', 'That it requires talent', 'That it declines with age'], answer: 1, explanation: 'Contrasts research with "the lightbulb moment".' },
        { id: 'c1-l1-q2', text: 'Original ideas come from…', options: ['natural genius', 'sustained, tedious effort', 'working in groups', 'avoiding distractions'], answer: 1, explanation: '"sustained, almost tedious effort".' },
        { id: 'c1-l1-q3', text: 'What distinguishes creative people?', options: ['Their first idea is best', 'They refuse to stop at their first idea', 'They work faster', 'They never feel frustrated'], answer: 1, explanation: '"they refuse to stop at it".' },
        { id: 'c1-l1-q4', text: 'The final message: creativity is about…', options: ['waiting for inspiration', 'outlasting frustration', 'copying others', 'taking breaks'], answer: 1, explanation: '"outlasting frustration".' },
      ],
    },
    {
      id: 'c1-l2',
      title: 'An expert on decision-making',
      intro: 'You will hear an expert being interviewed.',
      transcript:
        'Interviewer: Why do smart people make bad decisions? Expert: Often it’s because they trust their intuition in situations where it simply doesn’t apply. Intuition is wonderful in familiar, predictable environments — a chess master sensing the right move, for instance. But in complex, uncertain situations, that same gut feeling can be dangerously misleading. The key is knowing which kind of situation you’re in. When the world is noisy and feedback is delayed, you should distrust your instincts and rely instead on careful analysis, however unnatural that feels.',
      questions: [
        { id: 'c1-l2-q1', text: 'Why do smart people make bad decisions?', options: ['Lack of data', 'They trust intuition where it doesn’t apply', 'Poor education', 'Tiredness'], answer: 1, explanation: '"they trust their intuition in situations where it ... doesn’t apply".' },
        { id: 'c1-l2-q2', text: 'When does intuition work well?', options: ['Always', 'In familiar, predictable environments', 'In emergencies', 'Never'], answer: 1, explanation: '"familiar, predictable environments".' },
        { id: 'c1-l2-q3', text: 'What is "the key"?', options: ['Working faster', 'Knowing which kind of situation you’re in', 'Trusting your gut', 'Asking others'], answer: 1, explanation: '"knowing which kind of situation you’re in".' },
        { id: 'c1-l2-q4', text: 'In noisy, uncertain situations you should…', options: ['follow instincts', 'rely on careful analysis', 'decide quickly', 'avoid deciding'], answer: 1, explanation: '"rely instead on careful analysis".' },
      ],
    },
    {
      id: 'c1-l3',
      title: 'A discussion about cities',
      intro: 'You will hear two people discussing urban life.',
      transcript:
        'Woman: I think the obsession with building taller and taller is misguided. Man: Really? Surely density is good — it cuts commutes and protects the countryside. Woman: In principle, yes, but height isn’t the same as density. You can house just as many people in mid-rise streets, and they’re far more pleasant to live in. The tallest towers often create windswept, lifeless spaces at ground level. Man: That’s a fair point. So you’re not against density, just the assumption that it requires skyscrapers. Woman: Exactly.',
      questions: [
        { id: 'c1-l3-q1', text: 'What does the woman criticise?', options: ['Density itself', 'The obsession with building taller', 'Countryside protection', 'Short commutes'], answer: 1, explanation: '"the obsession with building taller".' },
        { id: 'c1-l3-q2', text: 'What is the man’s initial view?', options: ['Towers are ugly', 'Density is good', 'Cities are too big', 'Commutes don’t matter'], answer: 1, explanation: '"density is good".' },
        { id: 'c1-l3-q3', text: 'What does the woman say about height and density?', options: ['They are the same', 'Height isn’t the same as density', 'Height is better', 'Both are bad'], answer: 1, explanation: '"height isn’t the same as density".' },
        { id: 'c1-l3-q4', text: 'What does the man finally accept?', options: ['She is wrong', 'She opposes the assumption that density needs skyscrapers', 'Towers are best', 'Density is bad'], answer: 1, explanation: 'He restates her position and she says "Exactly".' },
      ],
    },
    {
      id: 'c1-l4',
      title: 'A talk on the science of habits',
      intro: 'You will hear part of a talk.',
      transcript:
        'We like to think we’re in control of our behaviour, but a startling proportion of what we do each day is simply habit, performed with little conscious thought. That’s not a flaw; habits free up mental energy for more demanding tasks. The problem comes when we try to change them through willpower alone, which is exhausting and rarely lasts. Far more effective is to redesign your environment so the desired behaviour becomes the easy, obvious choice — and the unwanted one becomes inconvenient.',
      questions: [
        { id: 'c1-l4-q1', text: 'What is a "startling proportion" of daily behaviour?', options: ['Planned', 'Simply habit', 'Random', 'Forced'], answer: 1, explanation: '"simply habit".' },
        { id: 'c1-l4-q2', text: 'Why are habits useful?', options: ['They are fun', 'They free up mental energy', 'They impress others', 'They save money'], answer: 1, explanation: '"free up mental energy".' },
        { id: 'c1-l4-q3', text: 'Why does willpower alone fail?', options: ['It’s illegal', 'It’s exhausting and rarely lasts', 'It’s expensive', 'It’s too easy'], answer: 1, explanation: '"exhausting and rarely lasts".' },
        { id: 'c1-l4-q4', text: 'What is more effective?', options: ['Trying harder', 'Redesigning your environment', 'Setting alarms', 'Telling friends'], answer: 1, explanation: '"redesign your environment".' },
      ],
    },
    {
      id: 'c1-l5',
      title: 'An author on writing',
      intro: 'You will hear an author being interviewed.',
      transcript:
        'Interviewer: What’s the secret to finishing a book? Author: There’s no secret, I’m afraid — only the willingness to write badly. Most people never finish because they wait to feel inspired, or they edit every sentence to perfection before moving on. Both are traps. My rule is to produce a terrible first draft as quickly as possible, knowing it’s terrible, and to fix it later. You can’t edit a blank page. Inspiration, in my experience, tends to arrive while you’re working, not before.',
      questions: [
        { id: 'c1-l5-q1', text: 'What does the author say is the "secret"?', options: ['Talent', 'The willingness to write badly', 'Discipline', 'A quiet room'], answer: 1, explanation: '"only the willingness to write badly".' },
        { id: 'c1-l5-q2', text: 'Why do most people never finish?', options: ['No time', 'They wait for inspiration or over-edit', 'No ideas', 'No publisher'], answer: 1, explanation: '"wait to feel inspired, or they edit every sentence".' },
        { id: 'c1-l5-q3', text: 'What is the author’s rule?', options: ['Edit as you go', 'Write a terrible first draft quickly', 'Wait for ideas', 'Plan everything'], answer: 1, explanation: '"a terrible first draft as quickly as possible".' },
        { id: 'c1-l5-q4', text: 'When does inspiration arrive, in the author’s experience?', options: ['Before working', 'While working', 'After finishing', 'Never'], answer: 1, explanation: '"while you’re working, not before".' },
      ],
    },
    {
      id: 'c1-l6',
      title: 'A debate on automation',
      intro: 'You will hear two speakers debating.',
      transcript:
        'Speaker A: Automation will destroy millions of jobs — we should be alarmed. Speaker B: History suggests otherwise. Every wave of technology has eliminated some jobs while creating others we couldn’t have imagined. Speaker A: But this time the machines are doing cognitive work, not just manual labour. That’s genuinely new. Speaker B: It is, and I won’t pretend the transition will be painless. My point is simply that the doom-laden predictions have a poor track record. The real question isn’t whether new jobs appear, but whether we help people retrain fast enough.',
      questions: [
        { id: 'c1-l6-q1', text: 'What is Speaker A’s position?', options: ['Automation is harmless', 'Automation will destroy millions of jobs', 'We need more machines', 'Jobs never change'], answer: 1, explanation: '"Automation will destroy millions of jobs".' },
        { id: 'c1-l6-q2', text: 'What does Speaker B argue from history?', options: ['Technology destroys everything', 'Each wave also creates new jobs', 'Nothing changes', 'Machines always win'], answer: 1, explanation: '"creating others we couldn’t have imagined".' },
        { id: 'c1-l6-q3', text: 'What does Speaker A say is "genuinely new"?', options: ['Cheaper machines', 'Machines doing cognitive work', 'Faster computers', 'Global trade'], answer: 1, explanation: '"doing cognitive work, not just manual labour".' },
        { id: 'c1-l6-q4', text: 'What does Speaker B say the real question is?', options: ['Whether to stop automation', 'Whether we help people retrain fast enough', 'How many jobs vanish', 'Who owns the machines'], answer: 1, explanation: '"whether we help people retrain fast enough".' },
      ],
    },
    {
      id: 'c1-l7',
      title: 'A scientist on curiosity',
      intro: 'You will hear a scientist give a short talk.',
      transcript:
        'People assume that great scientists are driven by the desire to find answers. In my experience, the opposite is closer to the truth: what drives us is a comfort with not knowing. A good scientist can sit with an unanswered question for years without rushing to a premature conclusion. The danger isn’t ignorance — we can always learn — but false certainty, the belief that we already understand something we don’t. Curiosity, properly understood, is less about hunger for answers than tolerance for open questions.',
      questions: [
        { id: 'c1-l7-q1', text: 'What do people assume drives scientists?', options: ['Money', 'The desire to find answers', 'Fame', 'Competition'], answer: 1, explanation: '"driven by the desire to find answers".' },
        { id: 'c1-l7-q2', text: 'What does the scientist say really drives them?', options: ['Ambition', 'A comfort with not knowing', 'Fear', 'Routine'], answer: 1, explanation: '"a comfort with not knowing".' },
        { id: 'c1-l7-q3', text: 'What is the real danger?', options: ['Ignorance', 'False certainty', 'Hard work', 'Curiosity'], answer: 1, explanation: '"the danger ... is ... false certainty".' },
        { id: 'c1-l7-q4', text: 'Curiosity is described as tolerance for…', options: ['hard work', 'open questions', 'criticism', 'failure'], answer: 1, explanation: '"tolerance for open questions".' },
      ],
    },
  ],

  writing: [
    { id: 'c1-w1', part: 'Essay', prompt: 'You attended a panel on improving city life. Notes on two areas: green spaces · public transport.\n\nWrite an essay discussing which of these two areas is more important to invest in, and why. Support your argument with reasons and examples.', minWords: 220, maxWords: 260, checklist: ['Introduced the topic and line of argument.', 'Evaluated both areas.', 'Justified my choice with developed reasons.', 'Sophisticated cohesive devices.', 'Wide range of advanced language.', 'Persuasive conclusion.'] },
    { id: 'c1-w2', part: 'Proposal', prompt: 'The director of your company wants to improve staff wellbeing. Write a proposal.\n\nDescribe the current situation, recommend two improvements, and explain the benefits.', minWords: 220, maxWords: 260, checklist: ['Clear headings for a proposal.', 'Described the current situation objectively.', 'Two concrete, justified recommendations.', 'Benefits explained persuasively.', 'Formal, professional register.'] },
    { id: 'c1-w3', part: 'Essay', prompt: 'You attended a talk on education. Notes on two areas: practical skills · academic knowledge.\n\nWrite an essay discussing which schools should prioritise, and why.', minWords: 220, maxWords: 260, checklist: ['Clear thesis and direction.', 'Both areas evaluated.', 'Developed reasons and examples.', 'Advanced linking.', 'Range of structures.', 'Convincing conclusion.'] },
    { id: 'c1-w4', part: 'Report', prompt: 'Your college principal wants to know how the library could be improved. Write a report.\n\nDescribe the current use of the library, identify problems, and recommend improvements.', minWords: 220, maxWords: 260, checklist: ['Clear report headings.', 'Objective description of current use.', 'Problems clearly identified.', 'Practical recommendations.', 'Formal, impersonal register.'] },
    { id: 'c1-w5', part: 'Review', prompt: 'An international magazine wants reviews. "Tell us about a book that changed the way you see the world." Write your review.', minWords: 220, maxWords: 260, checklist: ['Engaging opening.', 'Described the book and its impact.', 'Evaluative, nuanced language.', 'Clear recommendation with reservations if any.', 'Sophisticated, fluent style.'] },
    { id: 'c1-w6', part: 'Letter', prompt: 'You read an article arguing that volunteering should be compulsory for all students. Write a letter to the editor responding to the article.\n\nGive your reaction, develop your arguments, and reach a clear conclusion.', minWords: 220, maxWords: 260, checklist: ['Appropriate formal letter conventions.', 'Clear reaction to the article.', 'Well-developed arguments.', 'Counter-arguments acknowledged.', 'Strong concluding position.'] },
    { id: 'c1-w7', part: 'Proposal', prompt: 'Your town council has funds to attract more visitors. Write a proposal.\n\nDescribe the town’s current appeal, recommend two initiatives, and explain how they would attract visitors.', minWords: 220, maxWords: 260, checklist: ['Proposal headings and structure.', 'Assessment of current appeal.', 'Two well-argued initiatives.', 'Persuasive justification.', 'Formal, confident register.'] },
  ],

  speaking: [
    { id: 'c1-s1', part: 'Interview', instructions: 'Respond fluently and at length, using precise, sophisticated language.', secondsPerPrompt: 40, prompts: ['To what extent has technology changed the way you work or study?', 'Some say we worry too much about the future. What is your view?', 'How do you think your generation differs from your parents’?'] },
    { id: 'c1-s2', part: 'Collaborative task', instructions: 'Weigh up the ideas, then decide which two would be most effective. Speak for around two minutes.', secondsPerPrompt: 120, prompts: ['Discuss how a town could attract more young people: better job opportunities · cheaper housing · more nightlife · faster internet · cultural events. Which two would work best, and why?'] },
    { id: 'c1-s3', part: 'Interview — society', instructions: 'Give nuanced, well-supported opinions.', secondsPerPrompt: 40, prompts: ['Is it possible to be truly informed in an age of so much news?', 'How important is it to preserve old buildings and traditions?', 'Do you think people are more or less happy than in the past? Why?'] },
    { id: 'c1-s4', part: 'Long turn', instructions: 'Speculate and compare. Speak for about a minute and a half.', secondsPerPrompt: 90, prompts: ['Compare working in a large organisation with running your own business. What might be rewarding and challenging about each?'] },
    { id: 'c1-s5', part: 'Discussion — work & automation', instructions: 'Develop and defend a position.', secondsPerPrompt: 50, prompts: ['Will artificial intelligence create more problems than it solves?', 'Should there be limits on how much technology we allow into education?', 'How should societies prepare for rapid changes in work?'] },
    { id: 'c1-s6', part: 'Collaborative task', instructions: 'Discuss and reach a decision together.', secondsPerPrompt: 120, prompts: ['A government has money to improve public health. Discuss: better hospitals · free sports facilities · healthier school meals · anti-smoking campaigns · mental-health services. Which two should it prioritise, and why?'] },
    { id: 'c1-s7', part: 'Abstract discussion', instructions: 'Reflect on broad questions with depth and precision.', secondsPerPrompt: 50, prompts: ['What does it mean to live a successful life?', 'Is progress always a good thing?', 'How much should individuals sacrifice for the common good?'] },
  ],
}
