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
        { id: 'a2-r1-q1', text: 'When is the party?', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], answer: 1, explanation: '"come to my birthday party on Saturday".' },
        { id: 'a2-r1-q2', text: 'What time does it start?', options: ['5 p.m.', '6 p.m.', '7 p.m.', '8 p.m.'], answer: 1, explanation: '"It starts at 6 p.m."' },
        { id: 'a2-r1-q3', text: 'What does Lucy ask Sam to bring?', options: ['A present', 'Some music', 'A cake', 'Some pizza'], answer: 1, explanation: '"Can you bring some music?"' },
        { id: 'a2-r1-q4', text: 'Where do they want to dance?', options: ['In the kitchen', 'In the garden', 'At school', 'In the street'], answer: 1, explanation: '"We want to dance in the garden."' },
      ],
    },
    {
      id: 'a2-r2',
      title: 'A note at school',
      intro: 'Read the note from a teacher and answer the questions.',
      passage:
        'Dear students,\n\nTomorrow we are going to the city museum. The bus leaves school at 9 a.m., so please be on time. Bring a packed lunch and wear comfortable shoes. We will be back by 3 p.m.\n\nDon’t forget to bring your notebook to write about the paintings.\n\nMrs Allen',
      questions: [
        { id: 'a2-r2-q1', text: 'Where are the students going?', options: ['The zoo', 'The city museum', 'The park', 'A restaurant'], answer: 1, explanation: '"we are going to the city museum".' },
        { id: 'a2-r2-q2', text: 'What time does the bus leave?', options: ['8 a.m.', '9 a.m.', '10 a.m.', '3 p.m.'], answer: 1, explanation: '"The bus leaves school at 9 a.m."' },
        { id: 'a2-r2-q3', text: 'What should students bring to eat?', options: ['Money', 'A packed lunch', 'Nothing', 'A cake'], answer: 1, explanation: '"Bring a packed lunch".' },
        { id: 'a2-r2-q4', text: 'Why do they need a notebook?', options: ['To draw the bus', 'To write about the paintings', 'For homework', 'To take photos'], answer: 1, explanation: '"to write about the paintings".' },
      ],
    },
    {
      id: 'a2-r3',
      title: 'A text message',
      intro: 'Read the messages between two friends.',
      passage:
        'Maria: Hi Tom! Do you want to play tennis this afternoon?\nTom: Sorry, I can’t. I have to study for my maths test.\nMaria: That’s OK. What about tomorrow morning?\nTom: Great! Let’s meet at the sports centre at ten.\nMaria: Perfect. Don’t forget your racket!',
      questions: [
        { id: 'a2-r3-q1', text: 'What does Maria want to do?', options: ['Study maths', 'Play tennis', 'Go shopping', 'Watch TV'], answer: 1, explanation: '"Do you want to play tennis?"' },
        { id: 'a2-r3-q2', text: 'Why can’t Tom play this afternoon?', options: ['He is tired', 'He has to study', 'He is ill', 'He is busy at work'], answer: 1, explanation: '"I have to study for my maths test."' },
        { id: 'a2-r3-q3', text: 'When will they meet?', options: ['This afternoon', 'Tonight', 'Tomorrow morning', 'Next week'], answer: 2, explanation: '"What about tomorrow morning?" "Great!"' },
        { id: 'a2-r3-q4', text: 'Where will they meet?', options: ['At school', 'At the sports centre', 'At Tom’s house', 'In the park'], answer: 1, explanation: '"Let’s meet at the sports centre".' },
      ],
    },
    {
      id: 'a2-r4',
      title: 'A short story',
      intro: 'Read about Anna’s weekend.',
      passage:
        'Last Sunday, Anna went to the beach with her family. The weather was sunny and warm. They swam in the sea and built a big sandcastle. For lunch, they ate sandwiches and fresh fruit.\n\nIn the afternoon, it started to rain, so they drove home early. Anna was a little sad, but she had a wonderful day.',
      questions: [
        { id: 'a2-r4-q1', text: 'Where did Anna go?', options: ['The mountains', 'The beach', 'The city', 'A farm'], answer: 1, explanation: '"Anna went to the beach".' },
        { id: 'a2-r4-q2', text: 'What was the weather like in the morning?', options: ['Cold', 'Rainy', 'Sunny and warm', 'Windy'], answer: 2, explanation: '"The weather was sunny and warm."' },
        { id: 'a2-r4-q3', text: 'What did they eat for lunch?', options: ['Pizza', 'Sandwiches and fruit', 'Ice cream', 'Fish and chips'], answer: 1, explanation: '"they ate sandwiches and fresh fruit".' },
        { id: 'a2-r4-q4', text: 'Why did they go home early?', options: ['They were tired', 'It started to rain', 'It got dark', 'Anna was ill'], answer: 1, explanation: '"it started to rain, so they drove home early".' },
      ],
    },
    {
      id: 'a2-r5',
      title: 'A poster',
      intro: 'Read the poster about a club.',
      passage:
        'JOIN THE PHOTOGRAPHY CLUB!\n\nDo you love taking photos? Our club meets every Wednesday after school in Room 12. You don’t need an expensive camera — a phone is fine!\n\nMembers go on trips to take pictures of nature and the city. The cost is only £2 a month. Ask Mr Park for more information.',
      questions: [
        { id: 'a2-r5-q1', text: 'When does the club meet?', options: ['Every Monday', 'Every Wednesday', 'Every Friday', 'At weekends'], answer: 1, explanation: '"meets every Wednesday after school".' },
        { id: 'a2-r5-q2', text: 'What do you need to join?', options: ['An expensive camera', 'A phone is fine', 'Nothing at all', 'A computer'], answer: 1, explanation: '"a phone is fine!"' },
        { id: 'a2-r5-q3', text: 'How much does it cost?', options: ['It’s free', '£2 a month', '£12 a year', '£2 a week'], answer: 1, explanation: '"only £2 a month".' },
        { id: 'a2-r5-q4', text: 'Who can give more information?', options: ['Mr Park', 'Mrs Allen', 'The students', 'No one'], answer: 0, explanation: '"Ask Mr Park for more information."' },
      ],
    },
    {
      id: 'a2-r6',
      title: 'A holiday postcard',
      intro: 'Read the postcard and answer.',
      passage:
        'Hi Grandma,\n\nWe are having a great time in Italy! The food is delicious — I eat pasta every day. Yesterday we visited an old castle and took lots of photos.\n\nTomorrow we are going to a small island by boat. I miss you and I will see you next week.\n\nLove,\nDaniel',
      questions: [
        { id: 'a2-r6-q1', text: 'Where is Daniel on holiday?', options: ['Spain', 'Italy', 'France', 'Greece'], answer: 1, explanation: '"a great time in Italy!"' },
        { id: 'a2-r6-q2', text: 'What does Daniel eat every day?', options: ['Pizza', 'Pasta', 'Fish', 'Salad'], answer: 1, explanation: '"I eat pasta every day".' },
        { id: 'a2-r6-q3', text: 'What did they do yesterday?', options: ['Went to the beach', 'Visited a castle', 'Went shopping', 'Took a boat'], answer: 1, explanation: '"Yesterday we visited an old castle".' },
        { id: 'a2-r6-q4', text: 'How will they travel to the island?', options: ['By plane', 'By boat', 'By car', 'By train'], answer: 1, explanation: '"going to a small island by boat".' },
      ],
    },
    {
      id: 'a2-r7',
      title: 'A library sign',
      intro: 'Read the information about the library.',
      passage:
        'CITY LIBRARY — INFORMATION\n\nOpening hours: Monday to Friday, 9 a.m. to 7 p.m. On Saturdays we close at 1 p.m. The library is closed on Sundays.\n\nYou can borrow up to six books for three weeks. Please be quiet inside. Eating and drinking are not allowed, but there is a café next door.',
      questions: [
        { id: 'a2-r7-q1', text: 'What time does the library close on Saturday?', options: ['1 p.m.', '7 p.m.', '9 a.m.', 'It is closed'], answer: 0, explanation: '"On Saturdays we close at 1 p.m."' },
        { id: 'a2-r7-q2', text: 'When is the library closed?', options: ['Monday', 'Saturday', 'Sunday', 'Friday'], answer: 2, explanation: '"closed on Sundays".' },
        { id: 'a2-r7-q3', text: 'How many books can you borrow?', options: ['Three', 'Six', 'Nine', 'Twelve'], answer: 1, explanation: '"borrow up to six books".' },
        { id: 'a2-r7-q4', text: 'What can’t you do in the library?', options: ['Read', 'Borrow books', 'Eat and drink', 'Be quiet'], answer: 2, explanation: '"Eating and drinking are not allowed".' },
      ],
    },
  ],

  useOfEnglish: [
    {
      id: 'a2-u1',
      title: 'Choose the correct word (1)',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'She ____ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 1, explanation: 'Third person singular takes "goes".' },
        { text: 'There ____ some apples on the table.', options: ['is', 'are', 'am', 'be'], answer: 1, explanation: '"apples" is plural → "are".' },
        { text: 'I am good ____ playing football.', options: ['in', 'on', 'at', 'of'], answer: 2, explanation: 'Fixed phrase "good at".' },
        { text: 'We ____ watching a film when you called.', options: ['was', 'were', 'are', 'be'], answer: 1, explanation: 'Past continuous with "we" → "were".' },
        { text: 'This is ____ interesting book.', options: ['a', 'an', 'the', 'some'], answer: 1, explanation: 'Use "an" before a vowel sound.' },
        { text: 'He is taller ____ his brother.', options: ['then', 'that', 'than', 'as'], answer: 2, explanation: 'Comparatives use "than".' },
      ],
    },
    {
      id: 'a2-u2',
      title: 'Choose the correct word (2)',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'My sister ____ get up early on Sundays.', options: ['don’t', 'doesn’t', 'isn’t', 'not'], answer: 1, explanation: 'Negative present simple: "she doesn’t".' },
        { text: 'Look! It ____ outside.', options: ['rain', 'rains', 'is raining', 'rained'], answer: 2, explanation: '"Look!" signals present continuous.' },
        { text: 'There aren’t ____ eggs in the fridge.', options: ['some', 'any', 'a', 'much'], answer: 1, explanation: 'Use "any" in negatives.' },
        { text: 'I usually go to work ____ bus.', options: ['in', 'on', 'by', 'with'], answer: 2, explanation: 'Transport: "by bus".' },
        { text: 'Whose pen is this? It’s ____.', options: ['my', 'mine', 'me', 'I'], answer: 1, explanation: 'Possessive pronoun "mine".' },
        { text: 'They have lived here ____ ten years.', options: ['since', 'for', 'ago', 'from'], answer: 1, explanation: '"for" + a period of time.' },
      ],
    },
    {
      id: 'a2-u3',
      title: 'Everyday vocabulary',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'I need to ____ money from the bank.', options: ['borrow', 'lend', 'take out', 'pay'], answer: 2, explanation: '"take out money" = withdraw.' },
        { text: 'Can you ____ on the light, please?', options: ['turn', 'put', 'make', 'do'], answer: 0, explanation: '"turn on the light".' },
        { text: 'We had a ____ time at the party.', options: ['great', 'greatly', 'greater', 'greatest'], answer: 0, explanation: 'Adjective before a noun: "great time".' },
        { text: 'She is ____ tired to walk home.', options: ['very', 'too', 'so', 'much'], answer: 1, explanation: '"too tired to" = excessively.' },
        { text: 'Let’s meet ____ Friday afternoon.', options: ['in', 'at', 'on', 'by'], answer: 2, explanation: 'Days take "on".' },
        { text: 'How ____ sugar do you want?', options: ['many', 'much', 'lot', 'few'], answer: 1, explanation: '"sugar" is uncountable → "much".' },
      ],
    },
    {
      id: 'a2-u4',
      title: 'Grammar in context',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'If you heat ice, it ____.', options: ['melt', 'melts', 'melted', 'will melt'], answer: 1, explanation: 'Zero conditional: present simple.' },
        { text: 'I’ve never ____ to Japan.', options: ['be', 'been', 'was', 'going'], answer: 1, explanation: 'Present perfect: "have been".' },
        { text: 'These shoes are ____ than mine.', options: ['cheap', 'cheaper', 'cheapest', 'more cheap'], answer: 1, explanation: 'Comparative of short adjective.' },
        { text: 'Tom is the ____ student in the class.', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 2, explanation: 'Superlative: "the tallest".' },
        { text: 'Would you like ____ tea?', options: ['some', 'any', 'a', 'many'], answer: 0, explanation: 'Offers use "some".' },
        { text: 'He can’t come ____ he is busy.', options: ['so', 'because', 'but', 'or'], answer: 1, explanation: '"because" gives a reason.' },
      ],
    },
    {
      id: 'a2-u5',
      title: 'Prepositions and phrases',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'The cat is ____ the table.', options: ['under', 'in', 'at', 'of'], answer: 0, explanation: '"under the table".' },
        { text: 'I’m interested ____ history.', options: ['on', 'in', 'at', 'for'], answer: 1, explanation: '"interested in".' },
        { text: 'We arrived ____ the airport late.', options: ['to', 'in', 'at', 'on'], answer: 2, explanation: '"arrive at" a place.' },
        { text: 'She’s afraid ____ spiders.', options: ['of', 'from', 'about', 'with'], answer: 0, explanation: '"afraid of".' },
        { text: 'Thank you ____ your help.', options: ['of', 'by', 'for', 'to'], answer: 2, explanation: '"thank you for".' },
        { text: 'The shop is ____ the bank and the café.', options: ['among', 'between', 'next', 'beside'], answer: 1, explanation: '"between" two things.' },
      ],
    },
    {
      id: 'a2-u6',
      title: 'Verbs and tenses',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'Yesterday I ____ a new phone.', options: ['buy', 'buyed', 'bought', 'buying'], answer: 2, explanation: 'Irregular past: "bought".' },
        { text: 'We ____ go to the cinema tonight.', options: ['are', 'will', 'going', 'do'], answer: 1, explanation: 'Future: "will go".' },
        { text: 'She enjoys ____ books.', options: ['read', 'reads', 'reading', 'to read'], answer: 2, explanation: '"enjoy" + -ing.' },
        { text: 'They want ____ a new car.', options: ['buy', 'buying', 'to buy', 'bought'], answer: 2, explanation: '"want to" + infinitive.' },
        { text: 'I haven’t finished ____.', options: ['already', 'yet', 'ever', 'still'], answer: 1, explanation: 'Negatives use "yet".' },
        { text: 'He was sleeping ____ I arrived.', options: ['while', 'when', 'during', 'as soon'], answer: 1, explanation: '"when" + past simple action.' },
      ],
    },
    {
      id: 'a2-u7',
      title: 'Word building & connectors',
      instructions: 'Choose the word that best completes each sentence.',
      items: [
        { text: 'My grandfather is very ____.', options: ['friend', 'friendly', 'friends', 'friendship'], answer: 1, explanation: 'Adjective "friendly".' },
        { text: 'It was a ____ day.', options: ['rain', 'rainy', 'raining', 'rains'], answer: 1, explanation: 'Adjective "rainy".' },
        { text: 'I like tea ____ I prefer coffee.', options: ['but', 'so', 'because', 'and'], answer: 0, explanation: 'Contrast: "but".' },
        { text: 'It was cold, ____ I wore a coat.', options: ['but', 'so', 'or', 'because'], answer: 1, explanation: 'Result: "so".' },
        { text: 'She sings ____.', options: ['beautiful', 'beauty', 'beautifully', 'beautify'], answer: 2, explanation: 'Adverb "beautifully".' },
        { text: 'First we ate, ____ we watched a film.', options: ['then', 'before', 'while', 'during'], answer: 0, explanation: 'Sequence: "then".' },
      ],
    },
  ],

  listening: [
    {
      id: 'a2-l1',
      title: 'At the train station',
      intro: 'You will hear an announcement at a train station.',
      transcript:
        'Good morning. The train to London leaves from platform four at half past ten. Please remember to keep your bags with you at all times. The cafe on platform two is now open and sells hot drinks and sandwiches. Thank you and have a safe journey.',
      questions: [
        { id: 'a2-l1-q1', text: 'Which platform is the London train?', options: ['Platform two', 'Platform three', 'Platform four', 'Platform ten'], answer: 2, explanation: '"leaves from platform four".' },
        { id: 'a2-l1-q2', text: 'What time does the train leave?', options: ['10:00', '10:15', '10:30', '10:45'], answer: 2, explanation: '"half past ten" = 10:30.' },
        { id: 'a2-l1-q3', text: 'What can you buy at the cafe?', options: ['Books', 'Hot drinks and sandwiches', 'Tickets', 'Newspapers'], answer: 1, explanation: '"hot drinks and sandwiches".' },
      ],
    },
    {
      id: 'a2-l2',
      title: 'A phone call to a restaurant',
      intro: 'You will hear a man booking a table.',
      transcript:
        'Hello, I’d like to book a table for four people for Saturday evening, at about eight o’clock. My name is David Clark. Oh, and one person in our group can’t eat nuts, so please be careful with that. Thank you very much.',
      questions: [
        { id: 'a2-l2-q1', text: 'How many people is the table for?', options: ['Two', 'Three', 'Four', 'Eight'], answer: 2, explanation: '"a table for four people".' },
        { id: 'a2-l2-q2', text: 'What day does he want?', options: ['Friday', 'Saturday', 'Sunday', 'Monday'], answer: 1, explanation: '"for Saturday evening".' },
        { id: 'a2-l2-q3', text: 'What food problem does he mention?', options: ['No fish', 'No nuts', 'No milk', 'No bread'], answer: 1, explanation: '"can’t eat nuts".' },
      ],
    },
    {
      id: 'a2-l3',
      title: 'Weather forecast',
      intro: 'You will hear a short weather report.',
      transcript:
        'And now the weather. This morning it will be cloudy and cool, with a little rain in the afternoon. Take an umbrella if you go out. Tomorrow looks much better — sunny skies and warmer temperatures, perfect for the beach.',
      questions: [
        { id: 'a2-l3-q1', text: 'What is the weather like this morning?', options: ['Sunny', 'Cloudy and cool', 'Hot', 'Windy'], answer: 1, explanation: '"cloudy and cool".' },
        { id: 'a2-l3-q2', text: 'What should you take if you go out?', options: ['Sunglasses', 'An umbrella', 'A hat', 'A coat'], answer: 1, explanation: '"Take an umbrella".' },
        { id: 'a2-l3-q3', text: 'What will tomorrow be like?', options: ['Rainy', 'Cold', 'Sunny and warmer', 'Cloudy'], answer: 2, explanation: '"sunny skies and warmer".' },
      ],
    },
    {
      id: 'a2-l4',
      title: 'A shopping conversation',
      intro: 'You will hear a customer in a clothes shop.',
      transcript:
        'Excuse me, do you have this T-shirt in blue? I have it here in red, but I’d prefer blue. Yes? Great. And do you have a medium size? Perfect. How much is it? Twelve pounds — that’s fine, I’ll take it.',
      questions: [
        { id: 'a2-l4-q1', text: 'What colour does the customer want?', options: ['Red', 'Blue', 'Green', 'Black'], answer: 1, explanation: '"I’d prefer blue".' },
        { id: 'a2-l4-q2', text: 'What size does she ask for?', options: ['Small', 'Medium', 'Large', 'Extra large'], answer: 1, explanation: '"a medium size".' },
        { id: 'a2-l4-q3', text: 'How much is the T-shirt?', options: ['£10', '£12', '£20', '£2'], answer: 1, explanation: '"Twelve pounds".' },
      ],
    },
    {
      id: 'a2-l5',
      title: 'A message about a party',
      intro: 'You will hear a voicemail from a friend.',
      transcript:
        'Hi, it’s Emma. Just calling about my party on Friday. It’s now at my brother’s house, not mine, because we have more space there. It starts at seven. Can you bring some drinks? See you there!',
      questions: [
        { id: 'a2-l5-q1', text: 'When is the party?', options: ['Thursday', 'Friday', 'Saturday', 'Sunday'], answer: 1, explanation: '"my party on Friday".' },
        { id: 'a2-l5-q2', text: 'Where is the party now?', options: ['At Emma’s house', 'At her brother’s house', 'At school', 'In a café'], answer: 1, explanation: '"at my brother’s house".' },
        { id: 'a2-l5-q3', text: 'What does Emma ask for?', options: ['Music', 'Food', 'Drinks', 'A present'], answer: 2, explanation: '"bring some drinks".' },
      ],
    },
    {
      id: 'a2-l6',
      title: 'Directions',
      intro: 'You will hear someone giving directions.',
      transcript:
        'Sure, I can help. To get to the post office, go straight on for two minutes, then turn left at the bank. The post office is on your right, next to the supermarket. It’s about a five-minute walk.',
      questions: [
        { id: 'a2-l6-q1', text: 'Where do you turn left?', options: ['At the bank', 'At the supermarket', 'At the post office', 'At the station'], answer: 0, explanation: '"turn left at the bank".' },
        { id: 'a2-l6-q2', text: 'What is next to the post office?', options: ['The bank', 'The supermarket', 'A café', 'A school'], answer: 1, explanation: '"next to the supermarket".' },
        { id: 'a2-l6-q3', text: 'How long is the walk?', options: ['Two minutes', 'Five minutes', 'Ten minutes', 'Fifteen minutes'], answer: 1, explanation: '"about a five-minute walk".' },
      ],
    },
    {
      id: 'a2-l7',
      title: 'A school announcement',
      intro: 'You will hear an announcement at a school.',
      transcript:
        'Attention please. Today’s football match after school is cancelled because of the rain. Instead, there will be a film in the main hall at four o’clock. Tickets are free. Please tell your friends. Thank you.',
      questions: [
        { id: 'a2-l7-q1', text: 'Why is the football match cancelled?', options: ['No players', 'The rain', 'No teacher', 'It’s a holiday'], answer: 1, explanation: '"because of the rain".' },
        { id: 'a2-l7-q2', text: 'What is happening instead?', options: ['A concert', 'A film', 'A test', 'A party'], answer: 1, explanation: '"there will be a film".' },
        { id: 'a2-l7-q3', text: 'How much are the tickets?', options: ['£4', '£1', 'Free', '£10'], answer: 2, explanation: '"Tickets are free".' },
      ],
    },
  ],

  writing: [
    { id: 'a2-w1', part: 'A short message', prompt: 'Your English friend Alex wants to visit you next weekend. Write an email to Alex.\n\n• Say you are happy Alex is coming.\n• Tell Alex what time to arrive.\n• Suggest one thing you can do together.', minWords: 25, maxWords: 40, checklist: ['I greeted my friend.', 'I said I am happy about the visit.', 'I gave a clear arrival time.', 'I suggested one activity.', 'I finished with a closing.'] },
    { id: 'a2-w2', part: 'A note', prompt: 'You borrowed a book from your friend Sam. Write a note to Sam.\n\n• Thank Sam for the book.\n• Say what you thought of it.\n• Ask to borrow another one.', minWords: 25, maxWords: 40, checklist: ['I thanked Sam.', 'I gave my opinion of the book.', 'I asked to borrow another book.', 'I used friendly language.'] },
    { id: 'a2-w3', part: 'An invitation', prompt: 'You want to invite your friend Jo to the cinema. Write a message.\n\n• Invite Jo to the cinema.\n• Say which film and when.\n• Ask Jo to reply.', minWords: 25, maxWords: 40, checklist: ['I invited Jo clearly.', 'I named the film and time.', 'I asked for a reply.', 'I used a greeting and closing.'] },
    { id: 'a2-w4', part: 'An apology', prompt: 'You can’t come to your friend Pat’s birthday party. Write a message to Pat.\n\n• Say you can’t come.\n• Explain why.\n• Say you will see Pat soon.', minWords: 25, maxWords: 40, checklist: ['I said I can’t come.', 'I gave a reason.', 'I said I would see Pat soon.', 'I was polite.'] },
    { id: 'a2-w5', part: 'A request', prompt: 'You need help with your English homework. Write a message to your classmate Sam.\n\n• Ask for help.\n• Say what the problem is.\n• Suggest when to meet.', minWords: 25, maxWords: 40, checklist: ['I asked for help politely.', 'I explained the problem.', 'I suggested a time to meet.', 'I closed the message.'] },
    { id: 'a2-w6', part: 'A thank-you message', prompt: 'Your aunt sent you a birthday present. Write a message to her.\n\n• Thank her for the present.\n• Say why you like it.\n• Invite her to visit.', minWords: 25, maxWords: 40, checklist: ['I thanked my aunt.', 'I said why I like the present.', 'I invited her to visit.', 'I used a warm tone.'] },
    { id: 'a2-w7', part: 'A short story', prompt: 'Write about a day you remember well.\n\n• Say where you were.\n• Say what you did.\n• Say how you felt.', minWords: 35, maxWords: 50, checklist: ['I said where I was.', 'I described what I did.', 'I said how I felt.', 'I used past tenses.'] },
  ],

  speaking: [
    { id: 'a2-s1', part: 'About you', instructions: 'Answer in full sentences with a reason or example when you can.', secondsPerPrompt: 20, prompts: ['What is your name and where are you from?', 'What do you usually do at the weekend?', 'What is your favourite food, and why?', 'Tell me about your best friend.'] },
    { id: 'a2-s2', part: 'Daily routine', instructions: 'Talk about your normal day. Use present simple tense.', secondsPerPrompt: 20, prompts: ['What time do you get up?', 'How do you go to school or work?', 'What do you do in the evening?', 'What is your favourite day of the week, and why?'] },
    { id: 'a2-s3', part: 'Your home', instructions: 'Describe where you live.', secondsPerPrompt: 25, prompts: ['Do you live in a house or a flat?', 'Which room do you like best, and why?', 'What can you see from your window?', 'What would you like to change about your home?'] },
    { id: 'a2-s4', part: 'Free time', instructions: 'Talk about your hobbies and interests.', secondsPerPrompt: 25, prompts: ['What do you like doing in your free time?', 'Do you prefer sport or music? Why?', 'What did you do last weekend?', 'What would you like to learn to do?'] },
    { id: 'a2-s5', part: 'Food and drink', instructions: 'Talk about food you like and eat.', secondsPerPrompt: 25, prompts: ['What do you usually have for breakfast?', 'What is a typical meal in your country?', 'Do you like cooking? Why or why not?', 'What is your favourite restaurant?'] },
    { id: 'a2-s6', part: 'Holidays', instructions: 'Talk about holidays and travel.', secondsPerPrompt: 25, prompts: ['Where do you like to go on holiday?', 'Do you prefer the beach or the mountains? Why?', 'Tell me about a holiday you remember.', 'Where would you like to travel next?'] },
    { id: 'a2-s7', part: 'Describe a photo', instructions: 'Imagine a photo of a family having a picnic in a park. Describe what you can see.', secondsPerPrompt: 40, prompts: ['Describe a family picnic in a park: the place, the people and what they are doing.'] },
  ],
}
