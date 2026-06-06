import type { LevelContent } from './types'

export const b1: LevelContent = {
  level: 'B1',
  name: 'B1 Preliminary',
  cefr: 'CEFR B1 · PET',
  blurb: 'Independent everyday English. Express opinions, handle situations while travelling and read longer texts.',
  color: '#457b9d',

  reading: [
    {
      id: 'b1-r1',
      title: 'A weekend market',
      intro: 'Read the text about a market and answer the questions.',
      passage:
        'Every Sunday, the old square in our town turns into a busy market. Farmers arrive early to set up their stalls, selling fresh fruit, vegetables and homemade bread. By nine o’clock the square is full of people looking for a bargain.\n\nWhat makes this market special is not only the food. Local artists sell paintings, and a small stage in the corner hosts live music all morning. Many families come just to listen and enjoy a coffee in the sun.\n\nThe market has become so popular that visitors now come from nearby cities. The council is thinking about making it bigger, but some residents worry it might lose its friendly, small-town feeling.',
      questions: [
        {
          id: 'b1-r1-q1',
          text: 'What time does the square get busy?',
          options: ['At dawn', 'By nine o’clock', 'At lunchtime', 'In the evening'],
          answer: 1,
          explanation: '"By nine o’clock the square is full of people."',
        },
        {
          id: 'b1-r1-q2',
          text: 'According to the text, what makes the market special?',
          options: [
            'It is the cheapest in the region',
            'It offers more than just food',
            'It is only open in summer',
            'It is run by the council',
          ],
          answer: 1,
          explanation: '"What makes this market special is not only the food."',
        },
        {
          id: 'b1-r1-q3',
          text: 'Why are some residents worried?',
          options: [
            'The food is too expensive',
            'There is not enough parking',
            'A bigger market might lose its friendly feeling',
            'The music is too loud',
          ],
          answer: 2,
          explanation: '"...some residents worry it might lose its friendly, small-town feeling."',
        },
        {
          id: 'b1-r1-q4',
          text: 'The word "bargain" in the text means…',
          options: ['A type of bread', 'Something cheap', 'A musician', 'A painting'],
          answer: 1,
          explanation: 'A "bargain" is something bought at a good (low) price.',
        },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'b1-u1',
      title: 'Open cloze — choose the missing word',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        {
          text: 'I have lived here ____ 2015.',
          options: ['for', 'since', 'from', 'during'],
          answer: 1,
          explanation: 'Use "since" with a point in time (2015).',
        },
        {
          text: 'If it ____ tomorrow, we will stay at home.',
          options: ['rains', 'will rain', 'rained', 'is raining'],
          answer: 0,
          explanation: 'First conditional: present simple after "if".',
        },
        {
          text: 'She asked me ____ I had finished my homework.',
          options: ['that', 'what', 'if', 'so'],
          answer: 2,
          explanation: 'Reported yes/no questions use "if/whether".',
        },
        {
          text: 'This is the most exciting film I have ____ seen.',
          options: ['never', 'yet', 'already', 'ever'],
          answer: 3,
          explanation: '"ever" is used with superlatives in the present perfect.',
        },
        {
          text: 'You ____ to wear a uniform at this school.',
          options: ['must', 'have', 'should', 'ought'],
          answer: 1,
          explanation: '"have to" expresses obligation.',
        },
        {
          text: 'The cake was made ____ my grandmother.',
          options: ['from', 'with', 'by', 'of'],
          answer: 2,
          explanation: 'Passive voice: the agent is introduced with "by".',
        },
      ],
    },
  ],

  listening: [
    {
      id: 'b1-l1',
      title: 'A phone message about a trip',
      intro: 'You will hear a voicemail about a school trip. Listen and answer.',
      transcript:
        'Hi everyone, this is Mr Roberts with details about Friday’s trip to the science museum. The coach will leave from the school car park at eight fifteen sharp, so please be early. Remember to bring a packed lunch, a raincoat and a notebook for the workshop. We expect to return by half past four. If you have any questions, email me before Thursday. Thanks, and see you on Friday.',
      questions: [
        {
          id: 'b1-l1-q1',
          text: 'Where are the students going?',
          options: ['The zoo', 'A science museum', 'An art gallery', 'The theatre'],
          answer: 1,
          explanation: '"details about Friday’s trip to the science museum".',
        },
        {
          id: 'b1-l1-q2',
          text: 'What time does the coach leave?',
          options: ['8:00', '8:15', '8:30', '8:45'],
          answer: 1,
          explanation: '"leave from the school car park at eight fifteen sharp".',
        },
        {
          id: 'b1-l1-q3',
          text: 'Which item should students NOT forget?',
          options: ['A camera', 'A raincoat', 'A swimsuit', 'Money for tickets'],
          answer: 1,
          explanation: 'They must bring "a packed lunch, a raincoat and a notebook".',
        },
        {
          id: 'b1-l1-q4',
          text: 'When should questions be sent?',
          options: ['By Wednesday', 'Before Thursday', 'On Friday', 'After the trip'],
          answer: 1,
          explanation: '"email me before Thursday".',
        },
      ],
    },
  ],

  writing: [
    {
      id: 'b1-w1',
      part: 'Part 2 — An email',
      prompt:
        'You recently bought a jacket online but it arrived in the wrong colour. Write an email to the shop.\n\n• Explain the problem.\n• Say what you would like them to do.\n• Ask how long it will take.',
      minWords: 100,
      maxWords: 120,
      checklist: [
        'I used an appropriate greeting and ending.',
        'I clearly explained the problem.',
        'I stated what I want (refund / replacement).',
        'I asked about the timing.',
        'I used polite, semi-formal language.',
        'I organised the email into clear paragraphs.',
      ],
    },
    {
      id: 'b1-w2',
      part: 'Part 3 — A story',
      prompt:
        'Write a story that begins with this sentence:\n\n"When I opened the door, I couldn’t believe my eyes."',
      minWords: 100,
      maxWords: 120,
      checklist: [
        'I started with the given sentence.',
        'My story has a clear beginning, middle and end.',
        'I used past tenses correctly.',
        'I included some descriptive language.',
        'I used linking words (then, suddenly, after that).',
      ],
    },
  ],

  speaking: [
    {
      id: 'b1-s1',
      part: 'Part 1 — Interview',
      instructions: 'Answer the examiner’s questions with reasons and examples. Try to extend your answers.',
      secondsPerPrompt: 30,
      prompts: [
        'Tell me about the town or city where you live.',
        'Do you prefer spending time indoors or outdoors? Why?',
        'What did you do last weekend?',
        'What would you like to do in the future?',
      ],
    },
    {
      id: 'b1-s2',
      part: 'Part 2 — Describe a photo',
      instructions:
        'Imagine a photograph of a busy café. Describe what you can see and what the people are doing. Speak for about one minute.',
      secondsPerPrompt: 60,
      prompts: ['Describe a busy café: the place, the people and what they are doing.'],
    },
  ],
}
