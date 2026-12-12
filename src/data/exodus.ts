/**
 * Exodus 1–6 — Moses, from Egypt to the burning bush.
 *
 * Scripture: Douay–Rheims (Challoner), public domain, taken from the generated
 * `exodusBible.ts` so quotations are exact. The Douay spelling of names is kept
 * ("Pharao", "Madian", "Jochabed", "Sephora", "Phua", "Gersam").
 *
 * Commentary, catechism summaries and visualisation notes are written for this
 * project. They are never mixed with the sacred text, and no dialogue is invented.
 */

import type { Verse, CatechismNote, Palettes } from './creation'
import { EXODUS_1_6 } from './exodusBible'

export type ExodusWorld =
  | 'egypt'
  | 'palace'
  | 'labour'
  | 'nile'
  | 'midian'
  | 'horeb'
  | 'bush'
  | 'road'

export type ExodusSpecial = 'opening' | 'title' | 'name' | 'closing'

export interface ExodusChapter {
  index: number
  act: number
  world: ExodusWorld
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
  special?: ExodusSpecial
}

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV', 'XXV', 'XXVI', 'XXVII', 'XXVIII', 'XXIX', 'XXX', 'XXXI', 'XXXII', 'XXXIII', 'XXXIV', 'XXXV']

function verseText(chapter: number, number: number): string {
  const found = EXODUS_1_6[chapter]?.find((item) => item.n === number)
  if (!found) throw new Error(`Exodus ${chapter}:${number} is not in the generated text`)
  return found.text
}

function V(chapter: number, start: number, end = start): Verse[] {
  const list = EXODUS_1_6[chapter] ?? []
  return list
    .filter((item) => item.n >= start && item.n <= end)
    .map((item) => ({ ref: `Exodus ${chapter}:${item.n}`, text: item.text }))
}

const q = (chapter: number, number: number) => verseText(chapter, number)

const P = {
  egyptDawn: {
    skyTop: '#3f4d5c',
    skyBottom: '#f0cf9e',
    fog: '#c7a878',
    ground: '#87653f',
    groundFar: '#b08a58',
    accent: '#ffce86',
  },
  egyptDay: {
    skyTop: '#52606a',
    skyBottom: '#f4d7a6',
    fog: '#cbae80',
    ground: '#8f6d45',
    groundFar: '#b9935f',
    accent: '#ffd696',
  },
  palaceNight: {
    skyTop: '#171d28',
    skyBottom: '#5e4a38',
    fog: '#2a2620',
    ground: '#4a3a28',
    groundFar: '#755636',
    accent: '#e8b86a',
  },
  palaceGold: {
    skyTop: '#2a2c34',
    skyBottom: '#8a6a44',
    fog: '#3a3228',
    ground: '#54402a',
    groundFar: '#86663e',
    accent: '#ffcf7a',
  },
  labourDust: {
    skyTop: '#5c5c4e',
    skyBottom: '#e2c08a',
    fog: '#c2a878',
    ground: '#8a6a44',
    groundFar: '#a8875a',
    accent: '#ffd08a',
  },
  nileDawn: {
    skyTop: '#39525e',
    skyBottom: '#ecd6b0',
    fog: '#b8b090',
    ground: '#4c6248',
    groundFar: '#7f8a62',
    accent: '#bfe0d0',
  },
  nileGold: {
    skyTop: '#4a5a60',
    skyBottom: '#f2d8a8',
    fog: '#c2b28c',
    ground: '#5a6a48',
    groundFar: '#8a8a5e',
    accent: '#ffe0a8',
  },
  midianDusk: {
    skyTop: '#443a52',
    skyBottom: '#e6b17e',
    fog: '#a97e62',
    ground: '#6a4e3a',
    groundFar: '#8f6a4a',
    accent: '#ffb070',
  },
  midianNight: {
    skyTop: '#1c2234',
    skyBottom: '#4e4058',
    fog: '#2a2830',
    ground: '#43382c',
    groundFar: '#61503c',
    accent: '#c8b0ff',
  },
  horebDawn: {
    skyTop: '#2e3a4a',
    skyBottom: '#d9b48a',
    fog: '#9a7e68',
    ground: '#5a4a3a',
    groundFar: '#7a6250',
    accent: '#ffcf9a',
  },
  horebNoon: {
    skyTop: '#3a4a58',
    skyBottom: '#e4c49a',
    fog: '#a98a70',
    ground: '#63503e',
    groundFar: '#856850',
    accent: '#ffe0b0',
  },
  bushGlow: {
    skyTop: '#121820',
    skyBottom: '#3a2a1e',
    fog: '#1c1612',
    ground: '#3a2c20',
    groundFar: '#5a4030',
    accent: '#ffb45a',
  },
  bushDeep: {
    skyTop: '#0a0e16',
    skyBottom: '#22180f',
    fog: '#120e0a',
    ground: '#2e2318',
    groundFar: '#483424',
    accent: '#ffca7a',
  },
  roadDay: {
    skyTop: '#3e4c56',
    skyBottom: '#e8c89a',
    fog: '#bfa884',
    ground: '#7a6444',
    groundFar: '#9a7e58',
    accent: '#ffdca8',
  },
  covenantNight: {
    skyTop: '#141c28',
    skyBottom: '#3a4658',
    fog: '#1e2630',
    ground: '#3a3a32',
    groundFar: '#5a5a48',
    accent: '#cfe0ff',
  },
}

/* ------------------------------------------------------------------ */
/* The four movements                                                   */
/* ------------------------------------------------------------------ */

export interface ExodusAct {
  key: string
  numeral: string
  title: string
  range: [number, number]
  reference: string
  summary: string
}

export const EXODUS_ACTS: ExodusAct[] = [
  {
    key: 'egypt',
    numeral: 'I',
    title: 'Egypt',
    range: [0, 9],
    reference: 'Exodus 1:1–2:14',
    summary: 'A new king, forced labour, the midwives, and a child drawn out of the water.',
  },
  {
    key: 'madian',
    numeral: 'II',
    title: 'Madian',
    range: [10, 13],
    reference: 'Exodus 2:15–25',
    summary: 'A fugitive at a well, a marriage, a shepherd, and a people groaning in Egypt.',
  },
  {
    key: 'horeb',
    numeral: 'III',
    title: 'The Mountain',
    range: [14, 25],
    reference: 'Exodus 3:1–4:17',
    summary: 'The bush that burns and is not consumed, the holy ground, the Name, and the call.',
  },
  {
    key: 'return',
    numeral: 'IV',
    title: 'The Return',
    range: [26, 34],
    reference: 'Exodus 4:18–6:30',
    summary: 'Moses goes back, the elders believe, Pharao refuses, and the burden grows heavier.',
  },
]

/* ------------------------------------------------------------------ */
/* The chapters                                                         */
/* ------------------------------------------------------------------ */

const CATECHISM = {
  covenant: { ref: 'CCC 62', summary: 'After the patriarchs, God formed Israel as his people by freeing them from slavery in Egypt.' },
  promise: { ref: 'CCC 59', summary: 'The promise made to Abraham continues through his descendants; God does not abandon the covenant he swore.' },
  providence: { ref: 'CCC 313', summary: 'God can bring a good out of evil, though the good may be hidden and the path may pass through suffering.' },
  dignity: { ref: 'CCC 1700', summary: 'Every human person has a dignity that cannot be taken away, because each is created in the image of God.' },
  life: { ref: 'CCC 2319', summary: 'Every human life, from its beginning to its end, is sacred; no authority may command the killing of the innocent.' },
  conscience: { ref: 'CCC 1778', summary: 'Conscience is the judgment of reason by which a person recognises the moral quality of an act and chooses good.' },
  authority: { ref: 'CCC 2242', summary: 'Civil authority is legitimate only within the moral order; unjust laws do not bind the conscience.' },
  vocation: { ref: 'CCC 871', summary: 'Every vocation is a call from God, given through the Church and confirmed in the free response of the person.' },
  weakness: { ref: 'CCC 2728', summary: 'God often works through human weakness; prayer and trust are the way through the sense of inadequacy.' },
  name: { ref: 'CCC 206', summary: 'In revealing his mysterious name, YHWH, God says who he is and by what name he is to be called.' },
  holy: { ref: 'CCC 209', summary: 'Out of respect for the holiness of God, Israel does not pronounce the divine name, but reads it as “LORD”.' },
  prayer: { ref: 'CCC 2575', summary: 'From the burning bush God calls Moses, and in the dialogue Moses learns how to pray.' },
  mediator: { ref: 'CCC 2574', summary: 'The prayer of Moses is the great example of intercession, fulfilled in Christ the one mediator.' },
  sin: { ref: 'CCC 1849', summary: 'Sin is an offence against God; injustice and cruelty are never merely private faults.' },
  freedom: { ref: 'CCC 1731', summary: 'Freedom is the power to act or not to act, and to choose good; it is perfected in the service of God.' },
}

export const EXODUS_CHAPTERS: ExodusChapter[] = [
  {
    index: 0,
    act: 0,
    world: 'egypt',
    mood: 0,
    numeral: ROMAN[0],
    eyebrow: 'Exodus 1 · After Genesis',
    title: 'GENERATIONS PASSED',
    subtitle: 'The family of Israel in Egypt.',
    verseRef: 'Exodus 1:1–7',
    quote: q(1, 7),
    quoteRef: 'Exodus 1:7',
    verses: V(1, 1, 7),
    commentary: [
      'Genesis ends with a family living in Goshen under the protection of Joseph. Exodus begins with the same family, and then draws a line through time: a generation dies, another comes, and the household becomes a people.',
      'The text gives no population figure and no date. It gives a movement: seventy souls go down to Egypt, and the land is filled with their descendants. The promise to Abraham is not forgotten; it is growing in a foreign country.',
    ],
    interpretation:
      'The passage-of-time sequence is an editorial image. The exact numbers, dates and appearance of the settlement are not given by the text.',
    catechism: [CATECHISM.promise, CATECHISM.covenant],
    palette: P.egyptDawn,
    align: 'center',
    hint: 'A family becomes a people',
    special: 'opening',
  },
  {
    index: 1,
    act: 0,
    world: 'egypt',
    mood: 1,
    numeral: ROMAN[1],
    eyebrow: 'Exodus 1–6 · From Egypt to Horeb',
    title: 'MOSES',
    subtitle: 'The child drawn out of the water, and the man called by the Name.',
    verseRef: 'Exodus 2:10 · 3:14',
    quote: q(2, 10),
    quoteRef: 'Exodus 2:10',
    verses: V(2, 10),
    commentary: [
      'The first six chapters of Exodus carry one man from a basket among the reeds to a burning bush in the desert. He is born under a death sentence, raised in the house of the king who ordered it, and then driven into exile.',
      'At the mountain God calls him by name, tells him the divine name, and sends him back to the place he fled. The story is not a hero’s ascent. It is the call of a hesitant man by a faithful God.',
    ],
    interpretation:
      'The title is an editorial heading. The figure of Moses is an artistic reconstruction; the text gives no physical description of him.',
    catechism: [CATECHISM.vocation, CATECHISM.providence],
    palette: P.egyptDay,
    align: 'center',
    hint: 'The one drawn out',
    special: 'title',
  },
  {
    index: 2,
    act: 0,
    world: 'palace',
    mood: 0,
    numeral: ROMAN[2],
    eyebrow: 'Exodus 1 · The new king',
    title: 'A NEW KING',
    verseRef: 'Exodus 1:8–10',
    quote: q(1, 9),
    quoteRef: 'Exodus 1:9',
    verses: V(1, 8, 10),
    commentary: [
      'A new king arises who did not know Joseph. The text does not give his name, and it does not date him. What it gives is a calculation: the people are numerous, and a king who fears them begins to plan against them.',
      'His first words are not a command to kill but a proposal to oppress. He speaks to “his people”, and he frames the Israelites as a threat inside the land. Fear becomes policy.',
    ],
    interpretation:
      'The hall and the throne are an artistic reconstruction. Exodus gives no name, portrait or dated identity for this Pharaoh.',
    catechism: [CATECHISM.dignity, CATECHISM.sin],
    palette: P.palaceGold,
    align: 'left',
    hint: 'A king who did not know Joseph',
  },
  {
    index: 3,
    act: 0,
    world: 'labour',
    mood: 0,
    numeral: ROMAN[3],
    eyebrow: 'Exodus 1 · The burden',
    title: 'THE HOUSES THEY BUILT',
    verseRef: 'Exodus 1:11–14',
    quote: q(1, 11),
    quoteRef: 'Exodus 1:11',
    verses: V(1, 11, 14),
    commentary: [
      'The Egyptians set masters over the Israelites to afflict them with burdens. The people build store-cities for Pharaoh, and the text names Phithom and Ramesses.',
      'The oppression does not stop at the building site. It enters the clay and the brick, the field and the household. Yet the more they are oppressed, the more they multiply — a detail the text repeats with quiet insistence.',
    ],
    interpretation:
      'The brick-yards and storehouses are artistic settings. The identification of Phithom and Ramesses with modern sites is debated, and the map labels that uncertainty.',
    catechism: [CATECHISM.dignity, CATECHISM.sin],
    palette: P.labourDust,
    align: 'left',
    hint: 'Clay, brick and hard service',
  },
  {
    index: 4,
    act: 0,
    world: 'palace',
    mood: 1,
    numeral: ROMAN[4],
    eyebrow: 'Exodus 1 · The command',
    title: 'THE MIDWIVES',
    verseRef: 'Exodus 1:15–19',
    quote: q(1, 16),
    quoteRef: 'Exodus 1:16',
    verses: V(1, 15, 19),
    commentary: [
      'The king turns from burden to blood. He speaks to the Hebrew midwives, named Sephora and Phua in the Douay–Rheims — Shiphrah and Puah in many modern translations — and orders them to kill the male children at birth.',
      'The midwives answer the king with a description of how the births happen. The text does not comment on every detail of their answer. It does say plainly what they did: they feared God and saved the children.',
    ],
    interpretation:
      'No dialogue is added beyond the words Exodus gives. The midwives are shown as named women with a role in the narrative, not given invented biographies or portraits.',
    catechism: [CATECHISM.life, CATECHISM.conscience],
    palette: P.palaceNight,
    align: 'right',
    hint: 'Two women before a king',
  },
  {
    index: 5,
    act: 0,
    world: 'egypt',
    mood: 2,
    numeral: ROMAN[5],
    eyebrow: 'Exodus 1 · Courage',
    title: 'THEY FEARED GOD',
    verseRef: 'Exodus 1:17–22',
    quote: q(1, 17),
    quoteRef: 'Exodus 1:17',
    verses: V(1, 17, 22),
    commentary: [
      'The midwives fear God more than the king. Their action is not a general programme of civil disobedience; it is a specific refusal to kill the innocent, at real risk to themselves.',
      'God deals well with them, and the people multiply. Then Pharaoh widens the command to all his people: every male child is to be cast into the river. The danger now reaches every household.',
    ],
    interpretation:
      'The scene shows the courage of the midwives and the cost of the command. It does not present every act of disobedience to authority as justified; the moral context is the killing of innocent children.',
    catechism: [CATECHISM.conscience, CATECHISM.authority],
    palette: P.egyptDay,
    align: 'center',
    hint: 'The fear of God',
  },
  {
    index: 6,
    act: 0,
    world: 'nile',
    mood: 0,
    numeral: ROMAN[6],
    eyebrow: 'Exodus 2 · A Levite household',
    title: 'A GOODLY CHILD',
    verseRef: 'Exodus 2:1–4',
    quote: q(2, 2),
    quoteRef: 'Exodus 2:2',
    verses: V(2, 1, 4),
    commentary: [
      'A man of the house of Levi takes a wife of the same tribe. She conceives, bears a son, and sees that he is goodly. She hides him for three months.',
      'When she can hide him no longer, she makes a basket of bulrushes, daubs it with bitumen and pitch, and lays the child among the reeds by the river’s bank. His sister stands at a distance to see what will happen.',
    ],
    interpretation:
      'The names Jochabed and Amram are given later in Exodus 6:20; Miriam is named in Exodus 15:20. The scene uses those identifications and labels them as such.',
    catechism: [CATECHISM.life, CATECHISM.providence],
    palette: P.nileDawn,
    align: 'left',
    hint: 'Three months in hiding',
  },
  {
    index: 7,
    act: 0,
    world: 'nile',
    mood: 1,
    numeral: ROMAN[7],
    eyebrow: 'Exodus 2 · The reeds',
    title: 'THE BASKET IN THE REEDS',
    verseRef: 'Exodus 2:3–4',
    quote: q(2, 3),
    quoteRef: 'Exodus 2:3',
    verses: V(2, 3, 4),
    commentary: [
      'The river that was meant to drown the children becomes the place where one child is preserved. The basket is small, waterproofed and placed with care; the text does not make it a grand vessel.',
      'The sister watches from a distance. The narrative gives her no speech here, only the vigil. Everything depends on who will come to the water.',
    ],
    interpretation:
      'The basket is shown as a reed vessel, not as a boat. Its exact size and construction are not described by the text.',
    catechism: [CATECHISM.providence, CATECHISM.dignity],
    palette: P.nileGold,
    align: 'center',
    hint: 'A vessel among the papyrus',
  },
  {
    index: 8,
    act: 0,
    world: 'nile',
    mood: 2,
    numeral: ROMAN[8],
    eyebrow: 'Exodus 2 · The daughter of Pharaoh',
    title: 'DRAWN OUT OF THE WATER',
    verseRef: 'Exodus 2:5–10',
    quote: q(2, 6),
    quoteRef: 'Exodus 2:6',
    verses: V(2, 5, 10),
    commentary: [
      'Pharaoh’s daughter comes down to bathe at the river, with her maids walking along the bank. She sees the basket, sends a maid to fetch it, and opens it. The child weeps, and she has compassion on him.',
      'She calls him her son and names him Moses, “because,” the text says, “I drew him out of the water.” The daughter of the king who ordered the child’s death raises him in the king’s own house.',
    ],
    interpretation:
      'The princess is not named in Exodus. The river scene is an artistic reconstruction; the text gives no location beyond the Nile and its reeds.',
    catechism: [CATECHISM.providence, CATECHISM.life],
    palette: P.nileGold,
    align: 'right',
    hint: 'Compassion at the river',
  },
  {
    index: 9,
    act: 0,
    world: 'egypt',
    mood: 2,
    numeral: ROMAN[9],
    eyebrow: 'Exodus 2 · Grown',
    title: 'HE WENT OUT TO HIS BRETHREN',
    verseRef: 'Exodus 2:11–14',
    quote: q(2, 11),
    quoteRef: 'Exodus 2:11',
    verses: V(2, 11, 14),
    commentary: [
      'When Moses is grown, he goes out to his brethren and sees their affliction. He sees an Egyptian striking a Hebrew, and he strikes the Egyptian and hides him in the sand.',
      'The next day he finds two Hebrews fighting and asks why they quarrel. The answer turns his own deed back on him: “Who made thee a prince and a judge over us?” The text does not praise the killing; it records the fear it produced.',
    ],
    interpretation:
      'The scene keeps the violence restrained. Moses’ face and build are artistic; the text gives no physical description. No inner monologue is invented.',
    catechism: [CATECHISM.sin, CATECHISM.providence],
    palette: P.egyptDawn,
    align: 'left',
    hint: 'A hidden deed in the sand',
  },
  {
    index: 10,
    act: 0,
    world: 'egypt',
    mood: 3,
    numeral: ROMAN[10],
    eyebrow: 'Exodus 2 · Flight',
    title: 'MOSES FLED FROM PHARAO',
    verseRef: 'Exodus 2:15',
    quote: q(2, 15),
    quoteRef: 'Exodus 2:15',
    verses: V(2, 15),
    commentary: [
      'Pharaoh hears of the killing and seeks to put Moses to death. Moses flees from his face and comes into the land of Madian.',
      'The text gives no route and no duration. It simply removes him from Egypt and sets him down by a well — the same kind of place where the patriarchs met their wives.',
    ],
    interpretation:
      'The desert road is an artistic setting. The text does not name the route or the exact region where Moses crossed into Madian.',
    catechism: [CATECHISM.providence, CATECHISM.freedom],
    palette: P.egyptDawn,
    align: 'center',
    hint: 'Out of the land',
  },
  {
    index: 11,
    act: 1,
    world: 'midian',
    mood: 0,
    numeral: ROMAN[11],
    eyebrow: 'Exodus 2 · Madian',
    title: 'THE WELL IN MADIAN',
    verseRef: 'Exodus 2:16–20',
    quote: q(2, 17),
    quoteRef: 'Exodus 2:17',
    verses: V(2, 16, 20),
    commentary: [
      'The priest of Madian has seven daughters. They come to draw water and fill the troughs for their father’s flock, and shepherds drive them away. Moses rises, defends them and waters their flock.',
      'They return early, and their father asks why. They tell him that an Egyptian delivered them from the shepherds. The text gives the encounter without romance and without invented conversation.',
    ],
    interpretation:
      'The well and the desert camp are artistic settings. The exact site of the well is not identified in the text or by archaeology.',
    catechism: [CATECHISM.dignity, CATECHISM.providence],
    palette: P.midianDusk,
    align: 'left',
    hint: 'Water for the flock',
  },
  {
    index: 12,
    act: 1,
    world: 'midian',
    mood: 1,
    numeral: ROMAN[12],
    eyebrow: 'Exodus 2 · Sephora',
    title: 'MOSES AND SEPHORA',
    verseRef: 'Exodus 2:21–22',
    quote: q(2, 22),
    quoteRef: 'Exodus 2:22',
    verses: V(2, 21, 22),
    commentary: [
      'Moses agrees to dwell with the man, and he gives Moses his daughter Sephora as wife. She bears a son, and Moses calls his name Gersam, saying: “I have been a stranger in a strange land.”',
      'The text gives no courtship and no wedding scene. It gives a marriage, a child and a name that remembers exile. The reader is meant to feel how far Moses is from Egypt.',
    ],
    interpretation:
      'The wedding is not staged as a ceremony, because Exodus does not describe one. The figures and the camp are artistic reconstructions.',
    catechism: [CATECHISM.vocation, CATECHISM.providence],
    palette: P.midianDusk,
    align: 'right',
    hint: 'A stranger in a strange land',
  },
  {
    index: 13,
    act: 1,
    world: 'midian',
    mood: 2,
    numeral: ROMAN[13],
    eyebrow: 'Exodus 2 · The cry',
    title: 'THE SHEPHERD AND THE CRY',
    verseRef: 'Exodus 2:23–25',
    quote: q(2, 24),
    quoteRef: 'Exodus 2:24',
    verses: V(2, 23, 25),
    commentary: [
      'After a long time the king of Egypt dies. The children of Israel groan under their works and cry out, and their cry goes up to God.',
      'God hears their groaning and remembers the covenant he made with Abraham, Isaac and Jacob. The text does not say that God had forgotten it; it says that he remembered, in the biblical sense of acting on a promise.',
    ],
    interpretation:
      'The parallel sequence — the shepherd in Madian and the suffering in Egypt — is an editorial image. The text does not describe God’s memory as a human forgetting and recalling.',
    catechism: [CATECHISM.promise, CATECHISM.providence],
    palette: P.midianNight,
    align: 'center',
    hint: 'A cry that goes up',
  },
  {
    index: 14,
    act: 2,
    world: 'horeb',
    mood: 0,
    numeral: ROMAN[14],
    eyebrow: 'Exodus 3 · Horeb',
    title: 'THE MOUNTAIN OF GOD',
    verseRef: 'Exodus 3:1',
    quote: q(3, 1),
    quoteRef: 'Exodus 3:1',
    verses: V(3, 1),
    commentary: [
      'Moses keeps the sheep of Jethro, his father-in-law, the priest of Madian. He drives the flock into the inner parts of the desert and comes to Horeb, the mountain of God.',
      'The text names the mountain but gives no map. Horeb and Sinai are used as names for the mountain of God; the exact site is a question of tradition and scholarship, not a settled identification.',
    ],
    interpretation:
      'The mountain landscape is an artistic reconstruction. The project does not claim an archaeological location for Horeb or Sinai.',
    catechism: [CATECHISM.prayer, CATECHISM.providence],
    palette: P.horebDawn,
    align: 'left',
    hint: 'The inner desert',
  },
  {
    index: 15,
    act: 2,
    world: 'bush',
    mood: 0,
    numeral: ROMAN[15],
    eyebrow: 'Exodus 3 · The bush',
    title: 'THE BUSH THAT BURNED',
    verseRef: 'Exodus 3:2–3',
    quote: q(3, 2),
    quoteRef: 'Exodus 3:2',
    verses: V(3, 2, 3),
    commentary: [
      'The Lord appears to Moses in a flame of fire out of the midst of a bush. Moses sees that the bush is on fire and is not burnt.',
      'He says: “I will go and see this great sight, why the bush is not burnt.” The text gives the wonder a plain, human shape: a man stops to look at something that should not be happening.',
    ],
    interpretation:
      'The flame is shown as a controlled fire that does not consume the bush. God is not depicted in human form; the divine presence is indicated by light and voice, not by a figure.',
    catechism: [CATECHISM.prayer, CATECHISM.name],
    palette: P.bushGlow,
    align: 'center',
    hint: 'A fire that does not consume',
  },
  {
    index: 16,
    act: 2,
    world: 'bush',
    mood: 1,
    numeral: ROMAN[16],
    eyebrow: 'Exodus 3 · Holy ground',
    title: 'PUT OFF THY SHOES',
    verseRef: 'Exodus 3:4–6',
    quote: q(3, 5),
    quoteRef: 'Exodus 3:5',
    verses: V(3, 4, 6),
    commentary: [
      'God calls to Moses out of the midst of the bush: “Moses, Moses.” He answers: “Here I am.” The command is to come no nearer and to put off the shoes from his feet, because the place is holy ground.',
      'Then God names himself as the God of Abraham, Isaac and Jacob. Moses hides his face, because he is afraid to look at God.',
    ],
    interpretation:
      'Moses removes his sandals as the text says. No additional gesture or dialogue is added. The ground is made holy by God’s presence, not by any property of the soil.',
    catechism: [CATECHISM.holy, CATECHISM.prayer],
    palette: P.bushGlow,
    align: 'left',
    hint: 'Holy ground',
  },
  {
    index: 17,
    act: 2,
    world: 'bush',
    mood: 2,
    numeral: ROMAN[17],
    eyebrow: 'Exodus 3 · The affliction',
    title: 'I HAVE SEEN THE AFFLICTION',
    verseRef: 'Exodus 3:7–10',
    quote: q(3, 7),
    quoteRef: 'Exodus 3:7',
    verses: V(3, 7, 10),
    commentary: [
      'God says that he has seen the affliction of his people, heard their cry, and known their sorrows. He has come down to deliver them and to bring them into a good land.',
      'Then comes the turn: “Come, and I will send thee to Pharaoh.” The deliverance of a people is entrusted to a fugitive shepherd. The mission is God’s, but Moses is given a part in it.',
    ],
    interpretation:
      'The sequence keeps the biblical order: God sees, hears, knows, comes down, and sends. No speech is added to the text.',
    catechism: [CATECHISM.providence, CATECHISM.vocation],
    palette: P.bushGlow,
    align: 'center',
    hint: 'Seen, heard, known',
  },
  {
    index: 18,
    act: 2,
    world: 'bush',
    mood: 3,
    numeral: ROMAN[18],
    eyebrow: 'Exodus 3 · The objection',
    title: 'WHO AM I?',
    verseRef: 'Exodus 3:11–12',
    quote: q(3, 11),
    quoteRef: 'Exodus 3:11',
    verses: V(3, 11, 12),
    commentary: [
      'Moses asks: “Who am I, that I should go to Pharaoh, and bring forth the children of Israel out of Egypt?” The question is not false modesty. He is a shepherd with a past.',
      'God does not answer by praising Moses’ qualities. He answers: “I will be with thee.” The assurance is God’s presence, not Moses’ competence.',
    ],
    interpretation:
      'Moses’ hesitation is part of the biblical narrative, not a flaw added by the project. His appearance remains an artistic reconstruction.',
    catechism: [CATECHISM.weakness, CATECHISM.vocation],
    palette: P.bushDeep,
    align: 'right',
    hint: 'A hesitant man',
  },
  {
    index: 19,
    act: 2,
    world: 'bush',
    mood: 3,
    numeral: ROMAN[19],
    eyebrow: 'Exodus 3 · The question',
    title: 'WHAT IS HIS NAME?',
    verseRef: 'Exodus 3:13–15',
    quote: q(3, 13),
    quoteRef: 'Exodus 3:13',
    verses: V(3, 13, 15),
    commentary: [
      'Moses asks what he is to say when the people ask for the name of the God who sent him. The question is practical and theological at once: a name identifies, and this God is not one of the Egyptian powers.',
      'God answers with the name that will be central to Israel’s faith. The Douay–Rheims renders it “I AM WHO AM.” The text also gives the shorter form: “I AM hath sent me to you.”',
    ],
    interpretation:
      'The Hebrew expression traditionally written YHWH is not a magic formula. The project explains the name carefully and does not present one English rendering as the only possible translation.',
    catechism: [CATECHISM.name, CATECHISM.holy],
    palette: P.bushDeep,
    align: 'center',
    hint: 'The question of the Name',
  },
  {
    index: 20,
    act: 2,
    world: 'bush',
    mood: 2,
    numeral: ROMAN[20],
    eyebrow: 'Exodus 3 · The Name',
    title: 'I AM WHO AM',
    verseRef: 'Exodus 3:14',
    quote: q(3, 14),
    quoteRef: 'Exodus 3:14',
    verses: V(3, 14),
    commentary: [
      'The name is given in the middle of a conversation. God is not described as a force behind the world, but as the one who is, who speaks, and who sends.',
      'The Catechism reads the name as a revelation of God’s identity and faithfulness: a name revealed and, in a sense, a refusal of a name, because God is beyond every image we can make of him.',
    ],
    interpretation:
      'The typography and light are a visual treatment of the text, not a depiction of God. No figure, face or form is shown.',
    catechism: [CATECHISM.name, CATECHISM.holy],
    palette: P.bushGlow,
    align: 'center',
    hint: 'The Name above every name',
    special: 'name',
  },
  {
    index: 21,
    act: 2,
    world: 'bush',
    mood: 1,
    numeral: ROMAN[21],
    eyebrow: 'Exodus 3 · The elders',
    title: 'THE ELDERS WILL HEAR',
    verseRef: 'Exodus 3:16–22',
    quote: q(3, 18),
    quoteRef: 'Exodus 3:18',
    verses: V(3, 16, 22),
    commentary: [
      'God tells Moses to gather the elders of Israel and to tell them that the Lord has appeared and will bring them out of Egypt. The people will hear his voice, and Moses and the elders will go to the king.',
      'The passage also looks ahead: the king will not let them go at first, and God will stretch out his hand. The deliverance is promised before it is seen.',
    ],
    interpretation:
      'The scene looks forward without staging the plagues, which belong to a later part. The elders are a group, not invented individual characters.',
    catechism: [CATECHISM.promise, CATECHISM.providence],
    palette: P.bushGlow,
    align: 'left',
    hint: 'A message for the elders',
  },
  {
    index: 22,
    act: 2,
    world: 'bush',
    mood: 0,
    numeral: ROMAN[22],
    eyebrow: 'Exodus 4 · The staff',
    title: 'WHAT IS IN THY HAND?',
    verseRef: 'Exodus 4:1–5',
    quote: q(4, 2),
    quoteRef: 'Exodus 4:2',
    verses: V(4, 1, 5),
    commentary: [
      'Moses objects that the people will not believe him. God asks what is in his hand. It is a rod. Cast on the ground, it becomes a serpent; taken by the tail, it becomes a rod again.',
      'The sign is not a display of Moses’ power. It is given so that the people may believe that the God of their fathers has appeared to him.',
    ],
    interpretation:
      'The transformation is shown with restraint. The text does not describe the appearance of the serpent, and the project does not turn the sign into spectacle.',
    catechism: [CATECHISM.providence, CATECHISM.vocation],
    palette: P.horebNoon,
    align: 'center',
    hint: 'A rod on the ground',
  },
  {
    index: 23,
    act: 2,
    world: 'bush',
    mood: 1,
    numeral: ROMAN[23],
    eyebrow: 'Exodus 4 · The hand and the water',
    title: 'THE HAND AND THE WATER',
    verseRef: 'Exodus 4:6–9',
    quote: q(4, 6),
    quoteRef: 'Exodus 4:6',
    verses: V(4, 6, 9),
    commentary: [
      'God gives a second sign: Moses puts his hand into his bosom, and when he draws it out it is leprous as snow; put back, it is restored. A third sign concerns water taken from the river and poured on the dry land.',
      'The signs are given for a people who have not yet seen the exodus. They are signs of God’s authority, not proof that Moses is impressive.',
    ],
    interpretation:
      'The hand is shown without sensational detail. The text does not describe a medical condition, and the project does not attempt a diagnosis.',
    catechism: [CATECHISM.providence, CATECHISM.weakness],
    palette: P.horebNoon,
    align: 'right',
    hint: 'A sign in the hand',
  },
  {
    index: 24,
    act: 2,
    world: 'bush',
    mood: 2,
    numeral: ROMAN[24],
    eyebrow: 'Exodus 4 · The slow tongue',
    title: 'I AM NOT ELOQUENT',
    verseRef: 'Exodus 4:10–13',
    quote: q(4, 10),
    quoteRef: 'Exodus 4:10',
    verses: V(4, 10, 13),
    commentary: [
      'Moses says that he is not eloquent, that he is slow of speech and slow of tongue. God answers that he made man’s mouth and will be with his mouth.',
      'Moses still asks to be excused. The text lets his reluctance stand. It does not turn him into a fearless hero, and it does not hide the cost of the call.',
    ],
    interpretation:
      'The project does not claim to know the nature of Moses’ speech difficulty. The text says what it says, and the commentary stays with it.',
    catechism: [CATECHISM.weakness, CATECHISM.vocation],
    palette: P.bushDeep,
    align: 'center',
    hint: 'Slow of speech',
  },
  {
    index: 25,
    act: 2,
    world: 'bush',
    mood: 3,
    numeral: ROMAN[25],
    eyebrow: 'Exodus 4 · Aaron',
    title: 'AARON, THY BROTHER',
    verseRef: 'Exodus 4:14–17',
    quote: q(4, 16),
    quoteRef: 'Exodus 4:16',
    verses: V(4, 14, 17),
    commentary: [
      'The anger of the Lord is kindled against Moses, and yet the answer is mercy: Aaron his brother is coming out to meet him, and he will speak for him.',
      'Aaron will be Moses’ mouth, and Moses will be to Aaron as God. The mission is shared. The text does not present Aaron as a rival, but as a gift given to a reluctant man.',
    ],
    interpretation:
      'The relationship between Moses and Aaron is stated in the text. Their appearances are artistic reconstructions.',
    catechism: [CATECHISM.vocation, CATECHISM.weakness],
    palette: P.bushGlow,
    align: 'right',
    hint: 'A brother on the road',
  },
  {
    index: 26,
    act: 3,
    world: 'road',
    mood: 0,
    numeral: ROMAN[26],
    eyebrow: 'Exodus 4 · The return',
    title: 'MOSES RETURNED TO JETHRO',
    verseRef: 'Exodus 4:18–23',
    quote: q(4, 18),
    quoteRef: 'Exodus 4:18',
    verses: V(4, 18, 23),
    commentary: [
      'Moses returns to Jethro, asks leave to go back to his brethren in Egypt, and sets out with his wife and his sons. The text notes that the men who sought his life are dead.',
      'On the road God tells him what to say to Pharaoh: Israel is my firstborn son, and Pharaoh must let him go. The mission now has a destination and a message.',
    ],
    interpretation:
      'The route is schematic. The text does not name the road or the places where the family stopped.',
    catechism: [CATECHISM.vocation, CATECHISM.providence],
    palette: P.roadDay,
    align: 'left',
    hint: 'The road back to Egypt',
  },
  {
    index: 27,
    act: 3,
    world: 'road',
    mood: 1,
    numeral: ROMAN[27],
    eyebrow: 'Exodus 4 · The lodging',
    title: 'AT THE LODGING PLACE',
    verseRef: 'Exodus 4:24–26',
    quote: q(4, 25),
    quoteRef: 'Exodus 4:25',
    verses: V(4, 24, 26),
    commentary: [
      'At a lodging place on the way, the Lord meets Moses and seeks to kill him. Sephora takes a sharp stone, circumcises her son, and touches his feet with the foreskin, saying: “A bloody spouse thou art to me.”',
      'The passage is one of the hardest in the book. The text gives no explanation, and the history of interpretation offers several. The project does not choose one as certain.',
    ],
    interpretation:
      'The scene is shown with restraint. The text is printed in full, the difficulty is named, and no definitive explanation is invented.',
    catechism: [CATECHISM.holy, CATECHISM.providence],
    palette: P.roadDay,
    align: 'center',
    hint: 'A difficult night',
  },
  {
    index: 28,
    act: 3,
    world: 'egypt',
    mood: 3,
    numeral: ROMAN[28],
    eyebrow: 'Exodus 4 · The elders',
    title: 'THE PEOPLE BELIEVED',
    verseRef: 'Exodus 4:27–31',
    quote: q(4, 31),
    quoteRef: 'Exodus 4:31',
    verses: V(4, 27, 31),
    commentary: [
      'Aaron meets Moses in the mountain of God and kisses him. Moses tells him all the words of the Lord, and they gather the elders of Israel.',
      'Aaron speaks the words, Moses does the signs, and the people believe. When they hear that the Lord has visited them and seen their affliction, they bow their heads and adore.',
    ],
    interpretation:
      'The gathering of the elders is an artistic scene. The text gives the response, not a transcript of the meeting.',
    catechism: [CATECHISM.promise, CATECHISM.providence],
    palette: P.egyptDay,
    align: 'left',
    hint: 'They bowed and adored',
  },
  {
    index: 29,
    act: 3,
    world: 'palace',
    mood: 2,
    numeral: ROMAN[29],
    eyebrow: 'Exodus 5 · Before Pharaoh',
    title: 'WHO IS THE LORD?',
    verseRef: 'Exodus 5:1–5',
    quote: q(5, 2),
    quoteRef: 'Exodus 5:2',
    verses: V(5, 1, 5),
    commentary: [
      'Moses and Aaron go to Pharaoh and speak the words God gave them: “Thus saith the Lord God of Israel: Let my people go.” Pharaoh answers: “Who is the Lord, that I should hear his voice?”',
      'He does not know the Lord, and he will not let Israel go. The confrontation begins with a refusal, and the burden on the people is about to become heavier.',
    ],
    interpretation:
      'Pharaoh is not given a historically certain identity. His hall and appearance are artistic reconstructions, and the text supplies the dialogue.',
    catechism: [CATECHISM.authority, CATECHISM.sin],
    palette: P.palaceNight,
    align: 'right',
    hint: 'A king who does not know',
  },
  {
    index: 30,
    act: 3,
    world: 'labour',
    mood: 3,
    numeral: ROMAN[30],
    eyebrow: 'Exodus 5 · More bricks',
    title: 'THE SAME TALE OF BRICKS',
    verseRef: 'Exodus 5:6–14',
    quote: q(5, 8),
    quoteRef: 'Exodus 5:8',
    verses: V(5, 6, 14),
    commentary: [
      'Pharaoh commands that the people be given no more straw, yet must deliver the same number of bricks. They are scattered through the land to gather stubble, and the taskmasters beat the officers of the children of Israel.',
      'The text shows how an unjust system tightens when it is challenged. The demand is not merely hard labour; it is designed to make the people fail.',
    ],
    interpretation:
      'The brick-making process is reconstructed from the text and from ordinary ancient practice. The scene does not add graphic violence.',
    catechism: [CATECHISM.sin, CATECHISM.dignity],
    palette: P.labourDust,
    align: 'left',
    hint: 'No straw, the same bricks',
  },
  {
    index: 31,
    act: 3,
    world: 'labour',
    mood: 3,
    numeral: ROMAN[31],
    eyebrow: 'Exodus 5 · The officers',
    title: 'WHY HAST THOU DONE EVIL?',
    verseRef: 'Exodus 5:15–23',
    quote: q(5, 22),
    quoteRef: 'Exodus 5:22',
    verses: V(5, 15, 23),
    commentary: [
      'The officers of the children of Israel come to Pharaoh with their complaint, and he answers that they are idle. They meet Moses and Aaron and accuse them of making the people hateful to Pharaoh.',
      'Moses turns to the Lord and asks the hard question: “Why hast thou done evil to this people? Why didst thou send me?” The text does not soften the question, and it does not answer it immediately.',
    ],
    interpretation:
      'The theological tension is kept open. The narrative does not say that the suffering is unreal or that the question is wrong; it carries the question into the next chapter.',
    catechism: [CATECHISM.providence, CATECHISM.prayer],
    palette: P.labourDust,
    align: 'right',
    hint: 'A question without an easy answer',
  },
  {
    index: 32,
    act: 3,
    world: 'egypt',
    mood: 3,
    numeral: ROMAN[32],
    eyebrow: 'Exodus 6 · I am the Lord',
    title: 'I HAVE REMEMBERED MY COVENANT',
    verseRef: 'Exodus 6:1–9',
    quote: q(6, 5),
    quoteRef: 'Exodus 6:5',
    verses: V(6, 1, 9),
    commentary: [
      'God answers Moses not with an explanation but with his name and his promise. He appeared to Abraham, Isaac and Jacob; he established his covenant with them; he has heard the groaning of Israel and remembered his covenant.',
      'The promise is stated in the first person: I will bring you out, I will rid you of bondage, I will redeem you, I will take you to myself for my people, and I will be your God. The deliverance has not yet happened.',
    ],
    interpretation:
      'The passage is presented as God’s reaffirmation of the covenant. The project does not stage the plagues or the Passover, which belong to the next part.',
    catechism: [CATECHISM.covenant, CATECHISM.name],
    palette: P.covenantNight,
    align: 'center',
    hint: 'The covenant remembered',
  },
  {
    index: 33,
    act: 3,
    world: 'palace',
    mood: 3,
    numeral: ROMAN[33],
    eyebrow: 'Exodus 6 · The charge and the house of Levi',
    title: 'THE HOUSE OF LEVI',
    verseRef: 'Exodus 6:10–30',
    quote: q(6, 29),
    quoteRef: 'Exodus 6:29',
    verses: [...V(6, 10, 13), ...V(6, 14, 27), ...V(6, 28, 30)],
    commentary: [
      'Between the charge and its repetition the text sets the heads of the families: Ruben, Simeon and Levi, then the sons of Levi — Gerson, Caath and Merari — and among the sons of Caath, Amram, who took Jochabed his aunt to wife and she bore him Aaron and Moses.',
      'The Lord speaks to Moses and commands him to go in and speak to Pharaoh, king of Egypt. Moses answers that he is of uncircumcised lips, and asks how Pharaoh will hear him.',
      'The text ends the section with the command still standing and the objection still unanswered in Moses’ own mouth. The mission has been given; the exodus has not yet begun.',
    ],
    interpretation:
      'The scene returns to the court without inventing a new encounter. The command and the objection are the text’s own ending for this stage.',
    catechism: [CATECHISM.weakness, CATECHISM.vocation],
    palette: P.palaceNight,
    align: 'left',
    hint: 'The command still stands',
  },
  {
    index: 34,
    act: 3,
    world: 'palace',
    mood: 3,
    numeral: ROMAN[34],
    eyebrow: 'Exodus 6 · The end of this part',
    title: 'THE CONFRONTATION HAS BEGUN',
    subtitle: 'The plagues and the Passover have not yet come.',
    verseRef: 'Exodus 6:28–30',
    quote: q(6, 30),
    quoteRef: 'Exodus 6:30',
    verses: V(6, 28, 30),
    commentary: [
      'The stage ends where Exodus 6 ends: Moses before the Lord, commanded to speak to Pharaoh, and still protesting his weakness. The people are still in Egypt. The deliverance has been promised, not seen.',
      'The next movement belongs to the plagues, the Passover and the sea. This project has not begun it here.',
    ],
    interpretation:
      'The closing lines are editorial, not Scripture. They mark the boundary of Part 05A and introduce Part 05B without implementing it.',
    catechism: [CATECHISM.promise, CATECHISM.providence],
    palette: P.covenantNight,
    align: 'center',
    hint: 'The promise spoken',
    special: 'closing',
  },
]

/* ------------------------------------------------------------------ */
/* Discoveries in the world                                             */
/* ------------------------------------------------------------------ */

export interface ExodusDiscovery {
  id: string
  title: string
  reference: string
  body: string
  verse?: string
  catechism?: string
  chapter: number
}

export const EXODUS_DISCOVERIES: ExodusDiscovery[] = [
  {
    id: 'settlement',
    title: 'The settlement in Goshen',
    reference: 'Exodus 1:1–7',
    body: 'The families of Israel live in the eastern delta. The text gives no map and no population figure; it says that the land was filled with them.',
    verse: q(1, 7),
    catechism: 'CCC 59',
    chapter: 0,
  },
  {
    id: 'throne',
    title: 'The throne of the new king',
    reference: 'Exodus 1:8–10',
    body: 'A king who did not know Joseph looks at a growing people and sees a threat. Exodus gives no name for him.',
    verse: q(1, 9),
    chapter: 2,
  },
  {
    id: 'store-cities',
    title: 'Phithom and Ramesses',
    reference: 'Exodus 1:11',
    body: 'The store-cities are named. Their modern identifications are debated, and the map marks them as proposed rather than certain.',
    verse: q(1, 11),
    catechism: 'CCC 1700',
    chapter: 3,
  },
  {
    id: 'midwife-command',
    title: 'The king’s command',
    reference: 'Exodus 1:15–16',
    body: 'The command is to kill the male children at birth. The text records it without softening it, and the midwives refuse it.',
    verse: q(1, 16),
    catechism: 'CCC 2319',
    chapter: 4,
  },
  {
    id: 'midwives',
    title: 'Sephora and Phua',
    reference: 'Exodus 1:15–21',
    body: 'The Douay–Rheims calls them Sephora and Phua; many modern translations read Shiphrah and Puah. They feared God and saved the children.',
    verse: q(1, 17),
    catechism: 'CCC 1778',
    chapter: 5,
  },
  {
    id: 'hebrew-home',
    title: 'A house of Levi',
    reference: 'Exodus 2:1',
    body: 'The text names the tribe but not yet the parents. Exodus 6:20 later gives their names as Amram and Jochabed.',
    verse: q(2, 1),
    chapter: 6,
  },
  {
    id: 'basket',
    title: 'The basket of bulrushes',
    reference: 'Exodus 2:3',
    body: 'A small vessel of reeds, sealed with bitumen and pitch, set among the reeds at the river’s bank.',
    verse: q(2, 3),
    catechism: 'CCC 2270',
    chapter: 7,
  },
  {
    id: 'princess',
    title: 'The daughter of Pharaoh',
    reference: 'Exodus 2:5–10',
    body: 'She is not named. She has compassion on the child and calls him Moses, because she drew him out of the water.',
    verse: q(2, 6),
    catechism: 'CCC 1700',
    chapter: 8,
  },
  {
    id: 'oversight',
    title: 'The Egyptian and the Hebrew',
    reference: 'Exodus 2:11–14',
    body: 'Moses sees the affliction of his people and kills an Egyptian. The text records the deed and the fear it caused; it does not praise the killing.',
    verse: q(2, 12),
    catechism: 'CCC 2269',
    chapter: 9,
  },
  {
    id: 'flight',
    title: 'The road out of Egypt',
    reference: 'Exodus 2:15',
    body: 'Moses flees from Pharaoh and comes into Madian. The text gives no route and no duration.',
    verse: q(2, 15),
    chapter: 10,
  },
  {
    id: 'well-midian',
    title: 'The well in Madian',
    reference: 'Exodus 2:16–20',
    body: 'Seven daughters come to water their father’s flock. Moses defends them and waters the sheep.',
    verse: q(2, 17),
    chapter: 11,
  },
  {
    id: 'sephora',
    title: 'Sephora',
    reference: 'Exodus 2:21–22',
    body: 'The daughter of the priest of Madian becomes Moses’ wife. The text gives no courtship and no wedding ceremony.',
    verse: q(2, 21),
    chapter: 12,
  },
  {
    id: 'shepherd',
    title: 'The shepherd’s flock',
    reference: 'Exodus 3:1',
    body: 'Moses keeps the sheep of Jethro. The flock and the mountain paths are the setting of the call.',
    verse: q(3, 1),
    catechism: 'CCC 2575',
    chapter: 13,
  },
  {
    id: 'mountain-path',
    title: 'The inner desert',
    reference: 'Exodus 3:1',
    body: 'Moses drives the flock to the inner parts of the desert and comes to Horeb, the mountain of God.',
    verse: q(3, 1),
    chapter: 14,
  },
  {
    id: 'burning-bush',
    title: 'The burning bush',
    reference: 'Exodus 3:2–3',
    body: 'The bush is on fire and is not burnt. The flame is shown as a controlled fire; God is not depicted as a human figure.',
    verse: q(3, 2),
    catechism: 'CCC 205',
    chapter: 15,
  },
  {
    id: 'sandals',
    title: 'The shoes from thy feet',
    reference: 'Exodus 3:5',
    body: 'The ground is holy because God is present. Moses is told to put off his shoes, and he does.',
    verse: q(3, 5),
    catechism: 'CCC 208',
    chapter: 16,
  },
  {
    id: 'affliction',
    title: 'The cry of the people',
    reference: 'Exodus 3:7–10',
    body: 'God has seen, heard and known. The sending of Moses follows the compassion of God.',
    verse: q(3, 7),
    catechism: 'CCC 2575',
    chapter: 17,
  },
  {
    id: 'who-am-i',
    title: '“Who am I?”',
    reference: 'Exodus 3:11–12',
    body: 'Moses’ first objection is answered with a promise of presence: “I will be with thee.”',
    verse: q(3, 11),
    catechism: 'CCC 2728',
    chapter: 18,
  },
  {
    id: 'name-question',
    title: 'The question of the Name',
    reference: 'Exodus 3:13',
    body: 'Moses asks what he is to say when the people ask for God’s name.',
    verse: q(3, 13),
    catechism: 'CCC 203',
    chapter: 19,
  },
  {
    id: 'divine-name',
    title: 'I AM WHO AM',
    reference: 'Exodus 3:14',
    body: 'The Douay–Rheims renders the divine name as “I AM WHO AM.” The Hebrew is traditionally written YHWH. Catholic teaching reads the name as a revelation of God’s being and faithfulness.',
    verse: q(3, 14),
    catechism: 'CCC 206',
    chapter: 20,
  },
  {
    id: 'elders',
    title: 'The elders of Israel',
    reference: 'Exodus 3:16–18',
    body: 'Moses is to gather the elders and tell them that the Lord has visited his people.',
    verse: q(3, 16),
    chapter: 21,
  },
  {
    id: 'staff',
    title: 'The rod and the serpent',
    reference: 'Exodus 4:2–5',
    body: 'The rod becomes a serpent and returns to a rod. The sign is given so that the people may believe.',
    verse: q(4, 3),
    catechism: 'CCC 2116',
    chapter: 22,
  },
  {
    id: 'hand-sign',
    title: 'The hand in the bosom',
    reference: 'Exodus 4:6–8',
    body: 'The hand becomes leprous and is restored. The text gives the sign without medical detail.',
    verse: q(4, 6),
    chapter: 23,
  },
  {
    id: 'slow-tongue',
    title: 'Slow of speech',
    reference: 'Exodus 4:10–13',
    body: 'Moses says he is not eloquent. God answers that he made man’s mouth and will be with it.',
    verse: q(4, 10),
    catechism: 'CCC 2728',
    chapter: 24,
  },
  {
    id: 'aaron',
    title: 'Aaron, thy brother',
    reference: 'Exodus 4:14–16',
    body: 'Aaron comes to meet Moses and will speak for him. The mission is shared.',
    verse: q(4, 14),
    chapter: 25,
  },
  {
    id: 'return-road',
    title: 'The road back',
    reference: 'Exodus 4:18–23',
    body: 'Moses returns to Jethro, takes leave, and sets out for Egypt with his wife and sons.',
    verse: q(4, 18),
    chapter: 26,
  },
  {
    id: 'lodging',
    title: 'The lodging place',
    reference: 'Exodus 4:24–26',
    body: 'A difficult passage, printed in full and explained with restraint. Several interpretations exist; the text does not choose one for us.',
    verse: q(4, 25),
    chapter: 27,
  },
  {
    id: 'elders-believed',
    title: 'The people believed',
    reference: 'Exodus 4:27–31',
    body: 'Aaron speaks, Moses does the signs, and the people bow their heads and adore.',
    verse: q(4, 31),
    chapter: 28,
  },
  {
    id: 'pharaoh-refusal',
    title: '“Who is the Lord?”',
    reference: 'Exodus 5:1–5',
    body: 'Pharaoh refuses to hear the voice of the Lord and will not let Israel go.',
    verse: q(5, 2),
    catechism: 'CCC 2242',
    chapter: 29,
  },
  {
    id: 'brick-yards',
    title: 'The brick-yards',
    reference: 'Exodus 5:6–14',
    body: 'No straw is given, but the same number of bricks is demanded. The officers are beaten.',
    verse: q(5, 8),
    chapter: 30,
  },
  {
    id: 'officers',
    title: 'The officers’ complaint',
    reference: 'Exodus 5:15–23',
    body: 'The officers accuse Moses and Aaron, and Moses asks God why the mission has made things worse.',
    verse: q(5, 22),
    catechism: 'CCC 2574',
    chapter: 31,
  },
  {
    id: 'covenant-six',
    title: 'I have remembered my covenant',
    reference: 'Exodus 6:1–9',
    body: 'God answers with his name and his promise. The deliverance has not yet happened.',
    verse: q(6, 5),
    catechism: 'CCC 62',
    chapter: 32,
  },
  {
    id: 'charge',
    title: 'The charge to Moses',
    reference: 'Exodus 6:10–13',
    body: 'Moses is commanded to speak to Pharaoh, and he protests that he is of uncircumcised lips.',
    verse: q(6, 12),
    chapter: 33,
  },
  {
    id: 'teaser',
    title: 'The next movement',
    reference: 'Exodus 6:28–30',
    body: 'The confrontation has begun, but the plagues and the Passover belong to Part 05B and have not been built here.',
    verse: q(6, 30),
    chapter: 34,
  },
]

export const EXODUS_DISCOVERY_BY_ID: Record<string, ExodusDiscovery> = Object.fromEntries(
  EXODUS_DISCOVERIES.map((item) => [item.id, item]),
)

/* ------------------------------------------------------------------ */
/* Timeline — no invented dates                                         */
/* ------------------------------------------------------------------ */

export type TimelineBasis = 'narrative' | 'genealogical' | 'traditional' | 'scholarly' | 'undated'

export const BASIS_LABEL: Record<TimelineBasis, string> = {
  narrative: 'Narrative order',
  genealogical: 'Genealogical age',
  traditional: 'Traditional reckoning',
  scholarly: 'Scholarly estimate',
  undated: 'Undated in the text',
}

export interface ExodusTimelineEntry {
  id: string
  order: number
  era: string
  label: string
  reference: string
  basis: TimelineBasis
  note: string
  chapter: number
}

export const EXODUS_TIMELINE: ExodusTimelineEntry[] = [
  { id: 'settlement', order: 1, era: 'In Egypt', label: 'The family of Israel settles in Egypt', reference: 'Exodus 1:1–7', basis: 'narrative', note: 'The text begins after the death of Joseph and his generation. No date is given.', chapter: 0 },
  { id: 'new-king', order: 2, era: 'In Egypt', label: 'A new king arises who did not know Joseph', reference: 'Exodus 1:8', basis: 'undated', note: 'The king is unnamed. Egyptian chronology is disputed, and the project does not identify him.', chapter: 2 },
  { id: 'labour', order: 3, era: 'In Egypt', label: 'Forced labour and the store-cities', reference: 'Exodus 1:11–14', basis: 'narrative', note: 'Phithom and Ramesses are named; their modern sites are debated.', chapter: 3 },
  { id: 'midwives', order: 4, era: 'In Egypt', label: 'The command to the midwives', reference: 'Exodus 1:15–21', basis: 'narrative', note: 'The midwives fear God and save the male children.', chapter: 4 },
  { id: 'birth', order: 5, era: 'In Egypt', label: 'The birth and hiding of Moses', reference: 'Exodus 2:1–4', basis: 'genealogical', note: 'Exodus gives no age for Moses here. Acts 7:23 gives forty years at the later departure, but that is a New Testament summary.', chapter: 6 },
  { id: 'basket', order: 6, era: 'In Egypt', label: 'The basket among the reeds', reference: 'Exodus 2:3–10', basis: 'narrative', note: 'The Nile setting is given; the exact place is not.', chapter: 7 },
  { id: 'grown', order: 7, era: 'In Egypt', label: 'Moses grown, and the killing of the Egyptian', reference: 'Exodus 2:11–14', basis: 'narrative', note: 'The text says “in those days, after Moses was grown” without a number.', chapter: 9 },
  { id: 'flight', order: 8, era: 'In Madian', label: 'Moses flees to Madian', reference: 'Exodus 2:15', basis: 'undated', note: 'No duration is given for the journey or the years that follow.', chapter: 10 },
  { id: 'marriage', order: 9, era: 'In Madian', label: 'Moses marries Sephora', reference: 'Exodus 2:21', basis: 'narrative', note: 'The text gives the marriage and the birth of Gersam without dates.', chapter: 12 },
  { id: 'cry', order: 10, era: 'In Madian', label: 'The king of Egypt dies; Israel cries out', reference: 'Exodus 2:23–25', basis: 'narrative', note: '“After a long time” is the only measure the text gives.', chapter: 13 },
  { id: 'bush', order: 11, era: 'At Horeb', label: 'The burning bush', reference: 'Exodus 3:1–6', basis: 'narrative', note: 'Horeb is named. Its exact location is a matter of tradition and debate.', chapter: 15 },
  { id: 'name', order: 12, era: 'At Horeb', label: 'The revelation of the divine name', reference: 'Exodus 3:13–15', basis: 'narrative', note: 'The name is given in dialogue, not as a dated event.', chapter: 20 },
  { id: 'signs', order: 13, era: 'At Horeb', label: 'The signs of the rod, the hand and the water', reference: 'Exodus 4:1–9', basis: 'narrative', note: 'The signs are given to Moses before he returns to Egypt.', chapter: 22 },
  { id: 'return', order: 14, era: 'The return', label: 'Moses returns towards Egypt', reference: 'Exodus 4:18–23', basis: 'narrative', note: 'The route and the duration are not given.', chapter: 26 },
  { id: 'elders', order: 15, era: 'The return', label: 'The elders believe', reference: 'Exodus 4:27–31', basis: 'narrative', note: 'The people hear that the Lord has visited them and bow down.', chapter: 28 },
  { id: 'confrontation', order: 16, era: 'The return', label: 'The first confrontation with Pharaoh', reference: 'Exodus 5:1–5', basis: 'narrative', note: 'Pharaoh refuses and the burden is increased.', chapter: 29 },
  { id: 'covenant', order: 17, era: 'The return', label: 'God reaffirms the covenant', reference: 'Exodus 6:1–9', basis: 'narrative', note: 'The promise is spoken; the deliverance has not yet occurred.', chapter: 32 },
]

/* ------------------------------------------------------------------ */
/* Catholic topics                                                      */
/* ------------------------------------------------------------------ */

export interface ExodusTheme {
  id: string
  title: string
  body: string
  scripture: string[]
  catechism: CatechismNote[]
}

export const EXODUS_THEMES: ExodusTheme[] = [
  {
    id: 'covenant',
    title: 'The covenant is not forgotten',
    body: 'Exodus opens with a promise already made. God’s fidelity is not a reward for Israel’s strength; it is the continuation of a covenant sworn to Abraham, Isaac and Jacob. The cry of the people is answered because God remembers.',
    scripture: ['Exodus 2:24', 'Exodus 6:5'],
    catechism: [CATECHISM.covenant, CATECHISM.promise],
  },
  {
    id: 'providence',
    title: 'Providence through danger',
    body: 'A child is preserved in the river that was meant to kill him. A fugitive becomes a shepherd, and a shepherd is called to lead a people. Providence does not make the danger unreal; it works through it.',
    scripture: ['Exodus 2:3–10', 'Exodus 3:7–10'],
    catechism: [CATECHISM.providence, CATECHISM.promise],
  },
  {
    id: 'dignity',
    title: 'The dignity of the oppressed',
    body: 'The Israelites are not a labour force without a name. They are families, elders, midwives and children. Catholic teaching grounds their dignity in creation: every person is made in the image of God.',
    scripture: ['Exodus 1:7', 'Exodus 3:7'],
    catechism: [CATECHISM.dignity, CATECHISM.life],
  },
  {
    id: 'conscience',
    title: 'Conscience and unjust commands',
    body: 'The midwives refuse a command to kill. Their courage is not a licence for every disobedience: it is a refusal of an unjust law that attacks innocent life. Conscience must be formed, and authority is legitimate only within the moral order.',
    scripture: ['Exodus 1:17', 'Exodus 1:21'],
    catechism: [CATECHISM.conscience, CATECHISM.authority],
  },
  {
    id: 'vocation',
    title: 'The call of the reluctant',
    body: 'Moses is called while keeping sheep. He objects, questions and asks to be excused. God does not choose him because he is impressive; God promises his presence and gives him a brother to speak for him.',
    scripture: ['Exodus 3:11', 'Exodus 4:10–16'],
    catechism: [CATECHISM.vocation, CATECHISM.weakness],
  },
  {
    id: 'name',
    title: 'The revelation of the Name',
    body: 'God reveals a name that is also a mystery. “I AM WHO AM” speaks of being, presence and faithfulness. Catholic tradition reads the name with reverence, and the Church’s liturgy continues to address God as Lord.',
    scripture: ['Exodus 3:13–15'],
    catechism: [CATECHISM.name, CATECHISM.holy],
  },
  {
    id: 'prayer',
    title: 'Moses learns to pray',
    body: 'In the dialogue at the bush Moses learns to speak with God. His prayer will become intercession for a stubborn people. The Catechism presents him as a model of prayer that stands in the breach for others.',
    scripture: ['Exodus 3:4–12', 'Exodus 5:22–23'],
    catechism: [CATECHISM.prayer, CATECHISM.mediator],
  },
  {
    id: 'freedom',
    title: 'Freedom and the hardness of Pharaoh',
    body: 'Pharaoh is free, and his freedom hardens into refusal. The text does not remove his responsibility. Israel’s freedom is not merely release from work; it is the freedom to serve the God who calls them.',
    scripture: ['Exodus 5:2', 'Exodus 6:6–7'],
    catechism: [CATECHISM.freedom, CATECHISM.sin],
  },
]

/* ------------------------------------------------------------------ */
/* The divine name — a dedicated experience                             */
/* ------------------------------------------------------------------ */

export interface DivineNameStage {
  id: string
  label: string
  title: string
  body: string
  quote?: string
  quoteRef?: string
  catechism?: CatechismNote[]
}

export const EXODUS_DIVINE_NAME: DivineNameStage[] = [
  {
    id: 'question',
    label: 'The question',
    title: 'Moses asks for a name',
    body: 'Moses is not asking for a spell or a password. He is asking who is sending him. In the ancient world a name was not a label but a disclosure of identity, relationship and authority.',
    quote: q(3, 13),
    quoteRef: 'Exodus 3:13',
    catechism: [CATECHISM.name],
  },
  {
    id: 'answer',
    label: 'The answer',
    title: 'I AM WHO AM',
    body: 'The Douay–Rheims gives the name as “I AM WHO AM.” The same passage gives the shorter form, “I AM hath sent me to you.” The Church has read this as a revelation of God’s own being: not one being among others, but the one who is.',
    quote: q(3, 14),
    quoteRef: 'Exodus 3:14',
    catechism: [CATECHISM.name, CATECHISM.holy],
  },
  {
    id: 'hebrew',
    label: 'The Hebrew',
    title: 'The name written YHWH',
    body: 'The Hebrew text preserves the divine name as four consonants, traditionally written YHWH. The original vowels are not certain, and Jews have long read the name as Adonai, “Lord,” out of reverence. This is why many English Bibles print “the LORD” in small capitals.',
    quote: 'I AM WHO AM.',
    quoteRef: 'Exodus 3:14 · Douay–Rheims',
    catechism: [CATECHISM.name, { ref: 'CCC 209', summary: 'Israel does not pronounce the divine name, but replaces it with the title “LORD”.' }],
  },
  {
    id: 'faithfulness',
    label: 'The promise',
    title: 'A name that is faithful',
    body: 'The name is not a philosophical definition. It is spoken to a people in slavery, and it is tied to a promise: “I will be with thee.” God’s name reveals that he is present, faithful and free to save.',
    quote: q(3, 12),
    quoteRef: 'Exodus 3:12',
    catechism: [{ ref: 'CCC 207', summary: 'By revealing his name, God reveals his faithfulness, valid for the past and for the future.' }],
  },
  {
    id: 'holiness',
    label: 'The holiness',
    title: 'Holy is his name',
    body: 'Because the name is holy, it is not to be used carelessly. The second commandment protects the name of God from empty or false use. Reverence for the name is reverence for the mystery of God himself.',
    quote: 'Hallowed be thy name.',
    quoteRef: 'Matthew 6:9 · Douay–Rheims',
    catechism: [
      { ref: 'CCC 213', summary: 'The revelation of the name “I AM WHO AM” contains the truth that God alone is.' },
      { ref: 'CCC 2143', summary: 'The revealed name of God is unique; it is given in trust and must be kept in loving adoration.' },
    ],
  },
  {
    id: 'christ',
    label: 'The Christian reading',
    title: 'The Name and the Son',
    body: 'The New Testament does not treat the divine name as a relic. Jesus speaks in the first person: “Before Abraham was made, I am.” The Church reads the “I AM” of Exodus in the light of Christ, without denying the Old Testament its own voice.',
    quote: 'Before Abraham was made, I am.',
    quoteRef: 'John 8:58 · Douay–Rheims',
    catechism: [{ ref: 'CCC 213', summary: 'God alone IS; the Church’s Tradition reads the divine name as the fullness of being.' }],
  },
]

/* ------------------------------------------------------------------ */
/* Opening and closing copy                                             */
/* ------------------------------------------------------------------ */

export const EXODUS_OPENING = {
  kicker: 'From Genesis to Exodus',
  lines: ['GENERATIONS PASSED.', 'THE FAMILY OF ISRAEL HAD BECOME A PEOPLE.'],
  title: 'MOSES',
  tail: 'AND A NEW CHAPTER BEGAN.',
  note: 'These are editorial narrative lines, not biblical quotations.',
}

export const EXODUS_CLOSING = {
  first: 'THE PROMISE HAD BEEN SPOKEN.',
  second: 'BUT PHARAOH WOULD NOT LET THEM GO.',
  title: 'THE CONFRONTATION HAS BEGUN.',
  next: 'THE TEN PLAGUES AND THE PASSOVER AWAIT.',
  note: 'Part 05B has not been implemented in this project.',
}

export const EXODUS_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain, checked against drbo.org. Commentary, catechism summaries and visualisation notes belong to this project.'
