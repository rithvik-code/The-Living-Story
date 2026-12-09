/**
 * Abraham and the Promise — Genesis 11:27–25:11.
 *
 * Scripture: Douay–Rheims (Challoner), public domain. The text keeps the
 * Douay spelling of names ("Abram", "Sarai", "Mambre", "Bersabee") because
 * that is what the translation says.
 * Commentary: written for this project and kept separate from the sacred text.
 * Catechism references are summaries in our own words, not verbatim quotations.
 * Artistic reconstructions are labelled as such.
 */

import type { Verse, CatechismNote, Palettes } from './creation'

export type AbrahamWorld =
  | 'mesopotamia'
  | 'canaan'
  | 'egypt'
  | 'wilderness'
  | 'mamre'
  | 'salem'
  | 'stars'
  | 'moriah'

export interface AbrahamChapter {
  index: number
  act: number
  world: AbrahamWorld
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
  panel?: 'family' | 'journey'
}

export const ABRAHAM_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary, profiles, family tree and visual notes belong to this project.'

export const ABRAHAM_ACTS = [
  { key: 'opening', numeral: '0', title: 'After the dispersion', reference: 'Genesis 11:27–32', range: [0, 1] },
  { key: 'call', numeral: 'I', title: 'The call', reference: 'Genesis 12:1–5', range: [2, 4] },
  { key: 'canaan', numeral: 'II', title: 'The land of Canaan', reference: 'Genesis 12:6–9', range: [5, 7] },
  { key: 'egypt', numeral: 'III', title: 'Egypt', reference: 'Genesis 12:10–20', range: [8, 9] },
  { key: 'lot', numeral: 'IV', title: 'Abram and Lot', reference: 'Genesis 13', range: [10, 12] },
  { key: 'salem', numeral: 'V', title: 'Melchizedek', reference: 'Genesis 14:17–24', range: [13, 14] },
  { key: 'covenant', numeral: 'VI', title: 'The covenant', reference: 'Genesis 15', range: [15, 16] },
  { key: 'hagar', numeral: 'VII', title: 'Hagar and Ishmael', reference: 'Genesis 16 · 21:8–21', range: [17, 18] },
  { key: 'mamre', numeral: 'VIII', title: 'The new names', reference: 'Genesis 17', range: [19, 20] },
  { key: 'visitors', numeral: 'IX', title: 'The visitors at Mamre', reference: 'Genesis 18:1–15', range: [21, 22] },
  { key: 'sodom', numeral: 'X', title: 'Sodom and Gomorrah', reference: 'Genesis 18:16–19:29', range: [23, 24] },
  { key: 'isaac', numeral: 'XI', title: 'The birth of Isaac', reference: 'Genesis 21:1–21', range: [25, 26] },
  { key: 'moriah', numeral: 'XII', title: 'The binding of Isaac', reference: 'Genesis 22', range: [27, 29] },
  { key: 'rebekah', numeral: 'XIII', title: 'Sarah and Rebekah', reference: 'Genesis 23–25', range: [30, 32] },
] as const

export const ABRAHAM_CHAPTERS: AbrahamChapter[] = [
  {
    index: 0,
    act: 0,
    world: 'mesopotamia',
    mood: 0,
    numeral: '0',
    eyebrow: 'Genesis 11 · After the dispersion',
    title: 'AFTER THE DISPERSION',
    subtitle: 'One man would be called to begin a journey.',
    verseRef: 'Genesis 11:31',
    quote: 'And Thare took Abram his son, and Lot the son of Aran, his son’s son, and Sarai his daughter in law, his son Abram’s wife: and brought them out of Ur of the Chaldees, to go into the land of Chanaan.',
    quoteRef: 'Genesis 11:31',
    verses: [
      { ref: 'Genesis 11:27', text: 'And these are the generations of Thare: Thare begot Abram, Nachor, and Aran. And Aran begot Lot.' },
      { ref: 'Genesis 11:29', text: 'And Abram and Nachor married wives: the name of Abram’s wife was Sarai: and the name of Nachor’s wife, Melcha.' },
      { ref: 'Genesis 11:30', text: 'And Sarai was barren, and had no children.' },
      { ref: 'Genesis 11:31', text: 'And Thare took Abram his son, and Lot the son of Aran, his son’s son, and Sarai his daughter in law, his son Abram’s wife: and brought them out of Ur of the Chaldees, to go into the land of Chanaan: and they came as far as Haran, and dwelt there.' },
    ],
    commentary: [
      'The story of Abraham begins with a family on the move, and with a woman who has no child. Genesis gives the detail before it gives the promise: Sarai is barren. The whole chapter will be read in the light of that sentence.',
      'The family leaves Ur and stops at Haran. The text does not say why they stop, and it does not describe the journey. It simply places them between a city they have left and a land they have not reached.',
    ],
    interpretation:
      'The night landscape, the distant city and the caravan are an artistic setting. The route and the appearance of Ur and Haran are not archaeological reconstructions.',
    catechism: [
      { ref: 'CCC 59', summary: 'To gather scattered humanity, God calls Abram from his country and makes him Abraham, the father of a multitude of nations.' },
      { ref: 'CCC 145', summary: 'The Letter to the Hebrews holds up Abraham’s faith: he obeyed and set out without knowing where he was going.' },
    ],
    palette: { skyTop: '#0b1220', skyBottom: '#2b3446', fog: '#1b2230', ground: '#3a3527', groundFar: '#4a4433', accent: '#ffe6b4' },
    align: 'center',
    hint: 'The journey begins at night',
  },
  {
    index: 1,
    act: 0,
    world: 'mesopotamia',
    mood: 1,
    numeral: 'I',
    eyebrow: 'Genesis 12 · The promise',
    title: 'ABRAHAM AND THE PROMISE',
    subtitle: 'A journey from one land to another, and a blessing for all nations.',
    verseRef: 'Genesis 12:1–3',
    quote: 'And IN THEE shall all the kindred of the earth be blessed.',
    quoteRef: 'Genesis 12:3',
    verses: [
      { ref: 'Genesis 12:1', text: 'And the Lord said to Abram: Go forth out of thy country, and from thy kindred, and out of thy father’s house, and come into the land which I shall shew thee.' },
      { ref: 'Genesis 12:2', text: 'And I will make of thee a great nation, and I will bless thee, and magnify thy name, and thou shalt be blessed.' },
      { ref: 'Genesis 12:3', text: 'I will bless them that bless thee, and curse them that curse thee, and IN THEE shall all the kindred of the earth be blessed.' },
    ],
    commentary: [
      'The call comes with three gifts: a land, a descendants, and a blessing that reaches beyond Abram to every family of the earth. The third is the widest, and the whole Bible will keep returning to it.',
      'Nothing is asked of Abram except to go. The initiative is entirely God’s. This is why the Church reads Abraham as the father of faith: he is justified by trusting the one who calls him.',
    ],
    interpretation:
      'The title is an editorial heading for this chapter, not a line of Scripture. The wide landscape and the caravan are an artistic composition.',
    catechism: [
      { ref: 'CCC 59', summary: 'God calls Abram and promises that in him all the nations of the earth will be blessed.' },
      { ref: 'CCC 60', summary: 'The people descended from Abraham are the trustees of the promise, the root onto which the Gentiles are grafted.' },
    ],
    palette: { skyTop: '#101a2a', skyBottom: '#3d4356', fog: '#232a38', ground: '#3d3829', groundFar: '#4d4634', accent: '#ffe8bc' },
    align: 'center',
    hint: 'Three gifts: land, descendants, blessing',
  },
  {
    index: 2,
    act: 1,
    world: 'mesopotamia',
    mood: 2,
    numeral: 'II',
    eyebrow: 'Genesis 11–12 · Ur of the Chaldees',
    title: 'THE HOUSE OF THARE',
    verseRef: 'Genesis 11:27–30',
    quote: 'And Sarai was barren, and had no children.',
    quoteRef: 'Genesis 11:30',
    verses: [
      { ref: 'Genesis 11:27', text: 'And these are the generations of Thare: Thare begot Abram, Nachor, and Aran. And Aran begot Lot.' },
      { ref: 'Genesis 11:28', text: 'And Aran died before Thare his father, in the land of his nativity in Ur of the Chaldees.' },
      { ref: 'Genesis 11:29', text: 'And Abram and Nachor married wives: the name of Abram’s wife was Sarai: and the name of Nachor’s wife, Melcha, the daughter of Aran, father of Melcha, and father of Jescha.' },
      { ref: 'Genesis 11:30', text: 'And Sarai was barren, and had no children.' },
    ],
    commentary: [
      'Abram’s world is a family business: a father, two brothers, a nephew, and two marriages. It is also a world with a death in it — Aran dies before his father — and a marriage with no child.',
      'Sarai is named before she is described. She is Abram’s wife, and she is barren. Genesis does not present her as a background figure; her condition is one of the facts on which the promise will work.',
    ],
    interpretation:
      'The settlement, the temple platform and the trade goods are an artistic reconstruction of a Mesopotamian town. No claim is made about the appearance of Ur.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s call to Abram begins the history of salvation after the scattering of the nations.' },
      { ref: 'CCC 2570', summary: 'Abraham’s prayer is first expressed in deeds: he builds an altar at each stage of his journey.' },
    ],
    palette: { skyTop: '#6a6a58', skyBottom: '#e8cfa2', fog: '#c3b18c', ground: '#8a7a55', groundFar: '#9c8a60', accent: '#ffe2ac' },
    align: 'left',
    hint: 'Touch Abram or Sarai to meet them',
  },
  {
    index: 3,
    act: 1,
    world: 'mesopotamia',
    mood: 3,
    numeral: 'III',
    eyebrow: 'Genesis 12 · The call',
    title: 'GO FORTH',
    verseRef: 'Genesis 12:1–3',
    quote: 'Go forth out of thy country, and from thy kindred, and out of thy father’s house.',
    quoteRef: 'Genesis 12:1',
    verses: [
      { ref: 'Genesis 12:1', text: 'And the Lord said to Abram: Go forth out of thy country, and from thy kindred, and out of thy father’s house, and come into the land which I shall shew thee.' },
      { ref: 'Genesis 12:2', text: 'And I will make of thee a great nation, and I will bless thee, and magnify thy name, and thou shalt be blessed.' },
      { ref: 'Genesis 12:3', text: 'I will bless them that bless thee, and curse them that curse thee, and IN THEE shall all the kindred of the earth be blessed.' },
    ],
    commentary: [
      'The command is a separation: leave country, kindred, father’s house. Each step removes a support. What remains is the word of God and a land not yet shown.',
      'The promise answers the loss with three gifts. A land replaces the country; a great nation replaces the kindred; a name and a blessing replace the father’s house. And the blessing is not for Abram alone.',
    ],
    interpretation:
      'The camera leaves the settlement for the open country. God is not depicted; the call is carried by light, distance and the words of the text.',
    catechism: [
      { ref: 'CCC 145', summary: 'By faith Abraham obeyed when he was called, and went out not knowing where he was to go.' },
      { ref: 'CCC 146', summary: 'Abraham fulfils the description of faith: a free assent to the word that is heard, even when its fulfilment is not yet seen.' },
    ],
    palette: { skyTop: '#4a4a52', skyBottom: '#d8b98c', fog: '#a08e72', ground: '#6e6042', groundFar: '#7f7049', accent: '#ffe3b0' },
    align: 'center',
    hint: 'Land · descendants · blessing',
  },
  {
    index: 4,
    act: 1,
    world: 'mesopotamia',
    mood: 4,
    numeral: 'IV',
    eyebrow: 'Genesis 12 · The departure',
    title: 'AND ABRAM WENT OUT',
    verseRef: 'Genesis 12:4–5',
    quote: 'So Abram went out as the Lord had commanded him, and Lot went with him.',
    quoteRef: 'Genesis 12:4',
    verses: [
      { ref: 'Genesis 12:4', text: 'So Abram went out as the Lord had commanded him, and Lot went with him: Abram was seventy-five years old when he went forth from Haran.' },
      { ref: 'Genesis 12:5', text: 'And he took Sarai his wife, and Lot his brother’s son, and all the substance which they had gathered, and the souls which they had gotten in Haran: and they went out to go into the land of Chanaan. And when they were come into it,' },
    ],
    commentary: [
      'The obedience is recorded in one sentence. Abram takes his wife, his nephew, his goods and the people of his household, and he goes. Faith here is not a feeling; it is a departure.',
      'The caravan is the first picture of the Church’s pilgrimage: a household on the road, carrying what it has, toward a land it has not seen.',
    ],
    interpretation:
      'The caravan, tents and pack animals are an artistic reconstruction. The route from Haran to Canaan is shown on the journey map with its uncertainty labelled.',
    catechism: [
      { ref: 'CCC 2570', summary: 'Abraham goes forth as the Lord told him; his heart is submissive to the word, and his prayer is expressed first by deeds.' },
      { ref: 'CCC 165', summary: 'Faith is a free assent to the whole truth that God has revealed; Abraham is the model of that assent.' },
    ],
    palette: { skyTop: '#7a6a52', skyBottom: '#f0d6a4', fog: '#cbb58c', ground: '#8a7550', groundFar: '#9b855a', accent: '#ffe6b2' },
    align: 'left',
    hint: 'Inspect the caravan',
  },
  {
    index: 5,
    act: 2,
    world: 'canaan',
    mood: 0,
    numeral: 'V',
    eyebrow: 'Genesis 12 · Shechem',
    title: 'THE PLACE OF SICHEM',
    verseRef: 'Genesis 12:6–7',
    quote: 'To thy seed will I give this land.',
    quoteRef: 'Genesis 12:7',
    verses: [
      { ref: 'Genesis 12:6', text: 'Abram passed through the country into the place of Sichem, as far as the noble vale: now the Chanaanite was at that time in the land.' },
      { ref: 'Genesis 12:7', text: 'And the Lord appeared to Abram, and said to him: To thy seed will I give this land. And he built there an altar to the Lord, who had appeared to him.' },
    ],
    commentary: [
      'Abram arrives, and the land is already occupied: the Canaanite is in the land. The promise is given in the middle of that fact, not after it is resolved.',
      'The first thing Abram does in Canaan is build an altar. The land is received as a gift before it is possessed, and worship comes before settlement.',
    ],
    interpretation:
      'The altar, the valley and the distant town are an artistic setting. The site of Shechem is identified by tradition and by archaeology, but this scene is not a reconstruction of it.',
    catechism: [
      { ref: 'CCC 2570', summary: 'A man of silence, Abraham builds an altar to the Lord at each stage of his journey.' },
      { ref: 'CCC 145', summary: 'Abraham’s faith is lived as obedience to the God who calls and promises.' },
    ],
    palette: { skyTop: '#5c6a6a', skyBottom: '#efd6a6', fog: '#c2b48f', ground: '#6f6a45', groundFar: '#847a50', accent: '#ffe4b0' },
    align: 'left',
    hint: 'Touch the altar',
  },
  {
    index: 6,
    act: 2,
    world: 'canaan',
    mood: 1,
    numeral: 'VI',
    eyebrow: 'Genesis 12 · Bethel and Hai',
    title: 'BETHEL ON THE WEST',
    verseRef: 'Genesis 12:8',
    quote: 'He built there also an altar to the Lord, and called upon his name.',
    quoteRef: 'Genesis 12:8',
    verses: [
      { ref: 'Genesis 12:8', text: 'And passing on from thence to a mountain, that was on the east side of Bethel, he there pitched his tent, having Bethel on the west, and Hai on the east: he built there also an altar to the Lord, and called upon his name.' },
      { ref: 'Genesis 12:9', text: 'And Abram went forward, going and proceeding on to the south.' },
    ],
    commentary: [
      'Abram moves through the hill country and pitches his tent between two places. The text is careful with directions: Bethel west, Hai east. This is a real landscape, described by someone who knows it.',
      'Again an altar, and again a name called upon. The journey is a chain of worship, not only a chain of camps.',
    ],
    interpretation:
      'The tent, the altar and the hills are composed for the camera. The identification of Bethel and Ai is traditional; the exact mounds are debated.',
    catechism: [
      { ref: 'CCC 2570', summary: 'At each stage of the journey Abraham builds an altar: his prayer is a life lived before God.' },
      { ref: 'CCC 2691', summary: 'The altar is the place where the Church’s prayer is offered; Abraham’s altars are the first signs of that worship.' },
    ],
    palette: { skyTop: '#5a6a72', skyBottom: '#f2d8a8', fog: '#c6b590', ground: '#6d6844', groundFar: '#827a4f', accent: '#ffe6b4' },
    align: 'right',
    hint: 'Compare Bethel and Hai on the map',
  },
  {
    index: 7,
    act: 2,
    world: 'canaan',
    mood: 2,
    numeral: 'VII',
    eyebrow: 'Genesis 12 · The promise of the land',
    title: 'THE LAND I SHALL SHEW THEE',
    verseRef: 'Genesis 12:7',
    quote: 'To thy seed will I give this land.',
    quoteRef: 'Genesis 12:7',
    verses: [
      { ref: 'Genesis 12:1', text: 'And the Lord said to Abram: Go forth out of thy country, and from thy kindred, and out of thy father’s house, and come into the land which I shall shew thee.' },
      { ref: 'Genesis 12:7', text: 'And the Lord appeared to Abram, and said to him: To thy seed will I give this land. And he built there an altar to the Lord, who had appeared to him.' },
      { ref: 'Genesis 13:15', text: 'All the land which thou seest, I will give to thee, and to thy seed for ever.' },
    ],
    commentary: [
      'The land is a gift with a purpose. It is not given so that one family can possess a country for its own sake, but so that the blessing promised to all nations can have a place to grow.',
      'The Church reads the land promise as part of the preparation for Christ. The Letter to the Hebrews makes clear that the patriarchs looked for a better country, a heavenly one, and that the promise is fulfilled beyond any border.',
    ],
    interpretation:
      'The wide view of the land is an artistic image of the promise. It is not a map of a political territory, and it makes no claim about modern borders.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham includes a land, a people and a blessing for all the nations.' },
      { ref: 'CCC 60', summary: 'The descendants of Abraham are the chosen people, preparing the gathering of all God’s children in the Church.' },
      { ref: 'CCC 161', summary: 'The whole of God’s revelation is ordered to Christ; the promises to the patriarchs are fulfilled in him.' },
    ],
    palette: { skyTop: '#4f6470', skyBottom: '#f6dcaa', fog: '#c9b78f', ground: '#6a6743', groundFar: '#807a4e', accent: '#ffe8b8' },
    align: 'center',
    hint: 'The promise is wider than a border',
  },
  {
    index: 8,
    act: 3,
    world: 'egypt',
    mood: 0,
    numeral: 'VIII',
    eyebrow: 'Genesis 12 · The famine',
    title: 'AND THERE WAS A FAMINE',
    verseRef: 'Genesis 12:10',
    quote: 'And there was a famine in the land: and Abram went down into Egypt to sojourn there.',
    quoteRef: 'Genesis 12:10',
    verses: [
      { ref: 'Genesis 12:10', text: 'And there was a famine in the land: and Abram went down into Egypt to sojourn there, for the famine was very grievous in the land.' },
    ],
    commentary: [
      'The land of promise cannot feed him. Abram goes down to Egypt, and the text says why: the famine was very grievous. This is not a failure of faith; it is a man keeping his household alive.',
      '“Went down” is the Bible’s word for Egypt, and it will carry weight for Israel later. Here it is simply the road that hunger makes.',
    ],
    interpretation:
      'The dry road and the distant green valley are an artistic transition. The route into Egypt is shown on the journey map as a traditional reconstruction.',
    catechism: [
      { ref: 'CCC 145', summary: 'Abraham’s faith does not remove the hardships of the journey; it is lived through them.' },
      { ref: 'CCC 2570', summary: 'The drama of prayer begins with the test of faith in the fidelity of God.' },
    ],
    palette: { skyTop: '#8a7a5e', skyBottom: '#e8c894', fog: '#c9ae80', ground: '#a08a5e', groundFar: '#b09a68', accent: '#ffe0a8' },
    align: 'left',
    hint: 'The road down to Egypt',
  },
  {
    index: 9,
    act: 3,
    world: 'egypt',
    mood: 1,
    numeral: 'IX',
    eyebrow: 'Genesis 12 · Sarai in Egypt',
    title: 'SAY, I PRAY THEE, THOU ART MY SISTER',
    verseRef: 'Genesis 12:11–20',
    quote: 'Say, therefore, I pray thee, that thou art my sister: that I may be well used for thee.',
    quoteRef: 'Genesis 12:13',
    verses: [
      { ref: 'Genesis 12:11', text: 'And when he was come near to enter into Egypt, he said to Sarai his wife: I know that thou art a beautiful woman:' },
      { ref: 'Genesis 12:12', text: 'And that when the Egyptians shall see thee, they will say: She is his wife: and they will kill me, and keep thee.' },
      { ref: 'Genesis 12:13', text: 'Say, therefore, I pray thee, that thou art my sister: that I may be well used for thee, and that my soul may live for thy sake.' },
      { ref: 'Genesis 12:15', text: 'And the princes told Pharao, and praised her before him: and the woman was taken into the house of Pharao.' },
      { ref: 'Genesis 12:17', text: 'But the Lord scourged Pharao and his house with most grievous stripes for Sarai, Abram’s wife.' },
      { ref: 'Genesis 12:19', text: 'For what cause didst thou say, she was thy sister, that I might take her to my wife? Now therefore, there is thy wife, take her, and go thy way.' },
    ],
    commentary: [
      'Abram asks his wife to say she is his sister, and he gives his reason: he is afraid. The text does not praise the plan and does not explain it away. It records a man protecting his own life at his wife’s risk.',
      'God acts while Abram’s plan is still in force. Pharaoh is struck, Sarai is returned, and Abram leaves with more than he brought. The narrative is honest about human weakness and about God’s protection, and it does not pretend the two are the same thing.',
      'Sarai is not passive in the story, but she is also not consulted in the text. Catholic reading does not hide this. It sees a real wound in the first family of the promise, and it sees God’s faithfulness working through it.',
    ],
    interpretation:
      'The Nile, the fields and the Egyptian buildings are an artistic reconstruction, clearly not an archaeological model. The scene does not depict Sarai in Pharaoh’s house; it stays with the road and the return.',
    catechism: [
      { ref: 'CCC 145', summary: 'Abraham’s faith is real, and it is tested; the Scriptures do not hide the failures of the patriarchs.' },
      { ref: 'CCC 2570', summary: 'Abraham’s prayer includes a veiled complaint: the promises seem unfulfilled, and he speaks to God about it.' },
    ],
    palette: { skyTop: '#7d8a86', skyBottom: '#f0d6a2', fog: '#c9b98f', ground: '#9a8a58', groundFar: '#ab9a64', accent: '#ffe2a8' },
    align: 'right',
    hint: 'Read the passage in full',
  },
  {
    index: 10,
    act: 4,
    world: 'canaan',
    mood: 3,
    numeral: 'X',
    eyebrow: 'Genesis 13 · The strife',
    title: 'THE HERDSMEN QUARRELLED',
    verseRef: 'Genesis 13:5–7',
    quote: 'And there arose a strife between the herdsmen of Abram and of Lot.',
    quoteRef: 'Genesis 13:7',
    verses: [
      { ref: 'Genesis 13:2', text: 'And he was very rich in possession of gold and silver.' },
      { ref: 'Genesis 13:5', text: 'But Lot also, who was with Abram, had flocks of sheep, and herds of beasts, and tents.' },
      { ref: 'Genesis 13:6', text: 'Neither was the land able to bear them, that they might dwell together: for their substance was great, and they could not dwell together.' },
      { ref: 'Genesis 13:7', text: 'Whereupon also there arose a strife between the herdsmen of Abram and of Lot. And at that time the Chanaanite and the Pherezite dwelled in that country.' },
    ],
    commentary: [
      'The blessing creates a problem. Both households have grown, and the land cannot carry them together. The quarrel is between servants, but it is Abram and Lot who must settle it.',
      'The text notes that the Canaanite and the Perizzite were in the land. A family feud in front of the neighbours is a poor witness, and Abram acts to end it.',
    ],
    interpretation:
      'The grazing land, the herds and the tents are an artistic setting. The scene is composed to show pressure on the land, not to reconstruct a specific valley.',
    catechism: [
      { ref: 'CCC 2538', summary: 'The tenth commandment calls for a heart free of greed and envy; the quarrel over pasture is an old example of what that freedom is for.' },
      { ref: 'CCC 2404', summary: 'Goods of creation are destined for the whole human race; their use must be ordered by justice and charity.' },
    ],
    palette: { skyTop: '#6b6a52', skyBottom: '#e6c894', fog: '#bfae86', ground: '#7d7048', groundFar: '#8d7f52', accent: '#ffdda4' },
    align: 'left',
  },
  {
    index: 11,
    act: 4,
    world: 'canaan',
    mood: 4,
    numeral: 'XI',
    eyebrow: 'Genesis 13 · The separation',
    title: 'LET THERE BE NO QUARREL',
    verseRef: 'Genesis 13:8–13',
    quote: 'Behold the whole land is before thee: depart from me I pray thee.',
    quoteRef: 'Genesis 13:9',
    verses: [
      { ref: 'Genesis 13:8', text: 'Abram therefore said to Lot: Let there be no quarrel, I beseech thee, between me and thee, and between my herdsmen and thy herdsmen: for we are brethren.' },
      { ref: 'Genesis 13:9', text: 'Behold the whole land is before thee: depart from me I pray thee: if thou wilt go to the left hand, I will take the right: if thou choose the right hand, I will pass to the left.' },
      { ref: 'Genesis 13:10', text: 'And Lot lifting up his eyes saw all the country about the Jordan, which was watered throughout, before the Lord destroyed Sodom and Gomorrha, as the paradise of the Lord, and like Egypt as one comes to Segor.' },
      { ref: 'Genesis 13:11', text: 'And Lot chose to himself the country about the Jordan, and he departed from the east: and they were separated one brother from the other.' },
      { ref: 'Genesis 13:13', text: 'And the men of Sodom were very wicked, and sinners before the face of the Lord, beyond measure.' },
    ],
    commentary: [
      'Abram is the elder and the one with the promise, and he gives the choice away. He does not bargain for the better land. He asks only that there be no quarrel between brethren.',
      'Lot lifts up his eyes and chooses what looks like a garden. The text adds a quiet warning: the men of Sodom were very wicked. The choice is reasonable by the eye and dangerous by the heart.',
    ],
    interpretation:
      'The two directions are shown as landscape, not as a map of tribal borders. The cities of the plain are placed by tradition, and their exact sites are debated.',
    catechism: [
      { ref: 'CCC 2538', summary: 'The freedom from greed that the tenth commandment asks for is visible in Abram, who lets Lot choose first.' },
      { ref: 'CCC 1825', summary: 'Charity is the greatest of the virtues; Abram’s peaceableness is a figure of it.' },
    ],
    palette: { skyTop: '#5f6a5c', skyBottom: '#e8cd9c', fog: '#b9ac86', ground: '#746a44', groundFar: '#857a4e', accent: '#ffe0aa' },
    align: 'right',
    hint: 'Choose a direction',
  },
  {
    index: 12,
    act: 4,
    world: 'canaan',
    mood: 5,
    numeral: 'XII',
    eyebrow: 'Genesis 13 · The renewed promise',
    title: 'LIFT UP THY EYES',
    verseRef: 'Genesis 13:14–18',
    quote: 'All the land which thou seest, I will give to thee, and to thy seed for ever.',
    quoteRef: 'Genesis 13:15',
    verses: [
      { ref: 'Genesis 13:14', text: 'And the Lord said to Abram after that Lot was separated from him: Lift up thy eyes, and look from the place wherein thou art, to the north, and to the south, and to the east, and to the west.' },
      { ref: 'Genesis 13:15', text: 'All the land which thou seest, I will give to thee, and to thy seed for ever.' },
      { ref: 'Genesis 13:16', text: 'And I will make thy seed as the dust of the earth: if any man be able to number the dust of the earth, he shall be able to number thy seed also.' },
      { ref: 'Genesis 13:18', text: 'So Abram removing his tent came and dwelt by the vale of Mambre, which is in Hebron: and he built there an altar to the Lord.' },
    ],
    commentary: [
      'The promise comes again, and it comes after the separation. Abram has given away his choice of land, and God gives him the whole view. The gift is not a reward for a clever decision; it is grace repeated.',
      'The descendants are compared to dust here, to stars in Genesis 15, and to sand on the shore in Genesis 22. The images change; the promise does not.',
    ],
    interpretation:
      'The wide land and the small figure are an artistic image of the promise. The scene makes no claim about modern territory.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise of land and descendants is renewed to Abraham, and it is ordered to the blessing of all nations.' },
      { ref: 'CCC 2570', summary: 'Abraham’s life is a journey of faith, marked by altars and by the word of God repeated.' },
    ],
    palette: { skyTop: '#4f6068', skyBottom: '#f2d6a4', fog: '#c2b28c', ground: '#6b6442', groundFar: '#7e754b', accent: '#ffe6b4' },
    align: 'center',
    hint: 'Look in every direction',
  },
  {
    index: 13,
    act: 5,
    world: 'salem',
    mood: 0,
    numeral: 'XIII',
    eyebrow: 'Genesis 14 · The king of Salem',
    title: 'BREAD AND WINE',
    verseRef: 'Genesis 14:18–20',
    quote: 'But Melchisedech the king of Salem, bringing forth bread and wine, for he was the priest of the most high God, blessed him.',
    quoteRef: 'Genesis 14:18–19',
    verses: [
      { ref: 'Genesis 14:18', text: 'But Melchisedech the king of Salem, bringing forth bread and wine, for he was the priest of the most high God,' },
      { ref: 'Genesis 14:19', text: 'Blessed him, and said: Blessed be Abram by the most high God, who created heaven and earth.' },
      { ref: 'Genesis 14:20', text: 'And blessed be the most high God, by whose protection the enemies are in thy hands. And he gave him the tithes of all.' },
      { ref: 'Genesis 14:22', text: 'And he answered him: I lift up my hand to the Lord God the most high, the possessor of heaven and earth,' },
      { ref: 'Genesis 14:23', text: 'That from the very woof thread unto the shoe latchet, I will not take of any things that are thine, lest thou say: I have enriched Abram:' },
    ],
    commentary: [
      'Melchizedek appears without a genealogy, without a beginning and without an end in the text. He is king of Salem and priest of the most high God, and he brings bread and wine.',
      'Abram has just refused the wealth of the king of Sodom. He will not be made rich by a pagan king, and he gives a tenth to the priest of God. The scene is quiet, and it is one of the most important in the Old Testament.',
    ],
    interpretation:
      'The evening city, the stone table and the bread and wine are an artistic reconstruction. Genesis does not describe the meeting place or the ritual.',
    catechism: [
      { ref: 'CCC 1544', summary: 'Christian tradition sees Melchizedek, priest of God Most High, as a prefiguration of the priesthood of Christ.' },
      { ref: 'CCC 58', summary: 'Melchizedek is named among the holy figures outside Israel who lived by the covenant of Noah, waiting for Christ.' },
    ],
    palette: { skyTop: '#2b3346', skyBottom: '#c9a878', fog: '#6f6a58', ground: '#4e4a36', groundFar: '#5d5840', accent: '#ffe0a8' },
    align: 'left',
    hint: 'Touch Melchizedek',
  },
  {
    index: 14,
    act: 5,
    world: 'salem',
    mood: 1,
    numeral: 'XIV',
    eyebrow: 'Hebrews 5–7 · A priest for ever',
    title: 'AFTER THE ORDER OF MELCHIZEDEK',
    verseRef: 'Psalm 110:4 · Hebrews 7',
    quote: 'Thou art a priest for ever according to the order of Melchisedech.',
    quoteRef: 'Psalm 110:4',
    verses: [
      { ref: 'Psalm 110:4', text: 'The Lord hath sworn, and he will not repent: Thou art a priest for ever according to the order of Melchisedech.' },
      { ref: 'Hebrews 7:1', text: 'For this Melchisedech was king of Salem, priest of the most high God, who met Abraham returning from the slaughter of the kings, and blessed him:' },
      { ref: 'Hebrews 7:3', text: 'Without father, without mother, without genealogy, having neither beginning of days nor end of life, but likened unto the Son of God, continueth a priest for ever.' },
      { ref: 'Hebrews 7:24', text: 'But this man, because he continueth for ever, hath an everlasting priesthood.' },
    ],
    commentary: [
      'Psalm 110 is a royal psalm that the Church has always read as a word about the Messiah. It names a priesthood that is not the Levitical priesthood: a priest for ever, after the order of Melchizedek.',
      'The Letter to the Hebrews takes up that line and builds its whole argument on it. Jesus is not a priest of the old temple; he is the priest who offers himself once for all, and his priesthood does not end.',
      'The bread and wine of Genesis 14 are not described as a sacrifice, and Genesis does not call them the Eucharist. What the Church sees is a figure: the priest of God Most High who brings bread and wine points forward to the offering of Christ, made present in the Eucharist.',
    ],
    interpretation:
      'This panel is a theological reading, not a scene from Genesis. The visual remains the evening meeting; the typology is explained in words and clearly labelled.',
    catechism: [
      { ref: 'CCC 1544', summary: 'Everything the priesthood of the Old Covenant prefigured is fulfilled in Christ, the high priest after the order of Melchizedek.' },
      { ref: 'CCC 1545', summary: 'The one sacrifice of Christ is made present in the Eucharistic sacrifice of the Church, without diminishing its uniqueness.' },
      { ref: 'CCC 1333', summary: 'The Eucharist is the memorial of Christ’s Passover; the Church has always seen the offerings of the old covenant as figures of it.' },
    ],
    palette: { skyTop: '#232b3c', skyBottom: '#b99a70', fog: '#5f5a4a', ground: '#46422f', groundFar: '#544f39', accent: '#ffe4b0' },
    align: 'right',
    hint: 'Genesis first; typology second',
  },
  {
    index: 15,
    act: 6,
    world: 'stars',
    mood: 0,
    numeral: 'XV',
    eyebrow: 'Genesis 15 · The stars',
    title: 'NUMBER THE STARS',
    verseRef: 'Genesis 15:1–6',
    quote: 'Look up to heaven and number the stars if thou canst. And he said to him: So shall thy seed be.',
    quoteRef: 'Genesis 15:5',
    verses: [
      { ref: 'Genesis 15:1', text: 'Now when these things were done, the word of the Lord came to Abram by a vision, saying: Fear not, Abram, I am thy protector, and thy reward exceeding great.' },
      { ref: 'Genesis 15:2', text: 'And Abram said: Lord God, what wilt thou give me? I shall go without children: and the son of the steward of my house is this Damascus Eliezer.' },
      { ref: 'Genesis 15:4', text: 'And immediately the word of the Lord came to him, saying: He shall not be thy heir: but he that shall come out of thy bowels, him shalt thou have for thy heir.' },
      { ref: 'Genesis 15:5', text: 'And he brought him forth abroad, and said to him: Look up to heaven and number the stars if thou canst. And he said to him: So shall thy seed be.' },
      { ref: 'Genesis 15:6', text: 'Abram believed God, and it was reputed to him unto justice.' },
    ],
    commentary: [
      'Abram speaks first, and what he says is close to a complaint: what will you give me, when I go without children? God does not rebuke him. He takes him outside and shows him the sky.',
      'The promise is not argued; it is shown. And Abram believes. Genesis 15:6 becomes one of the most quoted verses in the New Testament, the sentence on which Paul builds his teaching on faith.',
    ],
    interpretation:
      'The star field is an artistic image, not an astronomical chart. The number of stars on screen is far smaller than the text describes.',
    catechism: [
      { ref: 'CCC 146', summary: 'Abraham fulfils the definition of faith: he trusts the word of God even when its fulfilment is beyond sight.' },
      { ref: 'CCC 2570', summary: 'Abraham’s first prayer in words is a veiled complaint that the promises seem unfulfilled; God answers with a sign.' },
    ],
    palette: { skyTop: '#050a18', skyBottom: '#1b2438', fog: '#0d1320', ground: '#241f18', groundFar: '#2c261c', accent: '#ffeec8' },
    align: 'center',
    hint: 'Touch the sky',
  },
  {
    index: 16,
    act: 6,
    world: 'stars',
    mood: 1,
    numeral: 'XVI',
    eyebrow: 'Genesis 15 · The covenant',
    title: 'A LAMP OF FIRE',
    verseRef: 'Genesis 15:7–21',
    quote: 'There appeared a smoking furnace and a lamp of fire passing between those divisions.',
    quoteRef: 'Genesis 15:17',
    verses: [
      { ref: 'Genesis 15:7', text: 'And he said to him: I am the Lord who brought thee out from Ur of the Chaldees, to give thee this land, and thou mayst possess it.' },
      { ref: 'Genesis 15:8', text: 'But he said: Lord God, whereby may I know that I shall possess it?' },
      { ref: 'Genesis 15:9', text: 'And the Lord answered, and said: Take me a cow of three years old, and a she goat of three years, and a ram of three years, a turtle also, and a pigeon.' },
      { ref: 'Genesis 15:12', text: 'And when the sun was setting, a deep sleep fell upon Abram, and a great and darksome horror seized upon him.' },
      { ref: 'Genesis 15:17', text: 'And when the sun was set, there arose a dark mist, and there appeared a smoking furnace and a lamp of fire passing between those divisions.' },
      { ref: 'Genesis 15:18', text: 'That day God made a covenant with Abram, saying: To thy seed will I give this land, from the river of Egypt even to the great river Euphrates.' },
    ],
    commentary: [
      'The covenant ceremony is strange and solemn. The animals are divided, and normally both parties would pass between the pieces. Here Abram is asleep, and only the fire of God passes through.',
      'That is the heart of the scene: God binds himself. The covenant does not rest on Abram’s performance. It rests on the word and the presence of the one who passes between the pieces alone.',
      'The darkness and the horror are part of the revelation. Before the promise of the land comes the announcement of slavery in Egypt and of a long wait. God tells Abram the future honestly.',
    ],
    interpretation:
      'The divided animals are suggested by stones and shadow, not by graphic imagery. The fire is a sign of God’s presence; God is never shown as a figure.',
    catechism: [
      { ref: 'CCC 59', summary: 'God makes a covenant with Abraham; the promise of land and descendants is sealed by God’s own initiative.' },
      { ref: 'CCC 145', summary: 'Abraham’s faith is counted as righteousness, not because of works he could claim, but because he trusts God.' },
      { ref: 'CCC 1819', summary: 'Faith is the theological virtue by which we believe in God and all that he has revealed, because he is truth itself.' },
    ],
    palette: { skyTop: '#0a0f1c', skyBottom: '#3a2f28', fog: '#1c1a18', ground: '#2a241c', groundFar: '#332b20', accent: '#ffd9a0' },
    align: 'center',
    hint: 'Only God passes between the pieces',
  },
  {
    index: 17,
    act: 7,
    world: 'wilderness',
    mood: 0,
    numeral: 'XVII',
    eyebrow: 'Genesis 16 · Hagar',
    title: 'THE GOD WHO SEES ME',
    verseRef: 'Genesis 16:1–14',
    quote: 'Thou the God who hast seen me.',
    quoteRef: 'Genesis 16:13',
    verses: [
      { ref: 'Genesis 16:1', text: 'Now Sarai the wife of Abram, had brought forth no children; but having a handmaid, an Egyptian, named Agar,' },
      { ref: 'Genesis 16:2', text: 'She said to her husband: Behold, the Lord hath restrained me from bearing: go in unto my handmaid, it may be I may have children of her at least. And when he agreed to her request,' },
      { ref: 'Genesis 16:4', text: 'And he went in to her. But she perceiving that she was with child, despised her mistress.' },
      { ref: 'Genesis 16:6', text: 'And Abram made answer, and said to her: Behold thy handmaid is in thy own hand, use her as it pleaseth thee. And when Sarai afflicted her, she ran away.' },
      { ref: 'Genesis 16:7', text: 'And the angel of the Lord having found her, by a fountain of water in the wilderness, which is in the way to Sur in the desert,' },
      { ref: 'Genesis 16:11', text: 'And again: Behold, said he, thou art with child, and thou shalt bring forth a son: and thou shalt call his name Ismael, because the Lord hath heard thy affliction.' },
      { ref: 'Genesis 16:13', text: 'And she called the name of the Lord that spoke unto her: Thou the God who hast seen me. For she said: Verily here have I seen the hinder parts of him that seeth me.' },
    ],
    commentary: [
      'Hagar is an Egyptian woman, a servant in the household, and she has no say in the plan that uses her. The text does not soften the story: she is given to Abram, she conceives, and she is treated harshly enough that she runs away.',
      'In the wilderness, by a spring, God speaks to her. She is the first person in Scripture to give God a name: the God who sees me. Not Abram, not Sarai — the servant who ran away.',
      'The Church reads this scene with care. Hagar is not a footnote. She is a woman whom God sees and hears, and her son is given a promise of his own.',
    ],
    interpretation:
      'The desert, the spring and the figure of Hagar are an artistic setting. The angel is suggested by light and sound, never shown as a figure. The words are only those of Genesis.',
    catechism: [
      { ref: 'CCC 2570', summary: 'God reveals himself to those who call on him; the encounter with Hagar shows that his providence reaches beyond the chosen line.' },
      { ref: 'CCC 59', summary: 'God’s plan begins with Abraham, but his care is not limited to one household.' },
    ],
    palette: { skyTop: '#8a7a5e', skyBottom: '#e6c690', fog: '#c2a878', ground: '#b09464', groundFar: '#bfa470', accent: '#ffe0a4' },
    align: 'left',
    hint: 'Touch Hagar',
  },
  {
    index: 18,
    act: 7,
    world: 'wilderness',
    mood: 1,
    numeral: 'XVIII',
    eyebrow: 'Genesis 16 · Ishmael',
    title: 'GOD HATH HEARD THY AFFLICTION',
    verseRef: 'Genesis 16:15–16 · 17:20',
    quote: 'He shall beget twelve chiefs, and I will make him a great nation.',
    quoteRef: 'Genesis 17:20',
    verses: [
      { ref: 'Genesis 16:15', text: 'And Agar brought forth a son to Abram: who called his name Ismael.' },
      { ref: 'Genesis 16:16', text: 'Abram was fourscore and six years old when Agar brought him forth Ismael.' },
      { ref: 'Genesis 17:20', text: 'And as for Ismael, I have also heard thee: Behold I will bless him, and increase, and multiply him exceedingly: he shall beget twelve chiefs, and I will make him a great nation.' },
      { ref: 'Genesis 21:13', text: 'But I will make the son also of the bondwoman a great nation, because he is thy seed.' },
    ],
    commentary: [
      'Ishmael is Abram’s son, and the text says so plainly. He is circumcised with the household, and God promises to bless him, multiply him and make him a great nation.',
      'The covenant line will run through Isaac, but the promise to Ishmael is real and it is kept. Catholic reading does not treat him as a mistake. He is a son of Abraham, and God hears him.',
    ],
    interpretation:
      'Ishmael is shown as a child of the household, not as a rival. The scene is an artistic image of the camp and the desert, not a reconstruction of a specific place.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s promise to Abraham is the beginning of a plan that will reach all nations.' },
      { ref: 'CCC 839', summary: 'The Church looks on the Muslim faith with esteem, and she acknowledges the faith of Abraham as a common heritage.' },
    ],
    palette: { skyTop: '#7a6c54', skyBottom: '#e2c28e', fog: '#bda578', ground: '#a98e60', groundFar: '#b89e6c', accent: '#ffdda0' },
    align: 'right',
    hint: 'Touch Ishmael',
  },
  {
    index: 19,
    act: 8,
    world: 'mamre',
    mood: 0,
    numeral: 'XIX',
    eyebrow: 'Genesis 17 · The new names',
    title: 'ABRAM BECOMES ABRAHAM',
    verseRef: 'Genesis 17:1–8, 15–16',
    quote: 'Neither shall thy name be called any more Abram: but thou shalt be called Abraham: because I have made thee a father of many nations.',
    quoteRef: 'Genesis 17:5',
    verses: [
      { ref: 'Genesis 17:1', text: 'And after he began to be ninety and nine years old, the Lord appeared to him: and said unto him: I am the Almighty God: walk before me, and be perfect.' },
      { ref: 'Genesis 17:4', text: 'And God said to him: I am, and my covenant is with thee, and thou shalt be a father of many nations.' },
      { ref: 'Genesis 17:5', text: 'Neither shall thy name be called any more Abram: but thou shalt be called Abraham: because I have made thee a father of many nations.' },
      { ref: 'Genesis 17:7', text: 'And I will establish my covenant between me and thee, and between thy seed after thee in their generations, by a perpetual covenant: to be a God to thee, and to thy seed after thee.' },
      { ref: 'Genesis 17:15', text: 'And God said to Abraham: As for Sarai thy wife, thou shalt not call her name Sarai, but Sarah.' },
      { ref: 'Genesis 17:16', text: 'And I will bless her, and of her I will give thee a son, whom thou shalt call Isaac: and I will bless him, and he shall be the father of nations, and kings of people shall spring from him.' },
    ],
    commentary: [
      'A name in Scripture is not a label. It is a vocation. Abram, “exalted father,” becomes Abraham, “father of a multitude.” Sarai becomes Sarah, and she is named in the promise of a son.',
      'The change comes when the promise seems least likely: Abraham is ninety-nine and Sarah is past the age of bearing. The new name is given before the child, so that the name itself is an act of faith.',
    ],
    interpretation:
      'The name change is shown as a quiet moment of light and text, not as a magical transformation. The scene is an artistic meditation on Genesis 17.',
    catechism: [
      { ref: 'CCC 59', summary: 'God makes Abram Abraham, the father of a multitude of nations, and promises the blessing of all nations in him.' },
      { ref: 'CCC 2571', summary: 'Abraham walks in God’s presence and in covenant with him; his hospitality at Mamre flows from that life.' },
    ],
    palette: { skyTop: '#4a5a5c', skyBottom: '#f0d4a2', fog: '#c0ad88', ground: '#6a6442', groundFar: '#7d744a', accent: '#ffe6b4' },
    align: 'center',
    hint: 'A new name for a new vocation',
  },
  {
    index: 20,
    act: 8,
    world: 'mamre',
    mood: 1,
    numeral: 'XX',
    eyebrow: 'Genesis 17 · The sign of the covenant',
    title: 'A SIGN IN THE FLESH',
    verseRef: 'Genesis 17:9–14',
    quote: 'And you shall circumcise the flesh of your foreskin, that it may be for a sign of the covenant between me and you.',
    quoteRef: 'Genesis 17:11',
    verses: [
      { ref: 'Genesis 17:9', text: 'Again God said to Abraham: And thou therefore shalt keep my covenant, and thy seed after thee in their generations.' },
      { ref: 'Genesis 17:10', text: 'This is my covenant which you shall observe, between me and you, and thy seed after thee: All the male kind of you shall be circumcised:' },
      { ref: 'Genesis 17:11', text: 'And you shall circumcise the flesh of your foreskin, that it may be for a sign of the covenant between me and you.' },
      { ref: 'Genesis 17:14', text: 'The male, whose flesh of his foreskin shall not be circumcised, that soul shall be destroyed out of his people: because he hath broken my covenant.' },
    ],
    commentary: [
      'Circumcision is the sign of the covenant, given to Abraham and to his household. It marks the body, and it marks a people as belonging to God.',
      'The Church reads the sign as a preparation. Baptism is the sacrament of the new covenant, and the Catechism is careful to say that the old sign is fulfilled, not simply repeated.',
    ],
    interpretation:
      'The scene does not depict the rite. It shows the household gathered and the words of the covenant, and the explanation is given in this panel.',
    catechism: [
      { ref: 'CCC 527', summary: 'Jesus was circumcised on the eighth day, as a son of Abraham, fulfilling the law and the covenant.' },
      { ref: 'CCC 1150', summary: 'The Old Testament signs, including circumcision, are fulfilled in the sacraments of the new covenant.' },
      { ref: 'CCC 1216', summary: 'Baptism is the sacrament of the new birth; the old signs prepared for it.' },
    ],
    palette: { skyTop: '#4d5c5c', skyBottom: '#ecd0a0', fog: '#bcaa86', ground: '#676140', groundFar: '#7a7148', accent: '#ffe2ae' },
    align: 'right',
  },
  {
    index: 21,
    act: 9,
    world: 'mamre',
    mood: 2,
    numeral: 'XXI',
    eyebrow: 'Genesis 18 · The visitors',
    title: 'THREE MEN AT MAMBRE',
    verseRef: 'Genesis 18:1–8',
    quote: 'There appeared to him three men standing near him: and as soon as he saw them he ran to meet them.',
    quoteRef: 'Genesis 18:2',
    verses: [
      { ref: 'Genesis 18:1', text: 'And the Lord appeared to him in the vale of Mambre as he was sitting at the door of his tent, in the very heat of the day.' },
      { ref: 'Genesis 18:2', text: 'And when he had lifted up his eyes, there appeared to him three men standing near him: and as soon as he saw them he ran to meet them from the door of his tent, and adored towards the ground.' },
      { ref: 'Genesis 18:4', text: 'But I will fetch a little water, and wash ye your feet, and rest ye under the tree.' },
      { ref: 'Genesis 18:6', text: 'Abraham made haste into the tent to Sara, and said to her: Make haste, temper together three measures of flour, and make cakes upon the hearth.' },
      { ref: 'Genesis 18:8', text: 'He took also butter and milk, and the calf which he had boiled, and set before them: but he stood by them under the tree.' },
    ],
    commentary: [
      'Abraham is sitting at the door of his tent in the heat of the day. He sees three men, runs to them, bows, and offers water, rest, bread and a calf. The hospitality is generous and unhurried.',
      'The text calls them men, and it also says that the Lord appeared to him. The narrative holds both without explaining how. Christian tradition has seen a figure of the Trinity here, and the Church has never required that reading as the only one.',
    ],
    interpretation:
      'The three visitors are shown as travellers, not as a depiction of the Trinity. The oaks, the tent and the meal are an artistic reconstruction. Any Trinitarian reading is labelled as tradition, not as the literal text.',
    catechism: [
      { ref: 'CCC 2571', summary: 'Abraham welcomes a mysterious guest into his tent; his hospitality at Mamre foreshadows the annunciation of the Son of the promise.' },
      { ref: 'CCC 232', summary: 'The Church believes in one God in three Persons; the mystery is revealed in the New Testament, not in the Genesis narrative itself.' },
    ],
    palette: { skyTop: '#5f6a58', skyBottom: '#f4d8a4', fog: '#c6b28a', ground: '#6f6844', groundFar: '#827a4e', accent: '#ffe8b8' },
    align: 'left',
    hint: 'Touch the visitors',
  },
  {
    index: 22,
    act: 9,
    world: 'mamre',
    mood: 3,
    numeral: 'XXII',
    eyebrow: 'Genesis 18 · The announcement',
    title: 'IS THERE ANY THING HARD TO GOD?',
    verseRef: 'Genesis 18:9–15',
    quote: 'Is there any thing hard to God? according to promise I will return to thee at this same time, life accompanying and Sara shall have a son.',
    quoteRef: 'Genesis 18:14',
    verses: [
      { ref: 'Genesis 18:9', text: 'And when they had eaten, they said to him: Where is Sara thy wife? He answered: Lo she is in the tent.' },
      { ref: 'Genesis 18:10', text: 'And he said to him: I will return and come to thee at this time, life accompanying, and Sara thy wife shall have a son. Which when Sara heard, she laughed behind the door of the tent.' },
      { ref: 'Genesis 18:12', text: 'And she laughed secretly, saying: After I am grown old and my lord is an old man, shall I give myself to pleasure?' },
      { ref: 'Genesis 18:13', text: 'And the Lord said to Abraham: Why did Sara laugh, saying: Shall I who am an old woman bear a child indeed?' },
      { ref: 'Genesis 18:14', text: 'Is there any thing hard to God? according to promise I will return to thee at this same time, life accompanying and Sara shall have a son.' },
      { ref: 'Genesis 18:15', text: 'Sara denied, saying: I did not laugh: for she was afraid. But the Lord said: Nay, but thou didst laugh.' },
    ],
    commentary: [
      'Sarah laughs behind the door of the tent. It is not a laugh of mockery; it is the laugh of a woman who has waited a long time and has stopped expecting anything. She is afraid when she is questioned, and she denies it.',
      'God does not withdraw the promise because of her laugh. He answers it with a question: is anything hard to God? The child will be named Isaac, which means laughter.',
    ],
    interpretation:
      'Sarah is shown inside the tent, not as a spectator. The visitors remain travellers. The scene is an artistic setting for a conversation the text gives in words.',
    catechism: [
      { ref: 'CCC 2571', summary: 'Abraham’s hospitality at Mamre foreshadows the annunciation of the true Son of the promise.' },
      { ref: 'CCC 489', summary: 'Mary’s faith and obedience are the fulfilment of the faith of the women of the old covenant, and her “yes” reverses the doubt of Eve.' },
    ],
    palette: { skyTop: '#5c6a5c', skyBottom: '#f2d6a2', fog: '#c3b088', ground: '#6c6542', groundFar: '#7f764b', accent: '#ffe6b2' },
    align: 'right',
    hint: 'The promise is not withdrawn',
  },
  {
    index: 23,
    act: 10,
    world: 'mamre',
    mood: 4,
    numeral: 'XXIII',
    eyebrow: 'Genesis 18 · The intercession',
    title: 'WILT THOU DESTROY THE JUST WITH THE WICKED?',
    verseRef: 'Genesis 18:16–33',
    quote: 'Be it far from thee to do this thing, and to destroy the just with the wicked: shall not the judge of all the earth do right?',
    quoteRef: 'Genesis 18:25',
    verses: [
      { ref: 'Genesis 18:20', text: 'And the Lord said: The cry of Sodom and Gomorrha is multiplied, and their sin is become exceedingly grievous.' },
      { ref: 'Genesis 18:22', text: 'And they turned themselves from thence, and went their way to Sodom: but Abraham as yet stood before the Lord.' },
      { ref: 'Genesis 18:23', text: 'And drawing nigh, he said: Wilt thou destroy the just with the wicked?' },
      { ref: 'Genesis 18:25', text: 'Be it far from thee to do this thing, and to destroy the just with the wicked: shall not the judge of all the earth do right?' },
      { ref: 'Genesis 18:27', text: 'And Abraham answered, and said: Seeing I have once begun, I will speak to my Lord, whereas I am dust and ashes.' },
      { ref: 'Genesis 18:32', text: 'And he said: I beseech thee, Lord, be not angry if I speak yet once more: What if ten should be found there? And he said: I will not destroy it for the sake of ten.' },
    ],
    commentary: [
      'Abraham stands before the Lord and bargains — not for himself, but for a city that is not his. He begins at fifty and works down to ten. Each time he is answered with patience.',
      'The scene is one of the great texts on intercession. Abraham appeals to God’s own justice, and God accepts the appeal. The Catechism points to this conversation as a model of bold prayer.',
      'The story does not end with a bargain that saves the city. It ends with Abraham returning to his place, and with God going on to Sodom. Intercession is real, and it is not a lever.',
    ],
    interpretation:
      'The scene is a dusk landscape with the two figures of the narrative suggested by distance and light. God is not depicted. The dialogue is the text of Genesis 18.',
    catechism: [
      { ref: 'CCC 2571', summary: 'Once God has confided his plan, Abraham’s heart is attuned to God’s compassion and he intercedes with bold confidence.' },
      { ref: 'CCC 2635', summary: 'Intercession is a prayer of petition on behalf of another; it has no limits and extends even to enemies.' },
    ],
    palette: { skyTop: '#3d4652', skyBottom: '#c9a87c', fog: '#8a7d66', ground: '#5c5438', groundFar: '#6b6242', accent: '#ffdca6' },
    align: 'center',
    hint: 'Fifty · forty · thirty · twenty · ten',
  },
  {
    index: 24,
    act: 10,
    world: 'mamre',
    mood: 5,
    numeral: 'XXIV',
    eyebrow: 'Genesis 19 · Sodom',
    title: 'FIRE FROM HEAVEN',
    verseRef: 'Genesis 19:1–29',
    quote: 'And the Lord rained upon Sodom and Gomorrha brimstone and fire from the Lord out of heaven.',
    quoteRef: 'Genesis 19:24',
    verses: [
      { ref: 'Genesis 19:1', text: 'And the two angels came to Sodom in the evening, and Lot was sitting in the gate of the city. And seeing them, he rose up and went to meet them: and worshipped prostrate to the ground.' },
      { ref: 'Genesis 19:4', text: 'But before they went to bed, the men of the city beset the house both young and old, all the people together.' },
      { ref: 'Genesis 19:11', text: 'And them that were without, they struck with blindness from the least to the greatest, so that they could not find the door.' },
      { ref: 'Genesis 19:15', text: 'And when it was morning, the angels pressed him, saying: Arise, take thy wife, and the two daughters which thou hast: lest thou also perish in the wickedness of the city.' },
      { ref: 'Genesis 19:17', text: 'And they brought him forth, and set him without the city: and there they spoke to him, saying: Save thy life: look not back behind thee, neither stay thou in all the country about: but save thy life in the mountain, lest thou be also consumed.' },
      { ref: 'Genesis 19:24', text: 'And the Lord rained upon Sodom and Gomorrha brimstone and fire from the Lord out of heaven.' },
      { ref: 'Genesis 19:26', text: 'And his wife looking behind her, was turned into a statue of salt.' },
      { ref: 'Genesis 19:29', text: 'Now when God destroyed the cities of that country, remembering Abraham, he delivered Lot out of the destruction of the cities wherein he had dwelt.' },
    ],
    commentary: [
      'The sin of Sodom in Genesis is described in the language of violence and inhospitality: the men of the city surround the house and threaten the guests. The text is grave, and it is not a licence for contempt toward any people.',
      'Lot is saved because God remembered Abraham. The narrative is careful about that. The rescue is not a reward for Lot’s choices; it is the fruit of an intercession.',
      'The destruction is described in a few sentences. Scripture does not linger over it, and this scene does not either. What is shown is the warning, the flight, and the morning after.',
    ],
    interpretation:
      'No violence and no suffering are shown. The city is represented by distance, smoke and light on the horizon. The pillar of salt is not depicted as a body.',
    catechism: [
      { ref: 'CCC 2357', summary: 'The Catechism cites the sin of Sodom in its teaching on chastity, and it also insists on respect for every person.' },
      { ref: 'CCC 2571', summary: 'Abraham’s intercession is heard: Lot is delivered because God remembered Abraham.' },
      { ref: 'CCC 1867', summary: 'The tradition of the capital sins names the disordered desires that wound human society.' },
    ],
    palette: { skyTop: '#2a2320', skyBottom: '#8a5a3a', fog: '#5a4436', ground: '#4a3c2c', groundFar: '#574634', accent: '#ffb070' },
    align: 'center',
    hint: 'Look not back',
  },
  {
    index: 25,
    act: 11,
    world: 'mamre',
    mood: 6,
    numeral: 'XXV',
    eyebrow: 'Genesis 21 · Isaac is born',
    title: 'THE PROMISE HAD NOT BEEN FORGOTTEN',
    subtitle: 'The child is born at the time God had spoken.',
    verseRef: 'Genesis 21:1–7',
    quote: 'And the Lord visited Sara, as he had promised: and fulfilled what he had spoken.',
    quoteRef: 'Genesis 21:1',
    verses: [
      { ref: 'Genesis 21:1', text: 'And the Lord visited Sara, as he had promised: and fulfilled what he had spoken.' },
      { ref: 'Genesis 21:2', text: 'And she conceived and bore a son in her old age, at the time that God had foretold her.' },
      { ref: 'Genesis 21:3', text: 'And Abraham called the name of his son, whom Sara bore him, Isaac.' },
      { ref: 'Genesis 21:6', text: 'And Sara said: God hath made a laughter for me: whosoever shall hear of it will laugh with me.' },
      { ref: 'Genesis 21:7', text: 'And again she said: Who would believe that Abraham should hear that Sara gave suck to a son, whom she bore to him in his old age?' },
    ],
    commentary: [
      'The promise is kept in an ordinary room, to an old woman, at the time God had said. The text gives the birth, the name, the circumcision and Sarah’s words. It does not describe the birth itself.',
      'Sarah’s laughter has changed. The laugh behind the tent door has become the laugh of a mother: God has made laughter for me. The name Isaac carries that joy for ever.',
    ],
    interpretation:
      'The household, the cradle and the light are an artistic setting. The scene is quiet on purpose: the greatest promise of the chapter is kept in a small room.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham is fulfilled in Isaac, the son of the promise.' },
      { ref: 'CCC 2571', summary: 'The birth of Isaac is the answer to the hospitality and faith of Mamre.' },
    ],
    palette: { skyTop: '#5a6a62', skyBottom: '#f6dcaa', fog: '#c9b58c', ground: '#6f6744', groundFar: '#82794e', accent: '#ffe8b8' },
    align: 'center',
    hint: 'A name that means laughter',
  },
  {
    index: 26,
    act: 11,
    world: 'wilderness',
    mood: 2,
    numeral: 'XXVI',
    eyebrow: 'Genesis 21 · Hagar sent away',
    title: 'GOD HEARD THE VOICE OF THE BOY',
    verseRef: 'Genesis 21:8–21',
    quote: 'And God heard the voice of the boy: and an angel of God called to Agar from heaven.',
    quoteRef: 'Genesis 21:17',
    verses: [
      { ref: 'Genesis 21:9', text: 'And when Sara had seen the son of Agar the Egyptian playing with Isaac her son, she said to Abraham:' },
      { ref: 'Genesis 21:10', text: 'Cast out this bondwoman, and her son: for the son of the bondwoman shall not be heir with my son Isaac.' },
      { ref: 'Genesis 21:12', text: 'And God said to him: Let it not seem grievous to thee for the boy, and for thy bondwoman: in all that Sara hath said to thee, hearken to her voice: for in Isaac shall thy seed be called.' },
      { ref: 'Genesis 21:14', text: 'So Abraham rose up in the morning, and taking bread and a bottle of water, put it upon her shoulder, and delivered the boy, and sent her away. And she departed, and wandered in the wilderness of Bersabee.' },
      { ref: 'Genesis 21:17', text: 'And God heard the voice of the boy: and an angel of God called to Agar from heaven, saying: What art thou doing, Agar? fear not: for God hath heard the voice of the boy, from the place wherein he is.' },
      { ref: 'Genesis 21:19', text: 'And God opened her eyes: and she saw a well of water, and went and filled the bottle, and gave the boy to drink.' },
      { ref: 'Genesis 21:20', text: 'And God was with him: and he grew, and dwelt in the wilderness, and became a young man, an archer.' },
    ],
    commentary: [
      'Hagar and Ishmael are sent away with bread and a bottle of water. The text does not make this easy. A mother puts her child under a bush and sits at a distance because she cannot bear to watch him die.',
      'God hears the voice of the boy. Not the voice of Abraham, not the voice of Sarah — the boy. The well is opened, and the promise to Ishmael is confirmed in the wilderness.',
      'This is the second time Hagar is met by God in the desert. The first time she named him the God who sees me. This time he hears.',
    ],
    interpretation:
      'The desert, the bush and the well are an artistic setting. The angel is light and voice, never a figure. No suffering is shown beyond the text.',
    catechism: [
      { ref: 'CCC 59', summary: 'God’s promise continues through Isaac, and his providence does not abandon Ishmael.' },
      { ref: 'CCC 839', summary: 'The Church acknowledges the faith of Abraham as a shared heritage, and she respects the descendants of Ishmael.' },
    ],
    palette: { skyTop: '#8a7a5c', skyBottom: '#e8c894', fog: '#c4a97a', ground: '#b09464', groundFar: '#bfa470', accent: '#ffe2a6' },
    align: 'left',
    hint: 'God hears the boy',
  },
  {
    index: 27,
    act: 12,
    world: 'moriah',
    mood: 0,
    numeral: 'XXVII',
    eyebrow: 'Genesis 22 · The journey',
    title: 'THE LAND OF VISION',
    verseRef: 'Genesis 22:1–8',
    quote: 'God will provide himself a victim for an holocaust, my son.',
    quoteRef: 'Genesis 22:8',
    verses: [
      { ref: 'Genesis 22:1', text: 'After these things, God tempted Abraham, and said to him: Abraham, Abraham. And he answered: Here I am.' },
      { ref: 'Genesis 22:2', text: 'He said to him: Take thy only begotten son Isaac, whom thou lovest, and go into the land of vision: and there thou shalt offer him for an holocaust upon one of the mountains which I will shew thee.' },
      { ref: 'Genesis 22:3', text: 'So Abraham rising up in the night, saddled his ass: and took with him two young men, and Isaac his son: and when he had cut wood for the holocaust he went his way to the place which God had commanded him.' },
      { ref: 'Genesis 22:4', text: 'And on the third day, lifting up his eyes, he saw the place afar off.' },
      { ref: 'Genesis 22:7', text: 'Isaac said to his father: My father. And he answered: What wilt thou, son? Behold, saith he, fire and wood: where is the victim for the holocaust?' },
      { ref: 'Genesis 22:8', text: 'And Abraham said: God will provide himself a victim for an holocaust, my son. So they went on together.' },
    ],
    commentary: [
      'The journey takes three days. The text gives almost no dialogue: a question from Isaac, an answer from Abraham, and the two of them going on together.',
      'Abraham’s answer is the centre of the scene: God will provide. He does not know how. He walks with the wood on his son’s back and the fire in his hand, and he keeps going.',
    ],
    interpretation:
      'The mountain road is an artistic setting. The site of Moriah is traditionally associated with the temple mount in Jerusalem, but the identification is not certain and is labelled as tradition.',
    catechism: [
      { ref: 'CCC 145', summary: 'Abraham’s faith is tested and refined; he trusts God even when the command seems to contradict the promise.' },
      { ref: 'CCC 2572', summary: 'As a final purification of his faith, Abraham is asked to give back the son he had received, and he does not refuse.' },
    ],
    palette: { skyTop: '#4a5560', skyBottom: '#d8bc90', fog: '#a3937a', ground: '#6a5f45', groundFar: '#7a6d4e', accent: '#ffe2ae' },
    align: 'left',
    hint: 'Three days on the road',
  },
  {
    index: 28,
    act: 12,
    world: 'moriah',
    mood: 1,
    numeral: 'XXVIII',
    eyebrow: 'Genesis 22 · The test',
    title: 'THE LORD SEETH',
    verseRef: 'Genesis 22:9–14',
    quote: 'Lay not thy hand upon the boy, neither do thou any thing to him.',
    quoteRef: 'Genesis 22:12',
    verses: [
      { ref: 'Genesis 22:9', text: 'And they came to the place which God had shewed him, where he built an altar, and laid the wood in order upon it: and when he had bound Isaac his son, he laid him on the altar upon the pile of wood.' },
      { ref: 'Genesis 22:10', text: 'And he put forth his hand and took the sword, to sacrifice his son.' },
      { ref: 'Genesis 22:11', text: 'And behold an angel of the Lord from heaven called to him, saying: Abraham, Abraham. And he answered: Here I am.' },
      { ref: 'Genesis 22:12', text: 'And he said to him: Lay not thy hand upon the boy, neither do thou any thing to him: now I know that thou fearest God, and hast not spared thy only begotten son for my sake.' },
      { ref: 'Genesis 22:13', text: 'Abraham lifted up his eyes, and saw behind his back a ram amongst the briers sticking fast by the horns, which he took and offered for a holocaust instead of his son.' },
      { ref: 'Genesis 22:14', text: 'And he called the name of that place, The Lord seeth. Whereupon even to this day it is said: In the mountain the Lord will see.' },
    ],
    commentary: [
      'The intervention is the centre of the scene. The voice stops the hand, and a ram is provided in the thicket. God does not accept the sacrifice of the child; he prevents it.',
      'The name of the place is “The Lord sees.” What Abraham sees is a ram. What God sees is the faith of a man and the life of a boy, and he acts to save the boy.',
      'The Church has always read this scene in the light of the cross, and it has always been careful: Isaac is not Jesus, and the details are not a code. The resemblance is a pattern of faith and gift, not an identity.',
    ],
    interpretation:
      'The scene is restrained: the altar, the wood, the ram in the thicket, the light. No violence is shown. God is not depicted; the angel is a voice and a light.',
    catechism: [
      { ref: 'CCC 2572', summary: 'Abraham is asked to give back the son he had received; his obedience is the final purification of his faith.' },
      { ref: 'CCC 145', summary: 'The faith of Abraham is the model of the obedience of faith for every believer.' },
      { ref: 'CCC 536', summary: 'The baptism of Jesus is linked with the offering of Isaac: the Father gives the beloved Son.' },
    ],
    palette: { skyTop: '#3c4652', skyBottom: '#c9a878', fog: '#8a7c64', ground: '#5c5238', groundFar: '#6b6042', accent: '#ffe0a8' },
    align: 'center',
    hint: 'The ram in the thicket',
  },
  {
    index: 29,
    act: 12,
    world: 'moriah',
    mood: 2,
    numeral: 'XXIX',
    eyebrow: 'Genesis 22 · The oath',
    title: 'IN THY SEED SHALL ALL BE BLESSED',
    verseRef: 'Genesis 22:15–19',
    quote: 'And in thy seed shall all the nations of the earth be blessed, because thou hast obeyed my voice.',
    quoteRef: 'Genesis 22:18',
    verses: [
      { ref: 'Genesis 22:15', text: 'And the angel of the Lord called to Abraham a second time from heaven, saying:' },
      { ref: 'Genesis 22:16', text: 'By my own self have I sworn, saith the Lord: because thou hast done this thing, and hast not spared thy only begotten son for my sake:' },
      { ref: 'Genesis 22:17', text: 'I will bless thee, and I will multiply thy seed as the stars of heaven, and as the sand that is by the sea shore: thy seed shall possess the gates of their enemies.' },
      { ref: 'Genesis 22:18', text: 'And in thy seed shall all the nations of the earth be blessed, because thou hast obeyed my voice.' },
      { ref: 'Genesis 22:19', text: 'And Abraham returned to his young men, and they went to Bersabee together, and he dwelt there.' },
    ],
    commentary: [
      'The promise is sworn a second time, and it is now wider than before: the stars, the sand, the gates of enemies, and the blessing of all nations. God swears by himself, because there is nothing greater to swear by.',
      'The last sentence is quiet: they went to Beersheba together, and he dwelt there. After the mountain, ordinary life. That is where faith is lived.',
    ],
    interpretation:
      'The dawn light and the wide horizon are an artistic image of the oath. The scene does not depict God; the words are the text of Genesis 22.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham is confirmed by an oath, and it is ordered to the blessing of all the nations in Christ.' },
      { ref: 'CCC 161', summary: 'The promises to the patriarchs are fulfilled in Christ, the son of Abraham.' },
    ],
    palette: { skyTop: '#4a5a66', skyBottom: '#f4dcaa', fog: '#c0ae88', ground: '#6a6242', groundFar: '#7d744a', accent: '#ffe8b8' },
    align: 'right',
  },
  {
    index: 30,
    act: 13,
    world: 'mamre',
    mood: 7,
    numeral: 'XXX',
    eyebrow: 'Genesis 23 · Sarah',
    title: 'A BURYING PLACE IN THE LAND',
    verseRef: 'Genesis 23:1–20',
    quote: 'And so Abraham buried Sara his wife in the double cave of the field that looked towards Mambre, this is Hebron in the land of Chanaan.',
    quoteRef: 'Genesis 23:19',
    verses: [
      { ref: 'Genesis 23:1', text: 'And Sara lived a hundred and twenty-seven years.' },
      { ref: 'Genesis 23:2', text: 'And she died in the city of Arbee which is Hebron, in the land of Chanaan: and Abraham came to mourn and weep for her.' },
      { ref: 'Genesis 23:4', text: 'I am a stranger and sojourner among you: give me the right of a burying place with you, that I may bury my dead.' },
      { ref: 'Genesis 23:19', text: 'And so Abraham buried Sara his wife in the double cave of the field that looked towards Mambre, this is Hebron in the land of Chanaan.' },
      { ref: 'Genesis 23:20', text: 'And the field was made sure to Abraham, and the cave that was in it, for a possession to bury in, by the children of Heth.' },
    ],
    commentary: [
      'Sarah dies at Hebron, and Abraham weeps for her. The man of the promise is a mourner like anyone else.',
      'He buys a field and a cave, and the purchase is recorded in detail. It is the first piece of the promised land that Abraham actually owns — and he owns it as a grave. The promise is so certain that he buries his dead in it.',
    ],
    interpretation:
      'The cave, the field and the mourning are shown with restraint. The site at Hebron is traditionally identified; the scene is not an archaeological reconstruction.',
    catechism: [
      { ref: 'CCC 59', summary: 'The land is promised to Abraham’s descendants; the burial place is the first sign that the promise is real.' },
      { ref: 'CCC 1012', summary: 'The Christian understanding of death is rooted in the hope of resurrection; the burial of the dead is a work of mercy.' },
    ],
    palette: { skyTop: '#3f4a52', skyBottom: '#c9ad84', fog: '#8d8068', ground: '#5c5438', groundFar: '#6b6242', accent: '#ffdca6' },
    align: 'center',
    hint: 'The first ground he owns',
  },
  {
    index: 31,
    act: 13,
    world: 'canaan',
    mood: 6,
    numeral: 'XXXI',
    eyebrow: 'Genesis 24 · Rebekah',
    title: 'WILT THOU GO WITH THIS MAN?',
    verseRef: 'Genesis 24:1–67',
    quote: 'And they called her, and asked her: Wilt thou go with this man? And she said: I will go.',
    quoteRef: 'Genesis 24:58',
    verses: [
      { ref: 'Genesis 24:1', text: 'Now Abraham was old, and advanced in years: and the Lord had blessed him in all things.' },
      { ref: 'Genesis 24:3', text: 'That I may make thee swear by the Lord, the God of heaven and earth, that thou take not a wife for my son, of the daughters of the Chanaanites, among whom I dwell:' },
      { ref: 'Genesis 24:15', text: 'And it came to pass, before he had ended, that behold Rebecca came out, the daughter of Bathuel, son of Melcha, wife of Nachor, brother of Abraham, carrying a pitcher upon her shoulder.' },
      { ref: 'Genesis 24:58', text: 'And they called her, and asked her: Wilt thou go with this man? And she said: I will go.' },
      { ref: 'Genesis 24:67', text: 'And he brought her into the tent of Sara his mother, and took her to wife: and he loved her so much that it mitigated the sorrow of his heart for the death of his mother.' },
    ],
    commentary: [
      'Abraham sends his servant to his own kindred to find a wife for Isaac. The servant prays at the well, and Rebekah arrives before he has finished. The story is long and domestic, and it is full of providence.',
      'Rebekah is asked whether she will go, and she says: I will go. Her freedom is part of the story. She leaves her country, as Abraham did, and she becomes the mother of the next generation of the promise.',
    ],
    interpretation:
      'The well, the camels and the evening light are an artistic setting. The scene is not a reconstruction of the well of Nahor, whose location is uncertain.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise continues through Isaac, and Rebekah becomes part of the family of the promise.' },
      { ref: 'CCC 1609', summary: 'The covenant of marriage is willed by God; the marriage of Isaac and Rebekah is one of the great biblical icons of it.' },
    ],
    palette: { skyTop: '#4f6068', skyBottom: '#f0d4a2', fog: '#c0ae88', ground: '#6b6442', groundFar: '#7e754b', accent: '#ffe6b4' },
    align: 'left',
    hint: 'Touch Rebekah',
  },
  {
    index: 32,
    act: 13,
    world: 'canaan',
    mood: 7,
    numeral: 'XXXII',
    eyebrow: 'Genesis 25 · The promise continues',
    title: 'THE PROMISE CONTINUES',
    subtitle: 'The story of Isaac and Jacob awaits.',
    verseRef: 'Genesis 25:5–11',
    quote: 'And Abraham gave all his possessions to Isaac.',
    quoteRef: 'Genesis 25:5',
    verses: [
      { ref: 'Genesis 25:1', text: 'And Abraham married another wife, named Cetura:' },
      { ref: 'Genesis 25:5', text: 'And Abraham gave all his possessions to Isaac:' },
      { ref: 'Genesis 25:7', text: 'And the days of Abraham’s life were a hundred and seventy-five years.' },
      { ref: 'Genesis 25:8', text: 'And decaying he died in a good old age, and having lived a long time, and being full of days: and was gathered to his people.' },
      { ref: 'Genesis 25:9', text: 'And Isaac and Ismael his sons buried him in the double cave, which was situated in the field of Ephron the son of Seor the Hethite, over against Mambre;' },
      { ref: 'Genesis 25:11', text: 'And after his death, God blessed Isaac his son, who dwelt by the well of the Living and Seeing.' },
    ],
    commentary: [
      'Abraham dies full of days, and his two sons bury him together: Isaac and Ishmael. The last scene of his life is a family reconciled enough to bury its father.',
      'The promise does not die with him. It passes to Isaac, and the text says so in one line: God blessed Isaac his son. The next chapter of salvation history begins with the next generation.',
    ],
    interpretation:
      'The closing image is a horizon and a family tree, not a biblical event. It is a visual transition to Part 06, which has not been built.',
    catechism: [
      { ref: 'CCC 59', summary: 'The promise made to Abraham continues in Isaac, and it is fulfilled in Christ.' },
      { ref: 'CCC 60', summary: 'The people descended from Abraham are the root onto which the Gentiles are grafted by faith.' },
    ],
    palette: { skyTop: '#3f4d58', skyBottom: '#f6dfb2', fog: '#c2b090', ground: '#6b6042', groundFar: '#7f7350', accent: '#fff0c8' },
    align: 'center',
    hint: 'The next generation',
  },
]

export const ABRAHAM_STORY = ABRAHAM_CHAPTERS.filter((chapter) => chapter.index > 1)

/* ---------- Discoveries ---------- */

export interface AbrahamDiscovery {
  id: string
  title: string
  reference: string
  body: string
  verse?: string
  catechism?: string
}

export const ABRAHAM_DISCOVERIES: AbrahamDiscovery[] = [
  {
    id: 'abram',
    title: 'Abram',
    reference: 'Genesis 11:27–12:5',
    body: 'Son of Terah, husband of Sarai, nephew of Lot’s father. He is seventy-five when he leaves Haran. His name at this stage is Abram; it becomes Abraham in Genesis 17.',
    catechism: 'CCC 59',
  },
  {
    id: 'sarai',
    title: 'Sarai',
    reference: 'Genesis 11:29–30 · 12:11–20',
    body: 'Abram’s wife, described as beautiful and as barren. She is named in the promise of a son in Genesis 17, when her name becomes Sarah.',
    catechism: 'CCC 489',
  },
  {
    id: 'lot',
    title: 'Lot',
    reference: 'Genesis 12:4 · 13:1–13',
    body: 'Abram’s nephew, who travels with him from Haran. He chooses the well-watered plain of the Jordan and settles near Sodom.',
  },
  {
    id: 'caravan',
    title: 'The caravan',
    reference: 'Genesis 12:5',
    body: 'Abram takes Sarai, Lot, their goods and the people of their household. The text does not describe the animals or the route in detail.',
  },
  {
    id: 'altar-shechem',
    title: 'The altar at Shechem',
    reference: 'Genesis 12:6–7',
    body: 'The first altar in the land of promise. It is built after the promise “to thy seed will I give this land,” and before Abram owns any of it.',
    verse: 'And the Lord appeared to Abram, and said to him: To thy seed will I give this land. And he built there an altar to the Lord, who had appeared to him.',
  },
  {
    id: 'altar-bethel',
    title: 'The altar at Bethel',
    reference: 'Genesis 12:8',
    body: 'Abram pitches his tent between Bethel and Hai and builds another altar. The journey is a chain of worship, not only a chain of camps.',
  },
  {
    id: 'nile',
    title: 'The Nile',
    reference: 'Genesis 12:10',
    body: 'Egypt is the land of the great river, and it is where Abram goes when the promised land cannot feed him. The text says the famine was very grievous.',
  },
  {
    id: 'well-hagar',
    title: 'The well in the wilderness',
    reference: 'Genesis 16:7, 14',
    body: 'Hagar is found by a spring on the way to Sur. She names the Lord “the God who sees me,” and the well is called the well of the Living and Seeing.',
    catechism: 'CCC 2570',
  },
  {
    id: 'ishmael',
    title: 'Ishmael',
    reference: 'Genesis 16:15 · 17:20 · 21:8–21',
    body: 'Abram’s first son, born to Hagar. God promises to bless him and make him a great nation, and he is heard in the wilderness.',
    catechism: 'CCC 839',
  },
  {
    id: 'oaks-mamre',
    title: 'The oaks of Mamre',
    reference: 'Genesis 18:1–8',
    body: 'Abraham’s camp near Hebron. Here he welcomes three travellers and offers them water, rest and a meal.',
    catechism: 'CCC 2571',
  },
  {
    id: 'bread-wine',
    title: 'Bread and wine',
    reference: 'Genesis 14:18',
    body: 'Melchizedek brings bread and wine and blesses Abram. Genesis does not call this a sacrifice or the Eucharist; the Church sees in it a figure of Christ’s priesthood.',
    catechism: 'CCC 1544',
  },
  {
    id: 'stars',
    title: 'The stars',
    reference: 'Genesis 15:5–6',
    body: 'God brings Abram outside and tells him to number the stars. Abram believes, and it is reputed to him unto justice.',
    catechism: 'CCC 146',
  },
  {
    id: 'covenant-fire',
    title: 'The lamp of fire',
    reference: 'Genesis 15:17',
    body: 'Only God passes between the divided animals, as a smoking furnace and a lamp of fire. The covenant rests on his initiative, not on Abram’s performance.',
    catechism: 'CCC 59',
  },
  {
    id: 'ram',
    title: 'The ram in the thicket',
    reference: 'Genesis 22:13',
    body: 'A ram is caught by its horns, and it is offered in place of Isaac. The place is named “The Lord seeth.”',
    catechism: 'CCC 2572',
  },
  {
    id: 'cave-machpelah',
    title: 'The cave of Machpelah',
    reference: 'Genesis 23:17–20',
    body: 'Abraham buys a field and a cave at Hebron and buries Sarah there. It is the first ground in the promised land that he owns.',
  },
  {
    id: 'well-rebekah',
    title: 'The well and Rebekah',
    reference: 'Genesis 24:15–27',
    body: 'Rebekah comes to the well with a pitcher, and the servant’s prayer is answered before he has finished speaking.',
  },
]

export const ABRAHAM_DISCOVERY_BY_ID: Record<string, AbrahamDiscovery> = Object.fromEntries(
  ABRAHAM_DISCOVERIES.map((item) => [item.id, item]),
)

export const ABRAHAM_TIMELINE = ABRAHAM_CHAPTERS.map((chapter) => ({
  index: chapter.index,
  numeral: chapter.numeral,
  title: chapter.title,
  reference: chapter.verseRef,
  act: chapter.act,
}))
