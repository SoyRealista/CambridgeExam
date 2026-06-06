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
        {
          id: 'c1-r1-q1',
          text: 'What does the research challenge?',
          options: [
            'The idea that consumers are rational',
            'The assumption that more choice is always better',
            'The value of saving for retirement',
            'The accuracy of economic forecasts',
          ],
          answer: 1,
          explanation: 'The text questions the "article of faith" that "more choice is always better".',
        },
        {
          id: 'c1-r1-q2',
          text: 'What happens to retirement-plan participation as options increase?',
          options: ['It rises sharply', 'It stays the same', 'It falls', 'It becomes unpredictable'],
          answer: 2,
          explanation: '"participation falls as the number of available plans rises".',
        },
        {
          id: 'c1-r1-q3',
          text: 'The phrase "retreat to inaction" suggests that people…',
          options: [
            'make quick decisions',
            'do nothing when overwhelmed',
            'ask others for help',
            'choose the cheapest option',
          ],
          answer: 1,
          explanation: 'Faced with complexity, people fail to act at all.',
        },
        {
          id: 'c1-r1-q4',
          text: 'What does the writer recommend?',
          options: [
            'Removing choice entirely',
            'Offering as many options as possible',
            'Carefully curating a manageable set of options',
            'Letting experts decide for consumers',
          ],
          answer: 2,
          explanation: '"Thoughtful curation ... can leave people both more satisfied and more decisive."',
        },
        {
          id: 'c1-r1-q5',
          text: 'The overall tone of the passage is best described as…',
          options: ['Alarmed', 'Measured and analytical', 'Sarcastic', 'Nostalgic'],
          answer: 1,
          explanation: 'The writer weighs evidence calmly and draws a balanced conclusion.',
        },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'c1-u1',
      title: 'Advanced Use of English',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        {
          text: 'Little ____ that his decision would change everything.',
          options: ['he knew', 'did he know', 'he did know', 'knew he'],
          answer: 1,
          explanation: 'Fronting "Little" forces inversion: "did he know".',
        },
        {
          text: 'The proposal was rejected on the ____ that it was too costly.',
          options: ['grounds', 'reasons', 'basis', 'terms'],
          answer: 0,
          explanation: 'The collocation is "on the grounds that".',
        },
        {
          text: 'Were it not ____ your help, we would have failed.',
          options: ['by', 'for', 'of', 'with'],
          answer: 1,
          explanation: '"Were it not for" = a formal conditional ("if it weren’t for").',
        },
        {
          text: 'She takes after her mother ____ her sense of humour.',
          options: ['in respect of', 'in terms of', 'as far as', 'with regard'],
          answer: 1,
          explanation: '"in terms of" specifies the aspect being compared.',
        },
        {
          text: 'Such ____ the demand that tickets sold out in minutes.',
          options: ['was', 'were', 'had', 'is'],
          answer: 0,
          explanation: 'Inversion with "Such" + singular "demand" takes "was".',
        },
        {
          text: 'He would sooner resign ____ compromise his principles.',
          options: ['that', 'than', 'as', 'to'],
          answer: 1,
          explanation: '"would sooner ... than" expresses strong preference.',
        },
      ],
    },
  ],

  listening: [
    {
      id: 'c1-l1',
      title: 'A lecture on creativity',
      intro: 'You will hear part of a talk. Listen and answer the questions.',
      transcript:
        'Good afternoon. We tend to picture creativity as a sudden flash of inspiration — the lightbulb moment. But research paints a rather different picture. In study after study, the most original ideas emerge not from a single burst of genius, but from sustained, almost tedious effort: generating dozens of mediocre ideas before stumbling on a good one. What separates highly creative people, it turns out, is not that their first idea is better, but that they refuse to stop at it. They tolerate uncertainty long enough for something genuinely novel to surface. So if you take one thing away today, let it be this: creativity is less about waiting for inspiration and more about outlasting frustration.',
      questions: [
        {
          id: 'c1-l1-q1',
          text: 'What common belief about creativity does the speaker challenge?',
          options: [
            'That it can be taught',
            'That it comes from a sudden flash of inspiration',
            'That it requires talent',
            'That it declines with age',
          ],
          answer: 1,
          explanation: 'The speaker contrasts research with "the lightbulb moment".',
        },
        {
          id: 'c1-l1-q2',
          text: 'According to the research, original ideas come from…',
          options: [
            'natural genius',
            'sustained, often tedious effort',
            'working in groups',
            'avoiding distractions',
          ],
          answer: 1,
          explanation: '"sustained, almost tedious effort".',
        },
        {
          id: 'c1-l1-q3',
          text: 'What distinguishes highly creative people?',
          options: [
            'Their first idea is always the best',
            'They refuse to stop at their first idea',
            'They work faster than others',
            'They never feel frustrated',
          ],
          answer: 1,
          explanation: '"they refuse to stop at it".',
        },
        {
          id: 'c1-l1-q4',
          text: 'The speaker’s final message is that creativity is about…',
          options: [
            'waiting for inspiration',
            'outlasting frustration',
            'copying successful people',
            'taking long breaks',
          ],
          answer: 1,
          explanation: '"more about outlasting frustration".',
        },
      ],
    },
  ],

  writing: [
    {
      id: 'c1-w1',
      part: 'Part 1 — Essay (compulsory)',
      prompt:
        'You have attended a panel discussion on how to improve life in cities. You have made notes on two key areas.\n\nAreas: green spaces · public transport\n\nWrite an essay discussing which of these two areas is more important to invest in, and why. Support your argument with reasons and examples.',
      minWords: 220,
      maxWords: 260,
      checklist: [
        'I introduced the topic and signalled my line of argument.',
        'I evaluated both areas, not just one.',
        'I justified my choice with developed reasons and examples.',
        'I used sophisticated linking and cohesive devices.',
        'I demonstrated a wide range of advanced vocabulary and structures.',
        'I wrote a persuasive, well-rounded conclusion.',
      ],
    },
    {
      id: 'c1-w2',
      part: 'Part 2 — Proposal',
      prompt:
        'The director of the company you work for wants to improve staff wellbeing. You have been asked to write a proposal.\n\nDescribe the current situation, recommend two improvements, and explain the benefits they would bring.',
      minWords: 220,
      maxWords: 260,
      checklist: [
        'I used clear headings appropriate to a proposal.',
        'I described the current situation objectively.',
        'I made two concrete, well-justified recommendations.',
        'I explained the benefits persuasively.',
        'I used a formal, professional register throughout.',
      ],
    },
  ],

  speaking: [
    {
      id: 'c1-s1',
      part: 'Part 1 — Interview',
      instructions: 'Respond fluently and at length, using precise, sophisticated language.',
      secondsPerPrompt: 40,
      prompts: [
        'To what extent has technology changed the way you work or study?',
        'Some people say we worry too much about the future. What is your view?',
        'How do you think your generation differs from your parents’?',
      ],
    },
    {
      id: 'c1-s2',
      part: 'Part 3 — Collaborative task',
      instructions:
        'Imagine you are discussing how a town could attract more young people. Talk through these ideas, weighing them up, then decide which two would be most effective. Speak for around two minutes.',
      secondsPerPrompt: 120,
      prompts: [
        'Discuss: better job opportunities · cheaper housing · more nightlife · faster internet · cultural events. Which two would attract young people most, and why?',
      ],
    },
  ],
}
