import type { Question } from '../models/question';

export const TOTAL_DAYS = 24;

export const QUESTIONS: readonly Question[] = [
  {
    day: 1,
    type: 'mc',
    question: 'Welche Pflanze küsst man sich traditionell unter?',
    options: ['Tanne', 'Mistelzweig', 'Stechpalme', 'Efeu'],
    correctIndex: 1,
    hint: 'Sie hängt oft als kleine Kugel mit roten Beeren in der Tür.',
    reward: { emoji: '🎀', text: 'Ein roter Schleifenstern für deine Tür!' },
  },
  {
    day: 2,
    type: 'mc',
    question: 'Wie viele Kerzen stehen auf einem klassischen Adventskranz?',
    options: ['Drei', 'Vier', 'Fünf', 'Sechs'],
    correctIndex: 1,
    hint: 'Es ist eine Kerze für jeden Adventssonntag.',
    reward: { emoji: '🕯️', text: 'Eine Kerze, die nach Vanille duftet.' },
  },
  {
    day: 3,
    type: 'mc',
    question: 'Wer zieht traditionell den Schlitten des Weihnachtsmanns?',
    options: ['Pferde', 'Rentiere', 'Hunde', 'Elche'],
    correctIndex: 1,
    hint: 'Die Tiere tragen ein stattliches Geweih.',
    reward: { emoji: '🦌', text: 'Ein kleiner Rentier-Anhänger für deinen Rucksack.' },
  },
  {
    day: 4,
    type: 'mc',
    question: 'Welcher Tag wird am 6. Dezember gefeiert?',
    options: ['Heiligabend', 'Nikolaus', 'Silvester', 'Erster Advent'],
    correctIndex: 1,
    hint: 'An diesem Tag landen Süßigkeiten in geputzten Stiefeln.',
    reward: { emoji: '🍫', text: 'Ein Schokonikolaus für dich!' },
  },
  {
    day: 5,
    type: 'mc',
    question: 'Was stellt man am Abend vor Nikolaus traditionell vor die Tür?',
    options: ['Einen Stiefel', 'Einen Kürbis', 'Eine Gießkanne', 'Einen Koffer'],
    correctIndex: 0,
    hint: 'Man zieht ihn an die Füße.',
    reward: { emoji: '🥾', text: 'Ein funkelnder Stiefel-Anhänger.' },
  },
  {
    day: 6,
    type: 'mc',
    question: 'In welchem Monat feiern wir Weihnachten?',
    options: ['November', 'Dezember', 'Januar', 'Oktober'],
    correctIndex: 1,
    hint: 'Es ist der letzte Monat des Kalenderjahres.',
    reward: { emoji: '📅', text: 'Ein Adventskalender im Mini-Format.' },
  },
  {
    day: 7,
    type: 'mc',
    question: 'Wie heißt der Abend vor dem 25. Dezember?',
    options: ['Heiligabend', 'Ostersonntag', 'Silvesterabend', 'Karnevalsabend'],
    correctIndex: 0,
    hint: 'An ihm leuchten oft die Kerzen am Baum.',
    reward: { emoji: '✨', text: 'Ein Stern, der warm glitzert.' },
  },
  {
    day: 8,
    type: 'mc',
    question: 'Welcher Baum wird traditionell als Weihnachtsbaum geschmückt?',
    options: ['Birke', 'Tanne', 'Palme', 'Kastanie'],
    correctIndex: 1,
    hint: 'Er ist immergrün und hat Nadeln.',
    reward: { emoji: '🌲', text: 'Ein duftender Tannenzweig für dein Zimmer.' },
  },
  {
    day: 9,
    type: 'mc',
    question: 'Was backt man in der Adventszeit besonders gern?',
    options: ['Plätzchen', 'Pommes', 'Pancakes', 'Popcorn'],
    correctIndex: 0,
    hint: 'Sie sind klein, süß und oft mit Zuckerguss verziert.',
    reward: { emoji: '🍪', text: 'Ein Sternen-Plätzchen, noch ofenwarm.' },
  },
  {
    day: 10,
    type: 'mc',
    question: 'Wie viele Tage hat der Dezember?',
    options: ['28', '30', '31', '32'],
    correctIndex: 2,
    hint: 'Silvester ist am 31. Dezember – also der letzte Tag.',
    reward: { emoji: '🎈', text: 'Ein kleiner Countdown-Ballon.' },
  },
  {
    day: 11,
    type: 'mc',
    question: 'Was trägt der Weihnachtsmann traditionell auf dem Kopf?',
    options: ['Eine Krone', 'Eine rote Mütze', 'Einen Helm', 'Eine Badehose'],
    correctIndex: 1,
    hint: 'Sie hat einen weißen Bommel.',
    reward: { emoji: '🧢', text: 'Eine Mini-Mütze für deinen Stift.' },
  },
  {
    day: 12,
    type: 'mc',
    question: 'Welches Gewürz gehört typisch in Lebkuchen?',
    options: ['Zimt', 'Pfeffer', 'Curry', 'Senf'],
    correctIndex: 0,
    hint: 'Es duftet süß und warm.',
    reward: { emoji: '🍯', text: 'Ein Töpfchen Honig für deinen Tee.' },
  },
  {
    day: 13,
    type: 'mc',
    question: 'Womit schmückt man den Weihnachtsbaum?',
    options: ['Kugeln', 'Steine', 'Muscheln', 'Autoreifen'],
    correctIndex: 0,
    hint: 'Sie sind rund und glänzen im Kerzenlicht.',
    reward: { emoji: '🔮', text: 'Eine kleine Glaskugel, die das Licht einfängt.' },
  },
  {
    day: 14,
    type: 'mc',
    question: 'Welcher Heilige ist bekannt dafür, Geschenke zu bringen?',
    options: ['Sankt Martin', 'Nikolaus', 'Sankt Peter', 'Franziskus'],
    correctIndex: 1,
    hint: 'Sein Fest ist am 6. Dezember.',
    reward: { emoji: '🎁', text: 'Ein winziges Geschenk mit goldenem Band.' },
  },
  {
    day: 15,
    type: 'mc',
    question: 'Wie nennt man einen Kalender mit 24 Türchen?',
    options: ['Adventskalender', 'Wandkalender', 'Terminplaner', 'Notizbuch'],
    correctIndex: 0,
    hint: 'Er begleitet uns durch die Adventszeit.',
    reward: { emoji: '🚪', text: 'Ein goldenes Türchen zum Aufkleben.' },
  },
  {
    day: 16,
    type: 'mc',
    question: 'Was besteht aus Schnee und hat eine Karotte als Nase?',
    options: ['Ein Schneemann', 'Ein Igel', 'Ein Pinguin', 'Ein Eisbär'],
    correctIndex: 0,
    hint: 'Er trägt einen Schal und manchmal einen Zylinder.',
    reward: { emoji: '⛄', text: 'Ein Schneemann aus Zucker für deinen Kakao.' },
  },
  {
    day: 17,
    type: 'mc',
    question: 'Wie heißt der Kranz mit vier Kerzen?',
    options: ['Geburtstagskranz', 'Adventskranz', 'Blumenkranz', 'Lorbeerkranz'],
    correctIndex: 1,
    hint: 'Jede Woche leuchtet eine Kerze mehr.',
    reward: { emoji: '🌿', text: 'Eine Tannengirlande für dein Zimmer.' },
  },
  {
    day: 18,
    type: 'mc',
    question: 'Welcher Stern führte die Heiligen Drei Könige?',
    options: ['Der Abendstern', 'Der Stern von Bethlehem', 'Der Mond', 'Die Sonne'],
    correctIndex: 1,
    hint: 'Er steht über dem Stall in der Weihnachtsgeschichte.',
    reward: { emoji: '⭐', text: 'Ein funkelnder Papierstern für dein Fenster.' },
  },
  {
    day: 19,
    type: 'mc',
    question: 'Was ruft man sich an Weihnachten zu?',
    options: ['Frohe Weihnachten', 'Guten Morgen', 'Schönen Urlaub', 'Gute Reise'],
    correctIndex: 0,
    hint: 'Es beginnt mit dem Wort „Frohe“.',
    reward: { emoji: '💌', text: 'Ein Weihnachtsgruß zum Verschenken.' },
  },
  {
    day: 20,
    type: 'mc',
    question: 'Was bringt der Weihnachtsmann in seinem großen Sack?',
    options: ['Geschenke', 'Zwiebeln', 'Sand', 'Regenschirme'],
    correctIndex: 0,
    hint: 'Man packt sie in buntes Papier.',
    reward: { emoji: '🎒', text: 'Ein bunter Geschenkebeutel voller Überraschungen.' },
  },
  {
    day: 21,
    type: 'mc',
    question: 'Was hängt man in der Adventszeit oft an die Fenster?',
    options: ['Lichterketten', 'Handtücher', 'Schlüssel', 'Töpfe'],
    correctIndex: 0,
    hint: 'Sie leuchten in warmen Farben.',
    reward: { emoji: '🧵', text: 'Eine Mini-Lichterkette für dein Regal.' },
  },
  {
    day: 22,
    type: 'mc',
    question: 'Welche Farbe hat der klassische Weihnachtsmann-Anzug?',
    options: ['Blau', 'Rot', 'Gelb', 'Grün'],
    correctIndex: 1,
    hint: 'Sie erinnert an reife Beeren.',
    reward: { emoji: '🧦', text: 'Rote Weihnachtssocken, warm und kuschelig.' },
  },
  {
    day: 23,
    type: 'mc',
    question: 'Was öffnet man am 24. Dezember oft als Letztes?',
    options: ['Türchen 24', 'Die Haustür', 'Den Kühlschrank', 'Das Fenster'],
    correctIndex: 0,
    hint: 'Es ist das größte Türchen im Kalender.',
    reward: { emoji: '🎉', text: 'Ein Konfetti-Stern, der golden sprüht.' },
  },
  {
    day: 24,
    type: 'mc',
    question: 'Welches Fest feiern wir am 25. Dezember?',
    options: ['Weihnachten', 'Halloween', 'Ostern', 'Erntedank'],
    correctIndex: 0,
    hint: 'Es ist das Fest der Geburt Jesu.',
    reward: { emoji: '🎄', text: 'Ein kleiner geschmückter Baum für dich!' },
  },
];

export function validateQuestions(questions: readonly Question[]): void {
  if (questions.length !== TOTAL_DAYS) {
    throw new Error(`Expected ${TOTAL_DAYS} questions, received ${questions.length}.`);
  }

  const seenDays = new Set<number>();

  for (const question of questions) {
    if (!Number.isInteger(question.day) || question.day < 1 || question.day > TOTAL_DAYS) {
      throw new Error(`Question day must be an integer between 1 and ${TOTAL_DAYS}.`);
    }

    if (seenDays.has(question.day)) {
      throw new Error(`Duplicate question for day ${question.day}.`);
    }

    seenDays.add(question.day);

    if (!question.hint.trim()) {
      throw new Error(`Question for day ${question.day} needs a hint.`);
    }

    if (!question.reward.emoji.trim() || !question.reward.text.trim()) {
      throw new Error(`Question for day ${question.day} needs a complete reward.`);
    }

    if (question.type === 'mc') {
      if (question.options.length < 2) {
        throw new Error(`Question for day ${question.day} needs at least two options.`);
      }

      if (
        !Number.isInteger(question.correctIndex) ||
        question.correctIndex < 0 ||
        question.correctIndex >= question.options.length
      ) {
        throw new Error(`Question for day ${question.day} has an invalid correct index.`);
      }
    }

    if (question.type === 'text' && question.acceptedAnswers.length === 0) {
      throw new Error(`Question for day ${question.day} needs accepted answers.`);
    }

    if (question.type === 'speedclick') {
      if (question.sequenceLength < 1 || question.targetWindowMs < 1) {
        throw new Error(`Question for day ${question.day} has invalid speedclick settings.`);
      }
    }
  }
}

validateQuestions(QUESTIONS);

const questionsByDay = new Map<number, Question>(QUESTIONS.map((question) => [question.day, question]));

export function getQuestion(day: number): Question | undefined {
  return questionsByDay.get(day);
}
