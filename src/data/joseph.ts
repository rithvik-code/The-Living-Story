/**
 * Joseph — Genesis 37:1–50:26.
 *
 * Scripture: Douay–Rheims (Challoner), public domain, taken from the generated
 * `josephBible.ts` so quotations are exact. The text keeps the Douay spelling
 * of names ("Juda", "Thamar", "Phares", "Putiphar", "Gessen").
 * Commentary is written for this project and kept apart from the sacred text.
 * Catechism references are summaries in our own words, not verbatim quotations.
 */

import type { Verse, CatechismNote, Palettes } from './creation'
import { GENESIS_37_50 } from './josephBible'

export type JosephWorld =
  | 'canaan'
  | 'dothan'
  | 'tamar'
  | 'potiphar'
  | 'prison'
  | 'palace'
  | 'granary'
  | 'goshen'
  | 'genesis'

export type DreamKind = 'sheaves' | 'stars' | 'cupbearer' | 'baker' | 'cows' | 'grain'

export type MotifKind = 'coat' | 'pit' | 'cup' | 'grain' | 'bones'

export interface JosephChapter {
  index: number
  act: number
  world: JosephWorld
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
  dream?: DreamKind
  motif?: MotifKind
}

const verse = (chapter: number, number: number): Verse => {
  const found = GENESIS_37_50[chapter]?.find((entry) => entry.n === number)
  if (!found) throw new Error(`Missing Genesis ${chapter}:${number} in the Douay–Rheims data`)
  return { ref: `Genesis ${chapter}:${number}`, text: found.text }
}

const V = (chapter: number, ...numbers: number[]): Verse[] => numbers.map((number) => verse(chapter, number))

const palette = (
  skyTop: string,
  skyBottom: string,
  fog: string,
  ground: string,
  groundFar: string,
  accent: string,
): Palettes => ({ skyTop, skyBottom, fog, ground, groundFar, accent })

const ROMAN = [
  '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII',
  'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV',
  'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX', 'XXXI', 'XXXII', 'XXXIII', 'XXXIV', 'XXXV',
  'XXXVI', 'XXXVII',
]

export const JOSEPH_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary, profiles, family tree and visual notes belong to this project. Catechism references are summaries, not quotations.'

export const JOSEPH_ACTS = [
  { key: 'opening', numeral: '0', title: 'The favoured son', reference: 'Genesis 37:1–11', range: [0, 1] },
  { key: 'dreams', numeral: 'I', title: 'Dreams and the coat', reference: 'Genesis 37:1–11', range: [2, 5] },
  { key: 'betrayal', numeral: 'II', title: 'Betrayal in the wilderness', reference: 'Genesis 37:12–36', range: [6, 10] },
  { key: 'judah', numeral: 'III', title: 'Judah and Tamar', reference: 'Genesis 38', range: [11, 13] },
  { key: 'potiphar', numeral: 'IV', title: 'Potiphar’s house', reference: 'Genesis 39:1–20', range: [14, 15] },
  { key: 'prison', numeral: 'V', title: 'The prison', reference: 'Genesis 39:21–40:23', range: [16, 18] },
  { key: 'pharaoh', numeral: 'VI', title: 'Pharaoh’s dreams', reference: 'Genesis 41:1–36', range: [19, 22] },
  { key: 'rise', numeral: 'VII', title: 'Rise and famine', reference: 'Genesis 41:37–57', range: [23, 24] },
  { key: 'brothers', numeral: 'VIII', title: 'The brothers in Egypt', reference: 'Genesis 42', range: [25, 26] },
  { key: 'benjamin', numeral: 'IX', title: 'Benjamin and the cup', reference: 'Genesis 43–44', range: [27, 29] },
  { key: 'reveal', numeral: 'X', title: 'Joseph reveals himself', reference: 'Genesis 45:1–15', range: [30, 30] },
  { key: 'goshen', numeral: 'XI', title: 'Jacob comes to Egypt', reference: 'Genesis 45:16–47:31', range: [31, 33] },
  { key: 'blessing', numeral: 'XII', title: 'Jacob blesses his sons', reference: 'Genesis 48–49', range: [34, 34] },
  { key: 'end', numeral: 'XIII', title: 'The end of Genesis', reference: 'Genesis 49:29–50:26', range: [35, 37] },
] as const

/* ---------- Palettes ---------- */

const P = {
  canaanDawn: palette('#2a3444', '#f2d39a', '#c9b287', '#6a6240', '#7d7248', '#ffe6b0'),
  canaanDay: palette('#5c6a6a', '#efd6a6', '#c2b48f', '#6f6a45', '#847a50', '#ffe4b0'),
  canaanGold: palette('#4a5a66', '#f6dcaa', '#c6b48e', '#5e5a38', '#6e6743', '#ffe8b8'),
  canaanGrief: palette('#3a4050', '#c9a878', '#8f8270', '#4c4a36', '#5c5840', '#d8c39a'),
  dothanDay: palette('#6a7468', '#ead0a0', '#c4b08a', '#6f6442', '#84764e', '#ffe2a8'),
  dothanDusk: palette('#3b4658', '#d8a878', '#a08a70', '#5a4c36', '#6a5940', '#e8c48c'),
  dothanPit: palette('#242c38', '#6f6250', '#4a4438', '#3a3528', '#474232', '#c9b48a'),
  tamarDay: palette('#7a6a5a', '#e8c898', '#bda27e', '#6a5a40', '#7e6c4a', '#ffdba0'),
  tamarDusk: palette('#4a4050', '#c99a78', '#8a705e', '#524432', '#635238', '#e8bc84'),
  egyptDay: palette('#4a6a78', '#f4dcae', '#d4bd92', '#a08a5e', '#b09a6a', '#ffe6a8'),
  egyptGold: palette('#3a5a72', '#f8dca0', '#d8c090', '#a89260', '#bca470', '#ffdf98'),
  egyptCourt: palette('#4e6e7a', '#f6d8a2', '#d0b88c', '#9c865c', '#ac9668', '#ffe0a0'),
  egyptNight: palette('#1c2a3a', '#3a5068', '#2a3848', '#3a3a34', '#4a4a40', '#c9d8e8'),
  prisonDark: palette('#10161e', '#2a3440', '#1a222c', '#282a28', '#32342e', '#9fb4c8'),
  prisonDawn: palette('#2a3444', '#8a8a78', '#4a4e50', '#3a3a30', '#48483a', '#d8d0b8'),
  palaceGold: palette('#3a5a72', '#f8dca0', '#d8c090', '#a89260', '#bca470', '#ffdf98'),
  palaceDeep: palette('#22384e', '#c9a878', '#7a6a58', '#7a6848', '#8a7854', '#ffe0a0'),
  granaryDay: palette('#5a6a64', '#f4dca6', '#d0b88a', '#a08a52', '#b49a5e', '#ffe4a0'),
  granaryFamine: palette('#6a6250', '#d8b888', '#b09a74', '#8a7a52', '#9a8860', '#e8d0a0'),
  goshenDay: palette('#4a6a68', '#f2dcae', '#c8bc96', '#6a7048', '#7c8052', '#ffe6b0'),
  goshenGreen: palette('#3f6266', '#e8d8a8', '#a8b08a', '#5a6a44', '#6c7a4e', '#ffe2a0'),
  goshenDusk: palette('#3a4a58', '#d8b088', '#90806a', '#4c4c38', '#5c5a40', '#e8c890'),
  genesisNight: palette('#060a16', '#1a2440', '#0c1220', '#141824', '#1c2030', '#dfe8f8'),
  genesisDawn: palette('#1a2a44', '#f2d8a8', '#7a7a78', '#5a5840', '#6a6848', '#ffe8bc'),
}

/* ---------- Chapters ---------- */

export const JOSEPH_CHAPTERS: JosephChapter[] = [
  {
    index: 0,
    act: 0,
    world: 'canaan',
    mood: 0,
    numeral: ROMAN[0],
    eyebrow: 'Genesis 37 · The promise becomes a family',
    title: 'THE PROMISE HAD GROWN INTO A FAMILY',
    subtitle: 'But within that family, a new story was about to unfold.',
    verseRef: 'Genesis 37:1–2',
    quote: verse(37, 1).text,
    quoteRef: 'Genesis 37:1',
    verses: V(37, 1, 2, 3),
    commentary: [
      'The promise once given to one man is now a household: twelve sons, a daughter, flocks, tents and a long history. Genesis does not pause to admire it. It turns at once to one boy in that house.',
      'Joseph is seventeen, feeding the flock with his brothers. The text names the favouritism before it names the coat, and it will not let the family forget either.',
    ],
    interpretation:
      'The family tree and the camera moving over the settlement are an editorial image. The title is a narrative heading, not a line of Scripture.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s plan of salvation begins with Abraham and continues through the patriarchs and their families.' },
      { ref: 'CCC 2204', summary: 'The family is a domestic church, a community of faith and love; Genesis shows how deeply families can wound as well as shelter.' },
    ],
    palette: P.canaanDawn,
    align: 'center',
    hint: 'A family, and a favourite',
  },
  {
    index: 1,
    act: 0,
    world: 'canaan',
    mood: 1,
    numeral: ROMAN[1],
    eyebrow: 'Genesis 37–50 · A story of providence',
    title: 'JOSEPH',
    subtitle: 'Dreams, betrayal and forgiveness.',
    verseRef: 'Genesis 37:2–4',
    quote: verse(37, 3).text,
    quoteRef: 'Genesis 37:3',
    verses: V(37, 2, 3, 4),
    commentary: [
      'The last great narrative of Genesis belongs to a son who is loved, hated, sold, enslaved, imprisoned, forgotten, remembered and finally raised up. It is a story about what people mean by evil and what God means by good.',
      'The text will not simplify anyone. Jacob loves one son too much. The brothers hate too easily. Joseph talks too freely. And God is at work through all of it without approving any of the sin.',
    ],
    interpretation:
      'The title is an editorial heading. The golden landscape and the family settlement are artistic settings, not reconstructions.',
    catechism: [
      { ref: 'CCC 312', summary: 'God can bring a good out of the consequences of evil, even moral evil, without being its cause.' },
      { ref: 'CCC 313', summary: 'God works all things for the good of those who love him, though the path may pass through suffering.' },
    ],
    palette: P.canaanGold,
    align: 'center',
    hint: 'The favoured son',
  },
  {
    index: 2,
    act: 1,
    world: 'canaan',
    mood: 2,
    numeral: ROMAN[2],
    eyebrow: 'Genesis 37 · The father’s love',
    title: 'ISRAEL LOVED JOSEPH',
    verseRef: 'Genesis 37:1–4',
    quote: verse(37, 3).text,
    quoteRef: 'Genesis 37:3',
    verses: V(37, 1, 2, 3, 4),
    commentary: [
      'Jacob loves Joseph because he is the son of his old age. The text says so plainly, and it also says what the other sons saw: a father whose love was not divided equally.',
      'Favouritism is not a small thing in Genesis. It sets brother against brother, and it is the first crack in the family through which the whole story will run.',
    ],
    interpretation:
      'The figures are symbolic. The light falls on Joseph because the narrative does; the scene does not claim to know his face or his clothes.',
    catechism: [
      { ref: 'CCC 2538', summary: 'The tenth commandment requires that envy be banished from the human heart.' },
      { ref: 'CCC 2539', summary: 'Envy is a capital sin: it grieves at another’s good and can wish them harm.' },
    ],
    palette: P.canaanDay,
    align: 'left',
    hint: 'A father’s partial love',
  },
  {
    index: 3,
    act: 1,
    world: 'canaan',
    mood: 3,
    numeral: ROMAN[3],
    eyebrow: 'Genesis 37 · The garment',
    title: 'A COAT OF DIVERS COLOURS',
    verseRef: 'Genesis 37:3–4',
    quote: verse(37, 3).text,
    quoteRef: 'Genesis 37:3',
    verses: V(37, 3, 4),
    commentary: [
      'The Hebrew expression behind “a coat of divers colours” is debated. It may mean a long tunic with sleeves, a garment of many pieces, or a royal-style robe. The text does not describe its fabric, dye or pattern.',
      'What Genesis does say is that Jacob made it for Joseph, that the brothers saw what it meant, and that they could no longer speak peaceably to him. The garment is a sign of favour before it is a piece of clothing.',
    ],
    interpretation:
      'The coat shown here is an artistic stand-in, deliberately plain. Its colour is suggested, not claimed. The text gives no description of the original garment.',
    catechism: [
      { ref: 'CCC 2538', summary: 'Envy begins in the heart and is fed by comparison; the brothers’ hatred grows around a gift.' },
      { ref: 'CCC 2204', summary: 'Within the family, partiality can become a wound that shapes a whole life.' },
    ],
    palette: P.canaanGold,
    align: 'right',
    hint: 'A gift that divided a house',
    motif: 'coat',
  },
  {
    index: 4,
    act: 1,
    world: 'canaan',
    mood: 4,
    numeral: ROMAN[4],
    eyebrow: 'Genesis 37 · The first dream',
    title: 'THE SHEAVES BOWED DOWN',
    verseRef: 'Genesis 37:5–8',
    quote: verse(37, 7).text,
    quoteRef: 'Genesis 37:7',
    verses: V(37, 5, 6, 7, 8),
    commentary: [
      'Joseph dreams of harvest sheaves. His own sheaf stands upright, and the sheaves of his brothers gather round and bow. The dream is agricultural, ordinary and unmistakably about rank.',
      'He tells it without hesitation. The brothers answer with a question that is already a threat: shalt thou be our king? The text says the dream fed their envy.',
    ],
    interpretation:
      'The dream is shown as a field of standing sheaves, not as a vision of the future. Genesis records the dream and the reaction to it; it does not give every later fulfilment in advance.',
    catechism: [
      { ref: 'CCC 218', summary: 'God is free in his choices; his election is a gift, never a claim of superiority.' },
      { ref: 'CCC 2116', summary: 'Divination is forbidden. Joseph’s dreams are presented as God-given, not as a technique for controlling the future.' },
    ],
    palette: P.canaanGold,
    align: 'left',
    hint: 'Eleven sheaves bow',
    dream: 'sheaves',
  },
  {
    index: 5,
    act: 1,
    world: 'canaan',
    mood: 5,
    numeral: ROMAN[5],
    eyebrow: 'Genesis 37 · The second dream',
    title: 'SUN, MOON AND ELEVEN STARS',
    verseRef: 'Genesis 37:9–11',
    quote: verse(37, 9).text,
    quoteRef: 'Genesis 37:9',
    verses: V(37, 9, 10, 11),
    commentary: [
      'The second dream widens the first: not only eleven brothers but the sun and moon and eleven stars bow before Joseph. His father understands the shape of it at once and rebukes him.',
      'Yet the text adds a quiet sentence that keeps the story open: his brothers envied him, but his father considered the thing with himself. Jacob does not dismiss it.',
    ],
    interpretation:
      'The sky is a symbolic field of lights, not an astronomical diagram. Genesis does not identify the sun and moon beyond the family reading Jacob himself gives.',
    catechism: [
      { ref: 'CCC 2115', summary: 'Astrology and the reading of the stars as fate are rejected; the stars are creatures, not powers over human lives.' },
      { ref: 'CCC 2573', summary: 'God guides the patriarchs through dreams and visits, forming a people for himself.' },
    ],
    palette: P.canaanDawn,
    align: 'right',
    hint: 'The heavens bow',
    dream: 'stars',
  },
  {
    index: 6,
    act: 2,
    world: 'dothan',
    mood: 0,
    numeral: ROMAN[6],
    eyebrow: 'Genesis 37 · Sent to the flock',
    title: 'I AM READY',
    verseRef: 'Genesis 37:12–17',
    quote: verse(37, 14).text,
    quoteRef: 'Genesis 37:14',
    verses: V(37, 12, 13, 14, 15, 16, 17),
    commentary: [
      'Jacob sends Joseph to look for his brothers among the flocks. Joseph answers with a single willing word, “I am ready,” and sets out from the vale of Hebron.',
      'He wanders at Shechem until a man points him toward Dothan. The text gives no dialogue beyond the exchange; the loneliness of the road is the setting, not a speech.',
    ],
    interpretation:
      'The open land and the distant flocks are an artistic landscape. The path is composed for the camera; its exact line is unknown.',
    catechism: [
      { ref: 'CCC 2570', summary: 'The patriarchs live before God with trust and obedience, even when they do not know what awaits them.' },
      { ref: 'CCC 1808', summary: 'Fortitude strengthens the resolve to do what is right in the face of danger and fear.' },
    ],
    palette: P.dothanDay,
    align: 'left',
    hint: 'The road to Dothain',
  },
  {
    index: 7,
    act: 2,
    world: 'dothan',
    mood: 1,
    numeral: ROMAN[7],
    eyebrow: 'Genesis 37 · The plot',
    title: 'BEHOLD THE DREAMER COMETH',
    verseRef: 'Genesis 37:18–22',
    quote: verse(37, 20).text,
    quoteRef: 'Genesis 37:20',
    verses: V(37, 18, 19, 20, 21, 22),
    commentary: [
      'They see him from a distance and plan to kill him. The mockery is precise: “Behold the dreamer cometh.” They mean to destroy the dream by destroying the one who dreamed it.',
      'Reuben intervenes, not with a speech about mercy but with a plan to save him: do not shed his blood, cast him into the pit. The text says his reason plainly, that he might restore him to his father.',
    ],
    interpretation:
      'The brothers are shown as silhouettes, not as portraits. The scene does not stage the killing they discuss; it holds the moment of decision.',
    catechism: [
      { ref: 'CCC 2306', summary: 'Every human life is sacred; anger and envy do not justify the taking of a life.' },
      { ref: 'CCC 2539', summary: 'Envy can grow into hatred and the desire to destroy another’s good.' },
    ],
    palette: P.dothanDusk,
    align: 'right',
    hint: 'A plan against the dreamer',
  },
  {
    index: 8,
    act: 2,
    world: 'dothan',
    mood: 2,
    numeral: ROMAN[8],
    eyebrow: 'Genesis 37 · The pit',
    title: 'AN OLD PIT, WHERE THERE WAS NO WATER',
    verseRef: 'Genesis 37:23–24',
    quote: verse(37, 24).text,
    quoteRef: 'Genesis 37:24',
    verses: V(37, 23, 24),
    commentary: [
      'They strip him of the coat and put him in an empty cistern. There is no violence described beyond that, and no words from Joseph are recorded here. The silence is part of the horror.',
      'The pit is not a grave, but it is a place from which a boy cannot climb. Genesis lets the reader feel the depth of it without adding detail.',
    ],
    interpretation:
      'The pit is shown from above and from a short distance. The sequence is restrained: the garment is removed, and the scene cuts away rather than dwelling on fear.',
    catechism: [
      { ref: 'CCC 309', summary: 'Providence does not remove the reality of evil or the suffering it causes.' },
      { ref: 'CCC 310', summary: 'God can bring good from evil, but the evil itself remains evil.' },
    ],
    palette: P.dothanPit,
    align: 'left',
    hint: 'The silence in the cistern',
    motif: 'pit',
  },
  {
    index: 9,
    act: 2,
    world: 'dothan',
    mood: 3,
    numeral: ROMAN[9],
    eyebrow: 'Genesis 37 · The sale',
    title: 'SOLD FOR TWENTY PIECES OF SILVER',
    verseRef: 'Genesis 37:25–28',
    quote: verse(37, 28).text,
    quoteRef: 'Genesis 37:28',
    verses: V(37, 25, 26, 27, 28),
    commentary: [
      'They sit down to eat while Joseph is in the pit. A caravan of Ismaelites comes from Galaad with spices and balm, and Judah proposes a sale instead of a killing.',
      'The text names both Ismaelites and Madianite merchants, and it does not smooth the overlap away. Joseph is drawn up and sold for twenty pieces of silver, and they lead him into Egypt.',
    ],
    interpretation:
      'The caravan is a restrained artistic reconstruction. The text does not describe the traders’ appearance, route or dress, and this scene does not invent them.',
    catechism: [
      { ref: 'CCC 2414', summary: 'Human trafficking and the sale of persons are grave offences against human dignity.' },
      { ref: 'CCC 1807', summary: 'Justice gives to each what is due; selling a brother denies his very humanity.' },
    ],
    palette: P.dothanDusk,
    align: 'right',
    hint: 'The road into Egypt',
  },
  {
    index: 10,
    act: 2,
    world: 'canaan',
    mood: 6,
    numeral: ROMAN[10],
    eyebrow: 'Genesis 37 · The garment again',
    title: 'A BEAST HATH DEVOURED HIM',
    verseRef: 'Genesis 37:29–36',
    quote: verse(37, 33).text,
    quoteRef: 'Genesis 37:33',
    verses: V(37, 29, 30, 31, 32, 33, 34, 35, 36),
    commentary: [
      'The brothers dip the coat in the blood of a kid and bring it to their father. They do not lie outright; they ask him to identify it. Jacob draws the conclusion they want, and the deception is complete.',
      'Jacob tears his garments and refuses comfort. He believes he will go down to his son mourning. The text lets his grief stand without correcting it, because he does not yet know the truth.',
    ],
    interpretation:
      'The garment is the visual centre of the scene. The blood is suggested, not shown in detail; the camera stays with Jacob’s grief rather than the slaughter of the animal.',
    catechism: [
      { ref: 'CCC 2477', summary: 'Deception and the manipulation of another’s judgment are offences against truth and charity.' },
      { ref: 'CCC 2843', summary: 'Forgiveness is a high cost; the wound of betrayal is real and cannot be talked away.' },
    ],
    palette: P.canaanGrief,
    align: 'left',
    hint: 'The father believes the lie',
  },
  {
    index: 11,
    act: 3,
    world: 'tamar',
    mood: 0,
    numeral: ROMAN[11],
    eyebrow: 'Genesis 38 · A family thread',
    title: 'JUDA DEPARTED FROM HIS BRETHREN',
    verseRef: 'Genesis 38:1–11',
    quote: verse(38, 11).text,
    quoteRef: 'Genesis 38:11',
    verses: V(38, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11),
    commentary: [
      'Genesis interrupts the Joseph story to follow Judah. He leaves his brothers, marries a Canaanite woman, and his sons Er and Onan are described as wicked; the text says they die, without explaining the judgement further.',
      'Tamar is given to Er, then to Onan, and then told to wait for Shelah. Judah’s fear for his remaining son leaves her stranded in her father’s house. The narrative is frank about the injustice without making her a symbol only.',
    ],
    interpretation:
      'The town and household are an artistic setting. The deaths of Er and Onan are reported, not staged; the scene keeps its distance from the details the text withholds.',
    catechism: [
      { ref: 'CCC 1807', summary: 'Justice requires giving each person their due; Tamar is denied the protection and future the family owes her.' },
      { ref: 'CCC 2204', summary: 'The family is meant to be a place of belonging; Genesis shows what happens when a family closes its door.' },
    ],
    palette: P.tamarDay,
    align: 'left',
    hint: 'A widow in her father’s house',
  },
  {
    index: 12,
    act: 3,
    world: 'tamar',
    mood: 1,
    numeral: ROMAN[12],
    eyebrow: 'Genesis 38 · Tamar acts',
    title: 'SHE IS JUSTER THAN I',
    verseRef: 'Genesis 38:12–26',
    quote: verse(38, 26).text,
    quoteRef: 'Genesis 38:26',
    verses: V(38, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26),
    commentary: [
      'Tamar takes the initiative when the family fails her. She does not act from lust but from the desire for the child and the place that the levirate custom was meant to give her. The text records her plan without moralising at every step.',
      'When Judah is shown the pledge she kept, he recognises his own failure: “She is juster than I, because I did not give her to Sela, my son.” It is one of the few moments in Genesis where a man names his own fault in public.',
    ],
    interpretation:
      'The scene is staged with restraint: a veil, a road, a pledge, and the morning after. Nothing explicit is shown, and no motive is invented for either person beyond what the text says.',
    catechism: [
      { ref: 'CCC 1807', summary: 'Judah’s admission is an act of justice: he names the debt he owed and did not pay.' },
      { ref: 'CCC 1430', summary: 'Conversion begins with seeing one’s own sin honestly, as Judah does here.' },
    ],
    palette: P.tamarDusk,
    align: 'right',
    hint: 'The pledge and the recognition',
  },
  {
    index: 13,
    act: 3,
    world: 'tamar',
    mood: 2,
    numeral: ROMAN[13],
    eyebrow: 'Genesis 38 · Perez and Zerah',
    title: 'THE LINE OF JUDAH',
    verseRef: 'Genesis 38:27–30',
    quote: verse(38, 29).text,
    quoteRef: 'Genesis 38:29',
    verses: V(38, 27, 28, 29, 30),
    commentary: [
      'Tamar bears twins. The one who puts out his hand first is marked with a scarlet thread, but the other comes forth before him, and he is named Perez, “a breach.” His brother is Zerah, “scarlet.”',
      'The genealogy matters. Perez becomes an ancestor of the house of Judah, and the line runs through Boaz and Jesse to David, and in the New Testament to Joseph, the husband of Mary. The connection is supplied by later Scripture, not by Genesis 38 alone.',
    ],
    interpretation:
      'The scarlet thread and the two names are the whole image. The panel marks clearly that the line to David and to Christ is a later biblical genealogy, not a claim Genesis 38 makes for itself.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s plan continues through real, flawed families; the line of Judah is part of that history.' },
      { ref: 'CCC 64', summary: 'The Old Testament prepares for Christ, and its genealogies are read in that light by the New Testament.' },
    ],
    palette: P.tamarDay,
    align: 'left',
    hint: 'A breach, and a scarlet thread',
  },

  {
    index: 14,
    act: 4,
    world: 'potiphar',
    mood: 0,
    numeral: ROMAN[14],
    eyebrow: 'Genesis 39 · In Egypt',
    title: 'THE LORD WAS WITH JOSEPH',
    verseRef: 'Genesis 39:1–6',
    quote: verse(39, 2).text,
    quoteRef: 'Genesis 39:2',
    verses: V(39, 1, 2, 3, 4, 5, 6),
    commentary: [
      'Joseph is brought into Egypt and sold to Putiphar, an officer of Pharaoh. The text does not linger on the humiliation; it says, three times in a few verses, that the Lord was with him.',
      'Joseph rises in the household because his master sees that everything prospers in his hands. The narrative attributes the success to God, not to Joseph’s charm or luck.',
    ],
    interpretation:
      'The Egyptian house is an artistic reconstruction in mud-brick, plaster and painted timber. It does not claim to reproduce a specific excavated building.',
    catechism: [
      { ref: 'CCC 309', summary: 'God’s providence accompanies his creatures even when they are carried far from home and security.' },
      { ref: 'CCC 2426', summary: 'Human work proceeds from the image of God; honest service and skill are among its fruits.' },
    ],
    palette: P.egyptDay,
    align: 'left',
    hint: 'Favour in a foreign house',
  },
  {
    index: 15,
    act: 4,
    world: 'potiphar',
    mood: 2,
    numeral: ROMAN[15],
    eyebrow: 'Genesis 39 · The accusation',
    title: 'HOW THEN CAN I DO THIS WICKED THING?',
    verseRef: 'Genesis 39:7–20',
    quote: verse(39, 9).text,
    quoteRef: 'Genesis 39:9',
    verses: V(39, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20),
    commentary: [
      'Potiphar’s wife presses Joseph day after day. He refuses, and the reason he gives is not fear of his master but sin against God. The text is direct about the attempt and equally direct about his refusal.',
      'She keeps his garment and turns it into evidence. Joseph is imprisoned on a false charge. Genesis is emphatic that his suffering is not a punishment for guilt: the Lord had been with him, and the Lord remains with him in the prison.',
    ],
    interpretation:
      'The sequence stays at the threshold. The camera holds on Joseph’s refusal, the discarded garment and the closed door; it does not stage the accusation as a spectacle, and it never suggests that Joseph was guilty.',
    catechism: [
      { ref: 'CCC 2339', summary: 'Chastity requires self-mastery and respect for the dignity of every person; Joseph’s refusal protects both.' },
      { ref: 'CCC 2477', summary: 'False witness and slander are grave offences against truth and against the neighbour.' },
    ],
    palette: P.egyptNight,
    align: 'right',
    hint: 'A true refusal, a false charge',
  },
  {
    index: 16,
    act: 5,
    world: 'prison',
    mood: 0,
    numeral: ROMAN[16],
    eyebrow: 'Genesis 39–40 · The prison',
    title: 'THE LORD WAS WITH JOSEPH STILL',
    verseRef: 'Genesis 39:21–40:4',
    quote: verse(39, 21).text,
    quoteRef: 'Genesis 39:21',
    verses: [...V(39, 21, 22, 23), ...V(40, 1, 2, 3, 4)],
    commentary: [
      'The story does not say that Joseph’s circumstances became easy. It says that the Lord was with him and gave him favour with the keeper of the prison. He is still a prisoner, and he is not alone.',
      'Two royal servants are committed to his care, the cupbearer and the baker. They are the first link between the prison and the palace, though neither of them knows it yet.',
    ],
    interpretation:
      'The prison is architecturally distinct from the house: stone, narrow light, stored grain and a low ceiling. It is a reconstruction, not a plan of a known Egyptian jail.',
    catechism: [
      { ref: 'CCC 309', summary: 'Providence does not spare the just from suffering, but it does not abandon them in it.' },
      { ref: 'CCC 1817', summary: 'Hope is the confident expectation of God’s help and of eternal life, even when the present is dark.' },
    ],
    palette: P.prisonDark,
    align: 'left',
    hint: 'A cell, and two servants',
  },
  {
    index: 17,
    act: 5,
    world: 'prison',
    mood: 1,
    numeral: ROMAN[17],
    eyebrow: 'Genesis 40 · The cupbearer’s dream',
    title: 'THE VINE AND THE CUP',
    verseRef: 'Genesis 40:5–15',
    quote: verse(40, 8).text,
    quoteRef: 'Genesis 40:8',
    verses: V(40, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15),
    commentary: [
      'The cupbearer dreams of a vine with three branches. It buds, blossoms and yields grapes, and he presses them into Pharaoh’s cup. Joseph gives the interpretation with the same phrase he will use before Pharaoh: interpretation belongs to God.',
      'The three branches are three days. The cupbearer will be restored to his office. Joseph asks only to be remembered when that happens.',
    ],
    interpretation:
      'The dream is presented as a symbolic sequence of vine, blossoms, grapes and cup. The panel does not turn it into a general method for reading dreams; it keeps the interpretation inside the narrative.',
    catechism: [
      { ref: 'CCC 2003', summary: 'Every gift is first a gift of grace; Joseph names God as the source of the interpretation.' },
      { ref: 'CCC 2116', summary: 'The Church rejects divination. The dreams of Genesis 40 are God-given revelations, not a technique.' },
    ],
    palette: P.prisonDawn,
    align: 'right',
    hint: 'Three branches, three days',
    dream: 'cupbearer',
  },
  {
    index: 18,
    act: 5,
    world: 'prison',
    mood: 2,
    numeral: ROMAN[18],
    eyebrow: 'Genesis 40 · The baker’s dream',
    title: 'THE THREE BASKETS',
    verseRef: 'Genesis 40:16–23',
    quote: verse(40, 18).text,
    quoteRef: 'Genesis 40:18',
    verses: V(40, 16, 17, 18, 19, 20, 21, 22, 23),
    commentary: [
      'The baker dreams of three baskets of meal on his head, and birds eating from the top one. The interpretation is again three days, but this time it ends in death.',
      'Genesis records the outcome without gloating. On Pharaoh’s birthday the cupbearer is restored and the baker is not, and the cupbearer forgets Joseph. The silence after verse 23 is the point.',
    ],
    interpretation:
      'The dream is shown with restraint: baskets, grain and birds. The execution is reported by the text and is not staged in the scene.',
    catechism: [
      { ref: 'CCC 2116', summary: 'Dreams are not a tool for controlling outcomes; Joseph simply delivers the word he is given.' },
      { ref: 'CCC 1817', summary: 'Hope endures when gratitude is forgotten and help does not come at once.' },
    ],
    palette: P.prisonDark,
    align: 'left',
    hint: 'Three baskets, three days',
    dream: 'baker',
  },
  {
    index: 19,
    act: 6,
    world: 'palace',
    mood: 0,
    numeral: ROMAN[19],
    eyebrow: 'Genesis 41 · Pharaoh dreams',
    title: 'SEVEN COWS FROM THE RIVER',
    verseRef: 'Genesis 41:1–8',
    quote: verse(41, 2).text,
    quoteRef: 'Genesis 41:2',
    verses: V(41, 1, 2, 3, 4, 5, 6, 7, 8),
    commentary: [
      'Two years pass. Pharaoh stands by the Nile and sees seven fat cows come up from the river, followed by seven lean ones that devour them. He wakes, sleeps, and dreams again.',
      'The wise men of Egypt cannot interpret the dreams. The text is careful: the failure is public, and it prepares the way for the prisoner who has already said that interpretation belongs to God.',
    ],
    interpretation:
      'The palace and the river are an artistic reconstruction. The cows are symbolic figures in a dream, not a claim about Egyptian cattle breeds.',
    catechism: [
      { ref: 'CCC 302', summary: 'God is the sovereign Lord of his plan, and he can speak through events and dreams to move it forward.' },
      { ref: 'CCC 2116', summary: 'The narrative does not commend the magicians’ arts; it shows that their skill cannot reach the dream’s meaning.' },
    ],
    palette: P.palaceGold,
    align: 'center',
    hint: 'Seven fat, seven lean',
    dream: 'cows',
  },
  {
    index: 20,
    act: 6,
    world: 'palace',
    mood: 1,
    numeral: ROMAN[20],
    eyebrow: 'Genesis 41 · The second dream',
    title: 'SEVEN EARS OF CORN',
    verseRef: 'Genesis 41:5–8',
    quote: verse(41, 5).text,
    quoteRef: 'Genesis 41:5',
    verses: V(41, 5, 6, 7, 8),
    commentary: [
      'The second dream repeats the first in a different key: seven full ears of corn on one stalk, then seven thin and blasted ears that swallow them. The doubling is the point.',
      'Pharaoh is troubled, and the repetition will become part of Joseph’s interpretation: the dream is fixed by God, and it will surely come.',
    ],
    interpretation:
      'The ears of corn are shown as a single stalk and a row of thin ears. The scene does not add a hidden meaning beyond the one Joseph gives.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God forms his people through the patriarchs and their journeys, and he is not limited to ordinary means.' },
      { ref: 'CCC 2116', summary: 'The interpretation is a gift, not a reading technique; the Church forbids divination.' },
    ],
    palette: P.palaceGold,
    align: 'right',
    hint: 'Seven full, seven blasted',
    dream: 'grain',
  },
  {
    index: 21,
    act: 6,
    world: 'palace',
    mood: 2,
    numeral: ROMAN[21],
    eyebrow: 'Genesis 41 · Joseph is remembered',
    title: 'GOD SHALL GIVE PHARAOH A PROSPEROUS ANSWER',
    verseRef: 'Genesis 41:9–36',
    quote: verse(41, 16).text,
    quoteRef: 'Genesis 41:16',
    verses: V(41, 9, 10, 11, 12, 13, 14, 15, 16, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36),
    commentary: [
      'The cupbearer remembers. Joseph is brought from the prison, shaved and dressed, and stands before Pharaoh. His first sentence gives the glory away: “Without me, God shall give Pharaoh a prosperous answer.”',
      'The dreams are one. Seven years of plenty will be followed by seven of famine, and the doubling means the matter is fixed by God. Joseph does not stop at prediction; he proposes a plan of storage and administration.',
    ],
    interpretation:
      'The transition from prison to court is shown as a change of light and scale. The interpretation is given in the words of the text, not in invented dialogue.',
    catechism: [
      { ref: 'CCC 302', summary: 'God’s providence governs the course of history and can reveal what is coming through his servants.' },
      { ref: 'CCC 312', summary: 'God can bring good from evil; Joseph’s rise begins in a wrongful imprisonment.' },
    ],
    palette: P.palaceDeep,
    align: 'left',
    hint: 'The prisoner before the king',
  },
  {
    index: 22,
    act: 6,
    world: 'palace',
    mood: 3,
    numeral: ROMAN[22],
    eyebrow: 'Genesis 41 · The appointment',
    title: 'OVER THE WHOLE LAND OF EGYPT',
    verseRef: 'Genesis 41:37–45',
    quote: verse(41, 41).text,
    quoteRef: 'Genesis 41:41',
    verses: V(41, 37, 38, 39, 40, 41, 42, 43, 44, 45),
    commentary: [
      'Pharaoh and his court see that the spirit of God is in Joseph. He is set over the household and over the land, given the ring, the robe and the second chariot.',
      'He is also given an Egyptian name and an Egyptian wife, Aseneth the daughter of the priest of Heliopolis. The text records these signs of belonging to Egypt without commenting on them.',
    ],
    interpretation:
      'The throne room is a restrained reconstruction: columns, a stepped dais and woven colour. The investiture is symbolic, not a portrait of a known Egyptian ceremony.',
    catechism: [
      { ref: 'CCC 218', summary: 'God’s election is free and unexpected; the prisoner is raised without any claim of his own.' },
      { ref: 'CCC 1807', summary: 'Authority is a service of justice; Joseph’s administration will be judged by how it feeds the hungry.' },
    ],
    palette: P.palaceGold,
    align: 'center',
    hint: 'The ring and the robe',
  },
  {
    index: 23,
    act: 7,
    world: 'granary',
    mood: 0,
    numeral: ROMAN[23],
    eyebrow: 'Genesis 41 · The years of plenty',
    title: 'AS THE SAND OF THE SEA',
    verseRef: 'Genesis 41:46–52',
    quote: verse(41, 49).text,
    quoteRef: 'Genesis 41:49',
    verses: V(41, 46, 47, 48, 49, 50, 51, 52),
    commentary: [
      'Joseph is thirty when he enters Pharaoh’s service. For seven years the land produces abundantly, and he stores grain in every city until the measure is lost in its own abundance.',
      'Two sons are born to him, Manasseh and Ephraim. Their names carry his own memory: God has made him forget his hardship, and God has made him fruitful in the land of his poverty.',
    ],
    interpretation:
      'The granaries, threshing floors and workers are an artistic reconstruction of an agricultural system. The text gives the fact of storage, not its architecture or exact quantities.',
    catechism: [
      { ref: 'CCC 2426', summary: 'Human work and the stewardship of creation are part of the image of God in us.' },
      { ref: 'CCC 2451', summary: 'Work honours the Creator’s gifts and serves the common good; storing food for famine is a work of prudence.' },
    ],
    palette: P.granaryDay,
    align: 'right',
    hint: 'Grain beyond measure',
  },
  {
    index: 24,
    act: 7,
    world: 'granary',
    mood: 3,
    numeral: ROMAN[24],
    eyebrow: 'Genesis 41–42 · The famine',
    title: 'THE FAMINE WAS IN ALL LANDS',
    verseRef: 'Genesis 41:53–42:5',
    quote: verse(41, 56).text,
    quoteRef: 'Genesis 41:56',
    verses: [...V(41, 53, 54, 55, 56, 57), ...V(42, 1, 2, 3, 4, 5)],
    commentary: [
      'The seven years of plenty end, and the famine comes as the dream said. Joseph opens the barns and sells to Egypt, and all the provinces come to buy.',
      'In Canaan Jacob sends ten of his sons to Egypt for grain, keeping Benjamin at home. The text does not say Jacob suspected the danger; it says he was afraid of losing another son.',
    ],
    interpretation:
      'The same land changes colour and yield between the two moods. The famine is a composed environment, not an economic history; the scene does not invent prices or statistics.',
    catechism: [
      { ref: 'CCC 309', summary: 'Providence works through ordinary means such as harvests, storage and trade, and through human decisions.' },
      { ref: 'CCC 310', summary: 'God permits evil and draws good from it, but famine and hunger remain real evils to be answered with justice.' },
    ],
    palette: P.granaryFamine,
    align: 'left',
    hint: 'Empty fields, full barns',
  },
  {
    index: 25,
    act: 8,
    world: 'palace',
    mood: 4,
    numeral: ROMAN[25],
    eyebrow: 'Genesis 42 · The brothers arrive',
    title: 'HE KNEW THEM, AND THEY KNEW HIM NOT',
    verseRef: 'Genesis 42:6–17',
    quote: verse(42, 8).text,
    quoteRef: 'Genesis 42:8',
    verses: V(42, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17),
    commentary: [
      'The brothers bow down before the governor of Egypt, and the first dream is fulfilled before the reader’s eyes. Joseph recognises them; they do not recognise him.',
      'He speaks harshly, accuses them of being spies and puts them in custody for three days. The text does not explain his inner purpose at every step. It lets the tension stand.',
    ],
    interpretation:
      'The recognition is played through framing rather than invented thought: Joseph is seen from the brothers’ distance, then they from his. No private monologue is added.',
    catechism: [
      { ref: 'CCC 312', summary: 'The evil done to Joseph is not undone, but God has already begun to turn it toward preservation.' },
      { ref: 'CCC 2539', summary: 'Envy and guilt shape the brothers’ fear; the scene lets their history surface.' },
    ],
    palette: P.palaceGold,
    align: 'right',
    hint: 'The dream begins to come true',
  },
  {
    index: 26,
    act: 8,
    world: 'palace',
    mood: 4,
    numeral: ROMAN[26],
    eyebrow: 'Genesis 42 · Simeon stays',
    title: 'WE DESERVE TO SUFFER THESE THINGS',
    verseRef: 'Genesis 42:18–38',
    quote: verse(42, 21).text,
    quoteRef: 'Genesis 42:21',
    verses: V(42, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38),
    commentary: [
      'Joseph keeps Simeon and sends the rest home with grain, and with their silver returned in the sacks. The brothers begin to speak to one another about their guilt: “We deserve to suffer these things.”',
      'Joseph turns away and weeps. The narrative does not make him a simple avenger or a simple victim; it shows a man holding power and grief at the same time.',
    ],
    interpretation:
      'The scene stays with the brothers’ fear and Joseph’s hidden grief. The text does not say what Joseph intended by every condition, and neither does this reconstruction.',
    catechism: [
      { ref: 'CCC 1807', summary: 'Justice and mercy meet in Joseph’s dealings; the text refuses to make either one cheap.' },
      { ref: 'CCC 2842', summary: 'Forgiveness is not forgetting; it is a decision that begins before the wound is fully healed.' },
    ],
    palette: P.palaceDeep,
    align: 'left',
    hint: 'Simeon kept, the silver returned',
  },

  {
    index: 27,
    act: 9,
    world: 'palace',
    mood: 5,
    numeral: ROMAN[27],
    eyebrow: 'Genesis 43 · Benjamin comes',
    title: 'THEY SAT BEFORE HIM IN ORDER',
    verseRef: 'Genesis 43:1–34',
    quote: verse(43, 33).text,
    quoteRef: 'Genesis 43:33',
    verses: V(43, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34),
    commentary: [
      'The famine continues, and Judah takes responsibility for Benjamin’s safety. Jacob lets him go, and the brothers return to Egypt with gifts and double money.',
      'At the meal Joseph seats them by age, eldest to youngest, and they wonder. Benjamin’s portion is five times the others. The text lets the generosity and the testing sit together.',
    ],
    interpretation:
      'The meal is an artistic setting: a long table, lamplight and separate service. The seating order is the point the text gives; the food is not described in detail.',
    catechism: [
      { ref: 'CCC 312', summary: 'God’s providence works through the slow, painful process by which a family is brought face to face with its past.' },
      { ref: 'CCC 1807', summary: 'Judah’s guarantee for Benjamin is a concrete act of justice and responsibility.' },
    ],
    palette: P.palaceGold,
    align: 'center',
    hint: 'The youngest receives most',
  },
  {
    index: 28,
    act: 9,
    world: 'palace',
    mood: 6,
    numeral: ROMAN[28],
    eyebrow: 'Genesis 44 · The silver cup',
    title: 'THE CUP WAS FOUND IN BENJAMIN’S SACK',
    verseRef: 'Genesis 44:1–17',
    quote: verse(44, 12).text,
    quoteRef: 'Genesis 44:12',
    verses: V(44, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17),
    commentary: [
      'Joseph sends the brothers away and has his steward hide the silver cup in Benjamin’s sack. When it is found, they tear their garments and return to the city.',
      'The test is severe, and the text does not pretend otherwise. The question is not whether Joseph has the right to test them, but what the brothers will do now that the favoured son is at risk.',
    ],
    interpretation:
      'The search is staged in the open road and the city gate. The cup is a plain silver vessel; the text gives no description of its shape or decoration.',
    catechism: [
      { ref: 'CCC 2477', summary: 'Truth matters in every relationship; the narrative’s test exposes what the brothers are willing to do for Benjamin.' },
      { ref: 'CCC 2842', summary: 'Reconciliation requires a real encounter with the past, not a pretence that nothing happened.' },
    ],
    palette: P.palaceDeep,
    align: 'left',
    hint: 'The cup in the sack',
    motif: 'cup',
  },
  {
    index: 29,
    act: 9,
    world: 'palace',
    mood: 6,
    numeral: ROMAN[29],
    eyebrow: 'Genesis 44 · Judah speaks',
    title: 'LET ME STAY INSTEAD OF THE BOY',
    verseRef: 'Genesis 44:18–34',
    quote: verse(44, 33).text,
    quoteRef: 'Genesis 44:33',
    verses: V(44, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34),
    commentary: [
      'Judah comes near and speaks at length. He recounts the family’s history, his father’s grief for the son who is lost, and the danger of returning without Benjamin.',
      'Then he offers himself: let the boy go up, and let me stay as your servant. The man who once proposed selling Joseph now proposes taking his place. Genesis does not call it a conversion; it lets the change be seen in what he does.',
    ],
    interpretation:
      'The plea is given almost entirely in the words of Scripture. The camera stays close and still, because the scene is carried by speech and by Judah’s willingness to lose his own freedom.',
    catechism: [
      { ref: 'CCC 2842', summary: 'Forgiveness is inseparable from truth; Judah’s speech tells the truth about the family’s wound.' },
      { ref: 'CCC 1807', summary: 'Justice becomes visible when a person takes responsibility for another at real cost to himself.' },
    ],
    palette: P.palaceDeep,
    align: 'right',
    hint: 'A brother offers himself',
  },
  {
    index: 30,
    act: 10,
    world: 'palace',
    mood: 7,
    numeral: ROMAN[30],
    eyebrow: 'Genesis 45 · The reveal',
    title: 'I AM JOSEPH',
    verseRef: 'Genesis 45:1–15',
    quote: verse(45, 4).text,
    quoteRef: 'Genesis 45:4',
    verses: V(45, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15),
    commentary: [
      'Joseph can no longer restrain himself. He sends the Egyptians out, weeps aloud, and says the words the whole story has been waiting for: “I am Joseph.” Then he asks whether his father is still alive.',
      'The brothers cannot answer for fear. He calls them nearer and says it again, with the whole wound named: I am Joseph, your brother, whom you sold into Egypt. And then the first word of grace: be not afraid.',
      'He does not say that the betrayal was good. He says that God sent him before them for their preservation. The evil remains evil; the purpose of God is larger than it. This is the heart of the Genesis vision of providence.',
    ],
    interpretation:
      'The reveal is one continuous take: the empty hall, the closed doors, the distance between Joseph and his brothers, and the slow closing of that distance. No dialogue is invented; the words are the text’s.',
    catechism: [
      { ref: 'CCC 312', summary: 'God can bring a good out of the consequences of evil, even moral evil, without being its cause.' },
      { ref: 'CCC 2844', summary: 'Forgiveness is a decision of the will that chooses to imitate God’s mercy, not a denial of the harm done.' },
    ],
    palette: P.egyptGold,
    align: 'center',
    hint: 'The room goes quiet',
  },
  {
    index: 31,
    act: 11,
    world: 'goshen',
    mood: 0,
    numeral: ROMAN[31],
    eyebrow: 'Genesis 45 · The news reaches Canaan',
    title: 'JOSEPH MY SON IS YET ALIVE',
    verseRef: 'Genesis 45:16–28',
    quote: verse(45, 28).text,
    quoteRef: 'Genesis 45:28',
    verses: V(45, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28),
    commentary: [
      'Pharaoh is pleased, and the brothers are sent home with wagons, provisions and a message for Jacob. They tell him that Joseph is alive and governor of Egypt, and his heart stands still.',
      'When he sees the wagons and hears the words, the spirit of Jacob revives. “It is enough for me,” he says, “if Joseph my son be yet alive.” The journey to Egypt begins with an old man who thought his grief was final.',
    ],
    interpretation:
      'The road and the wagons are an artistic reconstruction. The scene does not claim to know the route or the appearance of the caravans beyond what the text says.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise continues through Jacob’s family, and it is carried into Egypt by ordinary human decisions.' },
      { ref: 'CCC 1817', summary: 'Hope is reborn in Jacob when the report of Joseph’s life reaches him.' },
    ],
    palette: P.goshenDay,
    align: 'left',
    hint: 'The wagons from Egypt',
  },
  {
    index: 32,
    act: 11,
    world: 'goshen',
    mood: 1,
    numeral: ROMAN[32],
    eyebrow: 'Genesis 46 · Father and son',
    title: 'NOW SHALL I DIE WITH JOY',
    verseRef: 'Genesis 46:1–30',
    quote: verse(46, 30).text,
    quoteRef: 'Genesis 46:30',
    verses: V(46, 1, 2, 3, 4, 5, 6, 7, 28, 29, 30),
    commentary: [
      'Jacob sets out with all his household. At Beersheba God speaks to him in the night and tells him not to fear: I will go down with thee into Egypt, and I will bring thee back.',
      'Joseph rides to meet him, falls on his neck and weeps. Jacob says that he can now die with joy, because he has seen his son’s face and knows he is alive.',
    ],
    interpretation:
      'The reunion is quieter than the reveal: a road, a chariot, two figures and the family behind them. The dream-like family tree above the scene is an editorial image of the generations travelling together.',
    catechism: [
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob and accompanies him into Egypt, keeping the covenant in motion.' },
      { ref: 'CCC 2204', summary: 'The family is the first place where faith is handed on and where reconciliation becomes possible.' },
    ],
    palette: P.goshenGreen,
    align: 'right',
    hint: 'The embrace at Goshen',
  },
  {
    index: 33,
    act: 11,
    world: 'goshen',
    mood: 2,
    numeral: ROMAN[33],
    eyebrow: 'Genesis 47 · The settlement',
    title: 'IN THE LAND OF GESSEN',
    verseRef: 'Genesis 47:1–12',
    quote: verse(47, 11).text,
    quoteRef: 'Genesis 47:11',
    verses: V(47, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12),
    commentary: [
      'Joseph presents five of his brothers to Pharaoh, and they ask to dwell in Goshen because they are shepherds. Pharaoh grants the best of the land, in Ramesses, as Joseph asked.',
      'Jacob blesses Pharaoh, and the old man describes his years as few and evil. The family is settled, and the text does not yet show the oppression that will come later in Exodus.',
    ],
    interpretation:
      'Goshen is shown as a green delta settlement, not an Egyptian palace. The mud-brick houses, fields and flocks are a reconstruction; the text gives the region, not its floor plan.',
    catechism: [
      { ref: 'CCC 2426', summary: 'Work, land and the fruit of the earth are gifts to be used with justice and gratitude.' },
      { ref: 'CCC 2451', summary: 'The common good is served when a people is given a place to live and the means to live.' },
    ],
    palette: P.goshenDay,
    align: 'left',
    hint: 'A place for the family',
  },
  {
    index: 34,
    act: 12,
    world: 'goshen',
    mood: 3,
    numeral: ROMAN[34],
    eyebrow: 'Genesis 48–49 · The blessings',
    title: 'IN THEE SHALL ISRAEL BE BLESSED',
    verseRef: 'Genesis 48:1–49:28',
    quote: verse(48, 20).text,
    quoteRef: 'Genesis 48:20',
    verses: [
      ...V(48, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22),
      ...V(49, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28),
    ],
    commentary: [
      'Jacob adopts Joseph’s two sons, Ephraim and Manasseh, and crosses his hands so that the younger receives the greater blessing. Joseph tries to correct him; Jacob refuses.',
      'Then he gathers his twelve sons and speaks to each one. Some are blessed, some are rebuked, and the future of the tribes is held in words that are often dark. Judah receives the promise of the sceptre and the expectation of nations.',
    ],
    interpretation:
      'The blessing scene is intimate: a bed, a family standing close, and hands crossed on purpose. The later tribal territories are not shown, because Genesis does not yet give them.',
    catechism: [
      { ref: 'CCC 59', summary: 'The patriarchal blessings carry the promise forward through the tribes of Israel.' },
      { ref: 'CCC 128', summary: 'The New Testament lies hidden in the Old; the blessing of Judah is read by Christians in the light of Christ.' },
    ],
    palette: P.goshenDusk,
    align: 'center',
    hint: 'The hands are crossed',
  },
  {
    index: 35,
    act: 13,
    world: 'goshen',
    mood: 4,
    numeral: ROMAN[35],
    eyebrow: 'Genesis 49–50 · The burial',
    title: 'HE WAS GATHERED TO HIS PEOPLE',
    verseRef: 'Genesis 49:29–50:14',
    quote: verse(49, 33).text,
    quoteRef: 'Genesis 49:33',
    verses: [...V(49, 29, 30, 31, 33), ...V(50, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)],
    commentary: [
      'Jacob commands that he be buried in the cave of Machpelah, with Abraham and Sarah, Isaac and Rebekah, and Leah. Then he draws up his feet and dies.',
      'Joseph falls on his father’s face and weeps. The body is embalmed, mourned seventy days, and carried in a great procession to Canaan. The burial ties the family to the land of the promise even as they live in Egypt.',
    ],
    interpretation:
      'The procession is shown at a distance, with the cave and the land of Canaan beyond. The scene does not depict the embalming in detail; it keeps the focus on grief and on the burial place.',
    catechism: [
      { ref: 'CCC 59', summary: 'The burial at Machpelah binds the patriarchs to the land and to the promise given to Abraham.' },
      { ref: 'CCC 2573', summary: 'God’s covenant with the patriarchs is not ended by death; it is handed on to their descendants.' },
    ],
    palette: P.goshenDusk,
    align: 'left',
    hint: 'The cave of Machpelah',
  },
  {
    index: 36,
    act: 13,
    world: 'goshen',
    mood: 5,
    numeral: ROMAN[36],
    eyebrow: 'Genesis 50 · The brothers’ fear',
    title: 'YOU THOUGHT EVIL, GOD TURNED IT TO GOOD',
    verseRef: 'Genesis 50:15–26',
    quote: verse(50, 20).text,
    quoteRef: 'Genesis 50:20',
    verses: V(50, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26),
    commentary: [
      'After Jacob dies, the brothers are afraid that Joseph has only been waiting. They send a message asking forgiveness, and Joseph weeps when he hears it.',
      'He answers with the sentence that has shaped the whole story: you thought evil against me, but God turned it into good. He does not deny the evil or call it good. He names both, and chooses to feed them and their children.',
    ],
    interpretation:
      'The scene is quiet: a room, a family standing at a distance, and Joseph speaking gently. It does not add a private thought or a line of dialogue beyond the text.',
    catechism: [
      { ref: 'CCC 312', summary: 'God can bring a good from the consequences of evil, even a moral evil, caused by his creatures.' },
      { ref: 'CCC 313', summary: 'God works all things for good with those who love him, though the good may be hidden in suffering.' },
      { ref: 'CCC 2844', summary: 'Forgiveness is a decision that chooses mercy and refuses to return evil for evil.' },
    ],
    palette: P.goshenDay,
    align: 'right',
    hint: 'The last fear, and the last mercy',
  },
  {
    index: 37,
    act: 13,
    world: 'genesis',
    mood: 0,
    numeral: ROMAN[37],
    eyebrow: 'Genesis 50 · The end of the book',
    title: 'THE PROMISE HAD SURVIVED',
    subtitle: 'But a new chapter was coming.',
    verseRef: 'Genesis 50:24–26',
    quote: verse(50, 24).text,
    quoteRef: 'Genesis 50:24',
    verses: V(50, 24, 25, 26),
    commentary: [
      'Joseph lives to see his great-grandchildren. Before he dies he tells his brothers that God will visit them and bring them up out of Egypt, and he makes them swear to carry his bones with them.',
      'He dies at a hundred and ten and is embalmed in Egypt. The book ends with a coffin in a foreign land and a promise still in front of the people. Genesis closes, but the covenant does not.',
    ],
    interpretation:
      'The final movement is an editorial montage: Eden, the stars over Abraham, the patriarchs, the twelve sons, Joseph in Egypt, and the family settled in Goshen. It is a visual summary, not a new revelation. The Exodus is not shown.',
    catechism: [
      { ref: 'CCC 64', summary: 'The Old Testament prepares for Christ; Genesis ends with the promise still awaiting its fulfilment.' },
      { ref: 'CCC 128', summary: 'The New Testament lies hidden in the Old, and the Old is unveiled in the New.' },
    ],
    palette: P.genesisNight,
    align: 'center',
    hint: 'The bones, and the promise',
    motif: 'bones',
  },
]

export const JOSEPH_STORY = JOSEPH_CHAPTERS.filter((chapter) => chapter.index > 1)
export const JOSEPH_LAST = JOSEPH_CHAPTERS.length - 1

export const JOSEPH_FINAL_LINES = {
  kicker: 'Genesis — complete',
  title: 'The story will continue...',
  body:
    'The promise had survived famine, betrayal and Egypt. It had not yet become a nation, and the book ends before the Exodus. The next movement belongs to Moses, to the plagues, to the sea and to the mountain — and it has not been built in this stage.',
}

/* ---------- Discoveries in the landscape ---------- */

export interface JosephDiscovery {
  id: string
  title: string
  reference: string
  body: string
  verse?: string
  catechism?: string
  motif?: MotifKind
}

export const JOSEPH_DISCOVERIES: JosephDiscovery[] = [
  {
    id: 'coat',
    title: 'The coat',
    reference: 'Genesis 37:3–4',
    body: 'The text says that Jacob made Joseph a coat of divers colours, that the brothers saw his father loved him more, and that they could not speak peaceably to him. It gives no fabric, dye or pattern. The garment is a sign before it is an object.',
    verse: verse(37, 3).text,
    catechism: 'CCC 2538',
    motif: 'coat',
  },
  {
    id: 'sheaves',
    title: 'The sheaves',
    reference: 'Genesis 37:5–8',
    body: 'Joseph dreams of binding sheaves in the field. His sheaf rises and the brothers’ sheaves bow. The dream is about rank and family, and the brothers read it immediately.',
    verse: verse(37, 7).text,
    catechism: 'CCC 2116',
  },
  {
    id: 'stars',
    title: 'The sun, moon and stars',
    reference: 'Genesis 37:9–11',
    body: 'The second dream widens the first: sun, moon and eleven stars bow to Joseph. Jacob rebukes him but keeps the matter in mind. Genesis does not identify the symbols beyond the family reading Jacob gives.',
    verse: verse(37, 9).text,
    catechism: 'CCC 2115',
  },
  {
    id: 'pit',
    title: 'The pit at Dothan',
    reference: 'Genesis 37:23–24',
    body: 'An empty cistern in the wilderness. Joseph is stripped of the coat and lowered into it. The text records no words of his here, and the scene does not invent any.',
    verse: verse(37, 24).text,
    catechism: 'CCC 309',
    motif: 'pit',
  },
  {
    id: 'sale',
    title: 'Twenty pieces of silver',
    reference: 'Genesis 37:25–28',
    body: 'The brothers sell Joseph to travelling merchants. The text names both Ismaelites and Madianites, and does not resolve the overlap. Joseph is taken to Egypt.',
    verse: verse(37, 28).text,
    catechism: 'CCC 2414',
  },
  {
    id: 'garment-grief',
    title: 'The garment and the grief',
    reference: 'Genesis 37:29–35',
    body: 'The coat is dipped in the blood of a kid and brought to Jacob. He identifies it and concludes that a beast has devoured his son. His grief is real, and the deception is complete.',
    verse: verse(37, 33).text,
    catechism: 'CCC 2477',
    motif: 'coat',
  },
  {
    id: 'tamar',
    title: 'Tamar',
    reference: 'Genesis 38',
    body: 'Tamar is given to Er, then to Onan, then told to wait for Shelah. When the family fails her, she acts to secure the child and the place the custom owed her. Judah recognises that she is juster than he.',
    verse: verse(38, 26).text,
    catechism: 'CCC 1807',
  },
  {
    id: 'genealogy',
    title: 'Perez and the line of Judah',
    reference: 'Genesis 38:27–30; Ruth 4:18–22; Matthew 1:1–16',
    body: 'Perez, son of Judah and Tamar, stands in the genealogy of David and of Joseph, the husband of Mary. Genesis 38 does not make that later claim itself; the connection is supplied by Ruth and Matthew.',
    catechism: 'CCC 64',
  },
  {
    id: 'potiphar-house',
    title: 'The house of Putiphar',
    reference: 'Genesis 39:1–6',
    body: 'Joseph is sold to an Egyptian officer and rises in his household. The text says the Lord was with him and that his master saw it. The house here is an artistic reconstruction.',
    verse: verse(39, 2).text,
    catechism: 'CCC 309',
  },
  {
    id: 'false-accusation',
    title: 'The false accusation',
    reference: 'Genesis 39:7–20',
    body: 'Potiphar’s wife accuses Joseph after he refuses her. The text is clear that Joseph is innocent, and it does not present his imprisonment as a punishment. God remains with him in it.',
    verse: verse(39, 9).text,
    catechism: 'CCC 2477',
  },
  {
    id: 'prison',
    title: 'The prison',
    reference: 'Genesis 39:21–40:4',
    body: 'Joseph is kept where the king’s prisoners are held. The Lord gives him favour with the keeper, and two royal servants are placed in his care.',
    verse: verse(39, 21).text,
    catechism: 'CCC 1817',
  },
  {
    id: 'cupbearer-dream',
    title: 'The cupbearer’s dream',
    reference: 'Genesis 40:5–15',
    body: 'Three branches, blossoms, grapes and Pharaoh’s cup. Joseph says that interpretation belongs to God, and gives the meaning: three days, and restoration.',
    verse: verse(40, 8).text,
    catechism: 'CCC 2116',
  },
  {
    id: 'baker-dream',
    title: 'The baker’s dream',
    reference: 'Genesis 40:16–23',
    body: 'Three baskets of meal, and birds eating from the top one. The meaning is three days, and the outcome is death. The cupbearer forgets Joseph once he is restored.',
    verse: verse(40, 18).text,
    catechism: 'CCC 2116',
  },
  {
    id: 'cows',
    title: 'The seven cows',
    reference: 'Genesis 41:1–8',
    body: 'Seven fat cows come up from the Nile, followed by seven lean cows that devour them. Pharaoh wakes, and the wise men of Egypt cannot interpret the dream.',
    verse: verse(41, 2).text,
    catechism: 'CCC 302',
  },
  {
    id: 'grain-dream',
    title: 'The seven ears of corn',
    reference: 'Genesis 41:5–8',
    body: 'Seven full ears on one stalk, and seven thin and blasted ears that swallow them. The doubling of the dream will become part of its meaning.',
    verse: verse(41, 5).text,
    catechism: 'CCC 2573',
  },
  {
    id: 'interpretation',
    title: 'Joseph before Pharaoh',
    reference: 'Genesis 41:9–36',
    body: 'The cupbearer remembers, and Joseph is brought from prison. He gives the glory to God, interprets the two dreams as one, and proposes seven years of storage followed by seven of famine.',
    verse: verse(41, 16).text,
    catechism: 'CCC 302',
  },
  {
    id: 'rise',
    title: 'The ring and the robe',
    reference: 'Genesis 41:37–45',
    body: 'Pharaoh sets Joseph over his house and over Egypt. Joseph receives the ring, the robe, the chariot, an Egyptian name and an Egyptian wife. The text records the signs of his new life without comment.',
    verse: verse(41, 41).text,
    catechism: 'CCC 218',
  },
  {
    id: 'granaries',
    title: 'The granaries',
    reference: 'Genesis 41:46–49',
    body: 'Joseph stores grain in every city through the seven years of plenty. The text gives the fact and the abundance, not the architecture or the exact quantities.',
    verse: verse(41, 49).text,
    catechism: 'CCC 2451',
    motif: 'grain',
  },
  {
    id: 'famine',
    title: 'The famine',
    reference: 'Genesis 41:53–42:5',
    body: 'The years of scarcity arrive as the dream said. Joseph opens the barns, and the provinces come to Egypt to buy. Jacob sends ten sons, keeping Benjamin at home.',
    verse: verse(41, 56).text,
    catechism: 'CCC 309',
  },
  {
    id: 'recognition',
    title: 'The brothers bow',
    reference: 'Genesis 42:6–17',
    body: 'The first dream begins to come true. Joseph recognises his brothers, but they do not recognise him. He speaks harshly and puts them in custody for three days.',
    verse: verse(42, 8).text,
    catechism: 'CCC 312',
  },
  {
    id: 'simeon',
    title: 'Simeon kept',
    reference: 'Genesis 42:18–38',
    body: 'Joseph keeps Simeon and sends the others home with grain and returned silver. The brothers begin to speak of their guilt, and Joseph turns away to weep.',
    verse: verse(42, 24).text,
    catechism: 'CCC 2842',
  },
  {
    id: 'benjamin',
    title: 'Benjamin',
    reference: 'Genesis 43',
    body: 'The youngest son of Rachel, kept at home by Jacob, then brought to Egypt at Judah’s guarantee. At the meal his portion is five times the others.',
    verse: verse(43, 34).text,
    catechism: 'CCC 2204',
  },
  {
    id: 'cup',
    title: 'The silver cup',
    reference: 'Genesis 44:1–17',
    body: 'Joseph has the cup hidden in Benjamin’s sack. When it is found, the brothers return to the city. The test is severe, and the text does not soften it.',
    verse: verse(44, 12).text,
    catechism: 'CCC 2842',
    motif: 'cup',
  },
  {
    id: 'judah-plea',
    title: 'Judah’s plea',
    reference: 'Genesis 44:18–34',
    body: 'Judah recounts the family’s history and offers himself in Benjamin’s place. The man who once proposed the sale now proposes to become a servant.',
    verse: verse(44, 33).text,
    catechism: 'CCC 1807',
  },
  {
    id: 'reveal',
    title: 'I am Joseph',
    reference: 'Genesis 45:1–15',
    body: 'Joseph sends the Egyptians out, weeps aloud and reveals himself. He names the betrayal and then says that God sent him before them for their preservation.',
    verse: verse(45, 4).text,
    catechism: 'CCC 312',
  },
  {
    id: 'reunion',
    title: 'Jacob and Joseph',
    reference: 'Genesis 46:28–30',
    body: 'Joseph rides to meet his father at Goshen, falls on his neck and weeps. Jacob says that he can now die with joy because he has seen his son alive.',
    verse: verse(46, 30).text,
    catechism: 'CCC 2204',
  },
  {
    id: 'goshen',
    title: 'The land of Goshen',
    reference: 'Genesis 47:1–12',
    body: 'Pharaoh gives the family the best of the land, in Ramesses, and Joseph settles them there. The text does not yet describe the later oppression.',
    verse: verse(47, 11).text,
    catechism: 'CCC 2451',
  },
  {
    id: 'blessing',
    title: 'The crossed hands',
    reference: 'Genesis 48:1–22',
    body: 'Jacob adopts Ephraim and Manasseh and crosses his hands, giving the greater blessing to the younger. Joseph tries to correct him, and Jacob refuses.',
    verse: verse(48, 20).text,
    catechism: 'CCC 59',
  },
  {
    id: 'judah-blessing',
    title: 'The sceptre of Judah',
    reference: 'Genesis 49:8–12',
    body: 'Jacob’s blessing on Judah speaks of praise, of a lion, and of a sceptre that will not depart until “he that is to be sent” comes. Christian tradition reads this in the light of Christ; Genesis does not spell that out.',
    verse: verse(49, 10).text,
    catechism: 'CCC 128',
  },
  {
    id: 'burial',
    title: 'The cave of Machpelah',
    reference: 'Genesis 49:29–50:14',
    body: 'Jacob asks to be buried with Abraham and Sarah, Isaac and Rebekah, and Leah. Joseph carries him to Canaan with a great procession, and the family returns to Egypt.',
    verse: verse(50, 13).text,
    catechism: 'CCC 59',
  },
  {
    id: 'bones',
    title: 'The bones of Joseph',
    reference: 'Genesis 50:24–26; Exodus 13:19; Joshua 24:32',
    body: 'Joseph makes the Israelites swear to carry his bones out of Egypt. The oath is kept at the Exodus and fulfilled at Shechem. Genesis ends with a coffin and a promise still ahead.',
    verse: verse(50, 25).text,
    catechism: 'CCC 64',
    motif: 'bones',
  },
  {
    id: 'providence',
    title: 'Providence',
    reference: 'Genesis 50:20; Romans 8:28',
    body: 'Joseph names both realities at once: you thought evil, and God turned it to good. The evil is not called good, and the good is not credited to the brothers. Catholic teaching holds both truths together.',
    verse: verse(50, 20).text,
    catechism: 'CCC 312',
  },
]

export const JOSEPH_DISCOVERY_BY_ID: Record<string, JosephDiscovery> = Object.fromEntries(
  JOSEPH_DISCOVERIES.map((discovery) => [discovery.id, discovery]),
)

export const JOSEPH_TIMELINE = JOSEPH_CHAPTERS.map((chapter) => ({
  index: chapter.index,
  numeral: chapter.numeral,
  title: chapter.title,
  reference: chapter.verseRef,
  act: chapter.act,
}))

/* ---------- The Catholic Understanding experience ---------- */

export interface ProvidenceTheme {
  id: string
  title: string
  body: string[]
  scripture: string
  catechism: CatechismNote[]
}

export const PROVIDENCE_THEMES: ProvidenceTheme[] = [
  {
    id: 'providence',
    title: 'Providence',
    body: [
      'Providence is God’s wise and loving governance of creation. It does not mean that everything that happens is good, or that God approves every human choice. It means that no evil can finally defeat the purpose of God.',
      'Joseph says it in one sentence: “You thought evil against me: but God turned it into good.” The sentence holds two agents and two intentions. The brothers meant harm. God meant preservation. Genesis does not dissolve either one into the other.',
    ],
    scripture: 'Genesis 50:20; Romans 8:28',
    catechism: [
      { ref: 'CCC 302', summary: 'God is the sovereign Lord of his plan, and he guides all things toward its completion.' },
      { ref: 'CCC 309', summary: 'Providence does not abolish evil or suffering; it accompanies creatures through them.' },
      { ref: 'CCC 312', summary: 'God can bring a good from the consequences of an evil, even a moral evil, without being its cause.' },
      { ref: 'CCC 313', summary: 'God works all things for the good of those who love him, though the good may be hidden.' },
    ],
  },
  {
    id: 'freedom',
    title: 'Human freedom',
    body: [
      'The brothers are not puppets. They plan, they lie, they sell, and they are answerable for what they do. Joseph is not a passive instrument either: he refuses temptation, interprets, administers and chooses to forgive.',
      'Catholic teaching refuses both fatalism and a freedom that is absolute. Human freedom is real but wounded; God’s grace can heal and direct it without destroying it.',
    ],
    scripture: 'Genesis 37:18–28; 39:7–20; 50:15–21',
    catechism: [
      { ref: 'CCC 1730', summary: 'Freedom is the power to act or not to act, and to choose deliberately.' },
      { ref: 'CCC 1733', summary: 'Human freedom is limited and fallible; it can be weakened by sin.' },
      { ref: 'CCC 1742', summary: 'Grace does not destroy freedom; it heals and elevates it.' },
    ],
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness',
    body: [
      'Joseph forgives before the brothers have fully understood what they did. He does not pretend that the pit, the sale and the lie did not happen. He names them, weeps over them, and chooses not to return evil for evil.',
      'Forgiveness is not the same as forgetting, and it is not the same as saying that the harm was small. It is a decision of the will, made possible by grace, that opens a future which the past does not control.',
    ],
    scripture: 'Genesis 45:1–15; 50:15–21',
    catechism: [
      { ref: 'CCC 2842', summary: 'Forgiveness is a decision of the will that chooses to imitate God’s mercy.' },
      { ref: 'CCC 2844', summary: 'Forgiveness does not deny the harm done; it refuses to let the harm have the last word.' },
    ],
  },
  {
    id: 'fidelity',
    title: 'Fidelity',
    body: [
      'Joseph is faithful in the house, faithful under accusation, faithful in prison, and faithful in power. The text keeps saying that the Lord was with him, not that his circumstances were always kind.',
      'Fidelity is not a guarantee of reward in this life. It is a way of belonging to God in whatever place one is given.',
    ],
    scripture: 'Genesis 39:1–23; 41:38–45',
    catechism: [
      { ref: 'CCC 1808', summary: 'Fortitude strengthens the resolve to stand firm in difficulty.' },
      { ref: 'CCC 1832', summary: 'Faithfulness and patience are fruits of the Holy Spirit.' },
    ],
  },
  {
    id: 'reconciliation',
    title: 'Reconciliation',
    body: [
      'The family is restored through a long, painful process. Joseph tests the brothers; Judah offers himself; Benjamin is brought; the brothers confess their guilt; Joseph reveals himself. Reconciliation is not a single warm moment. It is a road.',
      'The last fear after Jacob’s death shows that reconciliation must be chosen again. Joseph chooses it again, and the family is fed rather than punished.',
    ],
    scripture: 'Genesis 42–45; 50:15–21',
    catechism: [
      { ref: 'CCC 1468', summary: 'Reconciliation with God and with the Church is a personal and ecclesial process.' },
      { ref: 'CCC 1469', summary: 'Reconciliation restores friendship with God and with the community that sin has wounded.' },
    ],
  },
  {
    id: 'salvation',
    title: 'Salvation history',
    body: [
      'Joseph’s story preserves the family through which the covenant continues. Without the grain of Egypt, the house of Jacob would have died in Canaan. The promise survives because a rejected brother is raised up.',
      'Genesis ends in Egypt, not in the promised land. The preservation is real and incomplete. It points forward to the Exodus, and beyond it to the One in whom the promise is fulfilled.',
    ],
    scripture: 'Genesis 45:5–8; 50:20–26',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise given to Abraham continues through the patriarchs and their families.' },
      { ref: 'CCC 64', summary: 'The Old Testament prepares for Christ, and its history is ordered to him.' },
    ],
  },
  {
    id: 'typology',
    title: 'Joseph and Christ',
    body: [
      'Christian tradition has long seen patterns in Joseph’s life that resemble the life of Christ: the beloved son, the one sold by his brothers, the innocent sufferer, the one raised up to save many, the one who forgives those who betrayed him.',
      'Typology is not a claim that every detail of Joseph’s life predicts Jesus. Joseph and Jesus are distinct historical and biblical figures. Typology identifies meaningful patterns across Scripture, read within the Church’s faith and under the guidance of the New Testament.',
      'The safest way to say it is this: Joseph is not Jesus, and his story is not an allegory in which every object stands for something else. But the shape of his story — rejection, suffering, exaltation, forgiveness and the preservation of life — has been read by Christians as a figure of the greater story.',
    ],
    scripture: 'Genesis 37–50; Matthew 2:13–15; Acts 7:9–16',
    catechism: [
      { ref: 'CCC 128', summary: 'The New Testament lies hidden in the Old, and the Old Testament is unveiled in the New.' },
      { ref: 'CCC 130', summary: 'Typology shows how the Old Testament events prefigure the new, without flattening their own historical reality.' },
    ],
  },
]

export const TYPOLOGY_CAUTIONS = [
  'Joseph and Jesus are different persons in different covenants. Typology does not merge them.',
  'Not every event in Joseph’s life has a direct counterpart in the Gospel. The connections are patterns, not predictions.',
  'The New Testament itself uses Joseph’s story as a pattern of providence and of a rejected saviour (Acts 7:9–16), but it does not turn every detail into an allegory.',
  'Catholic typology is read within the rule of faith and the Church’s interpretation of Scripture, not by private guesswork.',
]

