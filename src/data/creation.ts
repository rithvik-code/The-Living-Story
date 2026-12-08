/**
 * The Creation narrative.
 *
 * Scripture: Douay–Rheims (Challoner), public domain.
 * Commentary: written for this project, kept separate from the sacred text.
 * Catechism references are summaries, not verbatim quotations.
 */

export interface Verse {
  ref: string
  text: string
}

export interface CatechismNote {
  ref: string
  summary: string
}

export interface Palettes {
  skyTop: string
  skyBottom: string
  fog: string
  ground: string
  groundFar: string
  accent: string
}

export interface CreationDay {
  /** 0 is the opening; 1–7 are the days. */
  index: number
  numeral: string
  eyebrow: string
  title: string
  short: string
  verseRef: string
  quote: string
  quoteRef: string
  verses: Verse[]
  commentary: string[]
  interpretation: string
  catechism: CatechismNote[]
  palette: Palettes
}

export const TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary and visualisation notes belong to this project.'

export const CREATION_DAYS: CreationDay[] = [
  {
    index: 0,
    numeral: '0',
    eyebrow: 'Before the days',
    title: 'IN THE BEGINNING',
    short: 'BEGINNING',
    verseRef: 'Genesis 1:1–2',
    quote: 'In the beginning God created heaven, and earth.',
    quoteRef: 'Genesis 1:1',
    verses: [
      { ref: 'Genesis 1:1', text: 'In the beginning God created heaven, and earth.' },
      {
        ref: 'Genesis 1:2',
        text: 'And the earth was void and empty, and darkness was upon the face of the deep; and the spirit of God moved over the waters.',
      },
    ],
    commentary: [
      'Before the first day there is no time to measure and no shape to see. The sacred text opens with God, not with the world. Everything that follows depends on this first sentence.',
      'The darkness is not evil and the deep is not a rival power. The Hebrew word for the deep carries no threat here; it is the raw, waiting creation. The Spirit of God hovers over it like a bird over a nest.',
    ],
    interpretation:
      'The cosmic void you see is an artistic setting for a theological sentence. Genesis does not describe the appearance of the universe; it names its origin and its Lord.',
    catechism: [
      { ref: 'CCC 290–291', summary: 'Creation is the work of the whole Trinity: the Father, through the Son, in the Holy Spirit.' },
      { ref: 'CCC 293', summary: 'God created the world for his glory and for the sake of the communion of creatures with him.' },
    ],
    palette: {
      skyTop: '#010104',
      skyBottom: '#07060d',
      fog: '#05050b',
      ground: '#080710',
      groundFar: '#0b0916',
      accent: '#e3c98f',
    },
  },
  {
    index: 1,
    numeral: 'I',
    eyebrow: 'The first day',
    title: 'LET THERE BE LIGHT',
    short: 'LIGHT',
    verseRef: 'Genesis 1:1–5',
    quote: 'And God said: Be light made. And light was made.',
    quoteRef: 'Genesis 1:3',
    verses: [
      { ref: 'Genesis 1:3', text: 'And God said: Be light made. And light was made.' },
      { ref: 'Genesis 1:4', text: 'And God saw the light that it was good; and he divided the light from the darkness.' },
      { ref: 'Genesis 1:5', text: 'And he called the light Day, and the darkness Night; and there was evening and morning one day.' },
    ],
    commentary: [
      'Light is the first creature. It comes by a word, not by a struggle. The ancient world feared the night; Genesis presents light as a gift that is simply given, and called good.',
      'This light is not yet the sun. The sun, moon and stars appear on the fourth day. The text sets the whole created order in place before it fills the sky, so that nothing in creation can be mistaken for God.',
    ],
    interpretation:
      'The luminous field in this scene is an artistic interpretation of Genesis 1:3–5. It is not a reconstruction of what the first day looked like.',
    catechism: [
      { ref: 'CCC 293', summary: 'God created the world for his glory: the world exists so that his goodness may be shown and shared.' },
      { ref: 'CCC 299', summary: 'Because God creates through wisdom, creation is ordered. It moves from beginning toward a completion.' },
    ],
    palette: {
      skyTop: '#020208',
      skyBottom: '#0a0813',
      fog: '#07070f',
      ground: '#0b0a12',
      groundFar: '#1a1520',
      accent: '#ffe6b8',
    },
  },
  {
    index: 2,
    numeral: 'II',
    eyebrow: 'The second day',
    title: 'THE WATERS DIVIDED',
    short: 'SKY',
    verseRef: 'Genesis 1:6–8',
    quote: 'And God called the firmament, Heaven.',
    quoteRef: 'Genesis 1:8',
    verses: [
      { ref: 'Genesis 1:6', text: 'And God said: Let there be a firmament made amidst the waters: and let it divide the waters from the waters.' },
      {
        ref: 'Genesis 1:7',
        text: 'And God made a firmament, and divided the waters that were under the firmament, from those that were above the firmament, and it was so.',
      },
      { ref: 'Genesis 1:8', text: 'And God called the firmament, Heaven; and the evening and morning were the second day.' },
    ],
    commentary: [
      'The sky is made a room. Waters above and waters below are separated, and the space between them is given a name. Order is not taken for granted here; it is given.',
      'The image belongs to the world of the first hearers, for whom the sky looked like a vast vault over the sea. The Church does not ask us to read this as a map of the atmosphere. She asks us to read it as the truth that God alone orders what he has made.',
    ],
    interpretation:
      'The vault of this scene is a poetic space. It shows the separation of sky and sea as an artistic image, not as a physical description of the ancient cosmos.',
    catechism: [
      { ref: 'CCC 299', summary: 'Creation is ordered and good; its harmony is a gift of the Creator.' },
      { ref: 'CCC 302', summary: 'Creation was made "in a state of journeying" and is guided by God toward its final perfection.' },
    ],
    palette: {
      skyTop: '#07182c',
      skyBottom: '#1d4a63',
      fog: '#12303f',
      ground: '#06131c',
      groundFar: '#0c2433',
      accent: '#bfe6ef',
    },
  },
  {
    index: 3,
    numeral: 'III',
    eyebrow: 'The third day',
    title: 'LET THE DRY LAND APPEAR',
    short: 'LAND',
    verseRef: 'Genesis 1:9–13',
    quote: 'And the earth brought forth the green herb, and such as yieldeth seed according to its kind.',
    quoteRef: 'Genesis 1:12',
    verses: [
      { ref: 'Genesis 1:9', text: 'God also said: Let the waters that are under the heaven, be gathered together into one place: and let the dry land appear. And it was so done.' },
      { ref: 'Genesis 1:10', text: 'And God called the dry land, Earth; and the gathering together of the waters, he called Seas. And God saw that it was good.' },
      {
        ref: 'Genesis 1:12',
        text: 'And the earth brought forth the green herb, and such as yieldeth seed according to its kind, and the tree that beareth fruit having seed each one according to its kind. And God saw that it was good.',
      },
    ],
    commentary: [
      'The earth is told to bring forth. God gives his creatures a real fruitfulness; they are not puppets. This is the beginning of a world that will feed, shelter and delight the living things that come after.',
      'Land, sea and seed are named and called good. The goodness is not added later. It belongs to what God makes.',
    ],
    interpretation:
      'The landscape represents the fruitfulness of the third day. It is a composition for the eye, not a map of the world as it was then.',
    catechism: [
      { ref: 'CCC 307', summary: 'God gives his creatures the dignity of acting and of contributing, each in its own way, to the unfolding of his plan.' },
      { ref: 'CCC 339', summary: 'Each creature possesses its own particular goodness and perfection, and reflects something of the infinite wisdom of God.' },
    ],
    palette: {
      skyTop: '#0d2438',
      skyBottom: '#b8c9b0',
      fog: '#7c8f7b',
      ground: '#2f4a2a',
      groundFar: '#4c6042',
      accent: '#f0e2b4',
    },
  },
  {
    index: 4,
    numeral: 'IV',
    eyebrow: 'The fourth day',
    title: 'SIGNS AND SEASONS',
    short: 'STARS',
    verseRef: 'Genesis 1:14–19',
    quote: 'And God made two great lights: a greater light to rule the day, and a lesser light to rule the night: and the stars.',
    quoteRef: 'Genesis 1:16',
    verses: [
      {
        ref: 'Genesis 1:14',
        text: 'And God said: Let there be lights made in the firmament of heaven, to divide the day and the night, and let them be for signs, and for seasons, and for days and years.',
      },
      { ref: 'Genesis 1:16', text: 'And God made two great lights: a greater light to rule the day, and a lesser light to rule the night: and the stars.' },
      { ref: 'Genesis 1:19', text: 'And the evening and the morning were the fourth day.' },
    ],
    commentary: [
      'The sun and moon are creatures. In the ancient world they were often gods, named and worshipped. Genesis gives them a job instead: they mark seasons, days and years, and they light the earth.',
      'The stars are not silent fate. They are signs that point beyond themselves. To worship them is to mistake the lamp for the light.',
    ],
    interpretation:
      'The scale, colour and motion of the celestial bodies are deliberately poetic. They serve the narrative and are not an astronomical model.',
    catechism: [
      { ref: 'CCC 2113', summary: 'Idolatry divinises what is not God: a creature, power, or image. The first commandment restores worship to God alone.' },
      { ref: 'CCC 339', summary: 'The heavens and the earth, and all that they contain, exist for the glory of God and for the good of humanity.' },
    ],
    palette: {
      skyTop: '#050b24',
      skyBottom: '#2a2350',
      fog: '#0b1030',
      ground: '#070a18',
      groundFar: '#121a33',
      accent: '#ffdf9e',
    },
  },
  {
    index: 5,
    numeral: 'V',
    eyebrow: 'The fifth day',
    title: 'THE WATERS BRING FORTH LIFE',
    short: 'LIFE',
    verseRef: 'Genesis 1:20–23',
    quote: 'And God created the great whales, and every living and moving creature, which the waters brought forth.',
    quoteRef: 'Genesis 1:21',
    verses: [
      { ref: 'Genesis 1:20', text: 'God also said: Let the waters bring forth the creeping creature having life, and the fowl that may fly over the earth under the firmament of heaven.' },
      { ref: 'Genesis 1:21', text: 'And God created the great whales, and every living and moving creature, which the waters brought forth, according to their kinds, and every winged fowl according to its kind. And God saw that it was good.' },
      { ref: 'Genesis 1:22', text: 'And he blessed them, saying: Increase and multiply, and fill the waters of the sea: and let the birds be multiplied upon the earth.' },
    ],
    commentary: [
      'Life is blessed before it is commanded. The first blessing in Scripture is given to fish and birds: increase, multiply, fill. Abundance is part of the goodness of creation.',
      'The great sea creatures are named first. In the old stories the sea was a place of monsters; here even the great whales answer to the hand of God.',
    ],
    interpretation:
      'The animals are stylised forms built for this experience. They suggest the living creatures of the fifth day; they are not zoological reconstructions.',
    catechism: [
      { ref: 'CCC 337', summary: 'God created all things for the sake of communion with him; every creature exists to be blessed and to give praise.' },
      { ref: 'CCC 339', summary: 'The goodness of every creature includes its own perfection and its own place in the order of creation.' },
    ],
    palette: {
      skyTop: '#062a3a',
      skyBottom: '#0e6c78',
      fog: '#0a3a45',
      ground: '#06202a',
      groundFar: '#0b3f4c',
      accent: '#b8f0e0',
    },
  },
  {
    index: 6,
    numeral: 'VI',
    eyebrow: 'The sixth day',
    title: 'IN OUR IMAGE',
    short: 'MAN',
    verseRef: 'Genesis 1:24–31',
    quote: 'And God created man to his own image: to the image of God he created him: male and female he created them.',
    quoteRef: 'Genesis 1:27',
    verses: [
      { ref: 'Genesis 1:26', text: 'And he said: Let us make man to our image and likeness: and let him have dominion over the fishes of the sea, and the fowls of the air, and the beasts, and the whole earth, and every creeping creature that moveth upon the earth.' },
      { ref: 'Genesis 1:27', text: 'And God created man to his own image: to the image of God he created him: male and female he created them.' },
      { ref: 'Genesis 1:31', text: 'And God saw all the things that he had made, and they were very good. And the evening and the morning were the sixth day.' },
    ],
    commentary: [
      'Only humanity is said to be made in the image and likeness of God. This is a dignity given, not earned. It is given to man and woman together, and it does not depend on strength, age or usefulness.',
      'Dominion is not licence. The human is placed in the garden to till it and keep it. Creation is entrusted to our care, and we answer for it. The goodness of the sixth day ends with the verdict "very good".',
    ],
    interpretation:
      'The two human figures are deliberately abstract and clothless-simple forms, with no face drawn. God is never depicted. The scene honours the text; it does not illustrate how the first human beings appeared.',
    catechism: [
      { ref: 'CCC 355', summary: 'Man occupies a unique place in creation: he is made in the image of God, able to know and love his Creator.' },
      { ref: 'CCC 356', summary: 'Of all visible creatures, only the human person is willed for its own sake and called to share the divine life.' },
      { ref: 'CCC 373', summary: 'In God\'s plan, the human person is not to dominate creation but to be its steward, responsible before God.' },
    ],
    palette: {
      skyTop: '#203047',
      skyBottom: '#e8bc82',
      fog: '#a08055',
      ground: '#5a4a2e',
      groundFar: '#6f5c3a',
      accent: '#ffe3b0',
    },
  },
  {
    index: 7,
    numeral: 'VII',
    eyebrow: 'The seventh day',
    title: 'AND ON THE SEVENTH DAY HE RESTED',
    short: 'REST',
    verseRef: 'Genesis 2:1–3',
    quote: 'And on the seventh day God ended his work which he had made: and he rested on the seventh day from all his work which he had done.',
    quoteRef: 'Genesis 2:2',
    verses: [
      { ref: 'Genesis 2:1', text: 'So the heavens and the earth were finished, and all the furniture of them.' },
      { ref: 'Genesis 2:2', text: 'And on the seventh day God ended his work which he had made: and he rested on the seventh day from all his work which he had done.' },
      { ref: 'Genesis 2:3', text: 'And God blessed the seventh day, and sanctified it: because in it he had rested from all his work which God created and made.' },
    ],
    commentary: [
      'God does not rest because he is tired. He rests because the work is complete, and his rest blesses the world he has made. The seventh day has no evening and morning; it remains open.',
      'The Sabbath is given to humanity as a share in that rest. Sunday, the day of the Resurrection, is the Christian day of the Lord: the eighth day, a new creation. Rest is part of the dignity of the human person, not a pause from life.',
    ],
    interpretation:
      'The calm light of this scene is a meditation on sacred rest. The place is imagined; the rest it points to is real.',
    catechism: [
      { ref: 'CCC 345', summary: 'The Sabbath is a day of rest set apart for the praise of God; it recalls the completion of creation.' },
      { ref: 'CCC 2172', summary: 'The Sabbath is made for the human person; Sunday, the day of the Resurrection, fulfils it in the new creation.' },
      { ref: 'CCC 2184', summary: 'Sunday is a day of rest and of worship: a foretaste of the eternal rest promised to the people of God.' },
    ],
    palette: {
      skyTop: '#3a3524',
      skyBottom: '#f3d59a',
      fog: '#c8a679',
      ground: '#6d5a36',
      groundFar: '#8a7047',
      accent: '#fff0c8',
    },
  },
]

export const DAYS = CREATION_DAYS.filter((day) => day.index > 0)
export const OPENING = CREATION_DAYS[0]

export function dayById(id: string): CreationDay | undefined {
  return CREATION_DAYS.find((day) => day.id === id)
}
