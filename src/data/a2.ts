import type { LevelContent } from './types'

export const a2: LevelContent = {
  level: 'A2',
  name: 'A2 Key',
  cefr: 'CEFR A2 · KET',
  blurb: 'Basic everyday English. Simple conversations, short texts and familiar topics.',
  color: '#2a9d8f',

  reading: [
    {
      id: 'a2-r1',
      title: 'An email from a friend',
      intro: 'Read the email and answer the questions.',
      passage:
        'Hi Sam,\n\nThank you for your message! I am very happy you can come to my birthday party on Saturday. It starts at 6 p.m. at my house. My mum is making pizza and a big chocolate cake.\n\nCan you bring some music? We want to dance in the garden. Please don’t bring a present — just come and have fun!\n\nSee you soon,\nLucy',
      questions: [
        {
          id: 'a2-r1-q1',
          text: 'When is the party?',
          options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
          answer: 1,
          explanation: 'Lucy writes: "come to my birthday party on Saturday".',
        },
        {
          id: 'a2-r1-q2',
          text: 'What time does it start?',
          options: ['5 p.m.', '6 p.m.', '7 p.m.', '8 p.m.'],
          answer: 1,
          explanation: '"It starts at 6 p.m. at my house."',
        },
        {
          id: 'a2-r1-q3',
          text: 'What does Lucy ask Sam to bring?',
          options: ['A present', 'Some music', 'A cake', 'Some pizza'],
          answer: 1,
          explanation: '"Can you bring some music?"',
        },
        {
          id: 'a2-r1-q4',
          text: 'Where do they want to dance?',
          options: ['In the kitchen', 'In the garden', 'At school', 'In the street'],
          answer: 1,
          explanation: '"We want to dance in the garden."',
        },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'a2-u1',
      title: 'Choose the correct word',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        {
          text: 'She ____ to school every day.',
          options: ['go', 'goes', 'going', 'gone'],
          answer: 1,
          explanation: 'Third person singular (she) takes "goes".',
        },
        {
          text: 'There ____ some apples on the table.',
          options: ['is', 'are', 'am', 'be'],
          answer: 1,
          explanation: '"apples" is plural, so we use "are".',
        },
        {
          text: 'I am good ____ playing football.',
          options: ['in', 'on', 'at', 'of'],
          answer: 2,
          explanation: 'The fixed phrase is "good at".',
        },
        {
          text: 'We ____ watching a film when you called.',
          options: ['was', 'were', 'are', 'be'],
          answer: 1,
          explanation: 'Past continuous with "we" uses "were".',
        },
        {
          text: 'This is ____ interesting book.',
          options: ['a', 'an', 'the', 'some'],
          answer: 1,
          explanation: 'Use "an" before a vowel sound ("interesting").',
        },
        {
          text: 'He is taller ____ his brother.',
          options: ['then', 'that', 'than', 'as'],
          answer: 2,
          explanation: 'Comparatives use "than".',
        },
      ],
    },
  ],

  listening: [
    {
      id: 'a2-l1',
      title: 'At the train station',
      intro: 'You will hear an announcement at a train station. Listen and answer.',
      transcript:
        'Good morning. The train to London leaves from platform four at half past ten. Please remember to keep your bags with you at all times. The cafe on platform two is now open and sells hot drinks and sandwiches. Thank you and have a safe journey.',
      questions: [
        {
          id: 'a2-l1-q1',
          text: 'Which platform is the London train?',
          options: ['Platform two', 'Platform three', 'Platform four', 'Platform ten'],
          answer: 2,
          explanation: '"The train to London leaves from platform four."',
        },
        {
          id: 'a2-l1-q2',
          text: 'What time does the train leave?',
          options: ['10:00', '10:15', '10:30', '10:45'],
          answer: 2,
          explanation: '"half past ten" means 10:30.',
        },
        {
          id: 'a2-l1-q3',
          text: 'What can you buy at the cafe?',
          options: ['Books', 'Hot drinks and sandwiches', 'Tickets', 'Newspapers'],
          answer: 1,
          explanation: 'The cafe "sells hot drinks and sandwiches".',
        },
      ],
    },
  ],

  writing: [
    {
      id: 'a2-w1',
      part: 'Part 1 — A short message',
      prompt:
        'Your English friend Alex wants to visit you next weekend. Write an email to Alex.\n\n• Say you are happy Alex is coming.\n• Tell Alex what time to arrive.\n• Suggest one thing you can do together.',
      minWords: 25,
      maxWords: 40,
      checklist: [
        'I greeted my friend (Hi / Dear Alex).',
        'I said I am happy about the visit.',
        'I gave a clear arrival time.',
        'I suggested one activity.',
        'I finished with a closing (See you / Best wishes).',
      ],
    },
  ],

  speaking: [
    {
      id: 'a2-s1',
      part: 'Part 1 — Interview',
      instructions:
        'The examiner asks you simple questions about yourself. Answer in full sentences with a reason or example when you can.',
      secondsPerPrompt: 20,
      prompts: [
        'What is your name and where are you from?',
        'What do you usually do at the weekend?',
        'What is your favourite food, and why?',
        'Tell me about your best friend.',
      ],
    },
  ],
}
