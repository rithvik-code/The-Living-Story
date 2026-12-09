/**
 * The Garden of Eden — Genesis 2–3.
 *
 * Scripture: Douay–Rheims (Challoner), public domain.
 * Commentary: written for this project and kept separate from the sacred text.
 * Catechism references are summaries in our own words, not verbatim quotations.
 */

import type { Verse, CatechismNote, Palettes } from './creation'

export interface EdenChapter {
  index: number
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
}

export const EDEN_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain. Commentary, profiles and visual notes belong to this project.'

export const EDEN_CHAPTERS: EdenChapter[] = [
  {
    index: 0,
    numeral: 'I',
    eyebrow: 'Genesis 2 · The garden',
    title: 'THE GARDEN',
    subtitle: 'A place of life. A place of communion.',
    verseRef: 'Genesis 2:8',
    quote: 'And the Lord God had planted a paradise of pleasure from the beginning: wherein he placed man whom he had formed.',
    quoteRef: 'Genesis 2:8',
    verses: [
      { ref: 'Genesis 2:8', text: 'And the Lord God had planted a paradise of pleasure from the beginning: wherein he placed man whom he had formed.' },
      { ref: 'Genesis 2:9', text: 'And the Lord God brought forth of the ground all manner of trees, fair to behold, and pleasant to eat of: the tree of life also in the midst of paradise: and the tree of knowledge of good and evil.' },
    ],
    commentary: [
      'The garden is not a place that humanity found. It is planted, prepared and given. Before Adam works in it, God has already made it a home.',
      'Everything in the garden is described as pleasant to the eye and good for food. This is creation at its most generous: beauty and nourishment together, with no scarcity in sight.',
    ],
    interpretation:
      'The landscape you enter is an artistic setting for the garden of Genesis 2. Its rivers, trees and animals are images for the eye. Genesis does not describe a location that can be found on a map.',
    catechism: [
      { ref: 'CCC 374', summary: 'The first man was not made for death. He lived in friendship with God, in harmony with himself and with creation.' },
      { ref: 'CCC 375', summary: 'The garden is a figure of the communion God gives. The Church reads Eden as the sign of a life ordered toward God.' },
    ],
    palette: { skyTop: '#4d6a4a', skyBottom: '#f4d9a1', fog: '#c8c79a', ground: '#4d6234', groundFar: '#77824d', accent: '#ffe9b8' },
    align: 'center',
  },
  {
    index: 1,
    numeral: 'II',
    eyebrow: 'The garden planted',
    title: 'FOUR RIVERS',
    verseRef: 'Genesis 2:10–14',
    quote: 'And a river went out of the place of pleasure to water paradise, which from thence is divided into four heads.',
    quoteRef: 'Genesis 2:10',
    verses: [
      { ref: 'Genesis 2:10', text: 'And a river went out of the place of pleasure to water paradise, which from thence is divided into four heads.' },
      { ref: 'Genesis 2:11', text: 'The name of the one is Phison: that is it which compasseth all the land of Hevilath, where gold groweth;' },
      { ref: 'Genesis 2:13', text: 'And the name of the second river is Gehon: that is it which compasseth all the land of Ethiopia.' },
      { ref: 'Genesis 2:14', text: 'And the name of the third river is Tigris: that is it which passeth by the Assyrians. And the fourth river is Euphrates.' },
    ],
    commentary: [
      'One river waters the garden; from there it divides into four. The text names real rivers — the Tigris and the Euphrates among them — yet their common source is not a place anyone has located. The garden is given as a beginning, not a coordinate.',
      'Water is the first thing the garden is said to give. Life in Eden is not earned by effort; it arrives as a gift that flows outward from God’s own planting.',
    ],
    interpretation:
      'The river in this scene is one channel, with small branches suggesting the four heads. The course is composed for the camera. It is not a reconstruction of ancient geography.',
    catechism: [
      { ref: 'CCC 299', summary: 'Creation is ordered by wisdom, and it moves toward a completion that God gives.' },
      { ref: 'CCC 1218', summary: 'Water is a sign of life and of cleansing. The Church reads the rivers of Eden as a figure of the living water given in Christ.' },
    ],
    palette: { skyTop: '#3f6350', skyBottom: '#efd9a8', fog: '#c2cfa6', ground: '#425b33', groundFar: '#6e8350', accent: '#cdeee0' },
    align: 'left',
    hint: 'The water is the heart of the garden',
  },
  {
    index: 2,
    numeral: 'III',
    eyebrow: 'The first man',
    title: 'DUST AND BREATH',
    verseRef: 'Genesis 2:7–17',
    quote: 'And the Lord God formed man of the slime of the earth: and breathed into his face the breath of life, and man became a living soul.',
    quoteRef: 'Genesis 2:7',
    verses: [
      { ref: 'Genesis 2:7', text: 'And the Lord God formed man of the slime of the earth: and breathed into his face the breath of life, and man became a living soul.' },
      { ref: 'Genesis 2:15', text: 'And the Lord God took the man, and put him into the paradise of pleasure, to dress it, and to keep it.' },
      { ref: 'Genesis 2:16', text: 'And he commanded him, saying: Of every tree of paradise thou shalt eat:' },
      { ref: 'Genesis 2:17', text: 'But of the tree of knowledge of good and evil, thou shalt not eat. For in what day soever thou shalt eat of it, thou shalt die the death.' },
    ],
    commentary: [
      'The human being is dust and breath at once. The same wordplay joins the man (adam) to the ground (adamah). He is taken from the earth, and he is raised by a gift that the earth cannot give.',
      'His work in the garden is to dress it and to keep it. Dominion in Genesis is the work of a gardener: care, not conquest. The one command given to him is a boundary that protects his freedom, not a trap.',
    ],
    interpretation:
      'Adam is shown as a symbolic figure, without a fixed face or historical costume. God is never shown. The scene honours the text without claiming to know how the first man looked.',
    catechism: [
      { ref: 'CCC 355', summary: 'The human person has a unique place in creation: made in the image of God, able to know and love him.' },
      { ref: 'CCC 362', summary: 'The human person is a unity of body and soul. The body shares in the dignity of the image of God.' },
      { ref: 'CCC 373', summary: 'Humanity is placed in creation as steward, responsible before God for what has been entrusted.' },
    ],
    palette: { skyTop: '#4f6a4c', skyBottom: '#f6dcae', fog: '#cfc9a0', ground: '#4b5f33', groundFar: '#7a8450', accent: '#ffe4b5' },
    align: 'right',
    hint: 'Touch the figures to meet them',
  },
  {
    index: 3,
    numeral: 'IV',
    eyebrow: 'The first woman',
    title: 'BONE OF MY BONES',
    verseRef: 'Genesis 2:18–25',
    quote: 'And Adam said: This now is bone of my bones, and flesh of my flesh; she shall be called woman, because she was taken out of man.',
    quoteRef: 'Genesis 2:23',
    verses: [
      { ref: 'Genesis 2:18', text: 'And the Lord God said: It is not good for man to be alone: let us make him a help like unto himself.' },
      { ref: 'Genesis 2:21', text: 'Then the Lord God cast a deep sleep upon Adam: and when he was fast asleep, he took one of his ribs, and filled up flesh for it.' },
      { ref: 'Genesis 2:22', text: 'And the Lord God built the rib which he took from Adam into a woman: and brought her to Adam.' },
      { ref: 'Genesis 2:24', text: 'Wherefore a man shall leave father and mother, and shall cleave to his wife: and they shall be two in one flesh.' },
      { ref: 'Genesis 2:25', text: 'And they were both naked: to wit, Adam and his wife: and were not ashamed.' },
    ],
    commentary: [
      'The woman is not an afterthought and not a possession. She is built from the man’s side, brought to him by God, and greeted with the first poem in Scripture. The “help like unto himself” is a partner who corresponds to him, not a servant.',
      'The Church reads this passage as the foundation of the equal personal dignity of man and woman. Their difference is real, and it is ordered toward communion. “Two in one flesh” is a covenant of persons, not a merging of identities.',
    ],
    interpretation:
      'Eve is shown with the same dignity and the same symbolic restraint as Adam: a figure, not a portrait. The scene is a meditation on communion, not a reconstruction of an event.',
    catechism: [
      { ref: 'CCC 369', summary: 'Man and woman are both created in the image of God, with one and the same dignity. Their difference is ordered to communion.' },
      { ref: 'CCC 371', summary: 'God created man and woman together, and gave them a share in his own creative work through the union of their persons.' },
      { ref: 'CCC 372', summary: 'The first human beings lived in original holiness and justice: friendship with God, harmony with creation, and no shame.' },
    ],
    palette: { skyTop: '#5a6a58', skyBottom: '#f7dcc0', fog: '#d8c6a8', ground: '#4f5f36', groundFar: '#7f8452', accent: '#ffd9c2' },
    align: 'left',
    hint: 'Touch Eve to open her profile',
  },
  {
    index: 4,
    numeral: 'V',
    eyebrow: 'Two trees in the midst',
    title: 'LIFE AND KNOWLEDGE',
    verseRef: 'Genesis 2:9, 16–17',
    quote: 'The tree of life also in the midst of paradise: and the tree of knowledge of good and evil.',
    quoteRef: 'Genesis 2:9',
    verses: [
      { ref: 'Genesis 2:9', text: 'The tree of life also in the midst of paradise: and the tree of knowledge of good and evil.' },
      { ref: 'Genesis 2:16', text: 'And he commanded him, saying: Of every tree of paradise thou shalt eat:' },
      { ref: 'Genesis 2:17', text: 'But of the tree of knowledge of good and evil, thou shalt not eat. For in what day soever thou shalt eat of it, thou shalt die the death.' },
    ],
    commentary: [
      'The tree of life stands in the middle of the garden as a gift. Its fruit is not magic; it is a sign that life comes from God and is received from his hand.',
      'The second tree is not an evil tree. It is good, like everything God made. What it marks is a boundary: the creature is not the Creator, and freedom is real only where a choice is possible. The command protects that freedom before it is ever tested.',
    ],
    interpretation:
      'The two trees are deliberately different in character: one open, luminous and heavy with fruit; the other tall, quiet and restrained. Neither is shown as monstrous. The difference is in the invitation each one offers.',
    catechism: [
      { ref: 'CCC 396', summary: 'The tree of knowledge marks the limit of the creature. Obedience to God is the way of freedom and life.' },
      { ref: 'CCC 397', summary: 'The first human beings were given original holiness and justice, and the freedom to choose God or to turn from him.' },
      { ref: 'CCC 398', summary: 'Man could not live in friendship with God without freely choosing to love him. The command was given as a test of that freedom.' },
    ],
    palette: { skyTop: '#586a4a', skyBottom: '#f3d79c', fog: '#cdc79c', ground: '#4d5f33', groundFar: '#7d8450', accent: '#ffedc4' },
    align: 'center',
    hint: 'Touch either tree to open its meaning',
  },
  {
    index: 5,
    numeral: 'VI',
    eyebrow: 'The serpent',
    title: 'HATH GOD SAID?',
    verseRef: 'Genesis 3:1–5',
    quote: 'Now the serpent was more subtle than any of the beasts of the earth which the Lord God had made.',
    quoteRef: 'Genesis 3:1',
    verses: [
      { ref: 'Genesis 3:1', text: 'Now the serpent was more subtle than any of the beasts of the earth which the Lord God had made.' },
      { ref: 'Genesis 3:5', text: 'For God doth know that in what day soever you shall eat thereof, your eyes shall be opened: and you shall be as Gods, knowing good and evil.' },
    ],
    dialogue: [
      { ref: 'Genesis 3:1', text: 'Why hath God commanded you, that you should not eat of every tree of paradise?' },
      { ref: 'Genesis 3:2–3', text: 'Of the fruit of the trees that are in paradise we do eat: but of the fruit of the tree which is in the midst of paradise, God hath commanded us that we should not eat; and that we should not touch it, lest perhaps we die.' },
      { ref: 'Genesis 3:4–5', text: 'No, you shall not die the death. For God doth know that in what day soever you shall eat thereof, your eyes shall be opened: and you shall be as Gods, knowing good and evil.' },
    ],
    commentary: [
      'The serpent does not begin with a denial. It begins with a question that inflates the command: “every tree?” Eve answers with the truth, and then adds a word of her own — “neither shall you touch it.” Small distortions are already at work on both sides of the conversation.',
      'The temptation is not mainly about fruit. It is about trust. The serpent invites the woman to believe that God is withholding something good, and that obedience is a limit to be escaped rather than a gift to be kept.',
    ],
    interpretation:
      'The serpent is shown as a creature coiled at the tree: present, quiet and unsettling, never grotesque. The change in light and sound carries the tension. The words spoken are only those of Genesis 3.',
    catechism: [
      { ref: 'CCC 394', summary: 'The serpent is a real tempter, identified in Scripture with Satan, the father of lies, who draws the first human beings into distrust of God.' },
      { ref: 'CCC 399', summary: 'The first sin was a refusal of trust in the Creator: a desire to be like God, deciding good and evil without him.' },
      { ref: 'CCC 400', summary: 'The harmony of the first creation is broken. Shame, fear and blame enter human relationships.' },
    ],
    palette: { skyTop: '#2f3a3a', skyBottom: '#c9b98a', fog: '#a9a383', ground: '#3e4a2f', groundFar: '#5f6542', accent: '#d9d2a5' },
    align: 'right',
    hint: 'The light changes before the words',
  },
  {
    index: 6,
    numeral: 'VII',
    eyebrow: 'The fall',
    title: 'WHERE ART THOU?',
    verseRef: 'Genesis 3:6–13',
    quote: 'And the Lord God called Adam, and said to him: Where art thou?',
    quoteRef: 'Genesis 3:9',
    verses: [
      { ref: 'Genesis 3:6', text: 'And the woman saw that the tree was good to eat, and fair to the eyes, and delightful to behold: and she took of the fruit thereof, and did eat, and gave to her husband who did eat.' },
      { ref: 'Genesis 3:7', text: 'And the eyes of them both were opened: and when they perceived themselves to be naked, they sewed together fig leaves, and made themselves aprons.' },
      { ref: 'Genesis 3:8', text: 'And when they heard the voice of the Lord God walking in paradise at the afternoon air, Adam and his wife hid themselves from the face of the Lord God, amidst the trees of paradise.' },
      { ref: 'Genesis 3:10', text: 'And he said: I heard thy voice in paradise; and I was afraid, because I was naked, and I hid myself.' },
      { ref: 'Genesis 3:12', text: 'And Adam said: The woman, whom thou gavest me to be my companion, gave me of the tree, and I did eat.' },
      { ref: 'Genesis 3:13', text: 'And the Lord God said to the woman: Why hast thou done this? And she answered: The serpent deceived me, and I did eat.' },
    ],
    commentary: [
      'The first effect of the sin is not a punishment from outside. It is a rupture inside the person: shame, fear, hiding. The man who was given a garden now hides among its trees.',
      'The questions God asks are not for information. “Where art thou?” and “Who told thee that thou wast naked?” invite the human being to speak the truth. Instead, the blame moves: to the woman, to the serpent, and finally to the gift itself.',
      'Original sin is the condition that follows this first act: a privation of original holiness and justice, inherited by humanity. It is not simply a copy of Adam’s personal deed, and it does not destroy human nature. It wounds it.',
    ],
    interpretation:
      'God is not depicted. The confrontation is carried by light, distance and the figures’ posture. The garden does not become evil; it becomes a place where they can no longer stand as they did.',
    catechism: [
      { ref: 'CCC 402', summary: 'Original sin is the condition of privation of original holiness and justice into which every person is born.' },
      { ref: 'CCC 403', summary: 'Original sin is transmitted by human generation and is present in every person from birth, though its effects differ from personal sin.' },
      { ref: 'CCC 405', summary: 'Original sin does not destroy human freedom or the goodness of creation. It wounds the harmony in which humanity was made.' },
      { ref: 'CCC 400', summary: 'After the fall, the friendship with God is broken. Suffering, death and discord enter the story of humanity.' },
    ],
    palette: { skyTop: '#262b2b', skyBottom: '#8e8567', fog: '#6f6f5c', ground: '#333d2a', groundFar: '#4a4d37', accent: '#b9ae8b' },
    align: 'center',
    hint: 'Follow the voice through the trees',
  },
  {
    index: 7,
    numeral: 'VIII',
    eyebrow: 'Outside the garden',
    title: 'EAST OF EDEN',
    verseRef: 'Genesis 3:14–24',
    quote: 'And the Lord God sent him out of the paradise of pleasure, to till the earth from which he was taken.',
    quoteRef: 'Genesis 3:23',
    verses: [
      { ref: 'Genesis 3:14', text: 'And the Lord God said to the serpent: Because thou hast done this thing, thou art cursed among all cattle, and beasts of the earth: upon thy breast shalt thou go, and earth shalt thou eat all the days of thy life.' },
      { ref: 'Genesis 3:19', text: 'In the sweat of thy face shalt thou eat bread till thou return to the earth, out of which thou wast taken: for dust thou art, and into dust thou shalt return.' },
      { ref: 'Genesis 3:21', text: 'And the Lord God made for Adam and his wife garments of skins, and clothed them.' },
      { ref: 'Genesis 3:23', text: 'And the Lord God sent him out of the paradise of pleasure, to till the earth from which he was taken.' },
      { ref: 'Genesis 3:24', text: 'And he cast out Adam: and placed before the paradise of pleasure Cherubims, and a flaming sword, turning every way, to keep the way of the tree of life.' },
    ],
    commentary: [
      'Even the sentence is not pure destruction. Before the expulsion, God clothes them. The same hands that formed the man from dust make garments for the road.',
      'The cherubim and the flaming sword guard the way to the tree of life. The garden is not destroyed; it is closed. Humanity leaves with a promise it does not yet understand, and with work to do on the earth from which it was taken.',
    ],
    interpretation:
      'The exit is shown as a movement of light and distance: the greenery recedes, the air cools, the gate becomes a glow that cannot be crossed. The cherubim are suggested as light, never as figures.',
    catechism: [
      { ref: 'CCC 400', summary: 'The consequences of the first sin reach every human life: suffering, mortality and a world that resists our labour.' },
      { ref: 'CCC 404', summary: 'The transmission of original sin is a mystery that cannot be fully explained, but it is the condition of every person born into the world.' },
      { ref: 'CCC 1609', summary: 'Sin wounds the communion of man and woman, yet God does not abandon them. The covenant continues.' },
    ],
    palette: { skyTop: '#1d2733', skyBottom: '#6d6b58', fog: '#565a52', ground: '#2f3828', groundFar: '#464a36', accent: '#cbbd94' },
    align: 'center',
  },
  {
    index: 8,
    numeral: 'IX',
    eyebrow: 'The first gospel',
    title: 'THE PROMISE',
    verseRef: 'Genesis 3:15',
    quote: 'I will put enmities between thee and the woman, and thy seed and her seed: she shall crush thy head, and thou shalt lie in wait for her heel.',
    quoteRef: 'Genesis 3:15',
    verses: [
      { ref: 'Genesis 3:15', text: 'I will put enmities between thee and the woman, and thy seed and her seed: she shall crush thy head, and thou shalt lie in wait for her heel.' },
    ],
    commentary: [
      'In the middle of the sentence on the serpent, God speaks a promise. The Church calls this verse the Protoevangelium: the first announcement of the Gospel, spoken before the exile begins.',
      'The woman’s seed will prevail over the serpent. Catholic tradition reads this victory in the light of Christ, born of a woman, who destroys the power of sin by his death and resurrection. The promise is not a detail added later; it is the direction the whole story will take.',
      'Mary is honoured in this reading as the woman whose “yes” opens the way for the Redeemer. Genesis 3:15 is not a portrait of her, but the Church sees in her the fulfilment of the enmity between the woman and the serpent.',
    ],
    interpretation:
      'The scene turns toward a horizon of light. It is not a depiction of the Annunciation or of the Resurrection; it is a visual sign that the story of Eden does not end in the dark.',
    catechism: [
      { ref: 'CCC 410', summary: 'The Protoevangelium announces the victory over the serpent. The Church reads Genesis 3:15 as the first promise of a Redeemer.' },
      { ref: 'CCC 411', summary: 'After the fall, the world is still good, but it is wounded and waits for the freedom of the children of God.' },
      { ref: 'CCC 412', summary: 'Where sin increased, grace abounds all the more. The promise of redemption shapes the whole of salvation history.' },
      { ref: 'CCC 489', summary: 'Mary is “full of grace,” the woman whose obedience reverses the disobedience of Eve and who bears the Redeemer.' },
      { ref: 'CCC 494', summary: 'Mary’s free consent at the Annunciation begins the new creation. Her “yes” is the door through which the Word enters the world.' },
    ],
    palette: { skyTop: '#3a4a56', skyBottom: '#f2d9a4', fog: '#b9a98a', ground: '#3f4a32', groundFar: '#666b48', accent: '#ffeec8' },
    align: 'center',
  },
]

export const EDEN_STORY = EDEN_CHAPTERS.filter((chapter) => chapter.index > 0)

/* ---------- Discoveries in the garden ---------- */

export interface Discovery {
  id: string
  title: string
  reference: string
  body: string
  catechism?: string
}

export const EDEN_DISCOVERIES: Discovery[] = [
  {
    id: 'tree-life',
    title: 'The tree of life',
    reference: 'Genesis 2:9 · 3:22–24',
    body: 'The tree stands in the midst of the garden as a gift, not a reward. Its fruit is a sign that life is received from God. After the fall its way is guarded, because life in communion with God cannot be taken by force.',
    catechism: 'CCC 374 · CCC 375',
  },
  {
    id: 'tree-knowledge',
    title: 'The tree of knowledge',
    reference: 'Genesis 2:16–17',
    body: 'This tree is good, like all that God made. It marks a boundary: the creature is not the Creator. The command protects a real freedom, the freedom to trust and to love. It is not a trap set for humanity.',
    catechism: 'CCC 396 · CCC 397 · CCC 398',
  },
  {
    id: 'river',
    title: 'The river of Eden',
    reference: 'Genesis 2:10–14',
    body: 'One river waters the garden and divides into four. Water is the first thing the garden is said to give. The Church reads this water as a figure of the life that flows from God and is given in Christ.',
  },
  {
    id: 'adam',
    title: 'Adam',
    reference: 'Genesis 2:7, 15',
    body: 'Formed from the dust and raised by the breath of God, Adam is given the garden to dress it and to keep it. His dignity is received, not earned. His work is the care of what has been entrusted to him.',
    catechism: 'CCC 355 · CCC 362 · CCC 373',
  },
  {
    id: 'eve',
    title: 'Eve',
    reference: 'Genesis 2:22–23',
    body: 'Built from the man’s side and brought to him by God, Eve is bone of his bones and flesh of his flesh. She shares the same human nature and the same dignity. The first poem of Scripture is spoken to her.',
    catechism: 'CCC 369 · CCC 371 · CCC 372',
  },
  {
    id: 'animals',
    title: 'The living creatures',
    reference: 'Genesis 2:19–20',
    body: 'The animals are brought to the man to be named. Naming in Scripture is not ownership; it is recognition. Humanity is placed among the creatures as their keeper, not as their tyrant.',
    catechism: 'CCC 344 · CCC 373',
  },
  {
    id: 'flowers',
    title: 'Every tree that is fair',
    reference: 'Genesis 2:9',
    body: 'The garden is described as pleasant to the eyes before it is described as useful. Beauty is part of the goodness of creation, not an ornament added afterward.',
  },
]

export const DISCOVERY_BY_ID: Record<string, Discovery> = Object.fromEntries(
  EDEN_DISCOVERIES.map((item) => [item.id, item]),
)

/* ---------- Character profiles ---------- */

export interface ProfileSection {
  label: string
  text: string
}

export interface CharacterProfile {
  id: 'adam' | 'eve'
  name: string
  line: string
  reference: string
  quote: string
  quoteRef: string
  sections: ProfileSection[]
  catechism: CatechismNote[]
}

export const EDEN_PROFILES: Record<'adam' | 'eve', CharacterProfile> = {
  adam: {
    id: 'adam',
    name: 'Adam',
    line: 'The man formed from the ground',
    reference: 'Genesis 2:7 · 2:15–17 · 3:17–19',
    quote: 'And the Lord God formed man of the slime of the earth: and breathed into his face the breath of life.',
    quoteRef: 'Genesis 2:7',
    sections: [
      {
        label: 'Dust and breath',
        text: 'The name Adam is close to adamah, the ground. He is earth, and he is more than earth: God breathes into him, and he becomes a living soul. The Church reads this as the constitution of the human person: body and soul, one being, made for communion.',
      },
      {
        label: 'A vocation, not a title',
        text: 'Adam is placed in the garden to dress it and to keep it. His dominion is the work of a gardener, answerable to the one who planted the garden. Creation is given into human care, and care is a duty before it is a right.',
      },
      {
        label: 'The command',
        text: 'He receives one boundary and a warning. The command is not a test of strength but of trust. It makes love possible, because a creature that cannot refuse cannot freely give itself.',
      },
      {
        label: 'After the fall',
        text: 'His own words after the disobedience are fear and blame. The ground will resist his labour, and he will return to the dust from which he was taken. Yet God clothes him before he leaves the garden.',
      },
    ],
    catechism: [
      { ref: 'CCC 355', summary: 'The human person is made in the image of God, able to know and love the Creator.' },
      { ref: 'CCC 362', summary: 'The human person is a unity of body and soul; the body shares in the dignity of the image of God.' },
      { ref: 'CCC 373', summary: 'Humanity is steward of creation, responsible before God for the world entrusted to it.' },
      { ref: 'CCC 400', summary: 'After the fall, the harmony of the first creation is broken: fear, shame and blame enter human life.' },
    ],
  },
  eve: {
    id: 'eve',
    name: 'Eve',
    line: 'The woman, mother of all the living',
    reference: 'Genesis 2:18–25 · 3:20',
    quote: 'And Adam said: This now is bone of my bones, and flesh of my flesh; she shall be called woman, because she was taken out of man.',
    quoteRef: 'Genesis 2:23',
    sections: [
      {
        label: 'Taken from his side',
        text: 'She is not made from the dust apart from him, and not from his head or his feet. The tradition reads the side as a sign of equality and companionship: the two stand side by side before God.',
      },
      {
        label: 'Equal dignity',
        text: 'The Church teaches that man and woman are both created in the image of God, with one and the same personal dignity. Difference is not inequality. Neither is a lesser image of God.',
      },
      {
        label: 'Communion',
        text: '“Two in one flesh” is a covenant of persons. It is not the loss of either person, but the gift of each to the other. The garden’s first human relationship is defined by recognition, not possession.',
      },
      {
        label: 'After the fall',
        text: 'The woman is named in the sentence, and she is also the one who names her son with hope. Her name, Eve, means mother of all the living — a name given after the fall, and a sign that life continues.',
      },
    ],
    catechism: [
      { ref: 'CCC 369', summary: 'Man and woman are both in the image of God, with one and the same dignity. Their difference is ordered to communion.' },
      { ref: 'CCC 371', summary: 'God created man and woman together, and gave them a share in his creative work.' },
      { ref: 'CCC 372', summary: 'The first human beings lived in original holiness: friendship with God and harmony with creation.' },
      { ref: 'CCC 489', summary: 'Mary, full of grace, is honoured as the woman whose obedience answers the disobedience of Eve.' },
    ],
  },
}

/** The nine movements of the story, for the timeline control. */
export const EDEN_TIMELINE = EDEN_CHAPTERS.map((chapter) => ({
  index: chapter.index,
  numeral: chapter.numeral,
  short: chapter.title
    .toLowerCase()
    .split(' ')
    .slice(0, 2)
    .join(' '),
  reference: chapter.verseRef,
  title: chapter.title,
}))
