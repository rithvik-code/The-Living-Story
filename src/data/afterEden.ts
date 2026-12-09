/**
 * The World After Eden — Genesis 4–11.
 *
 * Scripture: Douay–Rheims (Challoner), public domain. The text keeps the
 * Douay spelling of names ("Noe", "Henoch", "Sennaar") because that is what
 * the translation says.
 * Commentary: written for this project and kept separate from the sacred text.
 * Catechism references are summaries in our own words, not verbatim quotations.
 * Artistic reconstructions are labelled as such.
 */

import type { Verse, CatechismNote, Palettes } from './creation'

export type WorldKey = 'cain' | 'lineage' | 'noah' | 'babel'

export interface AfterEdenChapter {
  index: number
  act: number
  world: WorldKey
  /** Lighting and camera set for the world. */
  mood: number
  numeral: string
  eyebrow: string
  title: string
  /** Editorial line, never presented as Scripture. */
  subtitle?: string
  verseRef: string
  quote: string
  quoteRef: string
  verses: Verse[]
  /** Direct speech of Scripture, kept apart from commentary. */
  dialogue?: Verse[]
  commentary: string[]
  interpretation: string
  catechism: CatechismNote[]
  palette: Palettes
  align: 'left' | 'right' | 'center'
  hint?: string
  /** A special panel the chapter opens. */
  panel?: 'genealogy' | 'map'
}

export const AFTER_EDEN_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary, profiles and visual notes belong to this project.'

export const ACTS = [
  { key: 'cain', numeral: 'I', title: 'Cain and Abel', reference: 'Genesis 4', range: [1, 5] },
  { key: 'lineage', numeral: 'II', title: 'Generations of humanity', reference: 'Genesis 5', range: [6, 7] },
  { key: 'noah', numeral: 'III', title: 'Noah and the great flood', reference: 'Genesis 6–9', range: [8, 15] },
  { key: 'babel', numeral: 'IV', title: 'The tower of Babel', reference: 'Genesis 11', range: [16, 20] },
] as const

export const AFTER_EDEN_CHAPTERS: AfterEdenChapter[] = [
  {
    index: 0,
    act: 0,
    world: 'cain',
    mood: 0,
    numeral: '0',
    eyebrow: 'Genesis 4 · After the garden',
    title: 'THE WORLD AFTER EDEN',
    subtitle: 'Humanity had left the garden. But the story had only begun.',
    verseRef: 'Genesis 3:23',
    quote: 'And the Lord God sent him out of the paradise of pleasure, to till the earth from which he was taken.',
    quoteRef: 'Genesis 3:23',
    verses: [
      { ref: 'Genesis 3:23', text: 'And the Lord God sent him out of the paradise of pleasure, to till the earth from which he was taken.' },
      { ref: 'Genesis 3:24', text: 'And he cast out Adam: and placed before the paradise of pleasure Cherubims, and a flaming sword, turning every way, to keep the way of the tree of life.' },
      { ref: 'Genesis 4:1', text: 'And Adam knew Eve his wife: who conceived and brought forth Cain, saying: I have gotten a man through God.' },
    ],
    commentary: [
      'The garden closes behind them, and the story does not stop. Outside its gate the world is still God’s world: sunlight, seed, animals, the work of human hands. What has changed is the nearness.',
      'Genesis moves immediately from the exile to a birth. The first child born outside the garden is named with hope — “I have gotten a man through God.” The line of humanity continues, and with it the promise of Genesis 3:15.',
    ],
    interpretation:
      'The scene is an artistic transition, not a reconstruction of a place. The green edge of the garden fades into open, dry country. God is never depicted, and the cherubim are suggested only as distant light.',
    catechism: [
      { ref: 'CCC 401', summary: 'After the first sin, the world is deeply marked by sin; Scripture recalls this through the flood, Babel and the violence between brothers.' },
      { ref: 'CCC 405', summary: 'Original sin wounds human nature. It does not destroy it, and it does not remove our freedom.' },
    ],
    palette: { skyTop: '#4b5b52', skyBottom: '#f0d3a0', fog: '#c9b98f', ground: '#6b6140', groundFar: '#8a7c52', accent: '#ffe2ae' },
    align: 'center',
    hint: 'Continue the story, or walk into the world',
  },
  /* ---------------- Act I — Cain and Abel ---------------- */
  {
    index: 1,
    act: 1,
    world: 'cain',
    mood: 1,
    numeral: 'I',
    eyebrow: 'Genesis 4 · The first family',
    title: 'TWO BROTHERS',
    verseRef: 'Genesis 4:1–2',
    quote: 'And Abel was a shepherd, and Cain a husbandman.',
    quoteRef: 'Genesis 4:2',
    verses: [
      { ref: 'Genesis 4:1', text: 'And Adam knew Eve his wife: who conceived and brought forth Cain, saying: I have gotten a man through God.' },
      { ref: 'Genesis 4:2', text: 'And again she brought forth his brother Abel. And Abel was a shepherd, and Cain a husbandman.' },
    ],
    commentary: [
      'Two brothers, two ways of living from the earth. Cain works the soil; Abel keeps sheep. The text gives them no competition and no quarrel yet. It simply describes a family and its work.',
      'The ground outside Eden will resist the farmer, and the flock will need a keeper. Both callings are honest. What divides the brothers is not their trade.',
    ],
    interpretation:
      'The fields, the small settlement and the grazing animals are an artistic setting. Scripture does not describe the appearance of the first family, and the figures here are symbolic, without portraits.',
    catechism: [
      { ref: 'CCC 2259', summary: 'In the murder of Abel, Scripture shows anger and envy at work from the beginning of human history.' },
      { ref: 'CCC 369', summary: 'Man and woman are made for communion; the family is the first place where that communion is lived.' },
    ],
    palette: { skyTop: '#6b7a63', skyBottom: '#f4d9a8', fog: '#cdbd93', ground: '#7a6c45', groundFar: '#948355', accent: '#ffe3b0' },
    align: 'left',
    hint: 'Touch Cain or Abel to meet them',
  },
  {
    index: 2,
    act: 1,
    world: 'cain',
    mood: 2,
    numeral: 'II',
    eyebrow: 'The offerings',
    title: 'TWO ALTARS',
    verseRef: 'Genesis 4:3–5',
    quote: 'And the Lord had respect to Abel, and to his offerings.',
    quoteRef: 'Genesis 4:4',
    verses: [
      { ref: 'Genesis 4:3', text: 'And it came to pass after many days, that Cain offered, of the fruits of the earth, gifts to the Lord.' },
      { ref: 'Genesis 4:4', text: 'Abel also offered of the firstlings of his flock, and of their fat: and the Lord had respect to Abel, and to his offerings.' },
      { ref: 'Genesis 4:5', text: 'But to Cain and his offerings he had no respect: and Cain was exceedingly angry, and his countenance fell.' },
    ],
    commentary: [
      'Both brothers bring something of their own work. The text does not say that Cain brought poor fruit, and it does not describe the altars. It says only that one offering was accepted and the other was not.',
      'The difference the Church has always seen is in the heart, not in the produce. What God looks at is the giver. Cain’s reaction proves the point: the anger is not about vegetables.',
    ],
    interpretation:
      'Two stone altars stand apart in the field: one with the produce of the ground, one with the firstlings of a flock. Their shape is a reconstruction, not a description from Genesis.',
    catechism: [
      { ref: 'CCC 2569', summary: 'Sacrifice and offering belong to the worship of God from the beginning; Abel’s offering is named in the Church’s prayer as pleasing to God.' },
      { ref: 'CCC 401', summary: 'Sin spreads through human relationships: the first family is divided by envy and anger.' },
    ],
    palette: { skyTop: '#6a7357', skyBottom: '#efcf9b', fog: '#c6b58c', ground: '#77693f', groundFar: '#8f7f50', accent: '#ffdda6' },
    align: 'right',
    hint: 'Touch either altar to read what the text says',
  },
  {
    index: 3,
    act: 1,
    world: 'cain',
    mood: 3,
    numeral: 'III',
    eyebrow: 'The warning',
    title: 'SIN AT THE DOOR',
    verseRef: 'Genesis 4:6–7',
    quote: 'If thou do well, shalt thou not receive? but if ill, shall not sin forthwith be present at the door?',
    quoteRef: 'Genesis 4:7',
    verses: [
      { ref: 'Genesis 4:6', text: 'And the Lord said to him: Why art thou angry? and why is thy countenance fallen?' },
      { ref: 'Genesis 4:7', text: 'If thou do well, shalt thou not receive? but if ill, shall not sin forthwith be present at the door? but the lust thereof shall be under thee, and thou shalt have dominion over it.' },
    ],
    commentary: [
      'God speaks to Cain before Cain does anything. The warning is a gift: sin is described as a creature crouching at the door, and the man is told that he can rule over it.',
      '“Sin” here is not yet a deed. It is a desire waiting at the threshold. The text gives anger a name and gives the angry man a command: you are not its servant.',
    ],
    interpretation:
      'The scene darkens while the words are heard. God is not shown. The crouching presence is suggested by shadow and low sound, never by a figure.',
    catechism: [
      { ref: 'CCC 401', summary: 'Sin is present in the human heart before it becomes an act; it spreads through the relationships of the first family.' },
      { ref: 'CCC 1869', summary: 'Sins give rise to social structures of evil. The effect of sin is never only private.' },
    ],
    palette: { skyTop: '#4d5245', skyBottom: '#b9a37f', fog: '#9a8d71', ground: '#5f5637', groundFar: '#736a46', accent: '#e8d0a0' },
    align: 'center',
    hint: 'The words are given; nothing is added',
  },
  {
    index: 4,
    act: 1,
    world: 'cain',
    mood: 4,
    numeral: 'IV',
    eyebrow: 'Genesis 4 · The field',
    title: 'THE FIELD',
    verseRef: 'Genesis 4:8',
    quote: 'And when they were in the field, Cain rose up against his brother Abel, and slew him.',
    quoteRef: 'Genesis 4:8',
    verses: [
      { ref: 'Genesis 4:8', text: 'And Cain said to Abel his brother: Let us go forth abroad. And when they were in the field, Cain rose up against his brother Abel, and slew him.' },
    ],
    commentary: [
      'One sentence. Scripture does not describe the killing, and neither should this scene. The horror is in the brevity: the first human death is a brother’s work, in a field that was meant to give bread.',
      'The field falls silent. The wind continues. Nothing is shown that the text does not say, and everything that follows is the consequence of this verse.',
    ],
    interpretation:
      'The sequence is restrained: a distance grows between the brothers, the light withdraws, and the field remains empty. No violence is shown. The empty place does the work.',
    catechism: [
      { ref: 'CCC 2259', summary: 'God declares the wickedness of this fratricide: the voice of Abel’s blood cries to him from the ground.' },
      { ref: 'CCC 2261', summary: 'The deliberate murder of an innocent person is gravely contrary to the dignity of the human being.' },
    ],
    palette: { skyTop: '#2c2f2d', skyBottom: '#7c6f57', fog: '#5d5648', ground: '#463f2c', groundFar: '#4f4a33', accent: '#c3a97c' },
    align: 'center',
  },
  {
    index: 5,
    act: 1,
    world: 'cain',
    mood: 5,
    numeral: 'V',
    eyebrow: 'The consequences',
    title: 'AM I MY BROTHER’S KEEPER?',
    verseRef: 'Genesis 4:9–16',
    quote: 'And he answered: I know not: am I my brother’s keeper?',
    quoteRef: 'Genesis 4:9',
    verses: [
      { ref: 'Genesis 4:9', text: 'And the Lord said to Cain: Where is thy brother Abel? And he answered: I know not: am I my brother’s keeper?' },
      { ref: 'Genesis 4:10', text: 'And he said to him: What hast thou done? the voice of thy brother’s blood crieth to me from the earth.' },
      { ref: 'Genesis 4:11', text: 'Now therefore cursed shalt thou be upon the earth, which hath opened its mouth and received the blood of thy brother at thy hand.' },
      { ref: 'Genesis 4:12', text: 'When thou shalt till it, it shall not yield to thee its fruit: a fugitive and a vagabond shalt thou be upon the earth.' },
      { ref: 'Genesis 4:13', text: 'And Cain said to the Lord: My iniquity is greater than that I may deserve pardon.' },
      { ref: 'Genesis 4:15', text: 'And the Lord said to him: No, it shall not be so: but whosoever shall kill Cain, shall be punished sevenfold. And the Lord set a mark upon Cain, that whosoever found him should not kill him.' },
      { ref: 'Genesis 4:16', text: 'And Cain went out from the face of the Lord, and dwelt as a fugitive on the earth, at the east side of Eden.' },
    ],
    dialogue: [
      { ref: 'Genesis 4:9', text: 'Where is thy brother Abel?' },
      { ref: 'Genesis 4:13', text: 'My iniquity is greater than that I may deserve pardon.' },
    ],
    commentary: [
      'The question is not a request for information. “Where is thy brother?” is the same kind of question as “Where art thou?” in the garden: God gives the man a chance to speak the truth. Cain answers with a lie and a counter-question that has echoed ever since.',
      'The punishment fits the crime: the ground that drank the blood will no longer give him bread. Yet even here there is mercy. The mark is not a curse to be feared; it is a protection, a sign that Cain’s life remains in God’s hands and not in the hands of a mob.',
      'The Church reads this chapter as the first teaching on the dignity of human life, and on the social reach of sin. A murder is never only between two people. The cry of the blood is a public fact.',
    ],
    interpretation:
      'The mark is shown as a quiet sign of light on the brow, not as a wound or a brand. Cain’s exile is shown by distance: the settlement recedes, the ground empties, and the road continues east.',
    catechism: [
      { ref: 'CCC 2259', summary: 'In the account of Abel’s murder, Scripture reveals anger and envy as consequences of original sin, and God declares the wickedness of the act.' },
      { ref: 'CCC 2260', summary: 'God’s covenant with humanity is bound to the gift of life and to the reckoning he demands for bloodshed.' },
      { ref: 'CCC 1869', summary: 'Sin creates structures of sin; the consequences of personal acts reach beyond the person who commits them.' },
    ],
    palette: { skyTop: '#3b4247', skyBottom: '#a89b81', fog: '#847c6a', ground: '#575038', groundFar: '#675f44', accent: '#d9c49a' },
    align: 'left',
    hint: 'Follow the road east',
  },
  /* ---------------- Act II — Generations ---------------- */
  {
    index: 6,
    act: 2,
    world: 'lineage',
    mood: 0,
    numeral: 'VI',
    eyebrow: 'Genesis 5 · The generations',
    title: 'THE GENERATIONS OF ADAM',
    verseRef: 'Genesis 5:1–5, 32',
    quote: 'And all the days of Adam, that he lived, were nine hundred and thirty years, and he died.',
    quoteRef: 'Genesis 5:5',
    verses: [
      { ref: 'Genesis 5:1', text: 'This is the book of the generation of Adam. In the day that God created man, he made him to the likeness of God.' },
      { ref: 'Genesis 5:3', text: 'And Adam lived a hundred and thirty years, and begot a son to his own image and likeness, and called his name Seth.' },
      { ref: 'Genesis 5:5', text: 'And all the days of Adam, that he lived, were nine hundred and thirty years, and he died.' },
      { ref: 'Genesis 5:32', text: 'And Noe was five hundred years old, and begot Sem, Cham, and Japheth.' },
    ],
    commentary: [
      'Genesis 5 is a list, and it is a sermon. The same sentence repeats: he lived, he begot, he died. The long lifespans are given in the text as they stand; they are not a modern chronology, and the Church does not require us to turn them into dates.',
      'The list carries one hope through the deaths: the line continues. At its end stands Noe, whose name is explained with a promise of comfort from the cursed ground.',
    ],
    interpretation:
      'The road with its standing stones is an artistic way of walking a genealogy. The stones carry no invented inscriptions and no invented dates.',
    catechism: [
      { ref: 'CCC 401', summary: 'Scripture recalls the presence and spread of sin through human history, yet God’s plan continues through the generations.' },
      { ref: 'CCC 58', summary: 'The covenant with Noah remains in force while the nations wait for the Gospel.' },
    ],
    palette: { skyTop: '#465264', skyBottom: '#e6c79a', fog: '#b7a888', ground: '#6b6142', groundFar: '#857a52', accent: '#ffe2b0' },
    align: 'left',
    hint: 'Open the genealogy to walk the line',
    panel: 'genealogy',
  },
  {
    index: 7,
    act: 2,
    world: 'lineage',
    mood: 1,
    numeral: 'VII',
    eyebrow: 'Genesis 5 · Two men who walked with God',
    title: 'HENOCH AND NOE',
    verseRef: 'Genesis 5:21–29',
    quote: 'And he walked with God, and was seen no more: because God took him.',
    quoteRef: 'Genesis 5:24',
    verses: [
      { ref: 'Genesis 5:22', text: 'And Henoch walked with God: and lived after he begot Mathusala, three hundred years, and begot sons and daughters.' },
      { ref: 'Genesis 5:24', text: 'And he walked with God, and was seen no more: because God took him.' },
      { ref: 'Genesis 5:29', text: 'And he called his name Noe, saying: This same shall comfort us from the works and labours of our hands on the earth, which the Lord hath cursed.' },
    ],
    commentary: [
      'In a chapter of deaths, one man does not die. Henoch walks with God, and God takes him. Scripture says no more than that, and this scene says no more either.',
      'Noe is given a name that looks forward: comfort from the labour of hands on cursed ground. He has not yet built anything. The hope is in the name.',
    ],
    interpretation:
      'Henoch’s stone is shown with light above it and no grave. Nothing is invented about how he was taken.',
    catechism: [
      { ref: 'CCC 58', summary: 'Noah is named among the upright who lived by the covenant of Noah, waiting for Christ.' },
      { ref: 'CCC 2569', summary: 'Noah’s offering after the flood is part of the long story of sacrifice that leads to the worship of the Church.' },
    ],
    palette: { skyTop: '#2f3d4a', skyBottom: '#c6a878', fog: '#8d8468', ground: '#5a5236', groundFar: '#6c6242', accent: '#ffe6b4' },
    align: 'right',
  },
  /* ---------------- Act III — Noah ---------------- */
  {
    index: 8,
    act: 3,
    world: 'noah',
    mood: 0,
    numeral: 'VIII',
    eyebrow: 'Genesis 6 · The world before the flood',
    title: 'THE WICKEDNESS OF MEN',
    verseRef: 'Genesis 6:5–8',
    quote: 'But Noe found grace before the Lord.',
    quoteRef: 'Genesis 6:8',
    verses: [
      { ref: 'Genesis 6:5', text: 'And God seeing that the wickedness of men was great on the earth, and that all the thought of their heart was bent upon evil at all times,' },
      { ref: 'Genesis 6:6', text: 'It repented him that he had made man on the earth. And being touched inwardly with sorrow of heart,' },
      { ref: 'Genesis 6:7', text: 'He said: I will destroy man, whom I have created, from the face of the earth, from man even to beasts, from the creeping thing even to the fowls of the air, for it repenteth me that I have made them.' },
      { ref: 'Genesis 6:8', text: 'But Noe found grace before the Lord.' },
    ],
    commentary: [
      'The text speaks of God’s sorrow. It uses human words for something no human word can hold: the grief of the Creator over the violence of his creatures. It is not a change of mind in God, but the revelation of how seriously he takes human sin.',
      'The world before the flood is described as violent and corrupt, not merely as irreligious. The flood is presented as judgment on violence, and the one who finds grace is named in the same breath.',
      'Genesis does not answer every historical or scientific question about the flood. It tells us what God did and what it means. The Church reads the account as revelation about sin, judgment and salvation, not as a technical chronicle.',
    ],
    interpretation:
      'The settlement in the distance is a visual reconstruction of an ancient world. It is not a claim about the appearance, size or location of any town before the flood.',
    catechism: [
      { ref: 'CCC 401', summary: 'Scripture recalls the flood as evidence that sin had spread through the whole human world.' },
      { ref: 'CCC 56', summary: 'After the unity of the human race was shattered by sin, God sought to save humanity part by part, beginning with Noah.' },
    ],
    palette: { skyTop: '#3e4149', skyBottom: '#a99a7c', fog: '#8c826d', ground: '#5e5638', groundFar: '#6f6644', accent: '#cdb98d' },
    align: 'left',
    hint: 'Storm clouds gather over the plain',
  },
  {
    index: 9,
    act: 3,
    world: 'noah',
    mood: 1,
    numeral: 'IX',
    eyebrow: 'Genesis 6 · Noah',
    title: 'NOAH FOUND GRACE',
    verseRef: 'Genesis 6:9–13',
    quote: 'Noe was a just and perfect man in his generations, he walked with God.',
    quoteRef: 'Genesis 6:9',
    verses: [
      { ref: 'Genesis 6:9', text: 'These are the generations of Noe: Noe was a just and perfect man in his generations, he walked with God.' },
      { ref: 'Genesis 6:11', text: 'And the earth was corrupted before God, and was filled with iniquity.' },
      { ref: 'Genesis 6:13', text: 'He said to Noe: The end of all flesh is come before me, the earth is filled with iniquity through them, and I will destroy them with the earth.' },
    ],
    commentary: [
      'Noah is not described as sinless. He is just, and he walks with God. His righteousness is a life lived in the right direction, not a perfect record.',
      'The command that follows is not a reward. It is a task given in the middle of a doomed world: build, and bring life with you. Grace here is a vocation.',
    ],
    interpretation:
      'Noah is shown as a symbolic figure with a simple garment, in the manner of Part Three. God is never depicted; the words are carried by light and sound.',
    catechism: [
      { ref: 'CCC 58', summary: 'Noah is honoured as a just man who lived according to the covenant of Noah, waiting for Christ.' },
      { ref: 'CCC 1219', summary: 'The Church sees the ark as a prefiguration of the Church and of baptism: salvation through water.' },
    ],
    palette: { skyTop: '#454b52', skyBottom: '#c0a982', fog: '#978b70', ground: '#645b3c', groundFar: '#776d4a', accent: '#e6ce9e' },
    align: 'right',
    hint: 'Touch Noah to open his profile',
  },
  {
    index: 10,
    act: 3,
    world: 'noah',
    mood: 2,
    numeral: 'X',
    eyebrow: 'Genesis 6 · The ark',
    title: 'MAKE THEE AN ARK',
    verseRef: 'Genesis 6:14–16',
    quote: 'The length of the ark shall be three hundred cubits: the breadth of it fifty cubits, and the height of it thirty cubits.',
    quoteRef: 'Genesis 6:15',
    verses: [
      { ref: 'Genesis 6:14', text: 'Make thee an ark of timber planks: thou shalt make little rooms in the ark, and thou shalt pitch it within and without.' },
      { ref: 'Genesis 6:15', text: 'And thus shalt thou make it: The length of the ark shall be three hundred cubits: the breadth of it fifty cubits, and the height of it thirty cubits.' },
      { ref: 'Genesis 6:16', text: 'Thou shalt make a window in the ark, and in a cubit shalt thou finish the top of it: and the door of the ark thou shalt set in the side: with lower, middle chambers, and third stories shalt thou make it.' },
      { ref: 'Genesis 6:19', text: 'And of every living creature of all flesh, thou shalt bring two of a sort into the ark, that they may live with thee: of the male sex, and of the female.' },
    ],
    commentary: [
      'The text gives proportions, a window, a side door and three levels. It does not give a plan. The numbers are the point: this is a measured, deliberate work, not a raft built in a panic.',
      '“Little rooms” and “pitch it within and without” describe a vessel made to keep life safe for a long time. The ark is not a weapon. It is a shelter.',
    ],
    interpretation:
      'The ark in this scene is an artistic reconstruction in the proportions of Genesis 6. Its exact engineering is not known, and this model does not claim to be historically verified.',
    catechism: [
      { ref: 'CCC 1219', summary: 'The ark prefigures the Church: the place where life is saved through water.' },
      { ref: 'CCC 56', summary: 'The covenant with Noah is the first step of God’s plan to save humanity after the fall.' },
    ],
    palette: { skyTop: '#3d4750', skyBottom: '#b8a37f', fog: '#91866d', ground: '#615837', groundFar: '#726844', accent: '#e4c999' },
    align: 'center',
    hint: 'Walk around the ark',
  },
  {
    index: 11,
    act: 3,
    world: 'noah',
    mood: 3,
    numeral: 'XI',
    eyebrow: 'Genesis 7 · The animals',
    title: 'TWO OF EVERY SORT',
    verseRef: 'Genesis 7:1–5, 8–9',
    quote: 'And of every living creature of all flesh, thou shalt bring two of a sort into the ark.',
    quoteRef: 'Genesis 6:19',
    verses: [
      { ref: 'Genesis 7:1', text: 'And the Lord said to him: Go in, thou and all thy house, into the ark: for thee I have seen just before me in this generation.' },
      { ref: 'Genesis 7:2', text: 'Of all clean beasts take seven and seven, the male and the female.' },
      { ref: 'Genesis 7:3', text: 'But of the beasts that are unclean two and two, the male and the female.' },
      { ref: 'Genesis 6:19', text: 'And of every living creature of all flesh, thou shalt bring two of a sort into the ark, that they may live with thee: of the male sex, and of the female.' },
    ],
    commentary: [
      'The animals come because God brings them, not because Noah collects them. The text repeats “two and two” like a drumbeat: the world is being carried through the water in pairs.',
      'The seven pairs of clean animals are for sacrifice after the flood, and for food. Even in judgment, God is already providing for worship and for life.',
    ],
    interpretation:
      'The animals are stylised, low-poly creatures. Their movement is suggestive, not naturalistic, and the number on screen is far smaller than the text describes.',
    catechism: [
      { ref: 'CCC 2415', summary: 'Animals are entrusted to humanity, and are to be treated with the care owed to creatures of God.' },
      { ref: 'CCC 2416', summary: 'Animals share in the goodness of creation and are not to be used cruelly.' },
    ],
    palette: { skyTop: '#39434b', skyBottom: '#ad9c7c', fog: '#8a806a', ground: '#5c5436', groundFar: '#6d6342', accent: '#dfc79a' },
    align: 'right',
  },
  {
    index: 12,
    act: 3,
    world: 'noah',
    mood: 4,
    numeral: 'XII',
    eyebrow: 'Genesis 7 · The rain',
    title: 'THE WATERS PREVAILED',
    verseRef: 'Genesis 7:11–12, 17–20',
    quote: 'And there fell rain upon the earth forty days and forty nights.',
    quoteRef: 'Genesis 7:12',
    verses: [
      { ref: 'Genesis 7:11', text: 'In the six hundredth year of the life of Noe, in the second month, in the seventeenth day of the month, all the fountains of the great deep were broken up, and the flood gates of heaven were opened:' },
      { ref: 'Genesis 7:12', text: 'And there fell rain upon the earth forty days and forty nights.' },
      { ref: 'Genesis 7:17', text: 'And the flood was forty days upon the earth, and the waters increased, and lifted up the ark on high from the earth.' },
      { ref: 'Genesis 7:20', text: 'The water was fifteen cubits higher than the mountains which it covered.' },
    ],
    commentary: [
      'The waters come from above and below: the flood gates of heaven and the fountains of the deep. The language is that of the whole creation coming undone, returning to the watery state of Genesis 1:2.',
      'The scene is not a spectacle of drowning. Scripture gives the rise of the water, the lifting of the ark and the duration. What it asks us to feel is the seriousness of judgment, and the small, safe space inside the ark.',
    ],
    interpretation:
      'The rain, the rising water and the storm are artistic. The sequence does not show people or animals being destroyed.',
    catechism: [
      { ref: 'CCC 401', summary: 'The flood is remembered as the great sign of sin’s spread and of God’s judgment.' },
      { ref: 'CCC 1219', summary: 'The water of the flood is a figure of baptism, which saves through water and the word.' },
    ],
    palette: { skyTop: '#20272f', skyBottom: '#5d6468', fog: '#4a5257', ground: '#3c4138', groundFar: '#464d42', accent: '#a9b6b8' },
    align: 'center',
  },
  {
    index: 13,
    act: 3,
    world: 'noah',
    mood: 5,
    numeral: 'XIII',
    eyebrow: 'Inside the ark',
    title: 'REMEMBERED',
    verseRef: 'Genesis 8:1',
    quote: 'And God remembered Noe, and all the living creatures, and all the cattle which were with him in the ark.',
    quoteRef: 'Genesis 8:1',
    verses: [
      { ref: 'Genesis 7:24', text: 'And the waters covered the earth a hundred and fifty days.' },
      { ref: 'Genesis 8:1', text: 'And God remembered Noe, and all the living creatures, and all the cattle which were with him in the ark: and he brought a wind upon the earth, and the waters were diminished.' },
    ],
    commentary: [
      '“God remembered” does not mean that he had forgotten. In Scripture it means that he acts on a promise. The wind that once moved over the waters of creation now moves over the waters of judgment.',
      'Inside the ark, the storm is muffled. The family is not asked to understand the whole plan. They are asked to stay, to keep the animals, and to wait.',
    ],
    interpretation:
      'The interior is an artistic reconstruction of a wooden vessel, not an archaeological claim. The light of the small windows and the animal shapes are enough to place the visitor inside the text.',
    catechism: [
      { ref: 'CCC 1219', summary: 'The ark is a figure of the Church, where life is preserved through the waters of baptism.' },
      { ref: 'CCC 345', summary: 'Sacred rest and waiting are part of God’s order; the Church’s worship is a foretaste of the rest to come.' },
    ],
    palette: { skyTop: '#2a2a26', skyBottom: '#463f33', fog: '#3a362c', ground: '#342f26', groundFar: '#3d372c', accent: '#e8c690' },
    align: 'left',
    hint: 'Look around the hold',
  },
  {
    index: 14,
    act: 3,
    world: 'noah',
    mood: 6,
    numeral: 'XIV',
    eyebrow: 'Genesis 8 · The dove',
    title: 'THE WATERS RECEDE',
    verseRef: 'Genesis 8:6–12',
    quote: 'And she came to him in the evening, carrying a bough of an olive tree, with green leaves, in her mouth.',
    quoteRef: 'Genesis 8:11',
    verses: [
      { ref: 'Genesis 8:6', text: 'And after that forty days were passed, Noe, opening the window of the ark which he had made, sent forth a raven:' },
      { ref: 'Genesis 8:7', text: 'Which went forth and did not return, till the waters were abated upon the earth.' },
      { ref: 'Genesis 8:8', text: 'He sent forth also a dove after him, to see if the waters were abated upon the earth.' },
      { ref: 'Genesis 8:11', text: 'And she came to him in the evening, carrying a bough of an olive tree, with green leaves, in her mouth. Noe therefore understood that the waters were ceased upon the earth.' },
      { ref: 'Genesis 8:12', text: 'And he stayed yet other seven days: and he sent forth the dove, which returned not any more unto him.' },
    ],
    commentary: [
      'The raven does not return; the dove does. Then the dove returns with a leaf. The signs are small and domestic: a window, a bird, a branch in its mouth.',
      'The olive bough has become the image of peace, and the dove of the Holy Spirit. Genesis does not say that. It says that Noah understood that the waters were receding, and he waited seven more days.',
    ],
    interpretation:
      'The dove and the olive branch are named by the text and no other bird is added. The landscape is an artistic image of waters leaving a valley.',
    catechism: [
      { ref: 'CCC 58', summary: 'The covenant with Noah remains in force until the Gospel is proclaimed to all nations.' },
      { ref: 'CCC 701', summary: 'The dove of the flood is read in the Church as a figure of the Holy Spirit and of peace.' },
    ],
    palette: { skyTop: '#5a6b6d', skyBottom: '#d9c49a', fog: '#a89c81', ground: '#5a5237', groundFar: '#6b6242', accent: '#ffe0ae' },
    align: 'right',
    hint: 'Wait for the dove',
  },
  {
    index: 15,
    act: 3,
    world: 'noah',
    mood: 7,
    numeral: 'XV',
    eyebrow: 'Genesis 9 · The covenant',
    title: 'THE COVENANT',
    subtitle: 'The sign of the covenant is set in the clouds.',
    verseRef: 'Genesis 9:8–17',
    quote: 'I will set my bow in the clouds, and it shall be the sign of a covenant between me, and between the earth.',
    quoteRef: 'Genesis 9:13',
    verses: [
      { ref: 'Genesis 9:9', text: 'Behold I will establish my covenant with you, and with your seed after you:' },
      { ref: 'Genesis 9:11', text: 'I will establish my covenant with you, and all flesh shall be no more destroyed with the waters of a flood, neither shall there be from henceforth a flood to waste the earth.' },
      { ref: 'Genesis 9:13', text: 'I will set my bow in the clouds, and it shall be the sign of a covenant between me, and between the earth.' },
      { ref: 'Genesis 9:15', text: 'And I will remember my covenant with you, and with every living soul that beareth flesh: and there shall no more be waters of a flood to destroy all flesh.' },
      { ref: 'Genesis 9:16', text: 'And the bow shall be in the clouds, and I shall see it, and shall remember the everlasting covenant, that was made between God and every living soul of all flesh which is upon the earth.' },
    ],
    commentary: [
      'The covenant is made with Noah and with every living creature, not with one nation only. It includes the beasts that came out of the ark, and it is called everlasting.',
      'The rainbow is a sign of God’s remembering, not a reminder for us to be good. Its arc is the shape of a bow laid down. The God who judged the world binds himself to mercy.',
      'The Catechism reads this covenant as the first stage of the divine plan after the fall: humanity is saved part by part, and the nations are given a place in the story that will end in Christ.',
    ],
    interpretation:
      'The rainbow is rendered as light in cloud, an artistic sign. The scene does not depict a meteorological event or a physical reconstruction of the ark’s landing.',
    catechism: [
      { ref: 'CCC 56', summary: 'After the unity of the human race was shattered by sin, God sought to save humanity part by part, beginning with the covenant with Noah.' },
      { ref: 'CCC 57', summary: 'The division into many nations is intended to limit the pride of fallen humanity, which sought its own unity at Babel.' },
      { ref: 'CCC 58', summary: 'The covenant with Noah remains in force during the times of the Gentiles, until the Gospel is proclaimed to all.' },
    ],
    palette: { skyTop: '#4d6a78', skyBottom: '#f4dcaa', fog: '#b6ab8e', ground: '#4e5537', groundFar: '#666a44', accent: '#ffeec4' },
    align: 'center',
    hint: 'The clouds begin to clear',
  },
  /* ---------------- Act IV — Babel ---------------- */
  {
    index: 16,
    act: 4,
    world: 'babel',
    mood: 0,
    numeral: 'XVI',
    eyebrow: 'Genesis 11 · The city',
    title: 'THE LAND OF SENNAAR',
    verseRef: 'Genesis 11:1–2',
    quote: 'And when they removed from the east, they found a plain in the land of Sennaar, and dwelt in it.',
    quoteRef: 'Genesis 11:2',
    verses: [
      { ref: 'Genesis 11:1', text: 'And the whole earth was of one language and of one speech.' },
      { ref: 'Genesis 11:2', text: 'And when they removed from the east, they found a plain in the land of Sennaar, and dwelt in it.' },
    ],
    commentary: [
      'The story begins with unity: one language, one speech, one people on the move. That unity is not yet a sin. The sin appears when it is turned into a project of self-exaltation.',
      'Sennaar is the biblical name for the plain of Mesopotamia, the land of Babylon. The text gives a direction and a name, not a set of coordinates.',
    ],
    interpretation:
      'The city is an artistic reconstruction inspired by ancient Mesopotamian mud-brick building. It is not a claim about the appearance or location of the tower.',
    catechism: [
      { ref: 'CCC 57', summary: 'The nations are divided so that the pride of fallen humanity, seeking its own unity at Babel, may be limited.' },
      { ref: 'CCC 401', summary: 'Babel is one of the great signs in Scripture of sin spreading through human society.' },
    ],
    palette: { skyTop: '#8a7458', skyBottom: '#f4d9a4', fog: '#d8bd92', ground: '#b99a68', groundFar: '#c9ac78', accent: '#ffe5b2' },
    align: 'left',
    hint: 'Walk the streets of the city',
  },
  {
    index: 17,
    act: 4,
    world: 'babel',
    mood: 1,
    numeral: 'XVII',
    eyebrow: 'Genesis 11 · The tower',
    title: 'A NAME FOR OURSELVES',
    verseRef: 'Genesis 11:3–4',
    quote: 'Come, let us make a city and a tower, the top whereof may reach to heaven.',
    quoteRef: 'Genesis 11:4',
    verses: [
      { ref: 'Genesis 11:3', text: 'And each one said to his neighbour: Come let us make brick, and bake them with fire. And they had brick instead of stones, and slime instead of mortar.' },
      { ref: 'Genesis 11:4', text: 'And they said: Come, let us make a city and a tower, the top whereof may reach to heaven: and let us make our name famous before we be scattered abroad into all lands.' },
    ],
    commentary: [
      'The plan is technical before it is theological: brick, fire, mortar. Then comes the motive. The tower is not mainly a staircase for gods. It is a monument to a name, built by people who are afraid of being scattered.',
      'The ambition is not the height of the building. It is the attempt to secure a name without God, and to hold humanity together by force of its own achievement.',
    ],
    interpretation:
      'The tower is a stepped mud-brick structure of the kind the ancient Near East built for temples. Its form here is a reconstruction, labelled as such in the chapter text.',
    catechism: [
      { ref: 'CCC 57', summary: 'Babel shows fallen humanity united in a perverse ambition to forge its own unity apart from God.' },
      { ref: 'CCC 1869', summary: 'Sin can shape whole societies, not only individual lives.' },
    ],
    palette: { skyTop: '#8b7256', skyBottom: '#f2d59f', fog: '#d3b78c', ground: '#b0925f', groundFar: '#c0a370', accent: '#ffe2ac' },
    align: 'right',
    hint: 'Look up',
  },
  {
    index: 18,
    act: 4,
    world: 'babel',
    mood: 2,
    numeral: 'XVIII',
    eyebrow: 'Genesis 11 · The confusion',
    title: 'THE CONFUSION OF TONGUES',
    verseRef: 'Genesis 11:5–7',
    quote: 'Come ye, therefore, let us go down, and there confound their tongue, that they may not understand one another’s speech.',
    quoteRef: 'Genesis 11:7',
    verses: [
      { ref: 'Genesis 11:5', text: 'And the Lord came down to see the city and the tower, which the children of Adam were building.' },
      { ref: 'Genesis 11:6', text: 'And he said: Behold, it is one people, and all have one tongue: and they have begun to do this, neither will they leave off from their designs, till they accomplish them in deed.' },
      { ref: 'Genesis 11:7', text: 'Come ye, therefore, let us go down, and there confound their tongue, that they may not understand one another’s speech.' },
    ],
    commentary: [
      '“The Lord came down to see.” The language is deliberately ironic: the tower meant to reach heaven is so small that God must descend to inspect it.',
      'The confusion is not a punishment added from outside. It is the collapse of a unity that was built on pride. The builders still have the same hands and the same brick. They have lost the ability to say what they mean.',
    ],
    interpretation:
      'The confusion is shown by movement, not by caricature. Workers stop, turn, and drift apart. No modern nation or people is represented.',
    catechism: [
      { ref: 'CCC 57', summary: 'The division of the nations limits pride, but it also leaves humanity scattered and waiting for unity in Christ.' },
      { ref: 'CCC 401', summary: 'The tower stands among Scripture’s signs of the social reach of sin.' },
    ],
    palette: { skyTop: '#7a6450', skyBottom: '#d8bc8d', fog: '#bda581', ground: '#9a8156', groundFar: '#ab9265', accent: '#e8cfa2' },
    align: 'center',
    hint: 'The building slows and breaks apart',
  },
  {
    index: 19,
    act: 4,
    world: 'babel',
    mood: 3,
    numeral: 'XIX',
    eyebrow: 'Genesis 11 · The dispersion',
    title: 'SCATTERED ABROAD',
    verseRef: 'Genesis 11:8–9',
    quote: 'And therefore the name thereof was called Babel, because there the language of the whole earth was confounded.',
    quoteRef: 'Genesis 11:9',
    verses: [
      { ref: 'Genesis 11:8', text: 'And so the Lord scattered them from that place into all lands, and they ceased to build the city.' },
      { ref: 'Genesis 11:9', text: 'And therefore the name thereof was called Babel, because there the language of the whole earth was confounded: and from thence the Lord scattered them abroad upon the face of all countries.' },
    ],
    commentary: [
      'The city is left unfinished. The name Babel sounds like the Hebrew word for confusion, and it is also the name of Babylon, the great city of the prophets.',
      'The scattering is both judgment and mercy. It ends the project of a single proud name, and it begins the long story of the nations that God will eventually gather in Christ.',
    ],
    interpretation:
      'The dispersal is shown as groups moving out from the city, with the tower still visible behind them. It is a symbolic map of movement, not a claim about the routes of ancient peoples.',
    catechism: [
      { ref: 'CCC 56', summary: 'God seeks to save humanity part by part, in its nations and languages, after the scattering.' },
      { ref: 'CCC 58', summary: 'The nations wait for Christ, who gathers the scattered children of God into one.' },
    ],
    palette: { skyTop: '#5d5a52', skyBottom: '#c3a980', fog: '#9d8d72', ground: '#8a7550', groundFar: '#9a8359', accent: '#e7cd9f' },
    align: 'left',
  },
  {
    index: 20,
    act: 4,
    world: 'babel',
    mood: 4,
    numeral: 'XX',
    eyebrow: 'The next movement',
    title: 'THE STORY OF A PROMISE',
    subtitle: 'The scattering is not the end of the story.',
    verseRef: 'Genesis 11:9',
    quote: 'And from thence the Lord scattered them abroad upon the face of all countries.',
    quoteRef: 'Genesis 11:9',
    verses: [
      { ref: 'Genesis 11:9', text: 'And therefore the name thereof was called Babel, because there the language of the whole earth was confounded: and from thence the Lord scattered them abroad upon the face of all countries.' },
      { ref: 'Genesis 11:10', text: 'These are the generations of Sem: Sem was a hundred years old when he begot Arphaxad, two years after the flood.' },
    ],
    commentary: [
      'Genesis does not leave humanity scattered without a thread. After Babel, the text returns to a family line, and then to one man in that line. The next movement of salvation history begins with a call and a promise.',
      'Part 05 will follow that call. Here the story pauses at the edge of it: the city behind, the road ahead, and the promise not yet spoken.',
    ],
    interpretation:
      'The final image is a horizon at dawn. It is a visual sign of what comes next, not a depiction of a biblical event.',
    catechism: [
      { ref: 'CCC 59', summary: 'To gather scattered humanity, God calls Abram and makes him the father of a multitude of nations.' },
      { ref: 'CCC 145', summary: 'The covenant with Abraham begins the history of salvation that leads to Christ.' },
    ],
    palette: { skyTop: '#3f4d58', skyBottom: '#f6dfb2', fog: '#c2b090', ground: '#6b6042', groundFar: '#7f7350', accent: '#fff0c8' },
    align: 'center',
  },
]

export const AFTER_EDEN_STORY = AFTER_EDEN_CHAPTERS.filter((chapter) => chapter.index > 0)

/* ---------- Character profiles ---------- */

export interface ProfileSection {
  label: string
  text: string
}

export type WorldProfileId = 'cain' | 'abel' | 'noah' | 'enoch'

export interface CharacterProfile {
  id: WorldProfileId
  name: string
  line: string
  reference: string
  quote: string
  quoteRef: string
  sections: ProfileSection[]
  catechism: CatechismNote[]
}

export const AFTER_EDEN_PROFILES: Record<WorldProfileId, CharacterProfile> = {
  cain: {
    id: 'cain',
    name: 'Cain',
    line: 'A tiller of the ground',
    reference: 'Genesis 4:1–24',
    quote: 'And Cain was exceedingly angry, and his countenance fell.',
    quoteRef: 'Genesis 4:5',
    sections: [
      {
        label: 'The firstborn',
        text: 'Cain is the first child born into the world after Eden, and his name is spoken with hope. He works the soil, the same ground from which his father was taken. Scripture says nothing about his appearance or his age.',
      },
      {
        label: 'The offering',
        text: 'He brings the fruit of the ground. The text does not say the gift was bad. It says that God had no respect to it, and that Cain was angry. What the narrative shows is a heart that cannot bear being second.',
      },
      {
        label: 'The warning',
        text: 'Before the murder, God speaks to him with a question and a promise: sin is at the door, and he can master it. Cain is treated as a free man, responsible for what he is about to do.',
      },
      {
        label: 'The mark',
        text: 'After the murder, Cain is exiled from the ground and from God’s face. He fears being killed, and God sets a mark on him to protect him. The first murderer is not abandoned. Justice and mercy meet in the same sentence.',
      },
      {
        label: 'Family and relationships',
        text: 'Son of Adam and Eve, and the first child named in the world after Eden (Genesis 4:1). Brother of Abel, whom he kills (4:8). Father of Henoch, and the founder of the first city, which he names after his son (4:17). His line is given in Genesis 4:17–24.',
      },
    ],
    catechism: [
      { ref: 'CCC 2259', summary: 'Scripture shows anger and envy at work in Cain, and God declares the wickedness of the murder.' },
      { ref: 'CCC 2260', summary: 'God requires a reckoning for human blood, because man is made in his image.' },
      { ref: 'CCC 1869', summary: 'Personal sin has social consequences that reach beyond the sinner.' },
    ],
  },
  abel: {
    id: 'abel',
    name: 'Abel',
    line: 'A keeper of sheep',
    reference: 'Genesis 4:2–11',
    quote: 'And the Lord had respect to Abel, and to his offerings.',
    quoteRef: 'Genesis 4:4',
    sections: [
      {
        label: 'The keeper',
        text: 'Abel keeps sheep. In a world that has learned to farm, he is the one who follows the flock. Scripture gives him no words at all: he is known by his offering, his death, and God’s regard for him.',
      },
      {
        label: 'The offering',
        text: 'He brings the firstlings of his flock and their fat. The text does not explain why the offering was accepted. It records the fact, and lets Cain’s reaction reveal what was wrong in the other offering.',
      },
      {
        label: 'The first death',
        text: 'Abel is the first human being to die, and he dies at his brother’s hand. His blood is said to cry out from the ground. In the Church’s prayer he is “Abel the just,” named among the saints of the old covenant.',
      },
      {
        label: 'A figure of Christ',
        text: 'The New Testament reads Abel’s blood as a figure of the blood of Christ, which speaks more powerfully than the blood of Abel. The innocent one killed by his brother points forward to the innocent one killed by his own.',
      },
      {
        label: 'Family and relationships',
        text: 'Son of Adam and Eve, and younger brother of Cain (Genesis 4:1–2). He speaks no words in Genesis. After his death, God asks Cain where he is, and says that his blood cries out from the ground (4:9–10). Noah is later described as walking in the way of the just, and Abel is named among the righteous in the letter to the Hebrews (Hebrews 11:4).',
      },
    ],
    catechism: [
      { ref: 'CCC 58', summary: 'The Bible venerates Abel the just among the holy figures who lived before Christ.' },
      { ref: 'CCC 2259', summary: 'God hears the cry of Abel’s blood and declares the murder evil.' },
    ],
  },
  noah: {
    id: 'noah',
    name: 'Noah',
    line: 'A just man who walked with God',
    reference: 'Genesis 6:9–9:17',
    quote: 'Noe was a just and perfect man in his generations, he walked with God.',
    quoteRef: 'Genesis 6:9',
    sections: [
      {
        label: 'A just man',
        text: 'Noah is introduced in a corrupt world as just and blameless, and as a man who walks with God. The text does not call him sinless. It shows a life turned in the right direction, in a generation that had turned away.',
      },
      {
        label: 'The family',
        text: 'Noah’s wife, his sons Sem, Cham and Japheth, and their wives enter the ark with him. Genesis 6:10 and 7:7 name the household; the text gives no ages for the sons at the time of the flood.',
      },
      {
        label: 'The work',
        text: 'He is given the dimensions of the ark, the materials, the window and the door, and he does all that God commands him. The narrative gives him no speeches during the building. His obedience is the speech.',
      },
      {
        label: 'The covenant',
        text: 'After the flood, Noah builds an altar, and God establishes a covenant with him and with every living creature. The rainbow is its sign. The Catechism reads this covenant as the first stage of the rescue of scattered humanity.',
      },
      {
        label: 'Family and relationships',
        text: 'Son of Lamech, and the father of Sem, Cham and Japheth (Genesis 5:32). His wife and his sons’ wives enter the ark with him (7:7). The text does not name his wife, and gives no ages for the sons at the time of the flood.',
      },
    ],
    catechism: [
      { ref: 'CCC 56', summary: 'The covenant with Noah expresses God’s plan to save humanity part by part after the fall.' },
      { ref: 'CCC 58', summary: 'The covenant with Noah remains in force until the Gospel is proclaimed to all nations.' },
      { ref: 'CCC 1219', summary: 'The ark is a figure of the Church, and the flood a figure of baptism.' },
      { ref: 'CCC 2569', summary: 'Noah’s sacrifice after the flood belongs to the story of worship that leads to Christ.' },
    ],
  },
  enoch: {
    id: 'enoch',
    name: 'Enoch',
    line: 'He walked with God',
    reference: 'Genesis 5:21–24',
    quote: 'And he walked with God, and was seen no more: because God took him.',
    quoteRef: 'Genesis 5:24',
    sections: [
      {
        label: 'In the line of Seth',
        text: 'Henoch, in the Douay spelling, is the son of Jared and the father of Mathusala. Genesis gives his age at the birth of his son and the length of his life, in the same pattern as the others.',
      },
      {
        label: 'Three hundred years',
        text: 'After the birth of Mathusala he lives three hundred years and begets sons and daughters. He is not a solitary figure. He is a father in a family line, in the middle of an ordinary life.',
      },
      {
        label: 'Taken by God',
        text: 'The list of deaths is broken at his name. He walks with God and is seen no more, because God took him. Scripture says nothing more about how this happened, and this project adds nothing.',
      },
      {
        label: 'A sign of hope',
        text: 'In a genealogy where every entry ends in death, Enoch is a sign that communion with God is stronger than death. The Church reads him as a figure of the hope fulfilled in Christ.',
      },
      {
        label: 'Family and relationships',
        text: 'Son of Jared, and the father of Mathusala (Genesis 5:21). Genesis gives him sons and daughters besides (5:22). The line continues through Mathusala to Lamech and Noah.',
      },
    ],
    catechism: [
      { ref: 'CCC 58', summary: 'Scripture honours the holy figures who lived before Christ, among them the upright of the old covenant.' },
      { ref: 'CCC 1026', summary: 'The hope of the saints is to be with Christ; Enoch’s being taken points toward that hope.' },
    ],
  },
}

/* ---------- Discoveries ---------- */

export interface WorldDiscovery {
  id: string
  title: string
  reference: string
  body: string
  /** The verse itself, where the discovery turns on a specific line. */
  verse?: string
  catechism?: string
}

export const AFTER_EDEN_DISCOVERIES: WorldDiscovery[] = [
  {
    id: 'cain',
    title: 'Cain',
    reference: 'Genesis 4:1–2',
    body: 'The firstborn outside the garden, a tiller of the ground. His name is spoken by his mother with hope. Scripture gives no description of his face or his age.',
    catechism: 'CCC 2259',
  },
  {
    id: 'abel',
    title: 'Abel',
    reference: 'Genesis 4:2–4',
    body: 'A keeper of sheep, who brings the firstlings of his flock. He speaks no words in Genesis. He is known by his offering and by God’s regard for him.',
    catechism: 'CCC 58',
  },
  {
    id: 'altar-cain',
    title: 'The offering of the ground',
    reference: 'Genesis 4:3',
    body: 'Cain offers the fruit of the earth. The text does not say the gift was worthless; it says God had no respect to it. The narrative turns on the giver, not the produce.',
    verse: 'And it came to pass after many days, that Cain offered, of the fruits of the earth, gifts to the Lord.',
  },
  {
    id: 'altar-abel',
    title: 'The firstlings of the flock',
    reference: 'Genesis 4:4',
    body: 'Abel offers the firstlings and their fat. The first and the best are given to God, not the leftovers. The text does not describe the altar’s shape.',
    verse: 'Abel also offered of the firstlings of his flock, and of their fat: and the Lord had respect to Abel, and to his offerings.',
  },
  {
    id: 'field',
    title: 'The field',
    reference: 'Genesis 4:8',
    body: 'The field is where bread was meant to grow. Scripture records the murder in one sentence and gives no detail of the act. The silence is part of the reverence owed to the text.',
    catechism: 'CCC 2259',
  },
  {
    id: 'mark',
    title: 'The mark of Cain',
    reference: 'Genesis 4:15',
    body: 'The mark is a protection, not a punishment added on top of exile. God sets it so that no one who finds Cain may kill him. Even the guilty man’s life remains in God’s hands.',
    catechism: 'CCC 2260',
  },
  {
    id: 'settlement',
    title: 'The first settlement',
    reference: 'Genesis 4:17',
    body: 'Cain builds a city and names it after his son. Human culture begins outside Eden, marked by both skill and violence. The text does not describe the buildings.',
  },
  {
    id: 'generations',
    title: 'The generations',
    reference: 'Genesis 5',
    body: 'The list repeats the same pattern: he lived, he begot, he died. The lifespans are given in the text as they stand. They are not a modern chronology, and the Church does not ask us to read them as one.',
    catechism: 'CCC 401',
  },
  {
    id: 'enoch',
    title: 'Enoch',
    reference: 'Genesis 5:24',
    body: 'He walked with God and was seen no more, because God took him. In a chapter of deaths, his entry has no death. Scripture says nothing more about how it happened.',
  },
  {
    id: 'ark',
    title: 'The ark',
    reference: 'Genesis 6:14–16',
    body: 'Planks, little rooms, pitch inside and out, a window, a side door, three levels. The proportions are given; the plan is not. The ark is a shelter for life, not a weapon.',
    catechism: 'CCC 1219',
  },
  {
    id: 'animals',
    title: 'The animals',
    reference: 'Genesis 6:19–20 · 7:2–3',
    body: 'Two of every kind, and seven pairs of the clean beasts. They come because God brings them. The text repeats the pairs like a drumbeat: life is carried through the water.',
    catechism: 'CCC 2415',
  },
  {
    id: 'rainbow',
    title: 'The bow in the clouds',
    reference: 'Genesis 9:13–16',
    body: 'The sign is for God’s remembering, not for our reassurance only. The covenant is made with Noah, his descendants, and every living creature. It is called everlasting.',
    catechism: 'CCC 56–58',
  },
  {
    id: 'tower',
    title: 'The tower',
    reference: 'Genesis 11:4',
    body: 'Brick instead of stone, slime instead of mortar. The tower is a monument to a name, built by people afraid of being scattered. Its exact form and site are not established.',
    catechism: 'CCC 57',
  },
  {
    id: 'city',
    title: 'The city of Sennaar',
    reference: 'Genesis 11:2',
    body: 'The plain of Sennaar is the biblical name for the land of Babylon. The text gives a region and a direction, not a precise location for the tower.',
    catechism: 'CCC 401',
  },
]

export const WORLD_DISCOVERY_BY_ID: Record<string, WorldDiscovery> = Object.fromEntries(
  AFTER_EDEN_DISCOVERIES.map((item) => [item.id, item]),
)

/* ---------- The genealogy of Genesis 5 ---------- */

export interface GenealogyNode {
  id: string
  name: string
  /** Douay spelling, as printed in the translation. */
  douay: string
  father: string | null
  reference: string
  /** Age at the birth of the named son, where Genesis gives it. */
  ageAtSon?: number
  /** Total years given in Genesis 5. */
  lifespan?: number
  note: string
  emphasis?: boolean
}

export const GENEALOGY: GenealogyNode[] = [
  { id: 'adam', name: 'Adam', douay: 'Adam', father: null, reference: 'Genesis 5:1–5', ageAtSon: 130, lifespan: 930, note: 'The first man, made in the likeness of God. Genesis 5 begins the line with him and ends his entry with death.' },
  { id: 'seth', name: 'Seth', douay: 'Seth', father: 'adam', reference: 'Genesis 5:3, 8', ageAtSon: 105, lifespan: 912, note: 'Born to Adam “to his own image and likeness.” The line of hope continues through him after the death of Abel.' },
  { id: 'enos', name: 'Enos', douay: 'Enos', father: 'seth', reference: 'Genesis 5:6–11', ageAtSon: 90, lifespan: 905, note: 'In his days, the text says, men began to call upon the name of the Lord (Genesis 4:26).' },
  { id: 'cainan', name: 'Cainan', douay: 'Cainan', father: 'enos', reference: 'Genesis 5:12–14', ageAtSon: 70, lifespan: 910, note: 'The list continues without comment, in the same measured pattern.' },
  { id: 'malaleel', name: 'Mahalalel', douay: 'Malaleel', father: 'cainan', reference: 'Genesis 5:15–17', ageAtSon: 65, lifespan: 895, note: 'The names carry the memory of praise: Mahalalel means “praise of God.”' },
  { id: 'jared', name: 'Jared', douay: 'Jared', father: 'malaleel', reference: 'Genesis 5:18–20', ageAtSon: 162, lifespan: 962, note: 'The father of Enoch. Genesis gives him the second-longest life in the list.' },
  { id: 'enoch', name: 'Enoch', douay: 'Henoch', father: 'jared', reference: 'Genesis 5:21–24', ageAtSon: 65, lifespan: 365, note: 'He walked with God and was seen no more, because God took him. His entry has no death.', emphasis: true },
  { id: 'methuselah', name: 'Methuselah', douay: 'Mathusala', father: 'enoch', reference: 'Genesis 5:25–27', ageAtSon: 187, lifespan: 969, note: 'The longest life in the list. Scripture gives the number and no explanation.' },
  { id: 'lamech', name: 'Lamech', douay: 'Lamech', father: 'methuselah', reference: 'Genesis 5:28–31', ageAtSon: 182, lifespan: 777, note: 'The father of Noah. His name is not the same Lamech as the descendant of Cain in Genesis 4.' },
  { id: 'noah', name: 'Noah', douay: 'Noe', father: 'lamech', reference: 'Genesis 5:29, 32', ageAtSon: 500, lifespan: 950, note: 'Named with a hope of comfort from the cursed ground. He becomes the man of the flood and the covenant.', emphasis: true },
  { id: 'shem', name: 'Shem', douay: 'Sem', father: 'noah', reference: 'Genesis 5:32 · 6:10', note: 'One of the three sons of Noah. Genesis 5:32 gives Noah’s age when they were born, not their individual ages.' },
  { id: 'ham', name: 'Ham', douay: 'Cham', father: 'noah', reference: 'Genesis 5:32 · 6:10', note: 'One of the three sons of Noah. The text names him without further detail at this point.' },
  { id: 'japheth', name: 'Japheth', douay: 'Japheth', father: 'noah', reference: 'Genesis 5:32 · 6:10', note: 'The third son of Noah. Genesis does not give a birth order for the three brothers.' },
]

export const GENEALOGY_BY_ID: Record<string, GenealogyNode> = Object.fromEntries(
  GENEALOGY.map((node) => [node.id, node]),
)

/* ---------- The world map ---------- */

export interface MapPoint {
  /** Normalised position on the map, 0–100. Not a geographic coordinate. */
  x: number
  y: number
}

export type MapConfidence = 'textual' | 'traditional' | 'uncertain'

export interface BiblicalLocation {
  id: string
  name: string
  /** The name as the Douay–Rheims text gives it, where it differs. */
  biblicalName?: string
  kind: 'garden' | 'region' | 'city' | 'mountain' | 'water' | 'site'
  region: string
  description: string
  confidence: MapConfidence
  confidenceNote: string
  point: MapPoint
  scripture: string[]
  stories: Array<{ chapter: number; label: string }>
  characters: string[]
}

/**
 * The map is a schematic of the world of Genesis 4–11, not a survey.
 * Positions are composed for legibility. No precision is claimed.
 */
export const BIBLICAL_LOCATIONS: BiblicalLocation[] = [
  {
    id: 'eden',
    name: 'Eden',
    biblicalName: 'Paradise of pleasure',
    kind: 'garden',
    region: 'The east',
    description: 'The garden planted by God, and the place from which humanity is sent out. Genesis describes its rivers but gives no location that can be found on a map.',
    confidence: 'uncertain',
    confidenceNote: 'No agreed location. Genesis 2:10–14 names rivers but their common source is not identified.',
    point: { x: 63, y: 58 },
    scripture: ['Genesis 2:8', 'Genesis 3:23–24', 'Genesis 4:16'],
    stories: [{ chapter: 0, label: 'The world after Eden' }],
    characters: ['Adam', 'Eve', 'Cain'],
  },
  {
    id: 'east-of-eden',
    name: 'The land east of Eden',
    biblicalName: 'At the east side of Eden',
    kind: 'region',
    region: 'East of the garden',
    description: 'Where Cain settles after his exile. The text gives a direction from Eden, not a boundary or a set of coordinates.',
    confidence: 'textual',
    confidenceNote: 'Given as “the east side of Eden” (Genesis 4:16). The exact region is not identified.',
    point: { x: 74, y: 62 },
    scripture: ['Genesis 4:16'],
    stories: [{ chapter: 5, label: 'The consequences' }],
    characters: ['Cain'],
  },
  {
    id: 'nod',
    name: 'The land of Nod',
    biblicalName: 'Nod',
    kind: 'region',
    region: 'East of Eden',
    description: 'The name means “wandering.” Genesis says Cain dwelt there, east of Eden. It is a name for a condition as much as for a place.',
    confidence: 'textual',
    confidenceNote: 'Named only in Genesis 4:16. No site has been identified.',
    point: { x: 82, y: 55 },
    scripture: ['Genesis 4:16–17'],
    stories: [{ chapter: 5, label: 'The consequences' }],
    characters: ['Cain'],
  },
  {
    id: 'sennaar',
    name: 'Sennaar',
    biblicalName: 'Sennaar',
    kind: 'region',
    region: 'Mesopotamia',
    description: 'The plain where humanity settles and builds the city and the tower. The biblical name is associated with the land of Babylon.',
    confidence: 'textual',
    confidenceNote: 'A region, not a site. The location of the tower is not established.',
    point: { x: 60, y: 40 },
    scripture: ['Genesis 11:2'],
    stories: [{ chapter: 16, label: 'The land of Sennaar' }, { chapter: 19, label: 'Scattered abroad' }],
    characters: ['The builders'],
  },
  {
    id: 'babel',
    name: 'Babel',
    biblicalName: 'Babel',
    kind: 'city',
    region: 'Sennaar',
    description: 'The city left unfinished when the languages were confounded. The name is associated with Babylon in the later Scriptures.',
    confidence: 'uncertain',
    confidenceNote: 'The text gives no coordinates. The tower’s appearance and site are not archaeologically established.',
    point: { x: 55, y: 44 },
    scripture: ['Genesis 11:4–9'],
    stories: [{ chapter: 17, label: 'A name for ourselves' }, { chapter: 18, label: 'The confusion of tongues' }],
    characters: ['The builders'],
  },
  {
    id: 'ararat',
    name: 'The mountains of Ararat',
    biblicalName: 'Ararat',
    kind: 'mountain',
    region: 'The north',
    description: 'Where the ark comes to rest as the waters recede. The text names a mountainous region, not a single peak.',
    confidence: 'traditional',
    confidenceNote: 'A region in eastern Anatolia is traditionally associated with the ark. The precise landing place is not identified.',
    point: { x: 44, y: 22 },
    scripture: ['Genesis 8:4'],
    stories: [{ chapter: 14, label: 'The waters recede' }],
    characters: ['Noah'],
  },
  {
    id: 'tigris',
    name: 'The Tigris',
    biblicalName: 'Tigris',
    kind: 'water',
    region: 'Mesopotamia',
    description: 'One of the four rivers of Genesis 2, and a river of the land where the later stories unfold.',
    confidence: 'textual',
    confidenceNote: 'A real river named in Genesis 2:14. Its course has changed since antiquity.',
    point: { x: 58, y: 36 },
    scripture: ['Genesis 2:14'],
    stories: [],
    characters: [],
  },
  {
    id: 'euphrates',
    name: 'The Euphrates',
    biblicalName: 'Euphrates',
    kind: 'water',
    region: 'Mesopotamia',
    description: 'The fourth river of Genesis 2, and the great river of Mesopotamia. It marks the land of the stories that follow.',
    confidence: 'textual',
    confidenceNote: 'Named in Genesis 2:14. The ancient course differs from the modern one.',
    point: { x: 50, y: 38 },
    scripture: ['Genesis 2:14'],
    stories: [],
    characters: [],
  },
  {
    id: 'plains',
    name: 'The plains of the first family',
    biblicalName: 'The field',
    kind: 'site',
    region: 'Outside Eden',
    description: 'The cultivated ground, the grazing land and the field of Genesis 4. Scripture gives no place name for the family’s settlement.',
    confidence: 'uncertain',
    confidenceNote: 'A narrative setting, not an identified site.',
    point: { x: 69, y: 51 },
    scripture: ['Genesis 4:2–8'],
    stories: [{ chapter: 1, label: 'Two brothers' }, { chapter: 4, label: 'The field' }],
    characters: ['Cain', 'Abel'],
  },
]

export const LOCATION_BY_ID: Record<string, BiblicalLocation> = Object.fromEntries(
  BIBLICAL_LOCATIONS.map((item) => [item.id, item]),
)

/** The four movements of Genesis 4–11, for the reader and the timeline. */
export const AFTER_EDEN_TIMELINE = AFTER_EDEN_CHAPTERS.map((chapter) => ({
  index: chapter.index,
  numeral: chapter.numeral,
  title: chapter.title,
  reference: chapter.verseRef,
  act: chapter.act,
}))

export const ACT_BY_WORLD: Record<WorldKey, number> = {
  cain: 0,
  lineage: 1,
  noah: 2,
  babel: 3,
}
