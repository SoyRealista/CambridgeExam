import type { LevelContent } from './types'

export const c2: LevelContent = {
  level: 'C2',
  name: 'C2 Proficiency',
  cefr: 'CEFR C2 · CPE',
  blurb: 'Mastery. Read virtually any text, grasp fine shades of meaning and express yourself with precision and nuance.',
  color: '#9d0208',

  reading: [
    {
      id: 'c2-r1',
      title: 'The tyranny of metrics',
      intro: 'Read the extract and answer the questions.',
      passage:
        'There is an understandable allure to measurement. Numbers promise objectivity, a refuge from the messiness of judgement, and so we increasingly demand that every endeavour be reduced to a metric: schools to test scores, hospitals to survival rates, employees to productivity dashboards. The impulse is not wholly misguided; what cannot be measured at all is difficult to improve.\n\nYet the cult of measurement carries a subtle corruption. Once a metric becomes a target, people optimise for the number rather than the underlying good it was meant to represent — teaching to the test, gaming waiting-list figures, inflating output that looks impressive on paper but signifies little. The very act of measuring distorts what it measures.\n\nThe most insidious cost, however, is what falls outside the frame. Whatever resists quantification — the inspiring teacher, the difficult case a surgeon takes on, the colleague who quietly improves everyone’s work — becomes invisible, and therefore undervalued. In our zeal to count, we risk mistaking what is countable for what counts.',
      questions: [
        { id: 'c2-r1-q1', text: 'Why does measurement have an "allure"?', options: ['It is cheap', 'Numbers promise objectivity', 'It is traditional', 'It is required by law'], answer: 1, explanation: '"Numbers promise objectivity".' },
        { id: 'c2-r1-q2', text: 'The writer concedes that measurement…', options: ['is entirely harmful', 'is not wholly misguided', 'is impossible', 'is always accurate'], answer: 1, explanation: '"The impulse is not wholly misguided".' },
        { id: 'c2-r1-q3', text: 'What happens once a metric becomes a target?', options: ['Quality improves', 'People optimise for the number, not the underlying good', 'Costs fall', 'Everyone benefits'], answer: 1, explanation: '"optimise for the number rather than the underlying good".' },
        { id: 'c2-r1-q4', text: 'What is the "most insidious cost"?', options: ['Higher prices', 'What resists quantification becomes invisible', 'More paperwork', 'Slower work'], answer: 1, explanation: '"Whatever resists quantification ... becomes invisible".' },
        { id: 'c2-r1-q5', text: 'The closing phrase warns against mistaking…', options: ['judgement for numbers', 'what is countable for what counts', 'targets for goals', 'data for opinion'], answer: 1, explanation: '"mistaking what is countable for what counts".' },
      ],
    },
    {
      id: 'c2-r2',
      title: 'On the pleasures of difficulty',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Modern culture is forever promising to make things easier. Apps streamline our errands, summaries spare us the labour of reading, and algorithms pre-empt our preferences so that we need never confront an unfamiliar choice. Convenience has become the supreme value, the unquestioned good toward which technology relentlessly bends.\n\nAnd yet some of life’s deepest satisfactions are inseparable from difficulty. The mountain is worth climbing precisely because it is hard; the novel that demands effort rewards us in proportion to what it asks. Frictionless experience, pleasant in the moment, leaves curiously little behind. We remember the struggles, not the conveniences.\n\nNone of this is an argument for gratuitous hardship. But a life optimised entirely for ease may prove strangely impoverished — smoothed of the very challenges through which we grow, take pride and ultimately come to know ourselves. The path of least resistance, followed far enough, leads somewhere we may not wish to go.',
      questions: [
        { id: 'c2-r2-q1', text: 'What has become "the supreme value"?', options: ['Difficulty', 'Convenience', 'Knowledge', 'Speed'], answer: 1, explanation: '"Convenience has become the supreme value".' },
        { id: 'c2-r2-q2', text: 'Why is the mountain "worth climbing"?', options: ['For the view', 'Precisely because it is hard', 'For fitness', 'For photographs'], answer: 1, explanation: '"precisely because it is hard".' },
        { id: 'c2-r2-q3', text: 'What does frictionless experience leave behind?', options: ['Strong memories', 'Curiously little', 'Lasting skills', 'Deep pride'], answer: 1, explanation: '"leaves curiously little behind".' },
        { id: 'c2-r2-q4', text: 'The writer clarifies that this is NOT an argument for…', options: ['effort', 'gratuitous hardship', 'reading', 'climbing'], answer: 1, explanation: '"not an argument for gratuitous hardship".' },
        { id: 'c2-r2-q5', text: 'A life "optimised entirely for ease" may be…', options: ['ideal', 'strangely impoverished', 'efficient', 'admirable'], answer: 1, explanation: '"strangely impoverished".' },
      ],
    },
    {
      id: 'c2-r3',
      title: 'The afterlife of words',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Languages are often spoken of as though they were living organisms, born, flourishing and dying. The metaphor is illuminating but treacherous. It captures the way words come and go, yet it implies a naturalness to linguistic death that obscures an uncomfortable truth: languages rarely die of old age. They are, more often than not, killed.\n\nWhen a language disappears, it is usually because its speakers were pressured — economically, politically, sometimes violently — to abandon it in favour of a more powerful tongue. What looks, from a distance, like gradual evolution is, up close, a story of coercion and lost inheritance. With each language that falls silent, a unique way of perceiving the world is extinguished.\n\nEfforts to document and revive endangered languages are therefore not mere antiquarianism. They are acts of resistance against a homogenising force, and an insistence that the diversity of human thought, like the diversity of life itself, is worth preserving for its own sake.',
      questions: [
        { id: 'c2-r3-q1', text: 'Why is the "living organism" metaphor called treacherous?', options: ['It is too poetic', 'It implies a naturalness that obscures the truth', 'It is inaccurate about biology', 'It is outdated'], answer: 1, explanation: '"implies a naturalness ... that obscures an uncomfortable truth".' },
        { id: 'c2-r3-q2', text: 'According to the writer, languages usually…', options: ['die of old age', 'are killed', 'evolve naturally', 'merge peacefully'], answer: 1, explanation: '"they are ... killed".' },
        { id: 'c2-r3-q3', text: 'Why do speakers abandon a language?', options: ['Boredom', 'Pressure — economic, political or violent', 'Fashion', 'Education'], answer: 1, explanation: '"pressured — economically, politically, sometimes violently".' },
        { id: 'c2-r3-q4', text: 'What is lost when a language falls silent?', options: ['Old books', 'A unique way of perceiving the world', 'A dialect only', 'Nothing important'], answer: 1, explanation: '"a unique way of perceiving the world is extinguished".' },
        { id: 'c2-r3-q5', text: 'How does the writer characterise revival efforts?', options: ['Pointless nostalgia', 'Acts of resistance against homogenisation', 'A waste of funds', 'Pure scholarship'], answer: 1, explanation: '"acts of resistance against a homogenising force".' },
      ],
    },
    {
      id: 'c2-r4',
      title: 'The illusion of explanatory depth',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Ask most people whether they understand how a zip, a flushing toilet or a bicycle works, and they will confidently say yes. Ask them to explain it in detail, and confidence rapidly evaporates. Psychologists call this gap the "illusion of explanatory depth": we routinely believe we understand the world far more thoroughly than we do.\n\nThe illusion is not a mere curiosity. Because we mistake familiarity for comprehension, we hold opinions — sometimes fierce ones — on complex matters we could not begin to explain. Tellingly, when people are asked to spell out the mechanics of a policy they support or oppose, their certainty tends to soften; the very act of attempting an explanation exposes the shallowness of their grasp.\n\nThere is a modest cure in this. If we wish to think more clearly, and to argue less dogmatically, we might cultivate the habit of asking ourselves not merely what we believe, but whether we could explain it — and listening honestly to the silence that often follows.',
      questions: [
        { id: 'c2-r4-q1', text: 'What is the "illusion of explanatory depth"?', options: ['Forgetting facts', 'Believing we understand things better than we do', 'Lying about knowledge', 'Lacking confidence'], answer: 1, explanation: '"we ... believe we understand the world far more thoroughly than we do".' },
        { id: 'c2-r4-q2', text: 'What does the illusion lead us to do?', options: ['Stay silent', 'Hold fierce opinions on things we can’t explain', 'Study harder', 'Doubt everything'], answer: 1, explanation: '"we hold opinions ... we could not begin to explain".' },
        { id: 'c2-r4-q3', text: 'What happens when people explain a policy’s mechanics?', options: ['Certainty grows', 'Their certainty tends to soften', 'They get angry', 'Nothing changes'], answer: 1, explanation: '"their certainty tends to soften".' },
        { id: 'c2-r4-q4', text: 'What "modest cure" does the writer propose?', options: ['Reading more news', 'Asking whether we could explain what we believe', 'Avoiding debate', 'Trusting experts'], answer: 1, explanation: '"whether we could explain it".' },
        { id: 'c2-r4-q5', text: 'The phrase "listening honestly to the silence" implies…', options: ['ignoring others', 'admitting when we cannot explain', 'staying quiet in arguments', 'meditating'], answer: 1, explanation: 'The silence reveals the gap in our understanding.' },
      ],
    },
    {
      id: 'c2-r5',
      title: 'Against the wisdom of crowds',
      intro: 'Read the extract and answer the questions.',
      passage:
        'It has become fashionable to celebrate the wisdom of crowds — the idea that the aggregated judgement of many ordinary people will reliably outperform that of a few experts. There is genuine truth here: averaged across enough independent estimates, errors cancel out, and the collective guess can be uncannily accurate.\n\nThe crucial word, however, is independent. The mechanism works only when individuals form their views in isolation. The moment they influence one another — as they invariably do in any real community, and overwhelmingly so online — the magic dissolves. Opinions converge not on truth but on whatever is loudest, most repeated or most flattering to existing prejudice. The crowd, far from being wise, becomes a herd.\n\nThis distinction is too often lost. Platforms that boast of harnessing collective intelligence are frequently engineered to maximise exactly the kind of mutual influence that destroys it. What they cultivate is not wisdom but conformity, dressed in its borrowed clothes.',
      questions: [
        { id: 'c2-r5-q1', text: 'What is the "wisdom of crowds"?', options: ['Experts always win', 'Aggregated judgement of many can outperform a few', 'Crowds are dangerous', 'Majority rule in politics'], answer: 1, explanation: '"the aggregated judgement of many ... outperform ... a few experts".' },
        { id: 'c2-r5-q2', text: 'What is the "crucial word"?', options: ['Accurate', 'Independent', 'Collective', 'Average'], answer: 1, explanation: '"The crucial word, however, is independent."' },
        { id: 'c2-r5-q3', text: 'What destroys the effect?', options: ['Too few people', 'Individuals influencing one another', 'Expert involvement', 'Slow decisions'], answer: 1, explanation: '"The moment they influence one another ... the magic dissolves".' },
        { id: 'c2-r5-q4', text: 'When influenced, opinions converge on…', options: ['the truth', 'whatever is loudest or most flattering to prejudice', 'expert views', 'random answers'], answer: 1, explanation: '"whatever is loudest, most repeated or most flattering".' },
        { id: 'c2-r5-q5', text: 'What does the writer say platforms actually cultivate?', options: ['Wisdom', 'Conformity dressed as wisdom', 'Independence', 'Expertise'], answer: 1, explanation: '"not wisdom but conformity, dressed in its borrowed clothes".' },
      ],
    },
    {
      id: 'c2-r6',
      title: 'The forgotten virtue of patience',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Patience has fallen out of fashion. In an economy that prizes disruption and instant results, the willingness to wait can look suspiciously like passivity, even failure of nerve. We are urged to move fast, to seize the moment, to regard delay as a competitor’s opportunity.\n\nYet much of what is genuinely valuable cannot be hurried. Trust accrues slowly; expertise is the residue of years; the finest work in any field tends to come from those prepared to labour long after the impatient have moved on. Patience is not the absence of ambition but its disciplined form — the capacity to keep faith with a distant goal when no immediate reward confirms that one is on the right path.\n\nThe irony is that impatience, for all its dynamism, frequently defeats itself. By demanding quick returns, it abandons precisely those undertakings — deep relationships, mastery, lasting institutions — whose rewards are real but slow. In the long run, the patient inherit a great deal.',
      questions: [
        { id: 'c2-r6-q1', text: 'Why has patience "fallen out of fashion"?', options: ['It is illegal', 'The economy prizes disruption and instant results', 'It is too easy', 'Nobody understands it'], answer: 1, explanation: '"prizes disruption and instant results".' },
        { id: 'c2-r6-q2', text: 'How can the willingness to wait look?', options: ['Wise', 'Like passivity or failure of nerve', 'Profitable', 'Fashionable'], answer: 1, explanation: '"like passivity, even failure of nerve".' },
        { id: 'c2-r6-q3', text: 'How does the writer redefine patience?', options: ['The absence of ambition', 'A disciplined form of ambition', 'Laziness', 'Indecision'], answer: 1, explanation: '"not the absence of ambition but its disciplined form".' },
        { id: 'c2-r6-q4', text: 'What is the "irony" of impatience?', options: ['It is slow', 'It frequently defeats itself', 'It is patient really', 'It is rewarded'], answer: 1, explanation: '"impatience ... frequently defeats itself".' },
        { id: 'c2-r6-q5', text: 'What does impatience abandon?', options: ['Quick wins', 'Undertakings whose rewards are real but slow', 'Easy tasks', 'Competitors'], answer: 1, explanation: '"deep relationships, mastery, lasting institutions".' },
      ],
    },
    {
      id: 'c2-r7',
      title: 'The map and the territory',
      intro: 'Read the extract and answer the questions.',
      passage:
        'Every model of the world is a simplification, and necessarily so; a map that reproduced every detail of the territory would be useless, as large and as bewildering as the land itself. The value of a model lies precisely in what it omits, in its judicious sacrifice of accuracy for the sake of clarity.\n\nDanger arises when we forget that the map is not the territory. Seduced by the elegance of our models — economic, scientific, ideological — we begin to trust them over the unruly reality they were meant to describe. When the world misbehaves, we are tempted to blame the world rather than revise the model, a reversal that has underwritten no small number of catastrophes.\n\nThe wise modeller, then, holds two ideas in tension: a model good enough to be useful, and a humility lasting enough to remember that it is, in the end, only a model. To mistake the second for the first is the cardinal intellectual sin.',
      questions: [
        { id: 'c2-r7-q1', text: 'Why would a perfectly detailed map be useless?', options: ['Too cheap', 'As large and bewildering as the land itself', 'Too colourful', 'Too modern'], answer: 1, explanation: '"as large and as bewildering as the land itself".' },
        { id: 'c2-r7-q2', text: 'Where does the value of a model lie?', options: ['In its detail', 'In what it omits', 'In its size', 'In its age'], answer: 1, explanation: '"The value of a model lies precisely in what it omits".' },
        { id: 'c2-r7-q3', text: 'What danger does the writer identify?', options: ['Making maps', 'Forgetting the map is not the territory', 'Using too many models', 'Ignoring elegance'], answer: 1, explanation: '"we forget that the map is not the territory".' },
        { id: 'c2-r7-q4', text: 'When reality misbehaves, what are we tempted to do?', options: ['Revise the model', 'Blame the world rather than revise the model', 'Make a new map', 'Give up'], answer: 1, explanation: '"blame the world rather than revise the model".' },
        { id: 'c2-r7-q5', text: 'What does the "wise modeller" hold in tension?', options: ['Two maps', 'A useful model and lasting humility about it', 'Theory and money', 'Past and future'], answer: 1, explanation: '"a model good enough to be useful, and a humility ... that it is ... only a model".' },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'c2-u1',
      title: 'Proficiency Use of English (1)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Scarcely had the meeting begun ____ chaos erupted.', options: ['than', 'when', 'then', 'that'], answer: 1, explanation: '"Scarcely ... when".' },
        { text: 'For all his wealth, he is ____ from content.', options: ['far', 'much', 'well', 'long'], answer: 0, explanation: '"far from content".' },
        { text: 'I’d sooner you didn’t mention it, ____ you don’t mind.', options: ['unless', 'if', 'whether', 'although'], answer: 1, explanation: '"if you don’t mind".' },
        { text: 'Such was his charm ____ everyone forgave him.', options: ['so', 'that', 'which', 'as'], answer: 1, explanation: '"Such ... that".' },
        { text: 'Come ____ may, I will finish this.', options: ['that', 'what', 'which', 'as'], answer: 1, explanation: 'Fixed phrase "come what may".' },
        { text: 'Were he ____ to apologise, I might reconsider.', options: ['will', 'would', 'to', 'going'], answer: 2, explanation: '"Were + subject + to" (formal conditional).' },
      ],
    },
    {
      id: 'c2-u2',
      title: 'Proficiency Use of English (2)',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Not for one moment ____ his sincerity.', options: ['I doubted', 'did I doubt', 'I did doubt', 'doubted I'], answer: 1, explanation: 'Negative fronting → inversion.' },
        { text: 'He spoke ____ though butter wouldn’t melt in his mouth.', options: ['so', 'as', 'like', 'even'], answer: 1, explanation: '"as though" + idiom.' },
        { text: 'Only by working together ____ we hope to succeed.', options: ['can', 'we can', 'could we', 'can we'], answer: 3, explanation: '"Only by ..." forces inversion: "can we".' },
        { text: 'Many a politician ____ promised reform.', options: ['have', 'has', 'are', 'were'], answer: 1, explanation: '"Many a + singular" takes a singular verb.' },
        { text: 'So absurd ____ the claim that no one believed it.', options: ['was', 'were', 'had', 'did'], answer: 0, explanation: 'Inversion with fronted "So + adjective".' },
        { text: 'Were it not for her, the project ____ collapsed.', options: ['would', 'would have', 'will have', 'had'], answer: 1, explanation: 'Mixed conditional → "would have collapsed".' },
      ],
    },
    {
      id: 'c2-u3',
      title: 'Word formation',
      instructions: 'Choose the correct form of the word in brackets.',
      items: [
        { text: 'His remarks were widely seen as ____ (incite).', options: ['incite', 'incitement', 'inciteful', 'inciting'], answer: 3, explanation: 'Adjectival participle "inciting".' },
        { text: 'The plan was abandoned as ____ (feasible).', options: ['feasible', 'unfeasible', 'feasibly', 'feasibility'], answer: 1, explanation: 'Negative adjective "unfeasible".' },
        { text: 'They responded with characteristic ____ (resolve).', options: ['resolve', 'resolved', 'resolution', 'resolutely'], answer: 2, explanation: 'Noun "resolution".' },
        { text: 'The evidence is, at best, ____ (circumstance).', options: ['circumstance', 'circumstantial', 'circumstantially', 'circumstances'], answer: 1, explanation: 'Adjective "circumstantial".' },
        { text: 'Her tone was faintly ____ (condescend).', options: ['condescend', 'condescension', 'condescending', 'condescended'], answer: 2, explanation: 'Adjective "condescending".' },
        { text: 'The proposal met with widespread ____ (approve).', options: ['approve', 'approval', 'disapproval', 'approving'], answer: 2, explanation: 'Context ("met with") suits "disapproval".' },
      ],
    },
    {
      id: 'c2-u4',
      title: 'Idioms & advanced collocations',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'The negotiations have reached an ____.', options: ['impasse', 'impulse', 'impact', 'impose'], answer: 0, explanation: '"reach an impasse" = deadlock.' },
        { text: 'His apology was, frankly, a damp ____.', options: ['squib', 'cloth', 'spirit', 'note'], answer: 0, explanation: '"a damp squib" = a disappointment.' },
        { text: 'They were determined to nip the problem in the ____.', options: ['bud', 'leaf', 'root', 'stem'], answer: 0, explanation: '"nip in the bud".' },
        { text: 'She has a tendency to gild the ____.', options: ['lily', 'rose', 'flower', 'gold'], answer: 0, explanation: '"gild the lily" = overembellish.' },
        { text: 'The scandal opened a ____ of worms.', options: ['can', 'tin', 'box', 'jar'], answer: 0, explanation: '"open a can of worms".' },
        { text: 'We’ll have to play it by ____.', options: ['ear', 'eye', 'hand', 'heart'], answer: 0, explanation: '"play it by ear" = improvise.' },
      ],
    },
    {
      id: 'c2-u5',
      title: 'Key word transformations (meaning)',
      instructions: 'Choose the option closest in meaning to the first sentence.',
      items: [
        { text: '"He almost certainly forgot." = He must ____ have forgotten.', options: ['well', 'just', 'only', 'still'], answer: 0, explanation: '"must well have" — strong likelihood.' },
        { text: '"I won’t tolerate this." = I will not ____ for this.', options: ['stand', 'sit', 'go', 'put'], answer: 0, explanation: '"stand for" = tolerate.' },
        { text: '"She is unlikely to agree." = The chances ____ she will agree are slim.', options: ['that', 'of', 'for', 'to'], answer: 0, explanation: '"the chances that ...".' },
        { text: '"They blamed him unfairly." = He was made a ____.', options: ['scapegoat', 'target', 'victim', 'subject'], answer: 0, explanation: '"made a scapegoat".' },
        { text: '"It rarely happens." = Few and far ____ are such events.', options: ['between', 'apart', 'off', 'away'], answer: 0, explanation: '"few and far between".' },
        { text: '"He pretended not to care." = He ____ indifference.', options: ['feigned', 'forged', 'faked out', 'falsified'], answer: 0, explanation: '"feign" = pretend.' },
      ],
    },
    {
      id: 'c2-u6',
      title: 'Open cloze',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        { text: 'By no ____ of the imagination is this acceptable.', options: ['stretch', 'reach', 'length', 'extent'], answer: 0, explanation: '"by no stretch of the imagination".' },
        { text: 'He gave the speech off the ____ of his head.', options: ['top', 'back', 'side', 'front'], answer: 0, explanation: '"off the top of one’s head".' },
        { text: 'The decision was taken with the benefit of ____.', options: ['hindsight', 'foresight', 'insight', 'oversight'], answer: 0, explanation: '"benefit of hindsight".' },
        { text: 'She rose to ____ in record time.', options: ['prominence', 'eminence', 'importance', 'attention'], answer: 0, explanation: '"rise to prominence".' },
        { text: 'It goes ____ saying that we object.', options: ['without', 'beyond', 'past', 'over'], answer: 0, explanation: '"it goes without saying".' },
        { text: 'They were, to all ____ and purposes, in charge.', options: ['intents', 'means', 'ends', 'aims'], answer: 0, explanation: '"to all intents and purposes".' },
      ],
    },
    {
      id: 'c2-u7',
      title: 'Register & nuance',
      instructions: 'Choose the option that best fits the register and meaning.',
      items: [
        { text: 'The committee was at ____ to explain the delay.', options: ['pains', 'ease', 'odds', 'large'], answer: 0, explanation: '"at pains to" = making great effort.' },
        { text: 'His comments were, to put it ____, ill-judged.', options: ['mildly', 'softly', 'lightly', 'gently'], answer: 0, explanation: '"to put it mildly".' },
        { text: 'The report damns the policy with ____ praise.', options: ['faint', 'weak', 'soft', 'pale'], answer: 0, explanation: '"damn with faint praise".' },
        { text: 'She is, by any ____, a remarkable scholar.', options: ['measure', 'amount', 'degree', 'number'], answer: 0, explanation: '"by any measure".' },
        { text: 'The minister was conspicuous by his ____.', options: ['absence', 'silence', 'presence', 'manner'], answer: 0, explanation: '"conspicuous by one’s absence".' },
        { text: 'They accepted the verdict, however ____.', options: ['grudgingly', 'greedily', 'gradually', 'grimly'], answer: 0, explanation: '"grudgingly" = reluctantly.' },
      ],
    },
  ],

  listening: [
    {
      id: 'c2-l1',
      title: 'A philosopher on free will',
      intro: 'You will hear part of a talk.',
      transcript:
        'Whenever I lecture on free will, someone objects that if our choices are determined by prior causes, then morality collapses — why praise or blame anyone? It’s a powerful intuition, but I think it rests on a confusion. Even in a fully determined world, the distinction between a considered choice and a coerced one remains perfectly real and perfectly important. What we mean by responsibility was never dependent on some magical exemption from causation; it was always about whether a person’s own reasoning, rather than a gun to the head, produced the act. Determinism, properly understood, leaves that distinction entirely intact.',
      questions: [
        { id: 'c2-l1-q1', text: 'What objection does the speaker address?', options: ['Free will is obvious', 'If choices are determined, morality collapses', 'Nobody is responsible', 'Causation is fake'], answer: 1, explanation: '"if our choices are determined ... then morality collapses".' },
        { id: 'c2-l1-q2', text: 'How does the speaker regard this intuition?', options: ['As correct', 'As powerful but resting on a confusion', 'As irrelevant', 'As proven'], answer: 1, explanation: '"a powerful intuition, but ... a confusion".' },
        { id: 'c2-l1-q3', text: 'What distinction remains real even in a determined world?', options: ['Right and wrong', 'Considered choice vs coerced choice', 'Past and future', 'Mind and body'], answer: 1, explanation: '"a considered choice and a coerced one".' },
        { id: 'c2-l1-q4', text: 'Responsibility was always about whether…', options: ['the act was good', 'a person’s own reasoning produced the act', 'others approved', 'it was legal'], answer: 1, explanation: '"a person’s own reasoning ... produced the act".' },
      ],
    },
    {
      id: 'c2-l2',
      title: 'An economist on inequality',
      intro: 'You will hear an economist being interviewed.',
      transcript:
        'Interviewer: Is inequality simply the price of a dynamic economy? Economist: That framing is too convenient. A degree of inequality may well reward effort and risk — few would dispute that. But beyond a certain point it becomes self-reinforcing: wealth buys influence, influence rewrites the rules, and the rules entrench the wealth. At that stage inequality stops reflecting merit and starts undermining the very dynamism it claims to serve. The honest question is not whether some inequality is acceptable, but where the threshold lies beyond which it corrodes opportunity itself.',
      questions: [
        { id: 'c2-l2-q1', text: 'How does the economist view the interviewer’s framing?', options: ['Accurate', 'Too convenient', 'Insightful', 'Neutral'], answer: 1, explanation: '"That framing is too convenient."' },
        { id: 'c2-l2-q2', text: 'What does she concede about some inequality?', options: ['It is always bad', 'It may reward effort and risk', 'It is irrelevant', 'It is illegal'], answer: 1, explanation: '"may well reward effort and risk".' },
        { id: 'c2-l2-q3', text: 'Beyond a certain point, inequality becomes…', options: ['harmless', 'self-reinforcing', 'temporary', 'smaller'], answer: 1, explanation: '"it becomes self-reinforcing".' },
        { id: 'c2-l2-q4', text: 'What is "the honest question"?', options: ['Whether any inequality exists', 'Where the threshold lies beyond which it corrodes opportunity', 'How to abolish wealth', 'Who is to blame'], answer: 1, explanation: '"where the threshold lies".' },
      ],
    },
    {
      id: 'c2-l3',
      title: 'A historian on progress',
      intro: 'You will hear a historian speaking.',
      transcript:
        'There’s a comforting story we tell about history: that it marches steadily upward, each generation freer and more enlightened than the last. As a historian, I find it seductive and largely false. Progress is real, but it is neither inevitable nor irreversible; hard-won rights have been lost as well as gained, and societies have regressed as often as they have advanced. The danger of the upward-march narrative is complacency. If we assume progress takes care of itself, we stop doing the unglamorous work of defending it — and that is precisely when it slips away.',
      questions: [
        { id: 'c2-l3-q1', text: 'What "comforting story" does the historian describe?', options: ['History repeats', 'History marches steadily upward', 'History is random', 'History ended'], answer: 1, explanation: '"it marches steadily upward".' },
        { id: 'c2-l3-q2', text: 'How does she regard that story?', options: ['Entirely true', 'Seductive and largely false', 'Proven', 'Irrelevant'], answer: 1, explanation: '"seductive and largely false".' },
        { id: 'c2-l3-q3', text: 'What does she say about progress?', options: ['It is inevitable', 'It is neither inevitable nor irreversible', 'It never happens', 'It is automatic'], answer: 1, explanation: '"neither inevitable nor irreversible".' },
        { id: 'c2-l3-q4', text: 'What is the danger of the narrative?', options: ['Pessimism', 'Complacency', 'Anger', 'Confusion'], answer: 1, explanation: '"The danger ... is complacency."' },
      ],
    },
    {
      id: 'c2-l4',
      title: 'A neuroscientist on memory',
      intro: 'You will hear a neuroscientist give a talk.',
      transcript:
        'We tend to imagine memory as a kind of recording, faithfully played back on demand. The reality is far stranger. Each time you recall an event, you don’t retrieve a fixed file; you reconstruct it, and in doing so you subtly alter it. The memory you have of your tenth birthday is, in a real sense, a memory of the last time you remembered it — edited, embellished, occasionally invented. This is unsettling, but it’s also why memory is so flexible and creative. The price of a mind that can imagine the future is one that cannot perfectly preserve the past.',
      questions: [
        { id: 'c2-l4-q1', text: 'How do we tend to imagine memory?', options: ['As imagination', 'As a faithful recording', 'As fiction', 'As useless'], answer: 1, explanation: '"a kind of recording, faithfully played back".' },
        { id: 'c2-l4-q2', text: 'What happens each time you recall an event?', options: ['You retrieve a fixed file', 'You reconstruct and subtly alter it', 'You forget it', 'Nothing changes'], answer: 1, explanation: '"you reconstruct it, and ... alter it".' },
        { id: 'c2-l4-q3', text: 'A memory is, in a sense, a memory of…', options: ['the original event', 'the last time you remembered it', 'a photograph', 'someone else’s story'], answer: 1, explanation: '"a memory of the last time you remembered it".' },
        { id: 'c2-l4-q4', text: 'What is "the price" of an imaginative mind?', options: ['Poor eyesight', 'A mind that cannot perfectly preserve the past', 'A bad memory for names', 'Slower thinking'], answer: 1, explanation: '"cannot perfectly preserve the past".' },
      ],
    },
    {
      id: 'c2-l5',
      title: 'A critic on originality',
      intro: 'You will hear an art critic speaking.',
      transcript:
        'Audiences crave originality, yet they’re curiously suspicious of it when it actually appears. Truly novel work tends to baffle on first encounter; it lacks the familiar signals we use to recognise quality, so we mistake strangeness for incompetence. The masterpieces we now revere were frequently dismissed in their day for precisely the qualities we later praise. This should make us humble. When something genuinely new leaves us cold, the failure may not be the artist’s but our own — a reflex we’ve mistaken for a judgement.',
      questions: [
        { id: 'c2-l5-q1', text: 'What paradox does the critic note?', options: ['Audiences hate art', 'Audiences crave originality but are suspicious of it', 'Critics are never wrong', 'Art is meaningless'], answer: 1, explanation: '"crave originality, yet ... suspicious of it".' },
        { id: 'c2-l5-q2', text: 'Why does novel work "baffle" at first?', options: ['It is bad', 'It lacks familiar signals of quality', 'It is too long', 'It is expensive'], answer: 1, explanation: '"it lacks the familiar signals".' },
        { id: 'c2-l5-q3', text: 'What happened to many revered masterpieces?', options: ['Instant success', 'Dismissed in their day', 'Lost forever', 'Copied widely'], answer: 1, explanation: '"frequently dismissed in their day".' },
        { id: 'c2-l5-q4', text: 'When new art "leaves us cold", the failure may be…', options: ['the artist’s', 'our own', 'the gallery’s', 'nobody’s'], answer: 1, explanation: '"the failure may not be the artist’s but our own".' },
      ],
    },
    {
      id: 'c2-l6',
      title: 'A debate on privacy',
      intro: 'You will hear two speakers debating.',
      transcript:
        'Speaker A: People who say they have nothing to hide miss the point entirely. Privacy isn’t about concealing wrongdoing; it’s about retaining control over who knows what about you. Speaker B: But surely some surveillance is the price of security? Speaker A: A price, yes — but one we pay far too casually. The trouble is that the loss of privacy is gradual and invisible, while the supposed benefits are loudly advertised. By the time people notice what they’ve surrendered, the architecture of surveillance is already in place and almost impossible to dismantle.',
      questions: [
        { id: 'c2-l6-q1', text: 'What does Speaker A say privacy is really about?', options: ['Hiding crimes', 'Control over who knows what about you', 'Avoiding tax', 'Being alone'], answer: 1, explanation: '"retaining control over who knows what about you".' },
        { id: 'c2-l6-q2', text: 'What does Speaker B suggest?', options: ['Privacy is worthless', 'Some surveillance is the price of security', 'All surveillance is good', 'Security is impossible'], answer: 1, explanation: '"some surveillance is the price of security".' },
        { id: 'c2-l6-q3', text: 'Why is the loss of privacy dangerous, per Speaker A?', options: ['It is sudden', 'It is gradual and invisible', 'It is expensive', 'It is illegal'], answer: 1, explanation: '"gradual and invisible".' },
        { id: 'c2-l6-q4', text: 'By the time people notice, the surveillance architecture is…', options: ['easily removed', 'already in place and hard to dismantle', 'voluntary', 'harmless'], answer: 1, explanation: '"almost impossible to dismantle".' },
      ],
    },
    {
      id: 'c2-l7',
      title: 'A writer on translation',
      intro: 'You will hear a translator give a talk.',
      transcript:
        'People often ask whether a translation can ever be faithful to the original. My honest answer is no — and that this is precisely the point. A translation is not a copy but an interpretation; it must betray the letter in order to honour the spirit. Every choice involves a loss and a compensation: a pun sacrificed here, a rhythm rescued there. The notion of a single perfect translation is a fantasy. What we have instead are readings, each illuminating facets the others leave in shadow. Far from a defeat, that plurality is the art’s quiet richness.',
      questions: [
        { id: 'c2-l7-q1', text: 'Can a translation be perfectly faithful, per the speaker?', options: ['Yes, always', 'No — and that is the point', 'Only for poetry', 'Only with software'], answer: 1, explanation: '"My honest answer is no — and that this is precisely the point."' },
        { id: 'c2-l7-q2', text: 'A translation is described as…', options: ['a copy', 'an interpretation', 'a failure', 'a science'], answer: 1, explanation: '"not a copy but an interpretation".' },
        { id: 'c2-l7-q3', text: 'Every choice involves…', options: ['a perfect match', 'a loss and a compensation', 'a profit', 'no change'], answer: 1, explanation: '"a loss and a compensation".' },
        { id: 'c2-l7-q4', text: 'How does the speaker regard the "plurality" of translations?', options: ['A defeat', 'The art’s quiet richness', 'A problem', 'An accident'], answer: 1, explanation: '"that plurality is the art’s quiet richness".' },
      ],
    },
  ],

  writing: [
    { id: 'c2-w1', part: 'Essay (summarise & evaluate)', prompt: 'Read these two short opinions on cities (imagine them):\n1) "Big cities offer unmatched opportunity and culture."\n2) "Big cities are stressful and isolating."\n\nWrite an essay summarising and evaluating the key points from both texts, and giving your own reasoned conclusion.', minWords: 240, maxWords: 280, checklist: ['Summarised both viewpoints accurately.', 'Evaluated rather than merely reported.', 'Integrated ideas, not point-by-point listing.', 'Sophisticated paraphrase, not copying.', 'Clear, reasoned conclusion.', 'Wide lexical and grammatical range.'] },
    { id: 'c2-w2', part: 'Article', prompt: '"Is ambition a virtue or a trap?" Write an article for an intellectual magazine exploring this question and offering your own view.', minWords: 280, maxWords: 320, checklist: ['Engaging, sophisticated opening.', 'Explored complexity, not just one side.', 'Vivid, precise vocabulary.', 'Controlled, varied syntax.', 'Distinctive authorial voice.', 'Resonant conclusion.'] },
    { id: 'c2-w3', part: 'Review', prompt: 'Write a review of a film or book you consider overrated. Explain its reputation, why you disagree, and acknowledge any merits, for a discerning readership.', minWords: 280, maxWords: 320, checklist: ['Fairly described its reputation.', 'Argued the case persuasively.', 'Acknowledged genuine merits.', 'Evaluative, nuanced language.', 'Confident, fluent style.', 'Balanced overall judgement.'] },
    { id: 'c2-w4', part: 'Letter', prompt: 'You read an article claiming that the study of history is a waste of time in the modern world. Write a letter to the editor rebutting this claim with developed arguments.', minWords: 280, maxWords: 320, checklist: ['Appropriate formal letter conventions.', 'Engaged directly with the article’s claims.', 'Developed, well-supported counter-arguments.', 'Anticipated objections.', 'Persuasive, measured tone.', 'Decisive conclusion.'] },
    { id: 'c2-w5', part: 'Proposal', prompt: 'An international foundation invites proposals for a single project to improve global literacy. Write a proposal describing the problem, your proposed initiative, and its likely impact.', minWords: 280, maxWords: 320, checklist: ['Clear, professional structure.', 'Defined the problem precisely.', 'A concrete, feasible initiative.', 'Persuasive case for impact.', 'Formal, confident register.', 'Anticipated practical concerns.'] },
    { id: 'c2-w6', part: 'Essay', prompt: '"Technology has made us more connected but less close." Write an essay critically examining this statement and developing a clear thesis of your own.', minWords: 280, maxWords: 320, checklist: ['Defined the key terms thoughtfully.', 'Developed a clear, arguable thesis.', 'Used evidence and example.', 'Engaged with counter-views.', 'Cohesive, elegant structure.', 'Memorable conclusion.'] },
    { id: 'c2-w7', part: 'Article', prompt: '"In praise of doing nothing." Write a reflective article for a literary supplement making the case for idleness, leisure or rest in a culture obsessed with productivity.', minWords: 280, maxWords: 320, checklist: ['Original, inviting angle.', 'Reflective and persuasive by turns.', 'Rich, exact vocabulary.', 'Rhetorical control (rhythm, emphasis).', 'A coherent argument beneath the style.', 'Satisfying close.'] },
  ],

  speaking: [
    { id: 'c2-s1', part: 'Interview', instructions: 'Speak at length with precision, nuance and a wide range of language.', secondsPerPrompt: 50, prompts: ['How far do you think a person can ever really change?', 'What role should the state play in people’s private lives?', 'Is there such a thing as objective truth, or only competing perspectives?'] },
    { id: 'c2-s2', part: 'Long turn', instructions: 'Develop a sustained, well-structured argument. Speak for about two minutes.', secondsPerPrompt: 120, prompts: ['"Freedom of speech should be absolute." Argue for or against this proposition, anticipating the strongest objections to your view.'] },
    { id: 'c2-s3', part: 'Abstract discussion', instructions: 'Engage with abstract ideas, qualifying and developing your position.', secondsPerPrompt: 50, prompts: ['Can a society be too tolerant?', 'Is it possible to separate art from the artist?', 'Does wealth tend to make people freer or more constrained?'] },
    { id: 'c2-s4', part: 'Long turn', instructions: 'Speculate, evaluate and conclude. Speak for around two minutes.', secondsPerPrompt: 120, prompts: ['"Future generations will judge us most harshly for our treatment of the environment." How far do you agree, and what else might they condemn?'] },
    { id: 'c2-s5', part: 'Collaborative task', instructions: 'Negotiate, concede and build on ideas to reach a shared conclusion.', secondsPerPrompt: 120, prompts: ['A university can fund only one: a new library, a mental-health service, scholarships for poorer students, or a research centre. Discuss the merits of each and decide which best serves the university’s mission.'] },
    { id: 'c2-s6', part: 'Interview — culture & ideas', instructions: 'Respond with depth, examples and rhetorical control.', secondsPerPrompt: 50, prompts: ['Has the internet improved or degraded public debate?', 'What, if anything, do we owe to people we will never meet?', 'Is nostalgia a harmless comfort or a political danger?'] },
    { id: 'c2-s7', part: 'Devil’s advocate', instructions: 'Argue a position you may not hold, as convincingly as you can.', secondsPerPrompt: 90, prompts: ['Make the strongest possible case that "failure is more valuable than success." Then briefly note where the argument is weakest.'] },
  ],
}
