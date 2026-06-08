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
        { id: 'b1-r1-q1', text: 'What time does the square get busy?', options: ['At dawn', 'By nine o’clock', 'At lunchtime', 'In the evening'], answer: 1, explanation: '"By nine o’clock the square is full of people."' },
        { id: 'b1-r1-q2', text: 'What makes the market special?', options: ['It is the cheapest', 'It offers more than just food', 'It is only open in summer', 'It is run by the council'], answer: 1, explanation: '"not only the food".' },
        { id: 'b1-r1-q3', text: 'Why are some residents worried?', options: ['It is too expensive', 'Not enough parking', 'A bigger market might lose its friendly feeling', 'The music is too loud'], answer: 2, explanation: '"might lose its friendly, small-town feeling".' },
        { id: 'b1-r1-q4', text: 'The word "bargain" means…', options: ['A type of bread', 'Something cheap', 'A musician', 'A painting'], answer: 1, explanation: 'A "bargain" is bought at a good (low) price.' },
      ],
    },
    {
      id: 'b1-r2',
      title: 'Learning to cook',
      intro: 'Read about how Leo learned to cook.',
      passage:
        'When Leo left home to study at university, he could only make toast and boil an egg. For the first month, he spent far too much money on fast food and quickly felt unhealthy and tired.\n\nOne evening, a friend invited him to dinner and cooked a simple pasta dish in twenty minutes. Leo was amazed at how easy it looked. He asked for the recipe and tried it himself the next day. It wasn’t perfect, but it was a start.\n\nNow, two years later, Leo cooks almost every day and even enjoys inviting friends over. He says learning to cook saved him money and made him feel much more independent.',
      questions: [
        { id: 'b1-r2-q1', text: 'What could Leo cook at first?', options: ['Pasta', 'Toast and boiled eggs', 'Nothing', 'Cakes'], answer: 1, explanation: '"only make toast and boil an egg".' },
        { id: 'b1-r2-q2', text: 'Why did he feel unhealthy?', options: ['He didn’t sleep', 'He ate too much fast food', 'He studied too hard', 'He didn’t exercise'], answer: 1, explanation: '"spent too much money on fast food".' },
        { id: 'b1-r2-q3', text: 'What inspired him to start cooking?', options: ['A TV show', 'A book', 'A friend’s pasta dish', 'His parents'], answer: 2, explanation: 'A friend cooked pasta in twenty minutes.' },
        { id: 'b1-r2-q4', text: 'How does Leo feel about cooking now?', options: ['He hates it', 'It makes him independent', 'It is too hard', 'It wastes time'], answer: 1, explanation: '"made him feel much more independent".' },
      ],
    },
    {
      id: 'b1-r3',
      title: 'A new bike lane',
      intro: 'Read the article about cycling in a town.',
      passage:
        'Last year, our town built a new cycle lane connecting the station to the city centre. At first, many drivers complained because the road became narrower for cars. Some shop owners worried they would lose customers.\n\nHowever, the results have surprised almost everyone. More people now cycle to work, the air feels cleaner, and the shops along the lane say business has actually improved. It seems that cyclists stop more often than drivers, who usually pass straight through.\n\nThe town council now plans to build three more lanes over the next two years.',
      questions: [
        { id: 'b1-r3-q1', text: 'What does the new lane connect?', options: ['Two schools', 'The station and city centre', 'Two parks', 'The hospital and station'], answer: 1, explanation: '"connecting the station to the city centre".' },
        { id: 'b1-r3-q2', text: 'Why did drivers complain?', options: ['It was too expensive', 'The road became narrower', 'It was ugly', 'It was dangerous'], answer: 1, explanation: '"the road became narrower for cars".' },
        { id: 'b1-r3-q3', text: 'What happened to the shops?', options: ['They closed', 'Business improved', 'Nothing changed', 'They moved away'], answer: 1, explanation: '"business has actually improved".' },
        { id: 'b1-r3-q4', text: 'Why do shops do better?', options: ['Cars are faster', 'Cyclists stop more often', 'Prices are lower', 'There is more parking'], answer: 1, explanation: '"cyclists stop more often than drivers".' },
      ],
    },
    {
      id: 'b1-r4',
      title: 'A part-time job',
      intro: 'Read about Sara’s summer job.',
      passage:
        'During the summer holidays, Sara worked in a small bookshop. She thought it would be boring, just putting books on shelves, but she was wrong. The job taught her a lot.\n\nThe hardest part was dealing with customers who couldn’t find what they wanted. Sara had to stay calm and patient, even when people were rude. Slowly, she learned how to recommend books and started to enjoy talking to readers.\n\nBy the end of summer, the manager offered her a weekend job during the school year. Sara accepted happily — she had discovered that she loved working with books and people.',
      questions: [
        { id: 'b1-r4-q1', text: 'What did Sara expect the job to be?', options: ['Exciting', 'Boring', 'Difficult', 'Well paid'], answer: 1, explanation: '"She thought it would be boring".' },
        { id: 'b1-r4-q2', text: 'What was the hardest part?', options: ['Carrying books', 'Difficult customers', 'Early mornings', 'Low pay'], answer: 1, explanation: '"dealing with customers who couldn’t find what they wanted".' },
        { id: 'b1-r4-q3', text: 'What skill did she develop?', options: ['Cooking', 'Recommending books', 'Driving', 'Accounting'], answer: 1, explanation: '"learned how to recommend books".' },
        { id: 'b1-r4-q4', text: 'What happened at the end of summer?', options: ['She was fired', 'She was offered a weekend job', 'She left town', 'She opened a shop'], answer: 1, explanation: '"the manager offered her a weekend job".' },
      ],
    },
    {
      id: 'b1-r5',
      title: 'The school garden',
      intro: 'Read about a project at a school.',
      passage:
        'Two years ago, students at Green Hill School started a vegetable garden behind the science building. The idea came from a group of teenagers who wanted to learn where food really comes from.\n\nAt first, things didn’t go well. Many plants died, and some students lost interest. But a local farmer agreed to help once a week, and slowly the garden began to grow. Now it produces tomatoes, beans and herbs, which the school kitchen uses in lunches.\n\nThe project has become so successful that other schools have asked to visit and copy the idea.',
      questions: [
        { id: 'b1-r5-q1', text: 'Where is the garden?', options: ['In front of the school', 'Behind the science building', 'On the roof', 'In the city park'], answer: 1, explanation: '"behind the science building".' },
        { id: 'b1-r5-q2', text: 'Whose idea was it?', options: ['The teachers', 'A group of teenagers', 'The mayor', 'A farmer'], answer: 1, explanation: '"a group of teenagers".' },
        { id: 'b1-r5-q3', text: 'Who helped the project succeed?', options: ['A scientist', 'A local farmer', 'A chef', 'A gardener from the city'], answer: 1, explanation: '"a local farmer agreed to help".' },
        { id: 'b1-r5-q4', text: 'What is used in school lunches?', options: ['Flowers', 'Tomatoes, beans and herbs', 'Fruit', 'Potatoes'], answer: 1, explanation: '"tomatoes, beans and herbs".' },
      ],
    },
    {
      id: 'b1-r6',
      title: 'A change of plan',
      intro: 'Read about Mia’s travel experience.',
      passage:
        'Mia had planned to spend her holiday relaxing on a beach in Portugal. She booked everything months in advance and couldn’t wait to lie in the sun. But three days before the trip, her flight was cancelled.\n\nInstead of giving up, Mia decided to explore her own region by train. She visited small villages she had never seen, tried local food and even climbed a mountain. To her surprise, it turned out to be one of the best holidays she had ever had.\n\nNow Mia says she will never plan everything so carefully again. Sometimes, she believes, the best experiences happen by accident.',
      questions: [
        { id: 'b1-r6-q1', text: 'What was Mia’s original plan?', options: ['Climbing a mountain', 'A beach holiday in Portugal', 'Visiting villages', 'Staying home'], answer: 1, explanation: '"relaxing on a beach in Portugal".' },
        { id: 'b1-r6-q2', text: 'What went wrong?', options: ['She got ill', 'Her flight was cancelled', 'She lost her money', 'The hotel closed'], answer: 1, explanation: '"her flight was cancelled".' },
        { id: 'b1-r6-q3', text: 'What did she do instead?', options: ['Stayed home', 'Explored her region by train', 'Booked another flight', 'Visited friends'], answer: 1, explanation: '"explore her own region by train".' },
        { id: 'b1-r6-q4', text: 'What did Mia learn?', options: ['Always plan carefully', 'The best experiences can happen by accident', 'Never travel alone', 'Beaches are boring'], answer: 1, explanation: '"the best experiences happen by accident".' },
      ],
    },
    {
      id: 'b1-r7',
      title: 'Working from home',
      intro: 'Read about a change in how people work.',
      passage:
        'A few years ago, working from home was unusual. Most people travelled to an office every day, often spending hours on crowded trains. Now, many companies allow staff to work from home for part of the week.\n\nThere are clear advantages. Workers save time and money on travel, and many say they feel less stressed. Companies can also save on office costs. However, not everyone is happy. Some people miss chatting with colleagues, and others find it hard to concentrate at home.\n\nExperts believe the future will be a mix: a few days in the office and a few at home.',
      questions: [
        { id: 'b1-r7-q1', text: 'How did most people use to work?', options: ['From home', 'In an office', 'Outdoors', 'In cafés'], answer: 1, explanation: '"travelled to an office every day".' },
        { id: 'b1-r7-q2', text: 'What is one advantage of working from home?', options: ['More meetings', 'Saving time on travel', 'Bigger offices', 'More colleagues'], answer: 1, explanation: '"save time and money on travel".' },
        { id: 'b1-r7-q3', text: 'What problem do some people have?', options: ['Too much travel', 'Hard to concentrate at home', 'No computer', 'Higher costs'], answer: 1, explanation: '"hard to concentrate at home".' },
        { id: 'b1-r7-q4', text: 'What do experts predict?', options: ['Everyone in offices', 'Everyone at home', 'A mix of both', 'No more work'], answer: 2, explanation: '"the future will be a mix".' },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'b1-u1',
      title: 'Open cloze (1)',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        { text: 'I have lived here ____ 2015.', options: ['for', 'since', 'from', 'during'], answer: 1, explanation: '"since" + a point in time.' },
        { text: 'If it ____ tomorrow, we will stay at home.', options: ['rains', 'will rain', 'rained', 'is raining'], answer: 0, explanation: 'First conditional.' },
        { text: 'She asked me ____ I had finished.', options: ['that', 'what', 'if', 'so'], answer: 2, explanation: 'Reported yes/no questions use "if".' },
        { text: 'This is the most exciting film I have ____ seen.', options: ['never', 'yet', 'already', 'ever'], answer: 3, explanation: '"ever" with superlatives.' },
        { text: 'You ____ to wear a uniform at this school.', options: ['must', 'have', 'should', 'ought'], answer: 1, explanation: '"have to" = obligation.' },
        { text: 'The cake was made ____ my grandmother.', options: ['from', 'with', 'by', 'of'], answer: 2, explanation: 'Passive agent: "by".' },
      ],
    },
    {
      id: 'b1-u2',
      title: 'Open cloze (2)',
      instructions: 'Choose the word that best fits each gap.',
      items: [
        { text: 'I’m used ____ getting up early.', options: ['to', 'for', 'at', 'in'], answer: 0, explanation: '"used to + -ing".' },
        { text: 'He ran fast ____ to catch the bus.', options: ['so', 'enough', 'too', 'very'], answer: 1, explanation: '"fast enough to".' },
        { text: 'Neither Tom ____ Anna came to the party.', options: ['or', 'nor', 'and', 'but'], answer: 1, explanation: '"neither ... nor".' },
        { text: 'I’d rather ____ at home tonight.', options: ['stay', 'to stay', 'staying', 'stayed'], answer: 0, explanation: '"would rather + infinitive".' },
        { text: 'The film was ____ boring that I fell asleep.', options: ['such', 'so', 'too', 'very'], answer: 1, explanation: '"so + adjective + that".' },
        { text: 'She’s the woman ____ car was stolen.', options: ['who', 'which', 'whose', 'that'], answer: 2, explanation: 'Possessive relative: "whose".' },
      ],
    },
    {
      id: 'b1-u3',
      title: 'Phrasal verbs & collocations',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'Please ____ your shoes before entering.', options: ['take off', 'take away', 'take up', 'take in'], answer: 0, explanation: '"take off" = remove.' },
        { text: 'I need to ____ a new word in the dictionary.', options: ['look at', 'look up', 'look after', 'look for'], answer: 1, explanation: '"look up" = search for information.' },
        { text: 'We ran ____ of milk this morning.', options: ['out', 'off', 'away', 'over'], answer: 0, explanation: '"run out of" = have none left.' },
        { text: 'Can you ____ after my dog this weekend?', options: ['look', 'take', 'care', 'see'], answer: 0, explanation: '"look after" = take care of.' },
        { text: 'The meeting was ____ off until Friday.', options: ['put', 'taken', 'made', 'set'], answer: 0, explanation: '"put off" = postpone.' },
        { text: 'She gets ____ well with her colleagues.', options: ['on', 'up', 'off', 'in'], answer: 0, explanation: '"get on with" = have a good relationship.' },
      ],
    },
    {
      id: 'b1-u4',
      title: 'Tenses in context',
      instructions: 'Choose the correct verb form.',
      items: [
        { text: 'By the time we arrived, the film ____.', options: ['started', 'had started', 'has started', 'starts'], answer: 1, explanation: 'Past perfect for the earlier action.' },
        { text: 'I ____ here for two hours. Where were you?', options: ['wait', 'waited', 'have been waiting', 'am waiting'], answer: 2, explanation: 'Present perfect continuous.' },
        { text: 'This time tomorrow I ____ on a plane.', options: ['fly', 'will be flying', 'flew', 'have flown'], answer: 1, explanation: 'Future continuous.' },
        { text: 'If I ____ you, I would apologise.', options: ['am', 'was', 'were', 'be'], answer: 2, explanation: 'Second conditional: "were".' },
        { text: 'She said she ____ tired.', options: ['is', 'was', 'has', 'will be'], answer: 1, explanation: 'Reported speech: present → past.' },
        { text: 'I wish I ____ more time.', options: ['have', 'had', 'will have', 'having'], answer: 1, explanation: '"wish + past simple" for the present.' },
      ],
    },
    {
      id: 'b1-u5',
      title: 'Prepositions & dependent forms',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: 'She’s really good ____ maths.', options: ['in', 'on', 'at', 'with'], answer: 2, explanation: '"good at".' },
        { text: 'I apologised ____ being late.', options: ['of', 'for', 'about', 'to'], answer: 1, explanation: '"apologise for".' },
        { text: 'It depends ____ the weather.', options: ['of', 'on', 'in', 'to'], answer: 1, explanation: '"depend on".' },
        { text: 'He’s responsible ____ the budget.', options: ['of', 'for', 'to', 'with'], answer: 1, explanation: '"responsible for".' },
        { text: 'Congratulations ____ your exam!', options: ['for', 'of', 'on', 'about'], answer: 2, explanation: '"congratulations on".' },
        { text: 'I’m looking forward ____ seeing you.', options: ['for', 'to', 'at', 'on'], answer: 1, explanation: '"look forward to + -ing".' },
      ],
    },
    {
      id: 'b1-u6',
      title: 'Word formation',
      instructions: 'Choose the correct form of the word.',
      items: [
        { text: 'The instructions were very ____ (use).', options: ['use', 'useful', 'useless', 'usually'], answer: 1, explanation: 'Adjective "useful".' },
        { text: 'He behaved very ____ (polite).', options: ['polite', 'politely', 'politeness', 'impolite'], answer: 1, explanation: 'Adverb "politely".' },
        { text: 'There was a lot of ____ (excite) before the game.', options: ['excite', 'excited', 'exciting', 'excitement'], answer: 3, explanation: 'Noun "excitement".' },
        { text: 'The weather was ____ (sun) all week.', options: ['sun', 'sunny', 'sunshine', 'sunned'], answer: 1, explanation: 'Adjective "sunny".' },
        { text: 'She is a famous ____ (science).', options: ['science', 'scientific', 'scientist', 'sciences'], answer: 2, explanation: 'Person noun "scientist".' },
        { text: 'I couldn’t believe how ____ (friend) they were.', options: ['friend', 'friendly', 'friendship', 'friends'], answer: 1, explanation: 'Adjective "friendly".' },
      ],
    },
    {
      id: 'b1-u7',
      title: 'Connectors & quantifiers',
      instructions: 'Choose the option that best completes each sentence.',
      items: [
        { text: '____ it was raining, we went for a walk.', options: ['Because', 'Although', 'So', 'Unless'], answer: 1, explanation: 'Contrast: "Although".' },
        { text: 'I’ll call you ____ I arrive.', options: ['as soon as', 'although', 'however', 'despite'], answer: 0, explanation: 'Time clause: "as soon as".' },
        { text: 'There were ____ people at the concert.', options: ['much', 'a little', 'plenty of', 'less'], answer: 2, explanation: '"plenty of" + plural.' },
        { text: 'We have ____ time, so let’s hurry.', options: ['few', 'little', 'a few', 'many'], answer: 1, explanation: '"little" = not much (uncountable).' },
        { text: '____ studying hard, he failed.', options: ['Although', 'Despite', 'Because', 'However'], answer: 1, explanation: '"Despite + -ing".' },
        { text: 'Take an umbrella ____ it rains.', options: ['unless', 'in case', 'although', 'so'], answer: 1, explanation: '"in case" = as a precaution.' },
      ],
    },
  ],

  listening: [
    {
      id: 'b1-l1',
      title: 'A phone message about a trip',
      intro: 'You will hear a voicemail about a school trip.',
      transcript:
        'Hi everyone, this is Mr Roberts with details about Friday’s trip to the science museum. The coach will leave from the school car park at eight fifteen sharp, so please be early. Remember to bring a packed lunch, a raincoat and a notebook for the workshop. We expect to return by half past four. If you have any questions, email me before Thursday. Thanks, and see you on Friday.',
      questions: [
        { id: 'b1-l1-q1', text: 'Where are the students going?', options: ['The zoo', 'A science museum', 'An art gallery', 'The theatre'], answer: 1, explanation: '"trip to the science museum".' },
        { id: 'b1-l1-q2', text: 'What time does the coach leave?', options: ['8:00', '8:15', '8:30', '8:45'], answer: 1, explanation: '"at eight fifteen sharp".' },
        { id: 'b1-l1-q3', text: 'Which item should students bring?', options: ['A camera', 'A raincoat', 'A swimsuit', 'Money'], answer: 1, explanation: '"a packed lunch, a raincoat and a notebook".' },
        { id: 'b1-l1-q4', text: 'When should questions be sent?', options: ['By Wednesday', 'Before Thursday', 'On Friday', 'After the trip'], answer: 1, explanation: '"email me before Thursday".' },
      ],
    },
    {
      id: 'b1-l2',
      title: 'A radio advert for a gym',
      intro: 'You will hear an advertisement.',
      transcript:
        'Looking to get fit this year? Join FitZone, the city’s friendliest gym! We’re open from six in the morning until eleven at night, every single day. New members pay no joining fee in January, and your first personal training session is completely free. Bring a friend and you both get ten per cent off. Visit fitzone dot com today!',
      questions: [
        { id: 'b1-l2-q1', text: 'What time does the gym close?', options: ['6 a.m.', '10 p.m.', '11 p.m.', 'Midnight'], answer: 2, explanation: '"until eleven at night".' },
        { id: 'b1-l2-q2', text: 'What is free in January?', options: ['Membership', 'The joining fee is waived', 'Towels', 'Parking'], answer: 1, explanation: '"no joining fee in January".' },
        { id: 'b1-l2-q3', text: 'What do you get for bringing a friend?', options: ['A free month', '10% off', 'A T-shirt', 'A free class'], answer: 1, explanation: '"you both get ten per cent off".' },
        { id: 'b1-l2-q4', text: 'What is also free for new members?', options: ['Parking', 'A water bottle', 'First training session', 'A locker'], answer: 2, explanation: '"first personal training session is completely free".' },
      ],
    },
    {
      id: 'b1-l3',
      title: 'Two friends making plans',
      intro: 'You will hear two friends deciding what to do.',
      transcript:
        'Anna: Do you fancy going to the cinema on Saturday? Ben: I’d love to, but I’m visiting my parents on Saturday. How about Sunday afternoon? Anna: Sunday works. There’s a new comedy on at four. Ben: Perfect. Shall we get something to eat first? Anna: Good idea — let’s meet at the pizza place at two.',
      questions: [
        { id: 'b1-l3-q1', text: 'Why can’t Ben go on Saturday?', options: ['He is working', 'He is visiting his parents', 'He is ill', 'He has no money'], answer: 1, explanation: '"I’m visiting my parents on Saturday".' },
        { id: 'b1-l3-q2', text: 'What kind of film will they see?', options: ['Action', 'Comedy', 'Horror', 'Romance'], answer: 1, explanation: '"a new comedy".' },
        { id: 'b1-l3-q3', text: 'What time is the film?', options: ['Two o’clock', 'Three o’clock', 'Four o’clock', 'Five o’clock'], answer: 2, explanation: '"a new comedy on at four".' },
        { id: 'b1-l3-q4', text: 'Where will they meet?', options: ['The cinema', 'A pizza place', 'Ben’s house', 'The station'], answer: 1, explanation: '"meet at the pizza place at two".' },
      ],
    },
    {
      id: 'b1-l4',
      title: 'A museum guide',
      intro: 'You will hear a guide talking to visitors.',
      transcript:
        'Welcome to the National History Museum. The tour lasts about an hour. We’ll start upstairs with the dinosaur hall, which is always the children’s favourite. Please don’t touch the exhibits, and remember photography without flash is allowed. The gift shop and café are on the ground floor. The tour will finish there at around midday.',
      questions: [
        { id: 'b1-l4-q1', text: 'How long is the tour?', options: ['30 minutes', 'About an hour', 'Two hours', 'All day'], answer: 1, explanation: '"lasts about an hour".' },
        { id: 'b1-l4-q2', text: 'What will they see first?', options: ['Paintings', 'The dinosaur hall', 'The café', 'The garden'], answer: 1, explanation: '"start upstairs with the dinosaur hall".' },
        { id: 'b1-l4-q3', text: 'What is allowed?', options: ['Touching exhibits', 'Photography without flash', 'Food in the halls', 'Running'], answer: 1, explanation: '"photography without flash is allowed".' },
        { id: 'b1-l4-q4', text: 'Where does the tour finish?', options: ['Upstairs', 'In the garden', 'At the gift shop and café', 'At the entrance'], answer: 2, explanation: '"finish there", i.e. ground-floor shop and café.' },
      ],
    },
    {
      id: 'b1-l5',
      title: 'A complaint in a hotel',
      intro: 'You will hear a guest talking to a receptionist.',
      transcript:
        'Excuse me, I’m in room 204, and the heating isn’t working. It’s really cold. Also, I asked for a quiet room, but mine is right next to the lift, which is very noisy. Could you possibly move me to another room? I’d really appreciate it.',
      questions: [
        { id: 'b1-l5-q1', text: 'What is the guest’s room number?', options: ['104', '204', '240', '402'], answer: 1, explanation: '"I’m in room 204".' },
        { id: 'b1-l5-q2', text: 'What is the first problem?', options: ['No hot water', 'The heating isn’t working', 'No towels', 'A broken window'], answer: 1, explanation: '"the heating isn’t working".' },
        { id: 'b1-l5-q3', text: 'Why is the room noisy?', options: ['It’s near a road', 'It’s next to the lift', 'There’s a party', 'The TV is loud'], answer: 1, explanation: '"right next to the lift".' },
        { id: 'b1-l5-q4', text: 'What does the guest want?', options: ['A refund', 'To move rooms', 'Extra blankets', 'A free meal'], answer: 1, explanation: '"move me to another room".' },
      ],
    },
    {
      id: 'b1-l6',
      title: 'A talk about recycling',
      intro: 'You will hear a short talk.',
      transcript:
        'Recycling at home is easier than you might think. The most important rule is to keep things clean — wash out bottles and jars before putting them in the bin. Paper and cardboard should be dry, so don’t mix them with food waste. And remember, not all plastic can be recycled, so always check the label first.',
      questions: [
        { id: 'b1-l6-q1', text: 'What is the most important rule?', options: ['Recycle everything', 'Keep things clean', 'Buy less', 'Use one bin'], answer: 1, explanation: '"keep things clean".' },
        { id: 'b1-l6-q2', text: 'What should you do with bottles?', options: ['Break them', 'Wash them out', 'Throw them away', 'Keep them'], answer: 1, explanation: '"wash out bottles and jars".' },
        { id: 'b1-l6-q3', text: 'How should paper be?', options: ['Wet', 'Dry', 'Folded', 'Coloured'], answer: 1, explanation: '"Paper and cardboard should be dry".' },
        { id: 'b1-l6-q4', text: 'What should you check on plastic?', options: ['The colour', 'The price', 'The label', 'The size'], answer: 2, explanation: '"always check the label first".' },
      ],
    },
    {
      id: 'b1-l7',
      title: 'A job interview',
      intro: 'You will hear part of a job interview.',
      transcript:
        'Interviewer: So, why do you want to work here? Candidate: Well, I’ve always admired your company’s focus on the environment. I studied marketing at university and worked for two years at a small agency, but I’m looking for a bigger challenge. I’m hard-working and I really enjoy working in a team.',
      questions: [
        { id: 'b1-l7-q1', text: 'What does the candidate admire?', options: ['The salary', 'The focus on the environment', 'The office', 'The location'], answer: 1, explanation: '"focus on the environment".' },
        { id: 'b1-l7-q2', text: 'What did the candidate study?', options: ['Science', 'Marketing', 'Law', 'Engineering'], answer: 1, explanation: '"I studied marketing".' },
        { id: 'b1-l7-q3', text: 'How long did they work at the agency?', options: ['One year', 'Two years', 'Five years', 'Six months'], answer: 1, explanation: '"worked for two years".' },
        { id: 'b1-l7-q4', text: 'Why is the candidate leaving?', options: ['Bad pay', 'Wants a bigger challenge', 'Moving city', 'Disliked colleagues'], answer: 1, explanation: '"looking for a bigger challenge".' },
      ],
    },
  ],

  writing: [
    { id: 'b1-w1', part: 'An email', prompt: 'You recently bought a jacket online but it arrived in the wrong colour. Write an email to the shop.\n\n• Explain the problem.\n• Say what you would like them to do.\n• Ask how long it will take.', minWords: 100, maxWords: 120, checklist: ['Appropriate greeting and ending.', 'Clearly explained the problem.', 'Stated what I want.', 'Asked about timing.', 'Polite, semi-formal language.', 'Clear paragraphs.'] },
    { id: 'b1-w2', part: 'A story', prompt: 'Write a story that begins:\n\n"When I opened the door, I couldn’t believe my eyes."', minWords: 100, maxWords: 120, checklist: ['Started with the given sentence.', 'Clear beginning, middle and end.', 'Past tenses used correctly.', 'Some descriptive language.', 'Linking words (then, suddenly).'] },
    { id: 'b1-w3', part: 'An email to a friend', prompt: 'Your friend Alex is coming to study in your town. Write an email.\n\n• Say you are pleased.\n• Recommend a good place to live.\n• Offer to show Alex around.', minWords: 100, maxWords: 120, checklist: ['Friendly greeting and ending.', 'Expressed pleasure.', 'Made a recommendation with a reason.', 'Offered help.', 'Organised into paragraphs.'] },
    { id: 'b1-w4', part: 'An article', prompt: 'You see this notice: "Tell us about the best place to visit in your area. The best articles will be published." Write your article.', minWords: 100, maxWords: 120, checklist: ['Interesting title or opening.', 'Described the place clearly.', 'Gave reasons to visit.', 'Engaging, reader-friendly tone.', 'A clear ending.'] },
    { id: 'b1-w5', part: 'A story', prompt: 'Write a story that begins:\n\n"Maria knew that something was wrong as soon as she woke up."', minWords: 100, maxWords: 120, checklist: ['Started with the given sentence.', 'A clear plot.', 'Past tenses and time linkers.', 'Built some suspense.', 'A satisfying ending.'] },
    { id: 'b1-w6', part: 'An email', prompt: 'An English friend has invited you to spend a weekend at their house. Write a reply.\n\n• Thank your friend and accept.\n• Ask what you should bring.\n• Suggest an activity for the weekend.', minWords: 100, maxWords: 120, checklist: ['Thanked and accepted.', 'Asked a relevant question.', 'Suggested an activity.', 'Friendly tone.', 'Clear structure.'] },
    { id: 'b1-w7', part: 'An article', prompt: 'You see this notice: "How has technology changed the way young people learn? Send us your article." Write your article.', minWords: 100, maxWords: 120, checklist: ['Clear opening that introduces the topic.', 'Gave examples.', 'Expressed an opinion.', 'Linking words used.', 'A clear conclusion.'] },
  ],

  speaking: [
    { id: 'b1-s1', part: 'Interview', instructions: 'Answer with reasons and examples. Try to extend your answers.', secondsPerPrompt: 30, prompts: ['Tell me about the town or city where you live.', 'Do you prefer spending time indoors or outdoors? Why?', 'What did you do last weekend?', 'What would you like to do in the future?'] },
    { id: 'b1-s2', part: 'Describe a photo', instructions: 'Imagine a photograph of a busy café. Describe what you can see and what the people are doing. Speak for about a minute.', secondsPerPrompt: 60, prompts: ['Describe a busy café: the place, the people and what they are doing.'] },
    { id: 'b1-s3', part: 'Interview — work & study', instructions: 'Talk about your studies or job.', secondsPerPrompt: 30, prompts: ['What do you study or do for work?', 'What is the best thing about it?', 'What is difficult about it?', 'What would you like to do in five years?'] },
    { id: 'b1-s4', part: 'Describe a photo', instructions: 'Imagine a photo of people playing sport in a park on a sunny day. Describe it for about a minute.', secondsPerPrompt: 60, prompts: ['Describe people playing sport in a park: the weather, the people and the activities.'] },
    { id: 'b1-s5', part: 'Discussion — technology', instructions: 'Develop your ideas with reasons.', secondsPerPrompt: 40, prompts: ['How often do you use your phone each day?', 'What is good and bad about social media?', 'Could you live without the internet for a week? Why?'] },
    { id: 'b1-s6', part: 'Discussion — travel', instructions: 'Give opinions and examples.', secondsPerPrompt: 40, prompts: ['What is the best way to travel: car, train or plane? Why?', 'Is it better to travel alone or with others?', 'What country would you most like to visit, and why?'] },
    { id: 'b1-s7', part: 'Collaborative task', instructions: 'You are planning a birthday surprise for a friend. Talk through the options and decide.', secondsPerPrompt: 60, prompts: ['Discuss: a party, a meal out, a day trip, a concert. Which would be the best surprise, and why?'] },
  ],
}
