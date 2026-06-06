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
        {
          id: 'b2-r1-q1',
          text: 'Why were sleeper trains expected to disappear?',
          options: [
            'They were too slow for modern travellers',
            'Cheap flights and high-speed rail replaced them',
            'Governments banned them',
            'Passengers found them uncomfortable',
          ],
          answer: 1,
          explanation: '"...pushed aside by cheap flights and high-speed rail."',
        },
        {
          id: 'b2-r1-q2',
          text: 'What is the main reason for the comeback?',
          options: [
            'They are now faster than planes',
            'Tickets have become very cheap',
            'Concern about the environment',
            'Airports have closed',
          ],
          answer: 2,
          explanation: '"The revival is driven partly by environmental concern."',
        },
        {
          id: 'b2-r1-q3',
          text: 'What practical problem does the writer mention?',
          options: [
            'Trains are slower than before',
            'Carriages are expensive and earn money only part of the day',
            'There are not enough drivers',
            'Passengers dislike sleeping on trains',
          ],
          answer: 1,
          explanation: 'Carriages "are costly to maintain and earn money for only part of the day".',
        },
        {
          id: 'b2-r1-q4',
          text: 'What do supporters of night trains believe?',
          options: [
            'Governments will never help',
            'Demand for greener travel will make routes profitable',
            'Flights should be banned',
            'The trend has already ended',
          ],
          answer: 1,
          explanation: '"...demand will eventually make the routes profitable."',
        },
        {
          id: 'b2-r1-q5',
          text: 'The phrase "trade speed for a clearer conscience" suggests passengers…',
          options: [
            'pay more for faster trains',
            'accept a slower journey to feel better about the environment',
            'prefer flying to save time',
            'dislike long journeys',
          ],
          answer: 1,
          explanation: 'They give up speed in exchange for an environmental benefit.',
        },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'b2-u1',
      title: 'Use of English — word choice',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        {
          text: 'No sooner ____ I arrived than the meeting began.',
          options: ['have', 'had', 'did', 'was'],
          answer: 1,
          explanation: 'Inversion with "No sooner had + past participle".',
        },
        {
          text: 'I would rather you ____ smoke in here.',
          options: ['don’t', 'didn’t', 'won’t', 'not'],
          answer: 1,
          explanation: '"would rather + subject + past simple" expresses preference.',
        },
        {
          text: 'The new policy will come into ____ next month.',
          options: ['action', 'effect', 'place', 'force'],
          answer: 1,
          explanation: 'The collocation is "come into effect".',
        },
        {
          text: 'She managed to pass the exam ____ having studied very little.',
          options: ['although', 'despite', 'however', 'even'],
          answer: 1,
          explanation: '"despite + -ing" introduces a contrast.',
        },
        {
          text: 'It’s high time we ____ a decision.',
          options: ['make', 'made', 'making', 'to make'],
          answer: 1,
          explanation: '"It’s high time + past simple" refers to the present.',
        },
        {
          text: 'Not until the lights went out ____ how late it was.',
          options: ['I realised', 'did I realise', 'I did realise', 'realised I'],
          answer: 1,
          explanation: 'Negative adverbial fronting forces inversion: "did I realise".',
        },
      ],
    },
  ],

  listening: [
    {
      id: 'b2-l1',
      title: 'A radio interview about volunteering',
      intro: 'You will hear part of a radio interview. Listen and answer.',
      transcript:
        'Presenter: Today I’m speaking with Maya, who spent six months volunteering at a wildlife centre. Maya, what surprised you most? Maya: Honestly, how much physical work it involved. I imagined I’d be cuddling baby animals, but most days I was cleaning enclosures and preparing food before sunrise. Presenter: Did you ever want to give up? Maya: There were tough mornings, of course, but seeing an injured bird fly off after weeks of care made every early start worth it. My advice to anyone thinking about it is simple: go in with realistic expectations, and you’ll get far more out of it.',
      questions: [
        {
          id: 'b2-l1-q1',
          text: 'What surprised Maya most about volunteering?',
          options: [
            'How dangerous it was',
            'How much physical work was involved',
            'How few animals there were',
            'How short the days were',
          ],
          answer: 1,
          explanation: '"how much physical work it involved".',
        },
        {
          id: 'b2-l1-q2',
          text: 'What had Maya expected to do?',
          options: [
            'Cuddle baby animals',
            'Work in an office',
            'Train other volunteers',
            'Lead tours',
          ],
          answer: 0,
          explanation: '"I imagined I’d be cuddling baby animals".',
        },
        {
          id: 'b2-l1-q3',
          text: 'What made the hard work worthwhile for her?',
          options: [
            'The pay was good',
            'Seeing a recovered bird fly away',
            'Meeting famous people',
            'Getting a certificate',
          ],
          answer: 1,
          explanation: '"seeing an injured bird fly off ... made every early start worth it".',
        },
        {
          id: 'b2-l1-q4',
          text: 'What advice does Maya give?',
          options: [
            'Avoid early mornings',
            'Have realistic expectations',
            'Only volunteer in summer',
            'Bring your own food',
          ],
          answer: 1,
          explanation: '"go in with realistic expectations".',
        },
      ],
    },
  ],

  writing: [
    {
      id: 'b2-w1',
      part: 'Part 1 — Essay (compulsory)',
      prompt:
        'In your English class you have been talking about transport. Now your teacher has asked you to write an essay.\n\n"Cities should make public transport free for everyone." Do you agree?\n\nWrite an essay discussing this statement, giving your own opinion. Include these points: cost, traffic, and one idea of your own.',
      minWords: 140,
      maxWords: 190,
      checklist: [
        'I introduced the topic and stated a clear position.',
        'I discussed cost, traffic and my own idea in separate paragraphs.',
        'I used linking expressions (furthermore, on the other hand, in conclusion).',
        'I gave a clear conclusion with my opinion.',
        'I used a range of vocabulary and complex sentences.',
        'I stayed within the word count (140–190).',
      ],
    },
    {
      id: 'b2-w2',
      part: 'Part 2 — Review',
      prompt:
        'You see this notice in an English-language magazine:\n\n"Reviews wanted! Tell us about a restaurant you have visited recently. Would you recommend it? The best reviews will be published."\n\nWrite your review.',
      minWords: 140,
      maxWords: 190,
      checklist: [
        'I described the restaurant clearly.',
        'I gave my opinion with reasons.',
        'I used descriptive and evaluative language.',
        'I made a clear recommendation.',
        'I used an engaging, reader-friendly tone.',
      ],
    },
  ],

  speaking: [
    {
      id: 'b2-s1',
      part: 'Part 1 — Interview',
      instructions: 'Give extended answers with reasons, examples and a range of structures.',
      secondsPerPrompt: 30,
      prompts: [
        'How do you usually keep in touch with friends and family?',
        'What kind of holidays do you enjoy most, and why?',
        'Do you think people read less than they used to? Why?',
        'How important is it to learn about other cultures?',
      ],
    },
    {
      id: 'b2-s2',
      part: 'Part 2 — Long turn',
      instructions:
        'Compare two situations and say which you would prefer. Speak for about one minute without stopping.',
      secondsPerPrompt: 60,
      prompts: [
        'Compare studying alone at home with studying in a library. Which do you think helps people learn more, and why?',
      ],
    },
    {
      id: 'b2-s3',
      part: 'Part 4 — Discussion',
      instructions: 'Discuss the following questions, developing your ideas.',
      secondsPerPrompt: 45,
      prompts: [
        'Should everyone learn a second language? Why or why not?',
        'How might the way we travel change in the next twenty years?',
      ],
    },
  ],
}
