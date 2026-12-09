/**
 * People, family, places and journey for Abraham and the Promise.
 *
 * Every relationship carries a certainty label:
 *   explicit    — stated in the biblical text
 *   inferred    — reasonably drawn from the text, but not stated
 *   traditional — a later identification or reading
 * Nothing here invents a family relationship.
 */

import type { CatechismNote } from './creation'

/* ---------- Character profiles ---------- */

export interface ProfileSection {
  label: string
  text: string
}

export type AbrahamProfileId =
  | 'abraham'
  | 'sarah'
  | 'lot'
  | 'hagar'
  | 'ishmael'
  | 'isaac'
  | 'melchizedek'
  | 'rebekah'
  | 'visitors'

export interface ProfileRelationship {
  name: string
  relation: string
  reference: string
  certainty: 'explicit' | 'inferred' | 'traditional'
}

export interface CharacterProfile {
  id: AbrahamProfileId
  name: string
  altNames: string[]
  line: string
  reference: string
  quote: string
  quoteRef: string
  sections: ProfileSection[]
  relationships: ProfileRelationship[]
  events: Array<{ chapter: number; label: string }>
  locations: string[]
  catechism: CatechismNote[]
  tradition?: string
}

export const ABRAHAM_PROFILES: Record<AbrahamProfileId, CharacterProfile> = {
  abraham: {
    id: 'abraham',
    name: 'Abraham',
    altNames: ['Abram (Genesis 11:27–17:4)', 'Father of a multitude (Genesis 17:5)'],
    line: 'Called out of Haran, father of the promise',
    reference: 'Genesis 11:27–25:11',
    quote: 'Abram believed God, and it was reputed to him unto justice.',
    quoteRef: 'Genesis 15:6',
    sections: [
      {
        label: 'Before the call',
        text: 'Abram is the son of Terah, a descendant of Shem, living in Ur of the Chaldees with his father, his brothers and their families. He marries Sarai, who has no child. The family sets out for Canaan and settles at Haran, where Terah dies.',
      },
      {
        label: 'The call',
        text: 'At seventy-five he is told to leave his country, his kindred and his father’s house for a land God will show him. He is given three promises: a land, a great nation, and a blessing that will reach all the families of the earth. He goes.',
      },
      {
        label: 'The journey',
        text: 'He travels through Canaan, builds altars at Shechem and between Bethel and Ai, goes down to Egypt in a famine, separates from Lot, rescues Lot from the kings, meets Melchizedek, and receives the covenant of Genesis 15. He is ninety-nine when his name is changed.',
      },
      {
        label: 'The tests',
        text: 'He waits twenty-five years for the son of the promise. He takes Hagar at Sarai’s request, and Ishmael is born. He laughs at the announcement of Isaac, and later pleads for Sodom. On Mount Moriah he is asked to give Isaac back, and he is stopped.',
      },
      {
        label: 'The end',
        text: 'Sarah dies and he buys the cave of Machpelah. He sends his servant for a wife for Isaac, marries Keturah, and dies at a hundred and seventy-five, buried by Isaac and Ishmael in the cave he bought.',
      },
    ],
    relationships: [
      { name: 'Sarah', relation: 'Wife, and his half-sister according to Genesis 20:12', reference: 'Genesis 11:29 · 20:12', certainty: 'explicit' },
      { name: 'Lot', relation: 'Nephew, son of his brother Haran', reference: 'Genesis 11:27–31', certainty: 'explicit' },
      { name: 'Hagar', relation: 'Sarai’s Egyptian servant, taken as a wife', reference: 'Genesis 16:1–4', certainty: 'explicit' },
      { name: 'Ishmael', relation: 'First son, by Hagar', reference: 'Genesis 16:15', certainty: 'explicit' },
      { name: 'Isaac', relation: 'Son of the promise, by Sarah', reference: 'Genesis 21:1–3', certainty: 'explicit' },
      { name: 'Keturah', relation: 'Wife taken after Sarah’s death', reference: 'Genesis 25:1', certainty: 'explicit' },
      { name: 'Melchizedek', relation: 'Priest who blesses him and receives a tenth', reference: 'Genesis 14:18–20', certainty: 'explicit' },
    ],
    events: [
      { chapter: 2, label: 'The house of Terah' },
      { chapter: 3, label: 'The call' },
      { chapter: 4, label: 'The departure' },
      { chapter: 5, label: 'Shechem' },
      { chapter: 9, label: 'Egypt' },
      { chapter: 11, label: 'The separation from Lot' },
      { chapter: 13, label: 'Melchizedek' },
      { chapter: 15, label: 'The stars' },
      { chapter: 16, label: 'The covenant' },
      { chapter: 19, label: 'The new names' },
      { chapter: 21, label: 'The visitors at Mamre' },
      { chapter: 23, label: 'The intercession' },
      { chapter: 25, label: 'The birth of Isaac' },
      { chapter: 28, label: 'The binding of Isaac' },
      { chapter: 30, label: 'The death of Sarah' },
      { chapter: 32, label: 'The promise continues' },
    ],
    locations: ['ur', 'haran', 'canaan', 'shechem', 'bethel', 'egypt', 'hebron', 'beersheba', 'moriah'],
    catechism: [
      { ref: 'CCC 59', summary: 'God calls Abram and makes him Abraham, the father of a multitude of nations, so that scattered humanity may be gathered.' },
      { ref: 'CCC 145', summary: 'Abraham is the model of the obedience of faith: he sets out without knowing where he is going.' },
      { ref: 'CCC 2570', summary: 'Abraham’s prayer is expressed first in deeds; he builds altars and walks before God.' },
      { ref: 'CCC 2572', summary: 'The test on Moriah is the final purification of Abraham’s faith.' },
    ],
    tradition:
      'Christian tradition calls him “our father in faith” (Eucharistic Prayer I) and reads his obedience as a figure of the obedience of Christ.',
  },
  sarah: {
    id: 'sarah',
    name: 'Sarah',
    altNames: ['Sarai (Genesis 11:29–17:15)', 'Mother of nations (Genesis 17:16)'],
    line: 'Wife of Abraham, mother of Isaac',
    reference: 'Genesis 11:29–23:20',
    quote: 'God hath made a laughter for me: whosoever shall hear of it will laugh with me.',
    quoteRef: 'Genesis 21:6',
    sections: [
      {
        label: 'The barren wife',
        text: 'Sarai is named as Abram’s wife, and the text immediately says she had no children. In a world where a woman’s standing was bound to childbearing, this is not a small detail. It is the condition the promise has to answer.',
      },
      {
        label: 'Egypt',
        text: 'In Egypt Abram asks her to say she is his sister, and she is taken into Pharaoh’s house. The text gives her no words in the episode. It records the danger she was placed in, and God’s intervention on her behalf.',
      },
      {
        label: 'Hagar',
        text: 'Sarai gives her servant Hagar to Abram, and then treats her harshly when Hagar conceives. The text does not excuse it. It shows a woman trying to force the promise, and the cost of that attempt.',
      },
      {
        label: 'The name and the laugh',
        text: 'At ninety she is promised a son, and her name becomes Sarah, “princess,” with the promise that nations and kings will come from her. She laughs behind the tent door, and God answers the laugh with a question about his power.',
      },
      {
        label: 'Isaac and the end',
        text: 'She bears Isaac and says that God has made laughter for her. She asks Abraham to send Hagar and Ishmael away, and God tells him to listen to her. She dies at Hebron at a hundred and twenty-seven, and Abraham buys the cave of Machpelah to bury her.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Husband, and her half-brother according to Genesis 20:12', reference: 'Genesis 11:29 · 20:12', certainty: 'explicit' },
      { name: 'Hagar', relation: 'Her Egyptian servant, given to Abraham', reference: 'Genesis 16:1–3', certainty: 'explicit' },
      { name: 'Isaac', relation: 'Son, born in her old age', reference: 'Genesis 21:1–3', certainty: 'explicit' },
      { name: 'Ishmael', relation: 'Son of her servant, not her own', reference: 'Genesis 16:15', certainty: 'explicit' },
    ],
    events: [
      { chapter: 2, label: 'The house of Terah' },
      { chapter: 9, label: 'Egypt' },
      { chapter: 17, label: 'Hagar in the wilderness' },
      { chapter: 19, label: 'The new names' },
      { chapter: 22, label: 'The announcement' },
      { chapter: 25, label: 'The birth of Isaac' },
      { chapter: 26, label: 'Hagar sent away' },
      { chapter: 30, label: 'The death of Sarah' },
    ],
    locations: ['ur', 'haran', 'egypt', 'hebron', 'beersheba'],
    catechism: [
      { ref: 'CCC 489', summary: 'Sarah’s faith is named among the great examples of faith in the old covenant, and her motherhood is fulfilled in the promise.' },
      { ref: 'CCC 59', summary: 'The promise of a son to Abraham and Sarah is the beginning of the people of God.' },
    ],
    tradition:
      'Sarah is commemorated with Abraham in the Roman Martyrology and is read by the Church as a mother of the promise (see 1 Peter 3:6).',
  },
  lot: {
    id: 'lot',
    name: 'Lot',
    altNames: ['Lot, son of Haran'],
    line: 'Nephew of Abraham, who chose the plain of the Jordan',
    reference: 'Genesis 11:27–14:16 · 19',
    quote: 'And Lot lifting up his eyes saw all the country about the Jordan, which was watered throughout.',
    quoteRef: 'Genesis 13:10',
    sections: [
      {
        label: 'The nephew',
        text: 'Lot is the son of Haran, Abram’s brother, who died in Ur. He travels with Abram from Ur to Haran and from Haran to Canaan, and he shares the journey of the promise without being the heir of it.',
      },
      {
        label: 'The separation',
        text: 'His herds and Abram’s grow too large for one pasture. Abram lets him choose, and Lot chooses the well-watered plain of the Jordan. The text notes that the men of Sodom were very wicked, a warning placed before the reader, not after.',
      },
      {
        label: 'The rescue',
        text: 'When the kings of the plain carry Lot away, Abram takes his household and rescues him. The nephew who chose the rich land is saved by the uncle he left.',
      },
      {
        label: 'Sodom',
        text: 'Lot sits in the gate of Sodom, a man with a place in the city. He shelters the two visitors at great risk, and he is led out before the destruction. His wife looks back, and the text gives her no name.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Uncle, his father’s brother', reference: 'Genesis 11:27–31', certainty: 'explicit' },
      { name: 'Haran', relation: 'Father, who died in Ur', reference: 'Genesis 11:28', certainty: 'explicit' },
      { name: 'Lot’s wife', relation: 'Wife, unnamed in Genesis', reference: 'Genesis 19:26', certainty: 'explicit' },
      { name: 'Lot’s daughters', relation: 'Two daughters, unnamed', reference: 'Genesis 19:8, 30–38', certainty: 'explicit' },
    ],
    events: [
      { chapter: 4, label: 'The departure from Haran' },
      { chapter: 10, label: 'The strife' },
      { chapter: 11, label: 'The separation' },
      { chapter: 24, label: 'Sodom' },
    ],
    locations: ['ur', 'haran', 'canaan', 'sodom'],
    catechism: [
      { ref: 'CCC 2571', summary: 'Lot is delivered because God remembered Abraham: the intercession of the just is heard.' },
      { ref: 'CCC 2357', summary: 'The Catechism cites the sin of Sodom in its teaching on chastity, while insisting on respect for every person.' },
    ],
  },
  hagar: {
    id: 'hagar',
    name: 'Hagar',
    altNames: ['Agar (Douay–Rheims)', 'Hagar the Egyptian'],
    line: 'The servant who named the God who sees her',
    reference: 'Genesis 16 · 21:8–21',
    quote: 'Thou the God who hast seen me.',
    quoteRef: 'Genesis 16:13',
    sections: [
      {
        label: 'The servant',
        text: 'Hagar is an Egyptian woman, Sarai’s handmaid. She is brought into the story as property and a solution to another woman’s barrenness. Genesis names her, and it lets her speak.',
      },
      {
        label: 'The flight',
        text: 'When she conceives, she despises her mistress, and Sarai treats her harshly. Hagar runs into the wilderness. The text does not present her as simply innocent or simply guilty; it presents a household breaking under pressure.',
      },
      {
        label: 'The encounter',
        text: 'By a spring on the way to Sur, the angel of the Lord finds her, tells her to return, and promises her a son: Ishmael, because the Lord has heard her affliction. She gives God a name: the God who sees me. She is the first person in Scripture to do so.',
      },
      {
        label: 'The second wilderness',
        text: 'Years later she is sent away with bread and a bottle of water. She puts the boy under a bush and sits apart, and God hears the voice of the boy. A well is opened, and she gives him drink.',
      },
    ],
    relationships: [
      { name: 'Sarah', relation: 'Her mistress', reference: 'Genesis 16:1', certainty: 'explicit' },
      { name: 'Abraham', relation: 'Taken as a wife at Sarai’s request', reference: 'Genesis 16:3', certainty: 'explicit' },
      { name: 'Ishmael', relation: 'Son', reference: 'Genesis 16:15', certainty: 'explicit' },
    ],
    events: [
      { chapter: 17, label: 'Hagar in the wilderness' },
      { chapter: 18, label: 'Ishmael is born' },
      { chapter: 26, label: 'Hagar sent away' },
    ],
    locations: ['egypt', 'hebron', 'beersheba'],
    catechism: [
      { ref: 'CCC 2570', summary: 'God reveals himself to those who call on him; Hagar’s encounter shows a providence wider than the chosen line.' },
      { ref: 'CCC 59', summary: 'God’s plan begins with Abraham, and his care is not confined to one household.' },
    ],
    tradition:
      'Hagar is remembered in Christian art and preaching as the woman whom God sees, and in Islamic tradition as Hajar, mother of Ishmael.',
  },
  ishmael: {
    id: 'ishmael',
    name: 'Ishmael',
    altNames: ['Ismael (Douay–Rheims)'],
    line: 'Son of Abraham and Hagar, blessed and sent out',
    reference: 'Genesis 16:11–16 · 17:20 · 21:8–21',
    quote: 'God hath heard the voice of the boy, from the place wherein he is.',
    quoteRef: 'Genesis 21:17',
    sections: [
      {
        label: 'The name',
        text: 'His name means “God hears,” and it is given before he is born, in the wilderness, to his mother. He is the first child of Abraham, born when Abraham was eighty-six.',
      },
      {
        label: 'The promise',
        text: 'God promises to bless him, multiply him exceedingly, and make him a great nation, with twelve chiefs among his descendants. The covenant line runs through Isaac, but the promise to Ishmael is not withdrawn.',
      },
      {
        label: 'The sending away',
        text: 'After Isaac is born, Sarah asks that Hagar and Ishmael be sent away. Abraham is grieved, and God tells him to listen. In the wilderness God hears the boy and opens a well.',
      },
      {
        label: 'The archer',
        text: 'He grows up in the wilderness of Paran, becomes an archer, and his mother takes a wife for him from Egypt. At the end of Abraham’s life, Ishmael and Isaac bury their father together.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Father', reference: 'Genesis 16:15', certainty: 'explicit' },
      { name: 'Hagar', relation: 'Mother', reference: 'Genesis 16:15', certainty: 'explicit' },
      { name: 'Isaac', relation: 'Half-brother; they bury their father together', reference: 'Genesis 25:9', certainty: 'explicit' },
      { name: 'Sarah', relation: 'Her mistress, who asks that he be sent away', reference: 'Genesis 21:10', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'Ishmael is born' },
      { chapter: 26, label: 'Hagar sent away' },
      { chapter: 32, label: 'The burial of Abraham' },
    ],
    locations: ['hebron', 'beersheba'],
    catechism: [
      { ref: 'CCC 59', summary: 'God’s promise continues through Isaac, while his providence does not abandon Ishmael.' },
      { ref: 'CCC 839', summary: 'The Church acknowledges the faith of Abraham as a shared heritage and respects his descendants.' },
    ],
  },
  isaac: {
    id: 'isaac',
    name: 'Isaac',
    altNames: ['Isaac, son of the promise'],
    line: 'The child of the promise, who carries it forward',
    reference: 'Genesis 21:1–28:9',
    quote: 'And Sara said: God hath made a laughter for me.',
    quoteRef: 'Genesis 21:6',
    sections: [
      {
        label: 'The son of the promise',
        text: 'Isaac is born to Abraham and Sarah in their old age, at the time God had spoken. His name means laughter, and it holds both Sarah’s doubt and her joy.',
      },
      {
        label: 'The mountain',
        text: 'He carries the wood up the mountain and asks where the victim is. He is bound on the altar, and the voice stops his father’s hand. A ram is offered in his place.',
      },
      {
        label: 'The next generation',
        text: 'He marries Rebekah, the woman brought from Abraham’s kindred, and he loves her. After Abraham’s death God blesses Isaac, and the promise passes to him.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Father', reference: 'Genesis 21:3', certainty: 'explicit' },
      { name: 'Sarah', relation: 'Mother', reference: 'Genesis 21:1–2', certainty: 'explicit' },
      { name: 'Ishmael', relation: 'Half-brother', reference: 'Genesis 16:15 · 25:9', certainty: 'explicit' },
      { name: 'Rebekah', relation: 'Wife', reference: 'Genesis 24:67', certainty: 'explicit' },
    ],
    events: [
      { chapter: 25, label: 'The birth of Isaac' },
      { chapter: 27, label: 'The journey to Moriah' },
      { chapter: 28, label: 'The binding' },
      { chapter: 31, label: 'Rebekah' },
      { chapter: 32, label: 'The promise continues' },
    ],
    locations: ['beersheba', 'moriah', 'hebron'],
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham is fulfilled in Isaac, and it continues through him to Jacob and to Christ.' },
      { ref: 'CCC 2572', summary: 'Isaac is the son given back to Abraham, and the figure of the Son given by the Father.' },
    ],
    tradition:
      'Christian tradition reads Isaac carrying the wood as a figure of Christ carrying the cross, while insisting that this is a typological reading, not a prediction of every detail.',
  },
  melchizedek: {
    id: 'melchizedek',
    name: 'Melchizedek',
    altNames: ['Melchisedech (Douay–Rheims)', 'King of Salem, priest of God Most High'],
    line: 'The priest who brought bread and wine',
    reference: 'Genesis 14:18–20 · Psalm 110:4 · Hebrews 5–7',
    quote: 'Blessed be Abram by the most high God, who created heaven and earth.',
    quoteRef: 'Genesis 14:19',
    sections: [
      {
        label: 'In Genesis',
        text: 'He appears without warning after Abram’s victory. He is king of Salem and priest of the most high God. He brings bread and wine, blesses Abram, and receives a tenth of everything. Then he is gone.',
      },
      {
        label: 'Without genealogy',
        text: 'Genesis gives him no father, no mother, no ancestry, no birth and no death. The text simply does not supply them. The Letter to the Hebrews reads that silence as a sign of an enduring priesthood.',
      },
      {
        label: 'In the Psalms',
        text: 'Psalm 110:4 gives the oath: “Thou art a priest for ever according to the order of Melchisedech.” It is a royal psalm that the Church reads as a word about the Messiah.',
      },
      {
        label: 'In Hebrews',
        text: 'Hebrews 5–7 argues that the Levitical priesthood cannot perfect anyone, and that a different priesthood was promised. Jesus belongs to that order: he offers himself once, and lives for ever to intercede.',
      },
      {
        label: 'In Catholic teaching',
        text: 'The Catechism calls Melchizedek a prefiguration of the priesthood of Christ. The bread and wine are a figure, not a description of the Eucharist. The Mass makes present the one sacrifice of Christ, the priest after the order of Melchizedek.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Blesses him and receives a tenth from him', reference: 'Genesis 14:19–20', certainty: 'explicit' },
      { name: 'Christ', relation: 'Typological fulfilment of his priesthood', reference: 'Hebrews 7 · CCC 1544', certainty: 'traditional' },
    ],
    events: [
      { chapter: 13, label: 'Bread and wine' },
      { chapter: 14, label: 'A priest for ever' },
    ],
    locations: ['salem'],
    catechism: [
      { ref: 'CCC 1544', summary: 'Christian tradition considers Melchizedek, priest of God Most High, a prefiguration of the priesthood of Christ.' },
      { ref: 'CCC 58', summary: 'Melchizedek is named among the holy figures outside Israel who lived by faith and awaited Christ.' },
      { ref: 'CCC 1333', summary: 'The Eucharist is the memorial of Christ’s Passover, prefigured in the offerings of the old covenant.' },
    ],
    tradition:
      'The identification of Salem with Jerusalem is a tradition, not a statement of Genesis. Genesis gives the name of the city and nothing more.',
  },
  rebekah: {
    id: 'rebekah',
    name: 'Rebekah',
    altNames: ['Rebecca (Douay–Rheims)'],
    line: 'The woman who said, “I will go”',
    reference: 'Genesis 24 · 25:19–28',
    quote: 'Wilt thou go with this man? And she said: I will go.',
    quoteRef: 'Genesis 24:58',
    sections: [
      {
        label: 'At the well',
        text: 'She comes to the well with a pitcher, and offers water to a stranger and to his camels. The servant has been praying that the right woman would do exactly this, and she does it before he has finished.',
      },
      {
        label: 'The decision',
        text: 'Her family asks whether she will go with the man. She is not simply handed over: she is asked, and she answers, “I will go.” Like Abraham, she leaves her country for a promise she has not seen.',
      },
      {
        label: 'The marriage',
        text: 'Isaac brings her into the tent of Sarah his mother, takes her as his wife, and loves her. The text says that this love eased his grief for his mother. She becomes the mother of Jacob and Esau.',
      },
    ],
    relationships: [
      { name: 'Isaac', relation: 'Husband', reference: 'Genesis 24:67', certainty: 'explicit' },
      { name: 'Bathuel', relation: 'Father', reference: 'Genesis 24:15', certainty: 'explicit' },
      { name: 'Laban', relation: 'Brother', reference: 'Genesis 24:29', certainty: 'explicit' },
      { name: 'Abraham', relation: 'Her husband’s father, who sent for her', reference: 'Genesis 24:1–9', certainty: 'explicit' },
    ],
    events: [
      { chapter: 31, label: 'Rebekah at the well' },
      { chapter: 32, label: 'The promise continues' },
    ],
    locations: ['canaan', 'hebron'],
    catechism: [
      { ref: 'CCC 1609', summary: 'The covenant of marriage is willed by God; the marriage of Isaac and Rebekah is one of its biblical icons.' },
      { ref: 'CCC 59', summary: 'The promise continues through Isaac and Rebekah to the next generation.' },
    ],
  },
  visitors: {
    id: 'visitors',
    name: 'The three visitors',
    altNames: ['Three men (Genesis 18:2)', 'The Lord appearing at Mamre (Genesis 18:1)'],
    line: 'Guests at the tent of Mamre',
    reference: 'Genesis 18:1–15',
    quote: 'There appeared to him three men standing near him.',
    quoteRef: 'Genesis 18:2',
    sections: [
      {
        label: 'What the text says',
        text: 'The Lord appears to Abraham at Mamre, and he sees three men standing near him. He offers water, rest, bread and a calf. One of them speaks the promise of a son, and the Lord is said to speak.',
      },
      {
        label: 'What the text does not say',
        text: 'Genesis does not describe their faces, their clothing or their number beyond three. It does not say that they are a visible image of the Trinity, and it does not explain how the Lord appears in them.',
      },
      {
        label: 'Christian tradition',
        text: 'Many Christian readers, especially in the East, have seen in the three visitors a figure of the Trinity, and the icon of the Hospitality of Abraham is one of the most loved images in Christian art. This is a theological reading, not a description in the text.',
      },
      {
        label: 'How this project shows them',
        text: 'They are shown as three travellers, without haloes, wings or a diagram of the Trinity. The Trinitarian reading is explained in words and labelled as tradition.',
      },
    ],
    relationships: [
      { name: 'Abraham', relation: 'Their host at Mamre', reference: 'Genesis 18:1–8', certainty: 'explicit' },
      { name: 'Sarah', relation: 'Hears the promise from inside the tent', reference: 'Genesis 18:9–15', certainty: 'explicit' },
    ],
    events: [
      { chapter: 21, label: 'Three men at Mamre' },
      { chapter: 22, label: 'The announcement' },
    ],
    locations: ['hebron'],
    catechism: [
      { ref: 'CCC 2571', summary: 'Abraham’s hospitality at Mamre foreshadows the annunciation of the Son of the promise.' },
      { ref: 'CCC 232', summary: 'The Trinity is one God in three Persons; the mystery is revealed in the New Testament.' },
    ],
    tradition:
      'The Trinitarian interpretation of the three visitors is a tradition of Christian reading and art. It is not a claim about what Genesis describes.',
  },
}

/* ---------- Family tree ---------- */

export type Certainty = 'explicit' | 'inferred' | 'traditional'

export interface FamilyNode {
  id: string
  name: string
  douay?: string
  /** Row in the tree, 0 at the top. */
  generation: number
  sex: 'male' | 'female'
  reference: string
  note: string
  certainty: Certainty
  emphasis?: boolean
}

export interface FamilyEdge {
  from: string
  to: string
  kind: 'parent' | 'spouse'
  certainty: Certainty
  reference: string
}

export const ABRAHAM_FAMILY: FamilyNode[] = [
  { id: 'terah', name: 'Terah', douay: 'Thare', generation: 0, sex: 'male', reference: 'Genesis 11:24–32', note: 'Father of Abram, Nahor and Haran. He sets out from Ur for Canaan and settles at Haran, where he dies.', certainty: 'explicit' },
  { id: 'haran', name: 'Haran', douay: 'Aran', generation: 1, sex: 'male', reference: 'Genesis 11:27–28', note: 'Son of Terah, father of Lot. He dies before his father in Ur of the Chaldees.', certainty: 'explicit' },
  { id: 'nahor', name: 'Nahor', douay: 'Nachor', generation: 1, sex: 'male', reference: 'Genesis 11:26–29', note: 'Son of Terah, husband of Milcah, and grandfather of Rebekah. He stays in the east.', certainty: 'explicit' },
  { id: 'milcah', name: 'Milcah', douay: 'Melcha', generation: 1, sex: 'female', reference: 'Genesis 11:29', note: 'Daughter of Haran and wife of Nahor. The text names her without further detail.', certainty: 'explicit' },
  { id: 'abraham', name: 'Abraham', douay: 'Abram', generation: 1, sex: 'male', reference: 'Genesis 11:27–25:11', note: 'Called out of Haran, father of the promise. His name changes from Abram in Genesis 17.', certainty: 'explicit', emphasis: true },
  { id: 'sarah', name: 'Sarah', douay: 'Sarai', generation: 1, sex: 'female', reference: 'Genesis 11:29–23:20', note: 'Wife of Abraham, mother of Isaac. Genesis 20:12 says she is his half-sister, daughter of his father but not of his mother.', certainty: 'explicit', emphasis: true },
  { id: 'lot', name: 'Lot', generation: 2, sex: 'male', reference: 'Genesis 11:27 · 13 · 19', note: 'Son of Haran, nephew of Abraham. He travels with Abraham and later settles near Sodom.', certainty: 'explicit' },
  { id: 'hagar', name: 'Hagar', douay: 'Agar', generation: 2, sex: 'female', reference: 'Genesis 16:1', note: 'Egyptian servant of Sarah, given to Abraham, mother of Ishmael.', certainty: 'explicit' },
  { id: 'keturah', name: 'Keturah', douay: 'Cetura', generation: 2, sex: 'female', reference: 'Genesis 25:1–4', note: 'Wife taken by Abraham after Sarah’s death. Genesis 25:6 distinguishes her sons from Isaac.', certainty: 'explicit' },
  { id: 'ishmael', name: 'Ishmael', douay: 'Ismael', generation: 3, sex: 'male', reference: 'Genesis 16:15 · 21:8–21', note: 'Son of Abraham and Hagar. God promises to bless him and make him a great nation.', certainty: 'explicit' },
  { id: 'isaac', name: 'Isaac', generation: 3, sex: 'male', reference: 'Genesis 21:1–7', note: 'Son of Abraham and Sarah, the child of the promise.', certainty: 'explicit', emphasis: true },
  { id: 'rebekah', name: 'Rebekah', douay: 'Rebecca', generation: 3, sex: 'female', reference: 'Genesis 24', note: 'Daughter of Bathuel, brought from Abraham’s kindred to marry Isaac.', certainty: 'explicit', emphasis: true },
  { id: 'bathuel', name: 'Bathuel', douay: 'Bathuel', generation: 2, sex: 'male', reference: 'Genesis 24:15', note: 'Son of Nahor and Milcah, father of Rebekah and Laban. He appears only in the story of the servant.', certainty: 'explicit' },
  { id: 'laban', name: 'Laban', douay: 'Laban', generation: 3, sex: 'male', reference: 'Genesis 24:29–31', note: 'Son of Bathuel and brother of Rebekah. He will become Jacob’s father-in-law in the next generation.', certainty: 'explicit' },
]

export const ABRAHAM_FAMILY_EDGES: FamilyEdge[] = [
  { from: 'terah', to: 'abraham', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:26–27' },
  { from: 'terah', to: 'nahor', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:26–27' },
  { from: 'terah', to: 'haran', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:26–27' },
  { from: 'haran', to: 'lot', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:27' },
  { from: 'haran', to: 'milcah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:29' },
  { from: 'nahor', to: 'milcah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 11:29' },
  { from: 'abraham', to: 'sarah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 11:29' },
  { from: 'abraham', to: 'hagar', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 16:3' },
  { from: 'abraham', to: 'keturah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 25:1' },
  { from: 'abraham', to: 'ishmael', kind: 'parent', certainty: 'explicit', reference: 'Genesis 16:15' },
  { from: 'hagar', to: 'ishmael', kind: 'parent', certainty: 'explicit', reference: 'Genesis 16:15' },
  { from: 'abraham', to: 'isaac', kind: 'parent', certainty: 'explicit', reference: 'Genesis 21:1–3' },
  { from: 'sarah', to: 'isaac', kind: 'parent', certainty: 'explicit', reference: 'Genesis 21:1–2' },
  { from: 'nahor', to: 'bathuel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 24:15' },
  { from: 'milcah', to: 'bathuel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 24:15' },
  { from: 'bathuel', to: 'rebekah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 24:15' },
  { from: 'bathuel', to: 'laban', kind: 'parent', certainty: 'explicit', reference: 'Genesis 24:29' },
  { from: 'isaac', to: 'rebekah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 24:67' },
]

export const FAMILY_NODE_BY_ID: Record<string, FamilyNode> = Object.fromEntries(
  ABRAHAM_FAMILY.map((node) => [node.id, node]),
)

/* ---------- The world map ---------- */

export type LocationConfidence = 'supported' | 'traditional' | 'uncertain' | 'artistic'

export const CONFIDENCE_LABEL: Record<LocationConfidence, string> = {
  supported: 'Strongly supported',
  traditional: 'Traditionally identified',
  uncertain: 'Uncertain',
  artistic: 'Artistic reconstruction',
}

export interface AbrahamLocation {
  id: string
  name: string
  biblicalName?: string
  kind: 'city' | 'region' | 'mountain' | 'water' | 'site'
  region: string
  description: string
  confidence: LocationConfidence
  confidenceNote: string
  /** Normalised position on the map, 0–100 × 0–72. Not a coordinate. */
  point: { x: number; y: number }
  scripture: string[]
  stories: Array<{ chapter: number; label: string }>
  characters: AbrahamProfileId[]
}

/**
 * A schematic of the world of Genesis 11–25. Positions are composed for
 * legibility on the same canvas as the Part 04 map. No precision is claimed.
 */
export const ABRAHAM_LOCATIONS: AbrahamLocation[] = [
  {
    id: 'ur',
    name: 'Ur of the Chaldees',
    biblicalName: 'Ur of the Chaldees',
    kind: 'city',
    region: 'Mesopotamia, in the south',
    description: 'The city the family leaves in Genesis 11:31. Its identification with the mound of Tell el-Muqayyar in southern Iraq is widely accepted, but the biblical name may also refer to a northern site.',
    confidence: 'supported',
    confidenceNote: 'The site is well known; the equation with the biblical Ur is the common scholarly view, not a certainty.',
    point: { x: 66, y: 55 },
    scripture: ['Genesis 11:28', 'Genesis 11:31', 'Genesis 15:7'],
    stories: [{ chapter: 2, label: 'The house of Terah' }],
    characters: ['abraham', 'sarah', 'lot'],
  },
  {
    id: 'haran',
    name: 'Haran',
    biblicalName: 'Haran',
    kind: 'city',
    region: 'Upper Mesopotamia',
    description: 'Where Terah’s family settles, and where Abraham is called. The site in south-eastern Turkey is identified by its name and its position on the trade routes.',
    confidence: 'supported',
    confidenceNote: 'The identification with Harran is widely accepted; the excavated remains are of later periods.',
    point: { x: 60, y: 36 },
    scripture: ['Genesis 11:31–32', 'Genesis 12:4–5'],
    stories: [{ chapter: 4, label: 'The departure' }],
    characters: ['abraham', 'sarah', 'lot'],
  },
  {
    id: 'canaan',
    name: 'Canaan',
    biblicalName: 'Chanaan',
    kind: 'region',
    region: 'The land between the sea and the Jordan',
    description: 'The land promised to Abraham’s descendants. Genesis describes it by its peoples and its borders, not by surveyed lines.',
    confidence: 'supported',
    confidenceNote: 'The region is well attested in ancient sources; its exact borders varied over time.',
    point: { x: 45, y: 52 },
    scripture: ['Genesis 12:5–7', 'Genesis 13:14–17', 'Genesis 17:8'],
    stories: [{ chapter: 5, label: 'Shechem' }, { chapter: 7, label: 'The promise of the land' }],
    characters: ['abraham', 'sarah', 'isaac'],
  },
  {
    id: 'shechem',
    name: 'Shechem',
    biblicalName: 'Sichem',
    kind: 'city',
    region: 'The hill country of Ephraim',
    description: 'The first place in Canaan where Abraham builds an altar, after the promise “to thy seed will I give this land.”',
    confidence: 'traditional',
    confidenceNote: 'Tell Balata is the usual identification, supported by the biblical geography and by excavation, but the equation is not proved.',
    point: { x: 47, y: 47 },
    scripture: ['Genesis 12:6–7'],
    stories: [{ chapter: 5, label: 'The place of Shechem' }],
    characters: ['abraham'],
  },
  {
    id: 'bethel',
    name: 'Bethel',
    biblicalName: 'Bethel',
    kind: 'site',
    region: 'North of Jerusalem',
    description: 'Abraham pitches his tent with Bethel on the west and Hai on the east, and builds an altar.',
    confidence: 'traditional',
    confidenceNote: 'Usually identified with Beitin, though a case has also been made for el-Bireh. The identification is traditional.',
    point: { x: 44, y: 55 },
    scripture: ['Genesis 12:8', 'Genesis 13:3'],
    stories: [{ chapter: 6, label: 'Bethel on the west' }],
    characters: ['abraham'],
  },
  {
    id: 'ai',
    name: 'Hai',
    biblicalName: 'Hai',
    kind: 'site',
    region: 'East of Bethel',
    description: 'The place Abraham has on his east when he camps near Bethel. Its ruin is later named in the story of Joshua.',
    confidence: 'uncertain',
    confidenceNote: 'The identification of Ai is disputed among archaeologists; the biblical notices do not settle it.',
    point: { x: 49, y: 55 },
    scripture: ['Genesis 12:8'],
    stories: [{ chapter: 6, label: 'Bethel on the west' }],
    characters: ['abraham'],
  },
  {
    id: 'egypt',
    name: 'Egypt',
    biblicalName: 'Egypt',
    kind: 'region',
    region: 'The Nile valley',
    description: 'Where Abraham goes in the famine, and where Sarai is taken into Pharaoh’s house. The text gives no city for the episode.',
    confidence: 'supported',
    confidenceNote: 'The land is certain; the specific place of the episode is not given in Genesis.',
    point: { x: 30, y: 66 },
    scripture: ['Genesis 12:10–20'],
    stories: [{ chapter: 9, label: 'Sarai in Egypt' }],
    characters: ['abraham', 'sarah', 'hagar'],
  },
  {
    id: 'sodom',
    name: 'Sodom',
    biblicalName: 'Sodom',
    kind: 'city',
    region: 'The plain of the Jordan',
    description: 'The city of Lot’s choice and of the destruction. Genesis places it in the well-watered plain, near Gomorrah, Admah, Zeboim and Segor.',
    confidence: 'uncertain',
    confidenceNote: 'No site is agreed. Candidates have been proposed around the southern and northern ends of the Dead Sea; none is established.',
    point: { x: 48, y: 62 },
    scripture: ['Genesis 13:10–13', 'Genesis 18:20–33', 'Genesis 19'],
    stories: [{ chapter: 11, label: 'The separation' }, { chapter: 24, label: 'Sodom' }],
    characters: ['lot', 'abraham'],
  },
  {
    id: 'gomorrah',
    name: 'Gomorrah',
    biblicalName: 'Gomorrha',
    kind: 'city',
    region: 'The plain of the Jordan',
    description: 'Named with Sodom throughout the narrative. Genesis gives no separate location for it.',
    confidence: 'uncertain',
    confidenceNote: 'No identified site. The name appears always in partnership with Sodom.',
    point: { x: 51, y: 64 },
    scripture: ['Genesis 13:10', 'Genesis 19:24'],
    stories: [{ chapter: 24, label: 'Sodom' }],
    characters: ['lot'],
  },
  {
    id: 'mamre',
    name: 'Mamre',
    biblicalName: 'Mambre',
    kind: 'site',
    region: 'Near Hebron',
    description: 'The place of Abraham’s camp, of the oaks, and of the three visitors. Genesis ties it to Hebron.',
    confidence: 'traditional',
    confidenceNote: 'Traditionally located at Ramat el-Khalil near Hebron. The identification rests on tradition and on the biblical notices.',
    point: { x: 43, y: 60 },
    scripture: ['Genesis 13:18', 'Genesis 18:1–15'],
    stories: [{ chapter: 21, label: 'Three men at Mamre' }, { chapter: 23, label: 'The intercession' }],
    characters: ['abraham', 'sarah', 'visitors'],
  },
  {
    id: 'hebron',
    name: 'Hebron',
    biblicalName: 'Hebron',
    kind: 'city',
    region: 'The hill country of Judah',
    description: 'Where Abraham settles, where Sarah dies, and where he buys the cave of Machpelah. The traditional site of the tombs of the patriarchs is here.',
    confidence: 'supported',
    confidenceNote: 'The site is identified with Tell Rumeida and the old city of Hebron; the cave itself has not been excavated.',
    point: { x: 43, y: 62 },
    scripture: ['Genesis 13:18', 'Genesis 23:2–20', 'Genesis 25:9–10'],
    stories: [{ chapter: 30, label: 'The death of Sarah' }],
    characters: ['abraham', 'sarah', 'isaac', 'rebekah'],
  },
  {
    id: 'beersheba',
    name: 'Beersheba',
    biblicalName: 'Bersabee',
    kind: 'site',
    region: 'The Negev',
    description: 'Where Abraham dwells after Moriah, and where Hagar wanders in Genesis 21. The site is identified by its wells and its tell.',
    confidence: 'supported',
    confidenceNote: 'Tell es-Seba is widely accepted as biblical Beersheba, though the patriarchal-period occupation is debated.',
    point: { x: 40, y: 66 },
    scripture: ['Genesis 21:14', 'Genesis 21:31–33', 'Genesis 22:19'],
    stories: [{ chapter: 26, label: 'Hagar sent away' }, { chapter: 29, label: 'The oath' }],
    characters: ['abraham', 'hagar', 'ishmael', 'isaac'],
  },
  {
    id: 'moriah',
    name: 'The land of Moriah',
    biblicalName: 'The land of vision',
    kind: 'mountain',
    region: 'Not stated in Genesis',
    description: 'The land of the offering of Isaac. Genesis says only that it is a land of vision, reached on the third day, with a mountain God would show.',
    confidence: 'traditional',
    confidenceNote: 'The temple mount in Jerusalem is the traditional identification, supported by 2 Chronicles 3:1. Genesis itself gives no location.',
    point: { x: 45, y: 57 },
    scripture: ['Genesis 22:2–14', '2 Chronicles 3:1'],
    stories: [{ chapter: 27, label: 'The journey' }, { chapter: 28, label: 'The test' }],
    characters: ['abraham', 'isaac'],
  },
  {
    id: 'salem',
    name: 'Salem',
    biblicalName: 'Salem',
    kind: 'city',
    region: 'Not stated in Genesis',
    description: 'The city of Melchizedek. The name is connected with Jerusalem by tradition and by Psalm 76:2, but Genesis gives no location.',
    confidence: 'traditional',
    confidenceNote: 'The equation with Jerusalem is traditional. Some scholars propose another site; Genesis does not decide it.',
    point: { x: 45, y: 54 },
    scripture: ['Genesis 14:18', 'Psalm 76:2', 'Hebrews 7:1–2'],
    stories: [{ chapter: 13, label: 'Bread and wine' }],
    characters: ['melchizedek', 'abraham'],
  },
  {
    id: 'negev',
    name: 'The south country',
    biblicalName: 'The south',
    kind: 'region',
    region: 'The Negev',
    description: 'The dry country Abraham keeps moving toward in Genesis 12:9 and 13:1. The Hebrew name means the south, and also the dry land.',
    confidence: 'supported',
    confidenceNote: 'A real region, described by direction rather than by boundary.',
    point: { x: 41, y: 63 },
    scripture: ['Genesis 12:9', 'Genesis 13:1', 'Genesis 20:1'],
    stories: [{ chapter: 7, label: 'The promise of the land' }],
    characters: ['abraham'],
  },
  {
    id: 'gerar',
    name: 'Gerar',
    biblicalName: 'Gerara',
    kind: 'site',
    region: 'Between the Negev and the sea',
    description: 'Where Abraham and later Isaac sojourn, and where the sister/wife episode is told again. Its exact mound is debated.',
    confidence: 'uncertain',
    confidenceNote: 'Tell Haror and Tell Abu Hureira have both been proposed; the identification is not settled.',
    point: { x: 37, y: 62 },
    scripture: ['Genesis 20:1–18', 'Genesis 26:1–11'],
    stories: [{ chapter: 9, label: 'Sarai in Egypt' }],
    characters: ['abraham', 'sarah'],
  },
]

export const ABRAHAM_LOCATION_BY_ID: Record<string, AbrahamLocation> = Object.fromEntries(
  ABRAHAM_LOCATIONS.map((location) => [location.id, location]),
)

/* ---------- Journey mode ---------- */

export interface JourneyStep {
  order: number
  location: string
  chapter: number
  label: string
  scripture: string
  note: string
}

/** Chronological order of the narrative, not a travel itinerary. */
export const ABRAHAM_JOURNEY: JourneyStep[] = [
  { order: 1, location: 'ur', chapter: 2, label: 'Ur of the Chaldees', scripture: 'Genesis 11:27–30', note: 'The family’s home, and the place where Haran dies.' },
  { order: 2, location: 'haran', chapter: 4, label: 'Haran', scripture: 'Genesis 11:31–12:4', note: 'The family settles here, and here Abram is called.' },
  { order: 3, location: 'shechem', chapter: 5, label: 'Shechem', scripture: 'Genesis 12:6–7', note: 'The first altar in the land, after the promise of the land.' },
  { order: 4, location: 'bethel', chapter: 6, label: 'Bethel and Hai', scripture: 'Genesis 12:8', note: 'A second altar, with Bethel west and Hai east.' },
  { order: 5, location: 'negev', chapter: 7, label: 'The south country', scripture: 'Genesis 12:9', note: 'Abram moves on toward the dry south.' },
  { order: 6, location: 'egypt', chapter: 9, label: 'Egypt', scripture: 'Genesis 12:10–20', note: 'Famine drives him down to the Nile, and Sarai is taken into Pharaoh’s house.' },
  { order: 7, location: 'bethel', chapter: 10, label: 'Back to Bethel', scripture: 'Genesis 13:1–4', note: 'Abram returns to the place of the altar and calls on the name of the Lord.' },
  { order: 8, location: 'sodom', chapter: 11, label: 'The plain of the Jordan', scripture: 'Genesis 13:5–13', note: 'Lot chooses the well-watered plain and separates from Abram.' },
  { order: 9, location: 'hebron', chapter: 12, label: 'Mamre in Hebron', scripture: 'Genesis 13:18', note: 'Abram settles by the oaks of Mamre and builds an altar.' },
  { order: 10, location: 'salem', chapter: 13, label: 'Salem', scripture: 'Genesis 14:17–24', note: 'Melchizedek brings bread and wine and blesses Abram.' },
  { order: 11, location: 'hebron', chapter: 16, label: 'The covenant at Mamre', scripture: 'Genesis 15', note: 'The stars, the faith of Abram, and the fire that passes between the pieces.' },
  { order: 12, location: 'beersheba', chapter: 26, label: 'The wilderness of Beersheba', scripture: 'Genesis 21:8–21', note: 'Hagar and Ishmael are sent away, and God hears the boy.' },
  { order: 13, location: 'moriah', chapter: 28, label: 'The land of Moriah', scripture: 'Genesis 22:1–19', note: 'The test, the ram, and the name “The Lord seeth.”' },
  { order: 14, location: 'hebron', chapter: 30, label: 'Hebron and Machpelah', scripture: 'Genesis 23', note: 'Sarah dies, and Abraham buys the cave and the field.' },
  { order: 15, location: 'beersheba', chapter: 32, label: 'The well of the Living and Seeing', scripture: 'Genesis 25:11', note: 'Abraham dies, and God blesses Isaac his son.' },
]

export const JOURNEY_BY_LOCATION: Record<string, JourneyStep[]> = ABRAHAM_JOURNEY.reduce(
  (acc, step) => {
    acc[step.location] = acc[step.location] ? [...acc[step.location], step] : [step]
    return acc
  },
  {} as Record<string, JourneyStep[]>,
)
