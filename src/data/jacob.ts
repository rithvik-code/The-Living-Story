/**
 * Isaac, Jacob and Esau — Genesis 25:19–36:43.
 *
 * Scripture: Douay–Rheims (Challoner), public domain. The text keeps the
 * Douay spelling of names ("Rebecca", "Lia", "Rachel", "Bersabee", "Sichem").
 * Commentary is written for this project and kept separate from the sacred text.
 * Catechism references are summaries in our own words, not verbatim quotations.
 */

import type { Verse, CatechismNote, Palettes } from './creation'

export type JacobWorld =
  | 'canaan'
  | 'hunt'
  | 'house'
  | 'road'
  | 'bethel'
  | 'haran'
  | 'jabbok'
  | 'seir'

export interface JacobChapter {
  index: number
  act: number
  world: JacobWorld
  mood: number
  numeral: string
  eyebrow: string
  title: string
  subtitle?: string
  verseRef: string
  quote: string
  quoteRef: string
  verses: Verse[]
  commentary: string[]
  interpretation: string
  catechism: CatechismNote[]
  palette: Palettes
  align: 'left' | 'right' | 'center'
  hint?: string
}

export const JACOB_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary, profiles, family tree and visual notes belong to this project.'

export const JACOB_ACTS = [
  { key: 'opening', numeral: '0', title: 'The promise passes on', reference: 'Genesis 25:11–19', range: [0, 1] },
  { key: 'twins', numeral: 'I', title: 'Isaac and Rebekah', reference: 'Genesis 25:19–26', range: [2, 4] },
  { key: 'birthright', numeral: 'II', title: 'Esau and Jacob', reference: 'Genesis 25:27–34', range: [5, 6] },
  { key: 'wells', numeral: 'III', title: 'Isaac and the land', reference: 'Genesis 26', range: [7, 9] },
  { key: 'blessing', numeral: 'IV', title: 'The blessing', reference: 'Genesis 27', range: [10, 11] },
  { key: 'flight', numeral: 'V', title: 'Jacob’s flight', reference: 'Genesis 27:41–28:5', range: [12, 12] },
  { key: 'bethel', numeral: 'VI', title: 'The dream at Bethel', reference: 'Genesis 28:10–22', range: [13, 15] },
  { key: 'haran', numeral: 'VII', title: 'Jacob and Laban', reference: 'Genesis 29–31', range: [16, 21] },
  { key: 'jabbok', numeral: 'VIII', title: 'The struggle at the Jabbok', reference: 'Genesis 32', range: [22, 24] },
  { key: 'reunion', numeral: 'IX', title: 'Jacob and Esau meet', reference: 'Genesis 33', range: [25, 26] },
  { key: 'dinah', numeral: 'X', title: 'Dinah and Shechem', reference: 'Genesis 34', range: [27, 27] },
  { key: 'return', numeral: 'XI', title: 'Return to Bethel', reference: 'Genesis 35', range: [28, 29] },
  { key: 'tribes', numeral: 'XII', title: 'The house of Israel', reference: 'Genesis 35:27–36:43', range: [30, 31] },
] as const

export const JACOB_CHAPTERS: JacobChapter[] = [
  {
    index: 0,
    act: 0,
    world: 'canaan',
    mood: 0,
    numeral: '0',
    eyebrow: 'Genesis 25 · The promise passes on',
    title: 'THE PROMISE CONTINUES',
    subtitle: 'The next generation would change everything.',
    verseRef: 'Genesis 25:11',
    quote: 'And after his death, God blessed Isaac his son, who dwelt by the well of the Living and Seeing.',
    quoteRef: 'Genesis 25:11',
    verses: [
      { ref: 'Genesis 25:11', text: 'And after his death, God blessed Isaac his son, who dwelt by the well of the Living and Seeing.' },
      { ref: 'Genesis 25:19', text: 'These are the generations of Isaac the son of Abraham: Abraham begot Isaac:' },
      { ref: 'Genesis 25:20', text: 'Who when he was forty years old, took to wife Rebecca the daughter of Bathuel the Syrian of Mesopotamia, sister to Laban.' },
    ],
    commentary: [
      'Abraham is buried, and the promise does not stop. The text moves in one sentence from the grave to the blessing: God blessed Isaac his son.',
      'Isaac lives by the well of the Living and Seeing, the spring where Hagar once named the God who saw her. The next generation begins at a well, in the south country, with a wife from Mesopotamia and no child yet.',
    ],
    interpretation:
      'The family tree, the rising camera and the dawn land are an editorial image. The title is a narrative heading, not a line of Scripture.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s plan of salvation begins with Abraham and continues in the patriarchs, Isaac among them.' },
      { ref: 'CCC 61', summary: 'The patriarchs, the prophets and the righteous of the old covenant are all ordered to Christ.' },
    ],
    palette: { skyTop: '#0d1522', skyBottom: '#3a3f4a', fog: '#232a34', ground: '#3a3527', groundFar: '#4a4433', accent: '#ffe6b4' },
    align: 'center',
    hint: 'The promise passes to Isaac',
  },
  {
    index: 1,
    act: 0,
    world: 'canaan',
    mood: 1,
    numeral: 'I',
    eyebrow: 'Genesis 25–36 · A family saga',
    title: 'ISAAC, JACOB AND ESAU',
    subtitle: 'Inheritance, conflict, providence and reconciliation.',
    verseRef: 'Genesis 25:19–34',
    quote: 'And the elder shall serve the younger.',
    quoteRef: 'Genesis 25:23',
    verses: [
      { ref: 'Genesis 25:21', text: 'And Isaac besought the Lord for his wife, because she was barren: and he heard him, and made Rebecca to conceive.' },
      { ref: 'Genesis 25:23', text: 'And he answering said: Two nations are in thy womb, and two peoples shall be divided out of thy womb, and one people shall overcome the other, and the elder shall serve the younger.' },
    ],
    commentary: [
      'This chapter follows one household through three generations of the same promise. A father prays for a child. Twins are born. One sells his birthright, one takes a blessing by deceit, and both meet again twenty years later.',
      'The story does not tidy its people. It shows favouritism, hunger, fear, deception and grief, and it shows God keeping his word through all of it.',
    ],
    interpretation:
      'The title is an editorial heading. The dawn landscape and the family tree are artistic compositions, not reconstructions.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham continues through Isaac and Jacob, and it is ordered to the blessing of all nations.' },
      { ref: 'CCC 62', summary: 'The patriarchs and the people of Israel are prepared by God for the coming of Christ.' },
    ],
    palette: { skyTop: '#4a5a66', skyBottom: '#f4dcaa', fog: '#c0ae88', ground: '#6a6242', groundFar: '#7d744a', accent: '#ffe8b8' },
    align: 'center',
    hint: 'A family, and a promise',
  },
  {
    index: 2,
    act: 1,
    world: 'canaan',
    mood: 2,
    numeral: 'II',
    eyebrow: 'Genesis 25 · The prayer',
    title: 'ISAAC BESOUGHT THE LORD',
    verseRef: 'Genesis 25:19–21',
    quote: 'And Isaac besought the Lord for his wife, because she was barren: and he heard him, and made Rebecca to conceive.',
    quoteRef: 'Genesis 25:21',
    verses: [
      { ref: 'Genesis 25:20', text: 'Who when he was forty years old, took to wife Rebecca the daughter of Bathuel the Syrian of Mesopotamia, sister to Laban.' },
      { ref: 'Genesis 25:21', text: 'And Isaac besought the Lord for his wife, because she was barren: and he heard him, and made Rebecca to conceive.' },
    ],
    commentary: [
      'The barrenness of Sarah is repeated in the barrenness of Rebekah. The promise is still not carried by human strength. Isaac prays, and the text says plainly that God heard him.',
      'Isaac is forty when he marries, and sixty when the twins are born. The text gives the years without comment. Twenty years of prayer sit between the two numbers.',
    ],
    interpretation:
      'The camp, the tents and the figures are an artistic setting. The scene does not depict God; the answer to the prayer is shown by light and by the words of the text.',
    catechism: [
      { ref: 'CCC 2570', summary: 'The prayer of the patriarchs is a prayer of faith, offered in the middle of a promise that is not yet fulfilled.' },
      { ref: 'CCC 2374', summary: 'Children are a gift of God; the anguish of barrenness is part of the story of the patriarchs.' },
    ],
    palette: { skyTop: '#5a6a6a', skyBottom: '#efd6a6', fog: '#c2b48f', ground: '#6f6a45', groundFar: '#847a50', accent: '#ffe4b0' },
    align: 'left',
    hint: 'Twenty years of prayer',
  },
  {
    index: 3,
    act: 1,
    world: 'canaan',
    mood: 3,
    numeral: 'III',
    eyebrow: 'Genesis 25 · The oracle',
    title: 'TWO NATIONS',
    verseRef: 'Genesis 25:22–23',
    quote: 'Two nations are in thy womb, and two peoples shall be divided out of thy womb.',
    quoteRef: 'Genesis 25:23',
    verses: [
      { ref: 'Genesis 25:22', text: 'But the children struggled in her womb: and she said: If it were to be so with me, what need was there to conceive? And she went to consult the Lord.' },
      { ref: 'Genesis 25:23', text: 'And he answering said: Two nations are in thy womb, and two peoples shall be divided out of thy womb, and one people shall overcome the other, and the elder shall serve the younger.' },
    ],
    commentary: [
      'The struggle begins before birth. Rebekah does not accept it quietly; she goes to consult the Lord, and she is given an oracle that reverses the ordinary order of inheritance.',
      'The text does not say that Jacob deserved the promise. It says that God chose the younger. The rest of the story shows what that choice costs the family.',
    ],
    interpretation:
      'The interior struggle is suggested by shadow and movement, not by a depiction of the womb. The oracle is given as text and as light, never as a divine figure.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s choice of a people begins with a promise, not with human merit.' },
      { ref: 'CCC 218', summary: 'God is free in his choices; his election is a gift, and it calls for a response of faith.' },
    ],
    palette: { skyTop: '#5c6a6a', skyBottom: '#e8cfa2', fog: '#bfae88', ground: '#6d6844', groundFar: '#827a4f', accent: '#ffe2ac' },
    align: 'right',
    hint: 'The elder shall serve the younger',
  },
  {
    index: 4,
    act: 1,
    world: 'canaan',
    mood: 4,
    numeral: 'IV',
    eyebrow: 'Genesis 25 · The birth',
    title: 'THE TWINS',
    verseRef: 'Genesis 25:24–26',
    quote: 'He that came forth first was red, and hairy like a skin: and his name was called Esau.',
    quoteRef: 'Genesis 25:25',
    verses: [
      { ref: 'Genesis 25:24', text: 'And when her time was come to be delivered, behold twins were found in her womb.' },
      { ref: 'Genesis 25:25', text: 'He that came forth first was red, and hairy like a skin: and his name was called Esau. Immediately the other coming forth, held his brother’s foot in his hand, and therefore he was called Jacob.' },
      { ref: 'Genesis 25:26', text: 'Isaac was threescore years old when the children were born unto him.' },
    ],
    commentary: [
      'Esau is born first, red and hairy. Jacob follows with his hand on his brother’s heel, and his name carries the image: he grasps, he supplants.',
      'The text gives two physical details and no portrait. Everything else about their appearance is the work of artists, and this project labels it as such.',
    ],
    interpretation:
      'The twins are shown as symbolic figures. Their faces are withheld; the red and hairy detail of Esau is suggested by colour, not by a realistic portrait.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise continues through Jacob, the younger, by God’s free choice.' },
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob, the ancestor of the twelve tribes of Israel.' },
    ],
    palette: { skyTop: '#5f6a58', skyBottom: '#f2d6a2', fog: '#c3b088', ground: '#6c6542', groundFar: '#7f764b', accent: '#ffe6b2' },
    align: 'left',
    hint: 'A hand on the heel',
  },
  {
    index: 5,
    act: 2,
    world: 'hunt',
    mood: 0,
    numeral: 'V',
    eyebrow: 'Genesis 25 · The hunter',
    title: 'A MAN OF THE FIELD',
    verseRef: 'Genesis 25:27–28',
    quote: 'Esau was a cunning hunter, a man of the field: and Jacob a plain man, dwelt in tents.',
    quoteRef: 'Genesis 25:27',
    verses: [
      { ref: 'Genesis 25:27', text: 'And when they were grown up, Esau was a cunning hunter, a man of the field: and Jacob a plain man, dwelt in tents.' },
      { ref: 'Genesis 25:28', text: 'Isaac loved Esau, because he did eat of his venison: but Rebecca loved Jacob.' },
    ],
    commentary: [
      'The two brothers are given two ways of life. Esau is outside, in the open country, a hunter. Jacob is at home, in the tents. The text names no fault in either way of life.',
      'Then it names the fault that will shape everything: each parent loves one son. Isaac loves Esau for his venison; Rebekah loves Jacob. The favouritism is stated plainly, and the story does not pretend it is harmless.',
    ],
    interpretation:
      'The open country, the game trails and the hunting gear are an artistic setting. No ancient hunting technique is reconstructed in detail.',
    catechism: [
      { ref: 'CCC 2202', summary: 'The family is a community of love; favouritism and division wound it.' },
      { ref: 'CCC 2538', summary: 'The tenth commandment calls for a heart free of envy, which is one root of family strife.' },
    ],
    palette: { skyTop: '#6a6a58', skyBottom: '#e8c894', fog: '#bfae86', ground: '#7d7048', groundFar: '#8d7f52', accent: '#ffdda4' },
    align: 'left',
    hint: 'Two ways of life',
  },
  {
    index: 6,
    act: 2,
    world: 'hunt',
    mood: 1,
    numeral: 'VI',
    eyebrow: 'Genesis 25 · The birthright',
    title: 'SELL ME THY FIRST BIRTHRIGHT',
    verseRef: 'Genesis 25:29–34',
    quote: 'And so taking bread and the pottage of lentils, he ate, and drank, and went his way; making little account of having sold his first birthright.',
    quoteRef: 'Genesis 25:34',
    verses: [
      { ref: 'Genesis 25:29', text: 'And Jacob boiled pottage: to whom Esau coming from the field, and faint,' },
      { ref: 'Genesis 25:30', text: 'Said: Give me of this red pottage, for I am exceeding faint. For which reason his name was called Edom.' },
      { ref: 'Genesis 25:31', text: 'And Jacob said to him: Sell me thy first birthright.' },
      { ref: 'Genesis 25:32', text: 'He answered: Lo I die, what will the first birthright avail me?' },
      { ref: 'Genesis 25:33', text: 'Jacob said: Swear therefore to me. Esau swore to him, and sold his first birthright.' },
      { ref: 'Genesis 25:34', text: 'And so taking bread and the pottage of lentils, he ate, and drank, and went his way; making little account of having sold his first birthright.' },
    ],
    commentary: [
      'Esau comes in from the field and says he is dying. Jacob asks for the birthright before he gives the food. The text gives both men their words and lets the reader see the bargain.',
      'The last sentence is the judgement of the narrative: Esau ate, drank, went his way, and made little account of what he had sold. The story does not call Jacob generous, and it does not call Esau a monster. It shows hunger, opportunism and a choice that cannot be undone.',
    ],
    interpretation:
      'The pottage, the fire and the two brothers are an artistic setting. The dialogue is only the text of Genesis.',
    catechism: [
      { ref: 'CCC 1730', summary: 'Man is free and responsible for his deliberate acts; the birthright is sold by a free choice.' },
      { ref: 'CCC 2538', summary: 'Greed and envy distort the heart; the scene shows both at work in one family.' },
      { ref: 'CCC 312', summary: 'God is not the cause of evil, and he can bring good out of it; the story of Jacob is read in that light.' },
    ],
    palette: { skyTop: '#4a4a52', skyBottom: '#d8b98c', fog: '#a08e72', ground: '#6e6042', groundFar: '#7f7049', accent: '#ffdca6' },
    align: 'center',
    hint: 'Bread and pottage',
  },
  {
    index: 7,
    act: 3,
    world: 'canaan',
    mood: 5,
    numeral: 'VII',
    eyebrow: 'Genesis 26 · Gerar',
    title: 'SOJOURN IN THIS LAND',
    verseRef: 'Genesis 26:1–11',
    quote: 'And I will be with thee, and will bless thee: for to thee and to thy seed I will give all these countries.',
    quoteRef: 'Genesis 26:3',
    verses: [
      { ref: 'Genesis 26:1', text: 'And when a famine came in the land, after that barrenness which had happened in the days of Abraham, Isaac went to Abimelech king of the Palestines to Gerara.' },
      { ref: 'Genesis 26:2', text: 'And the Lord appeared to him and said: Go not down into Egypt, but stay in the land that I shall tell thee.' },
      { ref: 'Genesis 26:3', text: 'And I will be with thee, and will bless thee: for to thee and to thy seed I will give all these countries, to fulfil the oath which I swore to Abraham thy father.' },
      { ref: 'Genesis 26:7', text: 'And when he was asked by the men of that place about his wife, he answered: She is my sister. For he was afraid to confess that she was his wife, thinking lest perhaps they would kill him because of her beauty.' },
    ],
    commentary: [
      'A famine comes, as it came in Abraham’s day, and Isaac goes to Gerar. God tells him not to go down to Egypt, and repeats the promise: the land, the descendants, the blessing of all nations.',
      'Then Isaac repeats his father’s failure. He says that Rebekah is his sister, because he is afraid. The text names the fear and does not excuse the lie. The same weakness runs in the family, and so does the same protection.',
    ],
    interpretation:
      'The dry land, the town of Gerar and the fields are an artistic reconstruction. The site of Gerar is not settled, and the map labels it as uncertain.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham is renewed to Isaac, with the same land and the same blessing.' },
      { ref: 'CCC 145', summary: 'The faith of the patriarchs is real, and Scripture does not hide their failures.' },
    ],
    palette: { skyTop: '#8a7a5e', skyBottom: '#e8c894', fog: '#c9ae80', ground: '#a08a5e', groundFar: '#b09a68', accent: '#ffe0a8' },
    align: 'left',
    hint: 'The promise is renewed',
  },
  {
    index: 8,
    act: 3,
    world: 'canaan',
    mood: 6,
    numeral: 'VIII',
    eyebrow: 'Genesis 26 · The wells',
    title: 'HE DIGGED AGAIN THE WELLS',
    verseRef: 'Genesis 26:12–22',
    quote: 'Now the Lord hath made room for us, and we shall increase upon the earth.',
    quoteRef: 'Genesis 26:22',
    verses: [
      { ref: 'Genesis 26:12', text: 'And Isaac sowed in that land, and he found that same year a hundredfold: and the Lord blessed him.' },
      { ref: 'Genesis 26:18', text: 'And he digged again other wells, which the servants of his father Abraham had digged, and which, after his death, the Philistines had stopped up: and he called them by the same names by which his father before had called them.' },
      { ref: 'Genesis 26:20', text: 'And the herdsmen of Gerara strove against the herdsmen of Isaac, saying: It is our water. Wherefore he called the name of the well, on occasion of what happened, Calumny.' },
      { ref: 'Genesis 26:21', text: 'And they digged another well, and for that they quarrelled likewise, and he called the name of it Enmity.' },
      { ref: 'Genesis 26:22', text: 'And he removed from thence, and digged another well: and for that they strove not: and he called the name of it Room: saying: Now the Lord hath made room for us, and we shall increase upon the earth.' },
    ],
    commentary: [
      'Isaac reopens the wells his father dug. Each well is a memory and a claim, and each one becomes a dispute. He names them for what happened: Calumny, Enmity, Room.',
      'The sequence is a lesson in patience. Isaac does not fight for the first two wells. He moves on, and the third is left in peace. The promise is not secured by winning an argument over water.',
    ],
    interpretation:
      'The wells are shown as stone-lined openings in the ground. Their design is an artistic suggestion, not an archaeological reconstruction.',
    catechism: [
      { ref: 'CCC 2570', summary: 'The patriarchs live by faith in the promise, and their daily work is part of that life.' },
      { ref: 'CCC 2304', summary: 'Peace is not merely the absence of war; it is the work of justice and the fruit of charity.' },
    ],
    palette: { skyTop: '#5a6a72', skyBottom: '#f2d8a8', fog: '#c6b590', ground: '#6d6844', groundFar: '#827a4f', accent: '#ffe6b4' },
    align: 'right',
    hint: 'Calumny · Enmity · Room',
  },
  {
    index: 9,
    act: 3,
    world: 'canaan',
    mood: 7,
    numeral: 'IX',
    eyebrow: 'Genesis 26 · Beersheba',
    title: 'FEAR NOT, FOR I AM WITH THEE',
    verseRef: 'Genesis 26:23–33',
    quote: 'I am the God of Abraham thy father: fear not, for I am with thee.',
    quoteRef: 'Genesis 26:24',
    verses: [
      { ref: 'Genesis 26:23', text: 'And he went up from that place to Bersabee,' },
      { ref: 'Genesis 26:24', text: 'Where the Lord appeared to him that night, saying: I am the God of Abraham thy father: fear not, for I am with thee: I will bless thee, and will multiply thy seed for my servant Abraham’s sake.' },
      { ref: 'Genesis 26:25', text: 'And he built there an altar, and called upon the name of the Lord, and pitched his tent: and he commanded his servants to dig a well.' },
      { ref: 'Genesis 26:28', text: 'And they answered: We saw that the Lord is with thee, and therefore we said: Let there be an oath between us, and let us make a covenant,' },
    ],
    commentary: [
      'At Beersheba the promise is given again, and it is given at night, to a man who has just been pushed from well to well. The reason is not Isaac’s strength: it is for my servant Abraham’s sake.',
      'Isaac builds an altar and digs a well. Then Abimelech comes to make peace, because he has seen that the Lord is with Isaac. The chapter ends with a covenant and a well, the same pattern as his father’s life.',
    ],
    interpretation:
      'The night sky, the altar and the well are an artistic setting. Beersheba is identified by its tell and its wells; the scene is not a reconstruction of the site.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s promise is renewed to Isaac for the sake of Abraham, his servant.' },
      { ref: 'CCC 2570', summary: 'Isaac’s prayer and altar continue the prayer of the patriarchs.' },
    ],
    palette: { skyTop: '#2f3d4a', skyBottom: '#c6a878', fog: '#8d8468', ground: '#5a5436', groundFar: '#6a6242', accent: '#ffe6b4' },
    align: 'center',
    hint: 'An altar, a well, an oath',
  },
  {
    index: 10,
    act: 4,
    world: 'house',
    mood: 0,
    numeral: 'X',
    eyebrow: 'Genesis 27 · The blessing',
    title: 'THE VOICE OF JACOB',
    verseRef: 'Genesis 27:1–29',
    quote: 'The voice is Jacob’s voice, but the hands are the hands of Esau.',
    quoteRef: 'Genesis 27:22',
    verses: [
      { ref: 'Genesis 27:1', text: 'Now Isaac was old, and his eyes were dim, and he could not see: and he called Esau, his elder son, and said to him: My son? And he answered: Here I am.' },
      { ref: 'Genesis 27:6', text: 'And Rebecca said to Jacob her son: Behold I heard thy father talking with Esau thy brother, saying:' },
      { ref: 'Genesis 27:8', text: 'Now therefore, my son, follow my counsel:' },
      { ref: 'Genesis 27:19', text: 'And Jacob said: I am Esau thy firstborn: I have done as thou badest me: arise, sit down that thou mayst eat of my venison, that thy soul may bless me.' },
      { ref: 'Genesis 27:22', text: 'And Jacob coming near to his father, Isaac felt him, and said: The voice is Jacob’s voice, but the hands are the hands of Esau.' },
      { ref: 'Genesis 27:28', text: 'God give thee of the dew of heaven, and of the fatness of the earth, abundance of corn and wine.' },
      { ref: 'Genesis 27:29', text: 'And let peoples serve thee, and tribes worship thee: be thou lord of thy brethren, and let thy mother’s children bow down before thee. Cursed be he that curseth thee: and let him that blesseth thee be filled with blessings.' },
    ],
    commentary: [
      'Isaac is old and blind. He asks Esau for a meal and a blessing. Rebekah hears, and she plans. Jacob lies to his father, twice, and the lie is dressed in his brother’s clothes.',
      'The scene is not a triumph. Jacob says, “I am Esau thy firstborn.” He uses God’s name to explain how quickly he found the game. Isaac hears the voice and feels the hands, and gives the blessing anyway.',
      'The blessing itself is about dew, grain, wine, peoples and brothers. It is the promise of the covenant, and it is taken by deceit. The text lets both facts stand.',
    ],
    interpretation:
      'The tent, the fire and the old man are an artistic setting. No dialogue is added; every line is from Genesis 27.',
    catechism: [
      { ref: 'CCC 1753', summary: 'A good intention does not make a bad act good; the deception remains a lie.' },
      { ref: 'CCC 2482', summary: 'Lying is a real offence against truth and against one’s neighbour.' },
      { ref: 'CCC 312', summary: 'God can bring good out of evil, but the evil remains evil and its consequences remain.' },
    ],
    palette: { skyTop: '#3d4652', skyBottom: '#c9a87c', fog: '#8a7d66', ground: '#5c5438', groundFar: '#6b6242', accent: '#ffdca6' },
    align: 'left',
    hint: 'The voice and the hands',
  },
  {
    index: 11,
    act: 4,
    world: 'house',
    mood: 1,
    numeral: 'XI',
    eyebrow: 'Genesis 27 · Esau’s cry',
    title: 'HAST THOU ONLY ONE BLESSING?',
    verseRef: 'Genesis 27:30–40',
    quote: 'Hast thou only one blessing, father? I beseech thee bless me also. And when he wept with a loud cry,',
    quoteRef: 'Genesis 27:38',
    verses: [
      { ref: 'Genesis 27:33', text: 'And Isaac was struck with fear, and wondered exceedingly: and said: Who then is he that hath taken venison, and brought it me, and I have eaten of all before thou camest, and have blessed him? and he shall be blessed.' },
      { ref: 'Genesis 27:34', text: 'When Esau had heard the words of his father, he cried out with a great cry, and being troubled exceedingly, said: Bless me also, my father.' },
      { ref: 'Genesis 27:38', text: 'And Esau said to him: Hast thou only one blessing, father? I beseech thee bless me also. And when he wept with a loud cry,' },
      { ref: 'Genesis 27:40', text: 'Shall thy blessing be. Thou shalt live by the sword, and shalt serve thy brother: and the time shall come, when thou shalt shake off and loose his yoke from thy neck.' },
      { ref: 'Genesis 27:41', text: 'Esau therefore always hated Jacob, for the blessing wherewith his father had blessed him; and he said in his heart: The days will come of the mourning for my father, and I will kill my brother Jacob.' },
    ],
    commentary: [
      'Esau comes in with the meal and asks for the blessing. Isaac trembles. Esau cries out with a great cry, and the text gives him the most human sentence in the chapter: Hast thou only one blessing, father?',
      'He receives a blessing, but not the one he wanted. Then he hates his brother and plans to kill him. The deceit has produced exactly what it was meant to prevent: a family at war.',
    ],
    interpretation:
      'The scene stays outside the tent. The grief is carried by the text and by light, not by a depiction of violence.',
    catechism: [
      { ref: 'CCC 2302', summary: 'Anger is a passion; hatred and the desire for revenge are grave disorders of the heart.' },
      { ref: 'CCC 1430', summary: 'Sin wounds communion with God and with others; its effects reach beyond the sinner.' },
    ],
    palette: { skyTop: '#3a3f48', skyBottom: '#b99a70', fog: '#7d7260', ground: '#544c34', groundFar: '#635a3c', accent: '#ffd9a0' },
    align: 'right',
    hint: 'A cry, and a plan',
  },
  {
    index: 12,
    act: 5,
    world: 'road',
    mood: 0,
    numeral: 'XII',
    eyebrow: 'Genesis 27–28 · The flight',
    title: 'JACOB WENT OUT FROM BERSABEE',
    verseRef: 'Genesis 27:41–28:5',
    quote: 'And Jacob being departed from Bersabee, went on to Haran.',
    quoteRef: 'Genesis 28:10',
    verses: [
      { ref: 'Genesis 27:43', text: 'Now therefore, my son, hear my voice, and arise and flee to Laban my brother in Haran:' },
      { ref: 'Genesis 27:46', text: 'And Rebecca said to Isaac: I am weary of my life because of the daughters of Heth: if Jacob take a wife of the stock of this land, I have no mind to live.' },
      { ref: 'Genesis 28:1', text: 'And Isaac called Jacob, and blessed him, and charged him, saying: Take not a wife of the stock of Chanaan:' },
      { ref: 'Genesis 28:5', text: 'And when Isaac had sent him away, he took his journey and went to Mesopotamia of Syria, to Laban the son of Bathuel the Syrian, the brother of Rebecca his mother.' },
    ],
    commentary: [
      'Jacob leaves with his father’s blessing and his mother’s plan. The text gives him no grand send-off. He goes because his brother intends to kill him.',
      'The road to Haran is the road Abraham took in the other direction. Jacob travels it alone, carrying the promise and a lie, and the land behind him is closed.',
    ],
    interpretation:
      'The long road, the dusk and the distant mountains are an artistic setting. The route is shown on the map as a traditional reconstruction.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise travels with Jacob, even when he is fleeing.' },
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob, the ancestor of the twelve tribes.' },
    ],
    palette: { skyTop: '#4a4a52', skyBottom: '#d8b98c', fog: '#a08e72', ground: '#6e6042', groundFar: '#7f7049', accent: '#ffe3b0' },
    align: 'left',
    hint: 'A road with no return',
  },
  {
    index: 13,
    act: 6,
    world: 'bethel',
    mood: 0,
    numeral: 'XIII',
    eyebrow: 'Genesis 28 · The stone',
    title: 'HE TOOK OF THE STONES',
    verseRef: 'Genesis 28:10–11',
    quote: 'He took of the stones that lay there, and putting under his head, slept in the same place.',
    quoteRef: 'Genesis 28:11',
    verses: [
      { ref: 'Genesis 28:10', text: 'But Jacob being departed from Bersabee, went on to Haran.' },
      { ref: 'Genesis 28:11', text: 'And when he was come to a certain place, and after sunset he would rest in it, he took of the stones that lay there, and putting under his head, slept in the same place.' },
    ],
    commentary: [
      'The sun sets, and Jacob stops. He has no tent, no bed and no companion. He takes a stone for a pillow and sleeps in the open.',
      'The place has no name yet. It is simply “a certain place.” The name will come after the dream.',
    ],
    interpretation:
      'The stone, the dark ground and the star field are an artistic setting. The scene is composed for the camera, not reconstructed from a site.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob at Bethel, the house of God.' },
      { ref: 'CCC 2691', summary: 'Places and altars mark the memory of God’s presence; Bethel becomes one of them.' },
    ],
    palette: { skyTop: '#050a18', skyBottom: '#1b2438', fog: '#0d1320', ground: '#241f18', groundFar: '#2c261c', accent: '#ffeec8' },
    align: 'center',
    hint: 'A stone for a pillow',
  },
  {
    index: 14,
    act: 6,
    world: 'bethel',
    mood: 1,
    numeral: 'XIV',
    eyebrow: 'Genesis 28 · The ladder',
    title: 'A LADDER TOUCHING HEAVEN',
    verseRef: 'Genesis 28:12–15',
    quote: 'And he saw in his sleep a ladder standing upon the earth, and the top thereof touching heaven: the angels also of God ascending and descending by it.',
    quoteRef: 'Genesis 28:12',
    verses: [
      { ref: 'Genesis 28:12', text: 'And he saw in his sleep a ladder standing upon the earth, and the top thereof touching heaven: the angels also of God ascending and descending by it;' },
      { ref: 'Genesis 28:13', text: 'And the Lord leaning upon the ladder, saying to him: I am the Lord God of Abraham thy father, and the God of Isaac: the land, wherein thou sleepest, I will give to thee and to thy seed.' },
      { ref: 'Genesis 28:14', text: 'And thy seed shall be as the dust of the earth: thou shalt spread abroad to the west, and to the east, and to the north, and to the south: and IN THEE and thy seed, all the tribes of the earth SHALL BE BLESSED.' },
      { ref: 'Genesis 28:15', text: 'And I will be thy keeper whithersoever thou goest, and will bring thee back into this land: neither will I leave thee, till I shall have accomplished all that I have said.' },
    ],
    commentary: [
      'The ladder stands on the earth and its top reaches heaven. Angels go up and down. The Lord speaks from above it, and the promise is repeated: the land, the descendants, the blessing of all nations, and the promise of return.',
      'The Gospel of John will later put this image on the lips of Jesus: the Son of Man is the place where heaven and earth meet. That is a Christian reading of Genesis 28, and it is labelled as such.',
    ],
    interpretation:
      'The stairway is a monumental artistic structure, not a reconstruction of a dream. Angels are shown as light and movement. God is not depicted; the voice is the text.',
    catechism: [
      { ref: 'CCC 2573', summary: 'At Bethel God renews the promise to Jacob and assures him of his presence.' },
      { ref: 'CCC 59', summary: 'The promise of land, descendants and blessing is repeated to the third generation.' },
    ],
    palette: { skyTop: '#070d1e', skyBottom: '#243050', fog: '#101828', ground: '#2a241c', groundFar: '#332b20', accent: '#ffeec8' },
    align: 'center',
    hint: 'Angels ascending and descending',
  },
  {
    index: 15,
    act: 6,
    world: 'bethel',
    mood: 2,
    numeral: 'XV',
    eyebrow: 'Genesis 28 · The vow',
    title: 'THE HOUSE OF GOD',
    verseRef: 'Genesis 28:16–22',
    quote: 'How terrible is this place! this is no other but the house of God, and the gate of heaven.',
    quoteRef: 'Genesis 28:17',
    verses: [
      { ref: 'Genesis 28:16', text: 'And when Jacob awaked out of sleep, he said: Indeed the Lord is in this place, and I knew it not.' },
      { ref: 'Genesis 28:17', text: 'And trembling he said: How terrible is this place! this is no other but the house of God, and the gate of heaven.' },
      { ref: 'Genesis 28:18', text: 'And Jacob arising in the morning, took the stone which he had laid under his head, and set it up for a title, pouring oil upon the top of it.' },
      { ref: 'Genesis 28:19', text: 'And he called the name of the city Bethel, which before was called Luza.' },
      { ref: 'Genesis 28:20', text: 'And he made a vow, saying: If God shall be with me, and shall keep me in the way by which I walk, and shall give me bread to eat, and raiment to put on,' },
      { ref: 'Genesis 28:21', text: 'And I shall return prosperously to my father’s house: the Lord shall be my God:' },
      { ref: 'Genesis 28:22', text: 'And this stone, which I have set up for a title, shall be called the house of God: and of all things that thou shalt give to me, I will offer tithes to thee.' },
    ],
    commentary: [
      'Jacob wakes and says that the Lord was in this place and he did not know it. He is afraid, and he names the place the house of God and the gate of heaven.',
      'He sets up the stone, pours oil on it, and makes a vow. The vow is conditional in its wording: if God is with me, and keeps me, and gives me bread and clothing, and brings me home. It is the prayer of a man on the road, and it is honest about his need.',
    ],
    interpretation:
      'The stone is shown as a standing pillar with oil and light. The vow is given as text; no divine voice is invented.',
    catechism: [
      { ref: 'CCC 2573', summary: 'Jacob’s prayer at Bethel is the prayer of a man who has met God and now binds himself to him.' },
      { ref: 'CCC 2691', summary: 'The stone of Bethel becomes a memorial of God’s presence, a place of prayer.' },
    ],
    palette: { skyTop: '#1a2436', skyBottom: '#7a6a52', fog: '#3a3a34', ground: '#3a3326', groundFar: '#463d2c', accent: '#ffe6b4' },
    align: 'left',
    hint: 'A stone set up for a title',
  },
  {
    index: 16,
    act: 7,
    world: 'haran',
    mood: 0,
    numeral: 'XVI',
    eyebrow: 'Genesis 29 · The well',
    title: 'THE WELL AT HARAN',
    verseRef: 'Genesis 29:1–14',
    quote: 'And he saw a well in the field, and three flocks of sheep lying by it.',
    quoteRef: 'Genesis 29:2',
    verses: [
      { ref: 'Genesis 29:1', text: 'Then Jacob went on in his journey, and came into the east country.' },
      { ref: 'Genesis 29:2', text: 'And he saw a well in the field, and three flocks of sheep lying by it: for the beasts were watered out of it, and the mouth thereof was closed with a great stone.' },
      { ref: 'Genesis 29:11', text: 'And when he had watered his uncle’s sheep, he kissed her, and lifting up his voice wept.' },
      { ref: 'Genesis 29:12', text: 'And he told her that he was her father’s brother, and the son of Rebecca: and she went in haste and told her father.' },
    ],
    commentary: [
      'Jacob arrives at a well with a great stone on its mouth. Shepherds wait for the stone to be moved. Rachel comes with her father’s sheep.',
      'Jacob rolls the stone away, waters the flock, and weeps. The text gives no speech at the well. It gives a kiss, tears, and the news that a relative has come.',
    ],
    interpretation:
      'The well, the flocks and the stone are an artistic setting. The scene follows the details of the text and adds no dialogue.',
    catechism: [
      { ref: 'CCC 2573', summary: 'Jacob’s journey continues under the promise, from Bethel to Haran.' },
      { ref: 'CCC 2691', summary: 'Wells and springs are places of encounter in the patriarchal stories.' },
    ],
    palette: { skyTop: '#5a6a6a', skyBottom: '#efd6a6', fog: '#c2b48f', ground: '#6f6a45', groundFar: '#847a50', accent: '#ffe4b0' },
    align: 'left',
    hint: 'The stone on the well',
  },
  {
    index: 17,
    act: 7,
    world: 'haran',
    mood: 1,
    numeral: 'XVII',
    eyebrow: 'Genesis 29 · Leah and Rachel',
    title: 'SEVEN YEARS FOR RACHEL',
    verseRef: 'Genesis 29:15–30',
    quote: 'What is this that thou hast done to me? Did I not serve thee for Rachel? why hast thou deceived me?',
    quoteRef: 'Genesis 29:25',
    verses: [
      { ref: 'Genesis 29:16', text: 'Now he had two daughters, the name of the elder was Lia: and the younger was called Rachel.' },
      { ref: 'Genesis 29:17', text: 'But Lia was blear eyed: Rachel was well favoured, and of a beautiful countenance.' },
      { ref: 'Genesis 29:18', text: 'And Jacob being in love with her, said: I will serve thee seven years for Rachel thy younger daughter.' },
      { ref: 'Genesis 29:20', text: 'So Jacob served seven years for Rachel: and they seemed but a few days, because of the greatness of his love.' },
      { ref: 'Genesis 29:25', text: 'And when morning was come, he saw it was Lia: and he said to his father in law: What is this that thou hast done to me? Did I not serve thee for Rachel? why hast thou deceived me?' },
      { ref: 'Genesis 29:26', text: 'Laban answered: It is not the custom in this place, to give the younger in marriage first.' },
      { ref: 'Genesis 29:30', text: 'And at last he obtained also the other, and loved her more than the first: and he served him other seven years.' },
    ],
    commentary: [
      'Jacob agrees to serve seven years for Rachel. The text says the years seemed like a few days because of his love. Then Laban gives him Leah instead, and Jacob discovers it in the morning.',
      'The deceiver is deceived. The text does not present this as justice; it presents it as another lie in a family that runs on them. Leah is given in a marriage she did not choose, and Rachel waits another seven years.',
      'The narrative gives Leah one detail: her eyes. It gives Rachel another: her appearance. It does not give either woman a voice in the arrangement, and it does not pretend the arrangement was fair.',
    ],
    interpretation:
      'The wedding feast and the morning after are shown with restraint. No romantic dialogue is invented; the words are Laban’s and Jacob’s from Genesis 29.',
    catechism: [
      { ref: 'CCC 1609', summary: 'Marriage is a covenant of free consent; the story shows what happens when consent is bypassed.' },
      { ref: 'CCC 2482', summary: 'Laban’s deception is a lie, and it wounds the household.' },
    ],
    palette: { skyTop: '#4a5a5c', skyBottom: '#f0d4a2', fog: '#c0ad88', ground: '#6a6442', groundFar: '#7d744a', accent: '#ffe6b4' },
    align: 'right',
    hint: 'The deceiver is deceived',
  },
  {
    index: 18,
    act: 7,
    world: 'haran',
    mood: 2,
    numeral: 'XVIII',
    eyebrow: 'Genesis 29–30 · The children',
    title: 'THE LORD OPENED HER WOMB',
    verseRef: 'Genesis 29:31–30:24',
    quote: 'And she called his name Joseph, saying: The Lord give me also another son.',
    quoteRef: 'Genesis 30:24',
    verses: [
      { ref: 'Genesis 29:31', text: 'And the Lord seeing that Lia was despised, opened her womb: but Rachel was barren.' },
      { ref: 'Genesis 29:32', text: 'And Lia conceived and bore a son, and she called his name Ruben, saying: The Lord hath seen my affliction: now my husband will love me.' },
      { ref: 'Genesis 30:22', text: 'The Lord also remembering Rachel, heard her, and opened her womb.' },
      { ref: 'Genesis 30:23', text: 'And she conceived, and bore a son, saying: God hath taken away my reproach.' },
      { ref: 'Genesis 30:24', text: 'And she called his name Joseph, saying: The Lord give me also another son.' },
    ],
    commentary: [
      'The children are born into a household of rivalry. Leah is despised and bears sons; Rachel is barren and waits. The names carry the pain: Reuben, “the Lord has seen my affliction”; Joseph, “may the Lord give me another son.”',
      'The text does not present the births as a tidy solution. It shows two women, two servants, and a growing family in which each child is also a claim.',
    ],
    interpretation:
      'The camp and the children are an artistic setting. The family tree gives each child’s mother exactly as Genesis gives her.',
    catechism: [
      { ref: 'CCC 2374', summary: 'Children are a gift of God; the anguish of barrenness runs through the patriarchal stories.' },
      { ref: 'CCC 2202', summary: 'The family is a community of love, and rivalry wounds it.' },
    ],
    palette: { skyTop: '#5f6a58', skyBottom: '#f4d8a4', fog: '#c6b28a', ground: '#6f6844', groundFar: '#827a4e', accent: '#ffe8b8' },
    align: 'left',
    hint: 'Twelve sons and a daughter',
  },
  {
    index: 19,
    act: 7,
    world: 'haran',
    mood: 3,
    numeral: 'XIX',
    eyebrow: 'Genesis 30 · The flocks',
    title: 'THE MAN WAS ENRICHED',
    verseRef: 'Genesis 30:25–43',
    quote: 'And the man was enriched exceedingly, and he had many flocks, maidservants and menservants, camels and asses.',
    quoteRef: 'Genesis 30:43',
    verses: [
      { ref: 'Genesis 30:25', text: 'And after that Joseph was born, Jacob said to his father in law: Send me away, that I may return into my own country, and to my own land.' },
      { ref: 'Genesis 30:27', text: 'Laban said to him: Let me find favour in thy sight: I have learned by experience that God hath blessed me for thy sake.' },
      { ref: 'Genesis 30:43', text: 'And the man was enriched exceedingly, and he had many flocks, maidservants and menservants, camels and asses.' },
    ],
    commentary: [
      'Jacob asks to go home. Laban asks him to stay, because he has learned that God has blessed him for Jacob’s sake. The bargaining over flocks follows, and Jacob grows rich.',
      'The text gives the prosperity and does not moralise about the breeding of the flocks. What it keeps clear is that the blessing of Abraham is at work in a household that is not Abraham’s.',
    ],
    interpretation:
      'The flocks, the pens and the camp are an artistic setting. The breeding method is described in the text and is not reconstructed as a scientific claim.',
    catechism: [
      { ref: 'CCC 59', summary: 'The blessing promised to Abraham reaches the household of Laban through Jacob.' },
      { ref: 'CCC 2404', summary: 'Goods are destined for the whole human race and must be used with justice.' },
    ],
    palette: { skyTop: '#5c6a5c', skyBottom: '#ecd0a0', fog: '#bcaa86', ground: '#676140', groundFar: '#7a7148', accent: '#ffe2ae' },
    align: 'right',
  },
  {
    index: 20,
    act: 7,
    world: 'haran',
    mood: 4,
    numeral: 'XX',
    eyebrow: 'Genesis 31 · The departure',
    title: 'RETURN TO THE LAND OF THY FATHERS',
    verseRef: 'Genesis 31:1–21',
    quote: 'Return to the land of thy fathers, and to thy kindred, and I will be with thee.',
    quoteRef: 'Genesis 31:3',
    verses: [
      { ref: 'Genesis 31:1', text: 'But after that he had heard the words of the sons of Laban, saying: Jacob hath taken away all that was our father’s, and being enriched by his substance is become great:' },
      { ref: 'Genesis 31:3', text: 'And the Lord said to Jacob: Return to the land of thy fathers, and to thy kindred, and I will be with thee.' },
      { ref: 'Genesis 31:19', text: 'And when Laban was gone to shear his sheep, Rachel stole away her father’s idols.' },
      { ref: 'Genesis 31:20', text: 'And Jacob deceived Laban the Syrian, as much as in him was, that he would not tell him that he was fleeing.' },
    ],
    commentary: [
      'The household turns against Jacob, and God tells him to go home. He leaves in secret, and Rachel takes her father’s household gods with her.',
      'The text does not tidy this departure. Jacob deceives Laban by not telling him, and Rachel steals. The family that was built on deception leaves by deception.',
    ],
    interpretation:
      'The night camp and the road are an artistic setting. The route from Haran to Gilead is shown on the map with its uncertainty labelled.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God’s command and promise accompany Jacob on the road home.' },
      { ref: 'CCC 2482', summary: 'The flight by deception is a lie, even when the destination is right.' },
    ],
    palette: { skyTop: '#3d4652', skyBottom: '#c9a87c', fog: '#8a7d66', ground: '#5c5438', groundFar: '#6b6242', accent: '#ffdca6' },
    align: 'left',
  },
  {
    index: 21,
    act: 7,
    world: 'haran',
    mood: 5,
    numeral: 'XXI',
    eyebrow: 'Genesis 31 · The witness heap',
    title: 'THE LORD JUDGE BETWEEN US',
    verseRef: 'Genesis 31:22–55',
    quote: 'The Lord behold and judge between us, when we shall be gone one from the other.',
    quoteRef: 'Genesis 31:49',
    verses: [
      { ref: 'Genesis 31:44', text: 'Come therefore now, and let us make a covenant, and let it be for a testimony between me and thee.' },
      { ref: 'Genesis 31:45', text: 'And Jacob took a stone, and set it up for a title:' },
      { ref: 'Genesis 31:46', text: 'And he said to his brethren: Bring hither stones. And they gathering stones together, made a heap, and they ate upon it.' },
      { ref: 'Genesis 31:49', text: 'The Lord behold and judge between us, when we shall be gone one from the other.' },
    ],
    commentary: [
      'Laban catches up with Jacob, and the two men argue. Then they make a covenant and set up a heap of stones as a witness.',
      'The heap is a boundary. It says: we will not pass this line to harm each other. It is not a warm reconciliation. It is a truce between two men who do not trust each other, and it is the best they can do.',
    ],
    interpretation:
      'The stone heap is shown as a low cairn on a ridge. Its form is an artistic suggestion, not an archaeological reconstruction.',
    catechism: [
      { ref: 'CCC 2304', summary: 'Peace is the work of justice and the fruit of charity; the covenant at Mizpah is a limited peace.' },
      { ref: 'CCC 1442', summary: 'Reconciliation is God’s gift, and the Church is its sign and instrument.' },
    ],
    palette: { skyTop: '#4a4a52', skyBottom: '#d8b98c', fog: '#a08e72', ground: '#6e6042', groundFar: '#7f7049', accent: '#ffe3b0' },
    align: 'center',
    hint: 'A heap of stones, a boundary',
  },
  {
    index: 22,
    act: 8,
    world: 'jabbok',
    mood: 0,
    numeral: 'XXII',
    eyebrow: 'Genesis 32 · Mahanaim',
    title: 'THE CAMPS OF GOD',
    verseRef: 'Genesis 32:1–8',
    quote: 'These are the camps of God, and he called the name of that place Mahanaim.',
    quoteRef: 'Genesis 32:2',
    verses: [
      { ref: 'Genesis 32:1', text: 'Jacob also went on the journey he had begun: and the angels of God met him.' },
      { ref: 'Genesis 32:2', text: 'And when he saw them, he said: These are the camps of God, and he called the name of that place Mahanaim, that is, Camps.' },
      { ref: 'Genesis 32:7', text: 'And Jacob was exceedingly afraid, and divided the people that were with him, and the flocks and the herds and the camels, into two companies,' },
      { ref: 'Genesis 32:9', text: 'And Jacob said: O God of my father Abraham, and God of my father Isaac, O Lord who saidst to me: Return to thy land and to the place of thy birth, and I will do well for thee,' },
    ],
    commentary: [
      'Angels meet Jacob on the road, and he names the place Mahanaim, “camps.” Then he hears that Esau is coming with four hundred men, and he is exceedingly afraid.',
      'His prayer is the prayer of a man who is trapped between a promise and a brother. He reminds God of what God said. He divides his household in two, so that if one is struck the other may escape.',
    ],
    interpretation:
      'The river, the night and the divided camp are an artistic setting. The angels are light and movement, never figures with faces.',
    catechism: [
      { ref: 'CCC 2573', summary: 'Before meeting Esau, Jacob prays and then wrestles all night with a mysterious figure.' },
      { ref: 'CCC 2570', summary: 'The prayer of the patriarchs is a prayer of faith in the middle of fear.' },
    ],
    palette: { skyTop: '#0b1220', skyBottom: '#2b3446', fog: '#1b2230', ground: '#2f2c22', groundFar: '#3a3527', accent: '#ffe6b4' },
    align: 'left',
    hint: 'Four hundred men',
  },
  {
    index: 23,
    act: 8,
    world: 'jabbok',
    mood: 1,
    numeral: 'XXIII',
    eyebrow: 'Genesis 32 · The struggle',
    title: 'HE WRESTLED TILL THE MORNING',
    verseRef: 'Genesis 32:22–25',
    quote: 'And when he saw that he could not overcome him, he touched the sinew of his thigh, and forthwith it shrank.',
    quoteRef: 'Genesis 32:25',
    verses: [
      { ref: 'Genesis 32:22', text: 'And rising early he took his two wives, and his two handmaids, with his eleven sons, and passed over the ford of Jaboc.' },
      { ref: 'Genesis 32:24', text: 'And Jacob being left alone, behold an angel wrestled with him till the morning.' },
      { ref: 'Genesis 32:25', text: 'And when he saw that he could not overcome him, he touched the sinew of his thigh, and forthwith it shrank.' },
    ],
    commentary: [
      'Jacob sends his family across the river and stays alone. The text says that a figure wrestled with him until morning. The Douay–Rheims calls him an angel; the Hebrew is less specific, and the Church has always read the scene as a mystery.',
      'The struggle is not a contest Jacob wins by strength. He is wounded in the thigh, and he holds on. The text gives no description of the opponent, and this project does not invent one.',
    ],
    interpretation:
      'The opponent is shown as a figure of light without a face or a name. The scene is a struggle of shadows and water, not a fight scene. The text’s ambiguity is kept.',
    catechism: [
      { ref: 'CCC 2573', summary: 'Jacob wrestles all night with a mysterious figure who refuses to reveal his name, and who blesses him before leaving.' },
      { ref: 'CCC 2573', summary: 'The spiritual tradition of the Church has retained the symbol of prayer as a battle of faith and as the triumph of perseverance.' },
    ],
    palette: { skyTop: '#0a1018', skyBottom: '#2a3440', fog: '#141c26', ground: '#242018', groundFar: '#2c261c', accent: '#ffe4b0' },
    align: 'center',
    hint: 'Alone at the ford',
  },
  {
    index: 24,
    act: 8,
    world: 'jabbok',
    mood: 2,
    numeral: 'XXIV',
    eyebrow: 'Genesis 32 · The new name',
    title: 'THY NAME SHALL BE ISRAEL',
    verseRef: 'Genesis 32:26–32',
    quote: 'Thy name shall not be called Jacob, but Israel: for if thou hast been strong against God, how much more shalt thou prevail against men?',
    quoteRef: 'Genesis 32:28',
    verses: [
      { ref: 'Genesis 32:26', text: 'And he said to him: Let me go, for it is break of day. He answered: I will not let thee go except thou bless me.' },
      { ref: 'Genesis 32:27', text: 'And he said: What is thy name? He answered: Jacob.' },
      { ref: 'Genesis 32:28', text: 'But he said: Thy name shall not be called Jacob, but Israel: for if thou hast been strong against God, how much more shalt thou prevail against men?' },
      { ref: 'Genesis 32:29', text: 'Jacob asked him: Tell me by what name art thou called? He answered: Why dost thou ask my name? And he blessed him in the same place.' },
      { ref: 'Genesis 32:30', text: 'And Jacob called the name of the place Phanuel, saying: I have seen God face to face, and my soul has been saved.' },
      { ref: 'Genesis 32:31', text: 'And immediately the sun rose upon him, after he was past Phanuel; but he halted on his foot.' },
    ],
    commentary: [
      'Jacob will not let go without a blessing. He is asked his name, and he says it: Jacob, the one who grasps. Then he is given another name: Israel.',
      'The text does not give a simple meaning for the name. It says that Jacob has been strong against God and will prevail against men. Scholars have proposed several readings of the Hebrew, and the Church has not settled on one. What the text does say is that the name is given with a blessing, and that Jacob leaves limping.',
      'He names the place Peniel, “the face of God,” because he has seen God face to face and his life has been saved. The sun rises as he passes on.',
    ],
    interpretation:
      'The name change is shown as light on the water and on the stone, not as a magical transformation. The scene keeps the text’s silence about the opponent’s identity.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob, the ancestor of the twelve tribes of Israel.' },
      { ref: 'CCC 59', summary: 'The covenant promise continues through Jacob, who is now called Israel.' },
    ],
    palette: { skyTop: '#1a2430', skyBottom: '#c9a878', fog: '#4a4438', ground: '#3a3326', groundFar: '#463d2c', accent: '#ffe8b8' },
    align: 'right',
    hint: 'Jacob becomes Israel',
  },
  {
    index: 25,
    act: 9,
    world: 'seir',
    mood: 0,
    numeral: 'XXV',
    eyebrow: 'Genesis 33 · The reunion',
    title: 'ESAU RAN TO MEET HIM',
    verseRef: 'Genesis 33:1–11',
    quote: 'And Esau ran to meet his brother, and embraced him: and clasping him fast about the neck, and kissing him, wept.',
    quoteRef: 'Genesis 33:4',
    verses: [
      { ref: 'Genesis 33:1', text: 'And Jacob lifting up his eyes, saw Esau coming, and with him four hundred men: and he divided the children of Lia and of Rachel, and of the two handmaids.' },
      { ref: 'Genesis 33:3', text: 'And he went forward and bowed down with his face to the ground seven times, until his brother came near.' },
      { ref: 'Genesis 33:4', text: 'And Esau ran to meet his brother, and embraced him: and clasping him fast about the neck, and kissing him, wept.' },
      { ref: 'Genesis 33:9', text: 'But he said: I have plenty, my brother, keep what is thine for thyself.' },
      { ref: 'Genesis 33:10', text: 'And Jacob said: Do not so I beseech thee, but if I have found favour in thy eyes, receive a little present at my hands: for I have seen thy face, as if I had seen the countenance of God: be gracious to me,' },
    ],
    commentary: [
      'Jacob bows seven times. Esau runs. The brother who planned a killing embraces the brother who stole his blessing, and both of them weep.',
      'Esau refuses the gift at first, then accepts it. The text does not explain his change of heart, and it does not pretend the past is undone. It shows a meeting, and it lets the meeting be real.',
      'Jacob says that seeing Esau’s face is like seeing the face of God. After Peniel, the brother’s face is the next place where grace is found.',
    ],
    interpretation:
      'The sunrise, the red hills and the two companies are an artistic setting. No dialogue is added; the words are Genesis 33.',
    catechism: [
      { ref: 'CCC 1442', summary: 'Christ has willed that the Church be the sign and instrument of forgiveness and reconciliation.' },
      { ref: 'CCC 2304', summary: 'Peace is the work of justice and the fruit of charity; the reunion is a beginning of peace.' },
      { ref: 'CCC 2842', summary: 'Forgiveness is a high form of charity, and it is possible only with God’s help.' },
    ],
    palette: { skyTop: '#4a5a66', skyBottom: '#f6dcaa', fog: '#c0ae88', ground: '#7a6242', groundFar: '#8d744a', accent: '#ffe8b8' },
    align: 'center',
    hint: 'Seven bows, and an embrace',
  },
  {
    index: 26,
    act: 9,
    world: 'seir',
    mood: 1,
    numeral: 'XXVI',
    eyebrow: 'Genesis 33 · The parting',
    title: 'THEY WENT THEIR WAYS',
    verseRef: 'Genesis 33:12–20',
    quote: 'And Jacob came to Socoth: where having built a house, and pitched tents, he called the name of the place Socoth, that is, Tents.',
    quoteRef: 'Genesis 33:17',
    verses: [
      { ref: 'Genesis 33:12', text: 'And he said: Let us go on together, and I will accompany thee in thy journey.' },
      { ref: 'Genesis 33:14', text: 'Let my lord go on before his servant, and I will follow on at a slow pace, according to the pace of the cattle and of the children, until I come to my lord in Seir.' },
      { ref: 'Genesis 33:17', text: 'And Jacob came to Socoth: where having built a house, and pitched tents, he called the name of the place Socoth, that is, Tents.' },
      { ref: 'Genesis 33:20', text: 'And he erected there an altar, and called it the most strong God of Israel.' },
    ],
    commentary: [
      'Esau offers to travel with Jacob. Jacob declines, politely, and says he will follow at the pace of the children and the cattle. Then he goes to Succoth instead, and later to Shechem.',
      'The reunion is real, and the separation is real too. The brothers do not live together. Jacob builds a house, pitches tents, and sets up an altar called “the most strong God of Israel.”',
    ],
    interpretation:
      'The two routes are shown on the map. The scene is an artistic setting; the altar is a simple stone structure, not a reconstruction.',
    catechism: [
      { ref: 'CCC 2304', summary: 'Peace between persons is a fragile good that must be built and protected.' },
      { ref: 'CCC 2691', summary: 'Jacob’s altar at Shechem continues the patriarchal pattern of worship at each stage.' },
    ],
    palette: { skyTop: '#5a6a62', skyBottom: '#f2d6a2', fog: '#c3b088', ground: '#6c6542', groundFar: '#7f764b', accent: '#ffe6b2' },
    align: 'left',
  },
  {
    index: 27,
    act: 10,
    world: 'canaan',
    mood: 8,
    numeral: 'XXVII',
    eyebrow: 'Genesis 34 · Dinah',
    title: 'A SHAMEFUL THING IN ISRAEL',
    verseRef: 'Genesis 34:1–31',
    quote: 'And he had done a shameful thing in Israel, and had committed fornication with Jacob’s daughter, which ought not to be done.',
    quoteRef: 'Genesis 34:7',
    verses: [
      { ref: 'Genesis 34:1', text: 'And Dina the daughter of Lia went out to see the women of that country.' },
      { ref: 'Genesis 34:2', text: 'And when Sichem the son of Hemor the Hevite, the prince of that land, saw her, he was in love with her: and took her away, and lay with her, ravishing the virgin.' },
      { ref: 'Genesis 34:7', text: 'And behold the sons of Jacob came out of the field when they heard it: and they were very wroth, because he had done a shameful thing in Israel, and had committed fornication with Jacob’s daughter, which ought not to be done.' },
      { ref: 'Genesis 34:25', text: 'And behold the third day, when the pain of the wound was greatest, two of the sons of Jacob, Simeon and Levi, the brothers of Dina, taking their swords, entered boldly into the city, and slew all the men:' },
      { ref: 'Genesis 34:30', text: 'And Jacob said to Simeon and Levi: You have troubled me, and made me hateful to the Chanaanites and Pherezites, the inhabitants of this land. We are few: they will gather themselves together and kill me; and both I and my house shall be destroyed.' },
      { ref: 'Genesis 34:31', text: 'They answered: Should they abuse our sister as a strumpet?' },
    ],
    commentary: [
      'Dinah goes out to see the women of the land. Shechem takes her and violates her. The text is brief about the act and long about its consequences.',
      'Her brothers answer with a lie and then with a massacre. Jacob objects that they have made him hated among the peoples; they answer with a question about their sister. The chapter ends without a resolution, and the text does not praise the slaughter.',
      'Dinah is given no words in the chapter. This project does not invent them. What it does is refuse to make her suffering a spectacle, and refuse to turn the story into a slogan.',
    ],
    interpretation:
      'The scene shows the town at a distance and the family in grief and anger. No violence and no assault are depicted. The text is read in the panel, not staged.',
    catechism: [
      { ref: 'CCC 2356', summary: 'Rape is always a grave sin, an act of violence against the dignity of the person.' },
      { ref: 'CCC 2268', summary: 'The fifth commandment forbids direct and intentional killing; the massacre is not presented as justice.' },
      { ref: 'CCC 2302', summary: 'Anger and the desire for revenge must be mastered; vengeance belongs to God.' },
    ],
    palette: { skyTop: '#3a3f48', skyBottom: '#b99a70', fog: '#7d7260', ground: '#544c34', groundFar: '#635a3c', accent: '#ffd9a0' },
    align: 'center',
    hint: 'Read this chapter with care',
  },
  {
    index: 28,
    act: 11,
    world: 'bethel',
    mood: 3,
    numeral: 'XXVIII',
    eyebrow: 'Genesis 35 · Return to Bethel',
    title: 'ARISE, AND GO UP TO BETHEL',
    verseRef: 'Genesis 35:1–15',
    quote: 'Thou shalt not be called any more Jacob, but Israel shall be thy name. And he called him Israel.',
    quoteRef: 'Genesis 35:10',
    verses: [
      { ref: 'Genesis 35:1', text: 'In the meantime God said to Jacob: Arise, and go up to Bethel, and dwell there, and make there an altar to God, who appeared to thee when thou didst flee from Esau thy brother.' },
      { ref: 'Genesis 35:2', text: 'And Jacob having called together all his household, said: Cast away the strange gods that are among you, and be cleansed, and change your garments.' },
      { ref: 'Genesis 35:10', text: 'Saying: Thou shalt not be called any more Jacob, but Israel shall be thy name. And he called him Israel.' },
      { ref: 'Genesis 35:11', text: 'And said to him: I am God Almighty, increase thou and be multiplied. Nations and peoples of nations shall be from thee, and kings shall come out of thy loins.' },
      { ref: 'Genesis 35:12', text: 'And the land which I gave to Abraham and Isaac, I will give to thee, and to thy seed after thee.' },
    ],
    commentary: [
      'God sends Jacob back to Bethel, the place of the dream. Jacob tells his household to put away the strange gods, to purify themselves and to change their garments.',
      'At Bethel the name is given again, and the promise is repeated in its fullest form: nations, kings, the land given to Abraham and Isaac. The return is a return to the beginning of his vocation.',
    ],
    interpretation:
      'The stone, the altar and the household are an artistic setting. The scene does not depict God; the words are the text of Genesis 35.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob, and the name Israel is confirmed.' },
      { ref: 'CCC 59', summary: 'The promise given to Abraham and Isaac is given again to Jacob and his descendants.' },
    ],
    palette: { skyTop: '#2a3444', skyBottom: '#c9a878', fog: '#6a6250', ground: '#4a4432', groundFar: '#574f38', accent: '#ffe6b4' },
    align: 'left',
  },
  {
    index: 29,
    act: 11,
    world: 'road',
    mood: 1,
    numeral: 'XXIX',
    eyebrow: 'Genesis 35 · Rachel',
    title: 'THE SON OF MY PAIN',
    verseRef: 'Genesis 35:16–20',
    quote: 'And when her soul was departing for pain, and death was now at hand, she called the name of her son Benoni, that is, The son of my pain: but his father called him Benjamin, that is, The son of the right hand.',
    quoteRef: 'Genesis 35:18',
    verses: [
      { ref: 'Genesis 35:16', text: 'And going forth from thence, he came in the spring time to the land which leadeth to Ephrata: wherein when Rachel was in travail,' },
      { ref: 'Genesis 35:17', text: 'By reason of her hard labour she began to be in danger, and the midwife said to her: Fear not, for thou shalt have this son also.' },
      { ref: 'Genesis 35:18', text: 'And when her soul was departing for pain, and death was now at hand, she called the name of her son Benoni, that is, The son of my pain: but his father called him Benjamin, that is, The son of the right hand.' },
      { ref: 'Genesis 35:19', text: 'So Rachel died, and was buried in the highway that leadeth to Ephrata, this is Bethlehem.' },
    ],
    commentary: [
      'Rachel dies on the road, giving birth to her second son. She names him Benoni, “son of my pain.” Jacob names him Benjamin, “son of the right hand.”',
      'The two names are kept side by side in the text. The mother’s pain is not erased by the father’s name. Rachel is buried by the road to Ephrath, and the place is remembered.',
    ],
    interpretation:
      'The road, the tent and the grave are an artistic setting. The scene is quiet and does not depict the birth.',
    catechism: [
      { ref: 'CCC 2374', summary: 'Children are a gift of God, and the cost of bringing them into the world is part of the story.' },
      { ref: 'CCC 1012', summary: 'The Christian understanding of death is rooted in the hope of resurrection.' },
    ],
    palette: { skyTop: '#4a4a52', skyBottom: '#d8b98c', fog: '#a08e72', ground: '#6e6042', groundFar: '#7f7049', accent: '#ffe3b0' },
    align: 'right',
  },
  {
    index: 30,
    act: 12,
    world: 'seir',
    mood: 2,
    numeral: 'XXX',
    eyebrow: 'Genesis 35–36 · Isaac and Esau',
    title: 'HIS SONS BURIED HIM',
    verseRef: 'Genesis 35:27–29 · 36:1–8',
    quote: 'And being spent with age he died, and was gathered to his people, being old: and his sons Esau and Jacob buried him.',
    quoteRef: 'Genesis 35:29',
    verses: [
      { ref: 'Genesis 35:27', text: 'And he came to Isaac his father in Mambre, the city of Arbee, this is Hebron: wherein Abraham and Isaac sojourned.' },
      { ref: 'Genesis 35:28', text: 'And the days of Isaac were a hundred and eighty years.' },
      { ref: 'Genesis 35:29', text: 'And being spent with age he died, and was gathered to his people, being old: and his sons Esau and Jacob buried him.' },
      { ref: 'Genesis 36:1', text: 'And these are the generations of Esau, the same is Edom.' },
      { ref: 'Genesis 36:8', text: 'And Esau dwelt in mount Seir: he is Edom.' },
    ],
    commentary: [
      'Isaac dies at a hundred and eighty, and his two sons bury him together. The last scene of his life is the same as his father’s: two brothers, one grave, a promise that continues.',
      'The generations of Esau are then given in full. Esau is Edom, and his descendants become a people. The text gives them their own genealogy, their own chiefs and their own land. The promise runs through Jacob, but Esau is not erased.',
    ],
    interpretation:
      'The burial and the red hills of Seir are an artistic setting. The genealogies are given as text and as a family tree, not as a chronology.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise continues through Jacob, while Esau becomes the father of Edom.' },
      { ref: 'CCC 61', summary: 'God’s plan unfolds through a history of real families, with real griefs and real graves.' },
    ],
    palette: { skyTop: '#4a5a66', skyBottom: '#e8c894', fog: '#b09a78', ground: '#7a5f42', groundFar: '#8a6f4c', accent: '#ffe2ae' },
    align: 'center',
  },
  {
    index: 31,
    act: 12,
    world: 'canaan',
    mood: 9,
    numeral: 'XXXI',
    eyebrow: 'Genesis 35–36 · The twelve branches',
    title: 'THE HOUSE OF ISRAEL',
    subtitle: 'One son would change the destiny of his family.',
    verseRef: 'Genesis 35:11 · 37:1–2',
    quote: 'Nations and peoples of nations shall be from thee, and kings shall come out of thy loins.',
    quoteRef: 'Genesis 35:11',
    verses: [
      { ref: 'Genesis 35:11', text: 'And said to him: I am God Almighty, increase thou and be multiplied. Nations and peoples of nations shall be from thee, and kings shall come out of thy loins.' },
      { ref: 'Genesis 35:22', text: 'And the sons of Jacob were twelve in number:' },
      { ref: 'Genesis 35:23', text: 'The sons of Lia: Ruben the firstborn, and Simeon, and Levi, and Juda, and Issachar, and Zabulon.' },
      { ref: 'Genesis 35:24', text: 'The sons of Rachel: Joseph and Benjamin.' },
      { ref: 'Genesis 35:25', text: 'The sons of Bala, Rachel’s handmaid: Dan and Nephthali.' },
      { ref: 'Genesis 35:26', text: 'The sons of Zelpha, Lia’s handmaid: Gad and Aser: these are the sons of Jacob, that were born to him in Mesopotamia of Syria.' },
    ],
    commentary: [
      'The house of Jacob is now twelve sons and a daughter. The text lists them by mother, and the list is the foundation of the twelve tribes.',
      'The tribes themselves, their territories and their later history belong to the books that follow. What Genesis gives is a family, and the promise that nations and kings will come from it.',
      'The story does not end here. It turns toward Joseph, and toward Egypt.',
    ],
    interpretation:
      'The closing image is a family tree with twelve branches and a silhouette, not a biblical event. It is a transition to Part 07, which has not been built.',
    catechism: [
      { ref: 'CCC 62', summary: 'The patriarchs and the people of Israel are prepared by God for the coming of Christ.' },
      { ref: 'CCC 63', summary: 'Israel is the priestly people of God, chosen to receive his word and to prepare the Messiah.' },
    ],
    palette: { skyTop: '#3f4d58', skyBottom: '#f6dfb2', fog: '#c2b090', ground: '#6b6042', groundFar: '#7f7350', accent: '#fff0c8' },
    align: 'center',
    hint: 'Twelve branches',
  },
]

export const JACOB_STORY = JACOB_CHAPTERS.filter((chapter) => chapter.index > 1)

/* ---------- Discoveries ---------- */

export interface JacobDiscovery {
  id: string
  title: string
  reference: string
  body: string
  verse?: string
  catechism?: string
}

export const JACOB_DISCOVERIES: JacobDiscovery[] = [
  {
    id: 'isaac',
    title: 'Isaac',
    reference: 'Genesis 25:19–28',
    body: 'The son of the promise, now the father of twins. He prays for Rebekah, digs wells, and blesses his sons. He is old and blind when the blessing is taken by deceit.',
    catechism: 'CCC 59',
  },
  {
    id: 'rebekah',
    title: 'Rebekah',
    reference: 'Genesis 25:21–28 · 27:5–17',
    body: 'She consults the Lord about the struggle in her womb, and she plans the deception of Isaac. The text gives her both the oracle and the scheme.',
  },
  {
    id: 'birthright',
    title: 'The birthright',
    reference: 'Genesis 25:29–34',
    body: 'The firstborn’s share and standing. Esau sells it for bread and pottage, and the text says he made little account of what he had sold.',
    verse: 'And so taking bread and the pottage of lentils, he ate, and drank, and went his way; making little account of having sold his first birthright.',
    catechism: 'CCC 1730',
  },
  {
    id: 'well-isaac',
    title: 'The wells of Isaac',
    reference: 'Genesis 26:12–22',
    body: 'Isaac reopens the wells of Abraham. Two are disputed, and he names them Calumny and Enmity. The third is left in peace, and he names it Room.',
  },
  {
    id: 'blessing',
    title: 'The blessing of Isaac',
    reference: 'Genesis 27:27–29',
    body: 'Dew, grain, wine, peoples and brothers. The blessing is the covenant promise, and Jacob takes it by a lie.',
    verse: 'God give thee of the dew of heaven, and of the fatness of the earth, abundance of corn and wine.',
  },
  {
    id: 'stone-bethel',
    title: 'The stone of Bethel',
    reference: 'Genesis 28:18–22',
    body: 'Jacob sets up the stone he slept on, pours oil on it, and calls the place the house of God. The stone becomes a memorial of the dream.',
  },
  {
    id: 'ladder',
    title: 'The ladder',
    reference: 'Genesis 28:12',
    body: 'A stairway standing on the earth with its top in heaven, and angels going up and down. The Gospel of John later applies the image to the Son of Man.',
    verse: 'And he saw in his sleep a ladder standing upon the earth, and the top thereof touching heaven: the angels also of God ascending and descending by it;',
    catechism: 'CCC 2573',
  },
  {
    id: 'well-haran',
    title: 'The well at Haran',
    reference: 'Genesis 29:1–12',
    body: 'A well closed with a great stone, flocks waiting, and Rachel arriving with her father’s sheep. Jacob rolls the stone away and weeps.',
  },
  {
    id: 'leah',
    title: 'Leah',
    reference: 'Genesis 29:16–35',
    body: 'The elder daughter, given to Jacob without her consent being recorded. She bears six sons and a daughter, and her names for her children carry her pain.',
  },
  {
    id: 'rachel',
    title: 'Rachel',
    reference: 'Genesis 29:16–30 · 35:16–20',
    body: 'The younger daughter, loved by Jacob, mother of Joseph and Benjamin. She dies on the road to Ephrath and is buried there.',
  },
  {
    id: 'wrestling',
    title: 'The struggle at the Jabbok',
    reference: 'Genesis 32:22–32',
    body: 'Jacob is left alone and wrestles until morning. He is wounded, he asks for a blessing, and he receives a new name. The text does not name his opponent.',
    catechism: 'CCC 2573',
  },
  {
    id: 'peniel',
    title: 'Peniel',
    reference: 'Genesis 32:30–31',
    body: 'Jacob names the place “the face of God,” because he has seen God face to face and his life has been saved. The sun rises as he passes on, and he is limping.',
  },
  {
    id: 'reunion',
    title: 'The reunion',
    reference: 'Genesis 33:1–11',
    body: 'Esau runs to Jacob, embraces him and weeps. The brother who planned a killing meets the brother who stole his blessing.',
    verse: 'And Esau ran to meet his brother, and embraced him: and clasping him fast about the neck, and kissing him, wept.',
    catechism: 'CCC 1442',
  },
  {
    id: 'dinah',
    title: 'Dinah',
    reference: 'Genesis 34',
    body: 'The daughter of Leah. She is violated by Shechem, and her brothers answer with a massacre. The text gives her no words, and this project does not invent them.',
    catechism: 'CCC 2356',
  },
  {
    id: 'rachel-tomb',
    title: 'The grave of Rachel',
    reference: 'Genesis 35:19–20',
    body: 'Rachel is buried by the road to Ephrath, and Jacob sets a pillar on her grave. The place is remembered in the text.',
  },
  {
    id: 'twelve',
    title: 'The twelve sons',
    reference: 'Genesis 35:22–26',
    body: 'Six sons of Leah, two of Rachel, two of Bilhah and two of Zilpah. The list is the foundation of the twelve tribes, which are organised later in the Bible.',
  },
]

export const JACOB_DISCOVERY_BY_ID: Record<string, JacobDiscovery> = Object.fromEntries(
  JACOB_DISCOVERIES.map((item) => [item.id, item]),
)

export const JACOB_TIMELINE = JACOB_CHAPTERS.map((chapter) => ({
  index: chapter.index,
  numeral: chapter.numeral,
  title: chapter.title,
  reference: chapter.verseRef,
  act: chapter.act,
}))
