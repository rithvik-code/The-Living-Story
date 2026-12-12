/**
 * People, family, places and journey for Exodus 1–6.
 *
 * Every relationship carries a certainty label:
 *   explicit    — stated in the biblical text
 *   inferred    — reasonably drawn from the text, but not stated
 *   traditional — a later identification or reading
 *
 * Nothing here invents a family relationship. Narrative roles such as Pharaoh,
 * the midwives and the elders are kept apart from family bonds.
 */

import type { CatechismNote } from './creation'

/* ------------------------------------------------------------------ */
/* Character profiles                                                   */
/* ------------------------------------------------------------------ */

export interface ProfileSection {
  label: string
  text: string
}

export type ExodusProfileId =
  | 'moses'
  | 'aaron'
  | 'miriam'
  | 'jochebed'
  | 'amram'
  | 'pharaoh'
  | 'shiphrah'
  | 'puah'
  | 'zipporah'
  | 'gershom'
  | 'jethro'
  | 'pharaohs-daughter'
  | 'elders'

export interface ProfileRelationship {
  name: string
  relation: string
  reference: string
  certainty: 'explicit' | 'inferred' | 'traditional'
}

export interface CharacterProfile {
  id: ExodusProfileId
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

export const EXODUS_PROFILES: Record<ExodusProfileId, CharacterProfile> = {
  moses: {
    id: 'moses',
    name: 'Moses',
    altNames: ['Moses, son of Amram', 'The one drawn out of the water'],
    line: 'The child preserved in the river, the shepherd of Madian, and the one called at the bush',
    reference: 'Exodus 2:1–6:30',
    quote: 'Who am I, that I should go to Pharao, and should bring forth the children of Israel out of Egypt?',
    quoteRef: 'Exodus 3:11',
    sections: [
      {
        label: 'Preserved',
        text: 'Moses is born in Egypt under a royal command to kill the male children. His mother hides him, then places him in a basket among the reeds. Pharaoh’s daughter finds him, has compassion on him, and raises him in the king’s house.',
      },
      {
        label: 'Grown and fled',
        text: 'When he is grown he goes out to his brethren, sees an Egyptian striking a Hebrew, and kills the Egyptian. The deed becomes known, Pharaoh seeks his life, and Moses flees to Madian.',
      },
      {
        label: 'The shepherd',
        text: 'In Madian he marries Sephora and keeps the flock of Jethro. He names his son Gersam, “a stranger in a strange land.” Years pass; the king of Egypt dies; the people cry out.',
      },
      {
        label: 'The call',
        text: 'At Horeb he sees a bush burning and not consumed. God calls him by name, tells him the divine name, and sends him back to Egypt. Moses objects again and again; God promises his presence and gives him Aaron.',
      },
      {
        label: 'The return',
        text: 'Moses returns with his family, meets Aaron, gathers the elders, and goes before Pharaoh. The first answer is a refusal, and the burden on the people becomes heavier. Moses asks God why.',
      },
    ],
    relationships: [
      { name: 'Amram', relation: 'Father', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Jochabed', relation: 'Mother', reference: 'Exodus 2:1–3 · 6:20', certainty: 'explicit' },
      { name: 'Aaron', relation: 'Brother and spokesman', reference: 'Exodus 4:14–16 · 7:7', certainty: 'explicit' },
      { name: 'Miriam', relation: 'Sister, who watches the basket', reference: 'Exodus 2:4 · 15:20', certainty: 'explicit' },
      { name: 'Sephora', relation: 'Wife, daughter of the priest of Madian', reference: 'Exodus 2:21', certainty: 'explicit' },
      { name: 'Gersam', relation: 'Son', reference: 'Exodus 2:22', certainty: 'explicit' },
      { name: 'Jethro', relation: 'Father-in-law, priest of Madian', reference: 'Exodus 3:1', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'The king he confronts', reference: 'Exodus 5:1–5', certainty: 'explicit' },
    ],
    events: [
      { chapter: 6, label: 'The birth and hiding' },
      { chapter: 8, label: 'Drawn out of the water' },
      { chapter: 9, label: 'The killing of the Egyptian' },
      { chapter: 10, label: 'Flight to Madian' },
      { chapter: 12, label: 'Marriage to Sephora' },
      { chapter: 15, label: 'The burning bush' },
      { chapter: 20, label: 'The revelation of the Name' },
      { chapter: 25, label: 'Aaron is given' },
      { chapter: 29, label: 'Before Pharaoh' },
      { chapter: 31, label: '“Why hast thou sent me?”' },
    ],
    locations: ['goshen', 'nile', 'palace', 'brick-fields', 'midian', 'well-midian', 'horeb'],
    catechism: [
      { ref: 'CCC 62', summary: 'God formed Israel as his people by freeing them from slavery in Egypt and giving them his law through Moses.' },
      { ref: 'CCC 2575', summary: 'From the burning bush God calls Moses, and in the dialogue Moses learns how to pray.' },
      { ref: 'CCC 2577', summary: 'Moses intercedes for the people; his prayer prefigures the intercession of Christ.' },
    ],
    tradition:
      'Christian tradition reads Moses as a figure of Christ: the mediator, the shepherd, the one who leads a people out of slavery. The New Testament makes the comparison explicitly (John 1:17; Hebrews 3:1–6), while keeping Moses a servant and Christ the Son.',
  },
  aaron: {
    id: 'aaron',
    name: 'Aaron',
    altNames: ['Aaron, son of Amram', 'The brother of Moses'],
    line: 'Moses’ brother, given as his spokesman before the people and before Pharaoh',
    reference: 'Exodus 4:14–16 · 6:20',
    quote: 'Behold, he goeth forth to meet thee: and seeing thee, he will be glad in his heart.',
    quoteRef: 'Exodus 4:14',
    sections: [
      {
        label: 'The brother given',
        text: 'When Moses protests that he cannot speak, God names Aaron his brother. Aaron is already coming out to meet him, and he will speak the words Moses gives him.',
      },
      {
        label: 'The spokesman',
        text: 'Aaron meets Moses at the mountain of God, hears all the words of the Lord, and speaks them to the elders. Before Pharaoh he speaks for Moses.',
      },
      {
        label: 'The priest',
        text: 'Later in Exodus Aaron will be anointed priest. In Exodus 1–6 he is the brother and spokesman; the priestly role belongs to the passages that follow.',
      },
    ],
    relationships: [
      { name: 'Amram', relation: 'Father', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Jochabed', relation: 'Mother', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Moses', relation: 'Brother, whom he serves as spokesman', reference: 'Exodus 4:14–16', certainty: 'explicit' },
      { name: 'Miriam', relation: 'Sister', reference: 'Exodus 15:20', certainty: 'explicit' },
      { name: 'Elizabeth', relation: 'Wife, daughter of Aminadab', reference: 'Exodus 6:23', certainty: 'explicit' },
      { name: 'Nadab, Abihu, Eleazar and Ithamar', relation: 'Sons', reference: 'Exodus 6:23', certainty: 'explicit' },
    ],
    events: [
      { chapter: 25, label: 'Aaron is promised as spokesman' },
      { chapter: 28, label: 'Aaron meets Moses' },
      { chapter: 29, label: 'Before Pharaoh' },
    ],
    locations: ['egypt', 'horeb', 'palace'],
    catechism: [
      { ref: 'CCC 871', summary: 'Every vocation is a call from God, confirmed in the free response of the person and the service of the community.' },
      { ref: 'CCC 1541', summary: 'The priesthood of the Old Covenant is established through Aaron and his sons.' },
    ],
    tradition:
      'The letter to the Hebrews presents the Levitical priesthood as provisional and fulfilled in Christ (Hebrews 7). Exodus 1–6 only introduces Aaron as brother and spokesman; the project does not read the later priesthood back into these chapters.',
  },
  miriam: {
    id: 'miriam',
    name: 'Miriam',
    altNames: ['Mary (Douay–Rheims)', 'Miriam, sister of Aaron'],
    line: 'The sister who watches the basket, later named a prophetess',
    reference: 'Exodus 2:4 · 15:20',
    quote: 'So Mary the prophetess, the sister of Aaron, took a timbrel in her hand: and all the women went forth after her with timbrels and with dances.',
    quoteRef: 'Exodus 15:20',
    sections: [
      {
        label: 'The vigil',
        text: 'When the basket is placed among the reeds, the child’s sister stands at a distance to see what will happen. Exodus does not name her in this scene.',
      },
      {
        label: 'The name',
        text: 'She is named Miriam in Exodus 15:20, where she leads the women in song after the sea. Numbers 26:59 lists her among the children of Amram and Jochabed.',
      },
      {
        label: 'The prophetess',
        text: 'Her later role belongs to the exodus and the wilderness. In Exodus 1–6 she is the watching sister, a silent presence at the river.',
      },
    ],
    relationships: [
      { name: 'Amram', relation: 'Father', reference: 'Numbers 26:59', certainty: 'explicit' },
      { name: 'Jochabed', relation: 'Mother', reference: 'Numbers 26:59', certainty: 'explicit' },
      { name: 'Moses', relation: 'Brother', reference: 'Exodus 2:4 · 15:20', certainty: 'explicit' },
      { name: 'Aaron', relation: 'Brother', reference: 'Exodus 15:20', certainty: 'explicit' },
    ],
    events: [
      { chapter: 7, label: 'Watching the basket' },
      { chapter: 8, label: 'The princess finds the child' },
    ],
    locations: ['nile', 'goshen'],
    catechism: [
      { ref: 'CCC 64', summary: 'Holy women such as Miriam kept alive the hope of Israel’s salvation.' },
      { ref: 'CCC 489', summary: 'The Old Testament prepares for the role of women in salvation history, though always in ways ordered to Christ.' },
    ],
    tradition:
      'Miriam is venerated as a prophetess. The project names her only where Scripture names her, and does not invent her words at the river.',
  },
  jochebed: {
    id: 'jochebed',
    name: 'Jochebed',
    altNames: ['Jochabed (Douay–Rheims)', 'Mother of Moses'],
    line: 'The mother who hides her child and places him in the basket',
    reference: 'Exodus 2:1–3 · 6:20',
    quote: 'And she saw him to be a goodly child, and she hid him three months.',
    quoteRef: 'Exodus 2:2',
    sections: [
      {
        label: 'The mother',
        text: 'A woman of the house of Levi bears a son and sees that he is goodly. She hides him for three months, and when she can hide him no longer she makes a basket and lays him among the reeds.',
      },
      {
        label: 'The name',
        text: 'Her name is given later: Jochabed, daughter of Levi, wife of Amram, mother of Aaron and Moses (Exodus 6:20). Numbers 26:59 adds Miriam.',
      },
      {
        label: 'The cost',
        text: 'The text does not describe her feelings. It describes what she does: she hides, she makes, she places, she lets the river hold what she cannot keep.',
      },
    ],
    relationships: [
      { name: 'Amram', relation: 'Husband', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Moses', relation: 'Son', reference: 'Exodus 2:1–3 · 6:20', certainty: 'explicit' },
      { name: 'Aaron', relation: 'Son', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Miriam', relation: 'Daughter', reference: 'Numbers 26:59', certainty: 'explicit' },
      { name: 'Levi', relation: 'Father, according to Exodus 6:20', reference: 'Exodus 6:20', certainty: 'explicit' },
    ],
    events: [
      { chapter: 6, label: 'The child hidden' },
      { chapter: 7, label: 'The basket among the reeds' },
    ],
    locations: ['nile', 'goshen'],
    catechism: [
      { ref: 'CCC 2210', summary: 'The family is the first place where a child learns love, fidelity and the care owed to human life.' },
      { ref: 'CCC 2270', summary: 'Human life is sacred from its beginning; the preservation of the child is a work of justice and love.' },
    ],
  },
  amram: {
    id: 'amram',
    name: 'Amram',
    altNames: ['Amram, son of Caath'],
    line: 'The father of Moses and Aaron, named in the genealogy of Levi',
    reference: 'Exodus 6:18–20',
    quote: 'And Amram took to wife Jochabed his aunt by the father’s side: and she bore him Aaron and Moses.',
    quoteRef: 'Exodus 6:20',
    sections: [
      {
        label: 'The genealogy',
        text: 'Exodus 6 traces the house of Levi: Caath, then Amram, then Aaron and Moses. The genealogy establishes the family’s place in Israel, not a biography of Amram.',
      },
      {
        label: 'The father',
        text: 'Exodus 2 begins with “a man of the house of Levi” who takes a wife. The name Amram is supplied by the later genealogy. The text gives no account of his life.',
      },
    ],
    relationships: [
      { name: 'Caath', relation: 'Father', reference: 'Exodus 6:18', certainty: 'explicit' },
      { name: 'Jochabed', relation: 'Wife', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Moses', relation: 'Son', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Aaron', relation: 'Son', reference: 'Exodus 6:20', certainty: 'explicit' },
      { name: 'Miriam', relation: 'Daughter', reference: 'Numbers 26:59', certainty: 'explicit' },
    ],
    events: [{ chapter: 6, label: 'The house of Levi' }],
    locations: ['goshen'],
    catechism: [
      { ref: 'CCC 62', summary: 'God forms a people through families and generations; the genealogy is part of the story of salvation.' },
    ],
  },
  pharaoh: {
    id: 'pharaoh',
    name: 'Pharaoh',
    altNames: ['The king of Egypt', 'The new king who did not know Joseph'],
    line: 'The unnamed king who fears Israel, orders the children killed, and refuses to let the people go',
    reference: 'Exodus 1:8–5:23',
    quote: 'Who is the Lord, that I should hear his voice, and let Israel go? I know not the Lord, neither will I let Israel go.',
    quoteRef: 'Exodus 5:2',
    sections: [
      {
        label: 'The king who fears',
        text: 'A new king arises who did not know Joseph. He sees a numerous people and fears what they might do. His answer is oppression, then the murder of children.',
      },
      {
        label: 'The refusal',
        text: 'When Moses and Aaron ask for freedom, Pharaoh says he does not know the Lord and will not let Israel go. He increases the burden instead.',
      },
      {
        label: 'The unnamed king',
        text: 'Exodus gives no personal name. The project does not identify him with a known Egyptian ruler, because the chronology is disputed and the text does not supply the identification.',
      },
    ],
    relationships: [
      { name: 'Moses and Aaron', relation: 'The messengers he refuses', reference: 'Exodus 5:1–5', certainty: 'explicit' },
      { name: 'The midwives', relation: 'The women he commands', reference: 'Exodus 1:15–21', certainty: 'explicit' },
    ],
    events: [
      { chapter: 2, label: 'The new king' },
      { chapter: 4, label: 'The command to the midwives' },
      { chapter: 29, label: '“Who is the Lord?”' },
      { chapter: 30, label: 'The increased burden' },
    ],
    locations: ['palace', 'egypt'],
    catechism: [
      { ref: 'CCC 2242', summary: 'Civil authority is legitimate only within the moral order; an unjust command does not bind the conscience.' },
      { ref: 'CCC 2319', summary: 'No authority may command the killing of the innocent.' },
    ],
    tradition:
      'Later tradition and cinema have often given Pharaoh a name and a face. The biblical text does not. The figure here is an artistic reconstruction of an unnamed king.',
  },
  shiphrah: {
    id: 'shiphrah',
    name: 'Shiphrah',
    altNames: ['Sephora (Douay–Rheims)', 'One of the Hebrew midwives'],
    line: 'A Hebrew midwife who feared God and refused the king’s command',
    reference: 'Exodus 1:15–21',
    quote: 'But the midwives feared God, and did not do as the king of Egypt had commanded, but saved the men children.',
    quoteRef: 'Exodus 1:17',
    sections: [
      {
        label: 'Named',
        text: 'The king of Egypt speaks to the Hebrew midwives. The Douay–Rheims names them Sephora and Phua; many modern translations read Shiphrah and Puah.',
      },
      {
        label: 'The refusal',
        text: 'The midwives fear God and do not do as the king commands. They save the male children. The text says God dealt well with them because they feared him.',
      },
      {
        label: 'What is not said',
        text: 'Exodus gives no age, family or biography. The project does not invent one. Their courage is the whole of what the text gives us.',
      },
    ],
    relationships: [
      { name: 'Puah', relation: 'Fellow midwife', reference: 'Exodus 1:15', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'The king whose command she refuses', reference: 'Exodus 1:15–17', certainty: 'explicit' },
    ],
    events: [
      { chapter: 4, label: 'The king’s command' },
      { chapter: 5, label: 'The children saved' },
    ],
    locations: ['egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 1778', summary: 'Conscience is the judgment of reason by which a person recognises the moral quality of an act and chooses good.' },
      { ref: 'CCC 2319', summary: 'Every human life is sacred; the direct killing of the innocent is never permitted.' },
    ],
  },
  puah: {
    id: 'puah',
    name: 'Puah',
    altNames: ['Phua (Douay–Rheims)', 'One of the Hebrew midwives'],
    line: 'A Hebrew midwife who feared God and refused the king’s command',
    reference: 'Exodus 1:15–21',
    quote: 'And because the midwives feared God, he built them houses.',
    quoteRef: 'Exodus 1:21',
    sections: [
      {
        label: 'Named',
        text: 'The second midwife is called Phua in the Douay–Rheims and Puah in many modern translations. She stands with Shiphrah before the king.',
      },
      {
        label: 'The reward',
        text: 'The text says that because the midwives feared God, he built them houses. The reward is expressed in the ordinary language of family and household.',
      },
      {
        label: 'What is not said',
        text: 'No personal history is given. The project keeps her as the text keeps her: a named woman who feared God and saved children.',
      },
    ],
    relationships: [
      { name: 'Shiphrah', relation: 'Fellow midwife', reference: 'Exodus 1:15', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'The king whose command she refuses', reference: 'Exodus 1:15–17', certainty: 'explicit' },
    ],
    events: [
      { chapter: 4, label: 'The king’s command' },
      { chapter: 5, label: 'The children saved' },
    ],
    locations: ['egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 1778', summary: 'Conscience must be formed and followed; an unjust command to kill cannot be obeyed.' },
      { ref: 'CCC 1808', summary: 'Fortitude strengthens the resolve to do what is right in the face of danger and fear.' },
    ],
  },
  zipporah: {
    id: 'zipporah',
    name: 'Zipporah',
    altNames: ['Sephora (Douay–Rheims)', 'Daughter of the priest of Madian'],
    line: 'The woman Moses marries in Madian, mother of Gersam',
    reference: 'Exodus 2:21–22 · 4:24–26',
    quote: 'A bloody spouse thou art to me.',
    quoteRef: 'Exodus 4:25',
    sections: [
      {
        label: 'At the well',
        text: 'Moses defends the seven daughters of the priest of Madian and waters their flock. Their father gives Moses his daughter Sephora as wife.',
      },
      {
        label: 'The mother',
        text: 'She bears a son, and Moses calls him Gersam, saying: “I have been a stranger in a strange land.”',
      },
      {
        label: 'The lodging',
        text: 'On the road back to Egypt she circumcises her son and touches Moses’ feet with the foreskin, saying: “A bloody spouse thou art to me.” The passage is difficult, and the project does not invent an explanation.',
      },
    ],
    relationships: [
      { name: 'Jethro', relation: 'Father, priest of Madian', reference: 'Exodus 2:16–21 · 3:1', certainty: 'explicit' },
      { name: 'Moses', relation: 'Husband', reference: 'Exodus 2:21', certainty: 'explicit' },
      { name: 'Gersam', relation: 'Son', reference: 'Exodus 2:22', certainty: 'explicit' },
    ],
    events: [
      { chapter: 11, label: 'The well in Madian' },
      { chapter: 12, label: 'The marriage' },
      { chapter: 27, label: 'The lodging place' },
    ],
    locations: ['midian', 'well-midian', 'road'],
    catechism: [
      { ref: 'CCC 1601', summary: 'Marriage is a covenant of love and fidelity, willed by God from the beginning.' },
      { ref: 'CCC 2575', summary: 'God’s call reaches Moses through the ordinary life of marriage and family.' },
    ],
    tradition:
      'Later tradition expands Zipporah’s story considerably. The project stays with what Exodus says and marks the difficult passage at the lodging as difficult.',
  },
  gershom: {
    id: 'gershom',
    name: 'Gershom',
    altNames: ['Gersam (Douay–Rheims)', 'Son of Moses'],
    line: 'The son of Moses and Zipporah, whose name remembers exile',
    reference: 'Exodus 2:22 · 4:20',
    quote: 'I have been a stranger in a strange land.',
    quoteRef: 'Exodus 2:22',
    sections: [
      {
        label: 'The name',
        text: 'Moses calls his first son Gersam, saying: “I have been a stranger in a strange land.” The name carries the memory of exile in Madian.',
      },
      {
        label: 'The journey',
        text: 'Gersam travels with his parents towards Egypt. Exodus 4:20 speaks of “his sons” without naming the others here.',
      },
    ],
    relationships: [
      { name: 'Moses', relation: 'Father', reference: 'Exodus 2:22', certainty: 'explicit' },
      { name: 'Zipporah', relation: 'Mother', reference: 'Exodus 2:22', certainty: 'explicit' },
      { name: 'Jethro', relation: 'Grandfather', reference: 'Exodus 2:16–22 · 3:1', certainty: 'explicit' },
    ],
    events: [
      { chapter: 12, label: 'The birth' },
      { chapter: 26, label: 'The return to Egypt' },
    ],
    locations: ['midian', 'road'],
    catechism: [
      { ref: 'CCC 1', summary: 'God calls people by name and gathers them into a history of salvation.' },
    ],
  },
  jethro: {
    id: 'jethro',
    name: 'Jethro',
    altNames: ['Raguel (Exodus 2:18)', 'Reuel', 'The priest of Madian'],
    line: 'The priest of Madian, father of Zipporah, whose flock Moses keeps',
    reference: 'Exodus 2:16–21 · 3:1 · 4:18',
    quote: 'Now Moses fed the sheep of Jethro his father in law, the priest of Madian.',
    quoteRef: 'Exodus 3:1',
    sections: [
      {
        label: 'The priest of Madian',
        text: 'The priest of Madian has seven daughters. After Moses defends them at the well, he gives Moses his daughter Sephora and Moses dwells with him.',
      },
      {
        label: 'The names',
        text: 'Exodus 2:18 calls him Raguel; Exodus 3:1 calls him Jethro. Both names appear in the text. The project lists them together and does not pretend the question is settled.',
      },
      {
        label: 'The father-in-law',
        text: 'Moses keeps his flock and later asks his leave to return to Egypt. The text gives him a role, not a long biography.',
      },
    ],
    relationships: [
      { name: 'Zipporah', relation: 'Daughter', reference: 'Exodus 2:21', certainty: 'explicit' },
      { name: 'Moses', relation: 'Son-in-law and shepherd of his flock', reference: 'Exodus 3:1', certainty: 'explicit' },
      { name: 'Gersam', relation: 'Grandson', reference: 'Exodus 2:22', certainty: 'inferred' },
    ],
    events: [
      { chapter: 11, label: 'The well in Madian' },
      { chapter: 12, label: 'The marriage of Sephora' },
      { chapter: 13, label: 'The flock and the mountain' },
    ],
    locations: ['midian', 'well-midian', 'horeb'],
    catechism: [
      { ref: 'CCC 2570', summary: 'The patriarchs and their households live before God in trust, even in a foreign land.' },
    ],
    tradition:
      'The relation between Raguel, Jethro and Reuel is discussed in scholarship. The text itself uses more than one name, and the project keeps the names side by side rather than forcing a single identification.',
  },
  'pharaohs-daughter': {
    id: 'pharaohs-daughter',
    name: 'The daughter of Pharaoh',
    altNames: ['The princess', 'Unnamed in Exodus'],
    line: 'The woman who draws Moses out of the water and raises him in the king’s house',
    reference: 'Exodus 2:5–10',
    quote: 'And opening it, she saw the child: and behold, the babe was crying. She had compassion on him.',
    quoteRef: 'Exodus 2:6',
    sections: [
      {
        label: 'At the river',
        text: 'She comes down to bathe at the river with her maids. She sees the basket, sends a maid to fetch it, and opens it. The child weeps, and she has compassion on him.',
      },
      {
        label: 'The adoption',
        text: 'She calls him her son and names him Moses, because she drew him out of the water. The daughter of the king who ordered the child’s death becomes his protector.',
      },
      {
        label: 'What is not said',
        text: 'Exodus does not give her name, her age or the details of Moses’ upbringing. The project does not invent them.',
      },
    ],
    relationships: [
      { name: 'Pharaoh', relation: 'Father, the king of Egypt', reference: 'Exodus 2:5', certainty: 'explicit' },
      { name: 'Moses', relation: 'The child she draws out and raises', reference: 'Exodus 2:5–10', certainty: 'explicit' },
      { name: 'Miriam', relation: 'The child’s sister, who speaks to her', reference: 'Exodus 2:7–8', certainty: 'explicit' },
    ],
    events: [
      { chapter: 8, label: 'The child found' },
      { chapter: 8, label: 'The adoption' },
    ],
    locations: ['nile', 'palace'],
    catechism: [
      { ref: 'CCC 1700', summary: 'Every person is created in the image of God; compassion for a helpless child is a recognition of that dignity.' },
      { ref: 'CCC 2270', summary: 'The preservation of innocent life is a fundamental duty of justice.' },
    ],
  },
  elders: {
    id: 'elders',
    name: 'The elders of Israel',
    altNames: ['The ancients of the children of Israel'],
    line: 'The gathered leaders who hear the message and believe',
    reference: 'Exodus 3:16–18 · 4:29–31',
    quote: 'And the people believed. And they heard that the Lord had visited the children of Israel, and that he had looked upon their affliction: and falling down they adored.',
    quoteRef: 'Exodus 4:31',
    sections: [
      {
        label: 'The gathering',
        text: 'God tells Moses to gather the elders of Israel and to tell them that the Lord has appeared and will bring the people out. Moses and Aaron gather them, and Aaron speaks the words.',
      },
      {
        label: 'The response',
        text: 'The people believe and bow down. The text gives the response of a community, not the words of individual elders.',
      },
      {
        label: 'A group, not a portrait',
        text: 'The elders are a collective character. The project does not invent names or personalities for them.',
      },
    ],
    relationships: [
      { name: 'Moses and Aaron', relation: 'The messengers who gather them', reference: 'Exodus 4:29–31', certainty: 'explicit' },
      { name: 'The people of Israel', relation: 'The community they represent', reference: 'Exodus 3:16', certainty: 'explicit' },
    ],
    events: [
      { chapter: 21, label: 'The message for the elders' },
      { chapter: 28, label: 'The elders believe' },
    ],
    locations: ['goshen', 'egypt'],
    catechism: [
      { ref: 'CCC 62', summary: 'God forms a people, not only individuals; the elders represent the community’s reception of the promise.' },
      { ref: 'CCC 2575', summary: 'The dialogue at the bush bears fruit when the people receive the word through Moses and Aaron.' },
    ],
  },
}

/* ------------------------------------------------------------------ */
/* Family tree                                                          */
/* ------------------------------------------------------------------ */

export type Certainty = 'explicit' | 'inferred' | 'traditional'

export interface FamilyNode {
  id: string
  name: string
  douay?: string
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

/** Family bonds only. Kings, midwives and elders are narrative roles. */
export const EXODUS_FAMILY: FamilyNode[] = [
  { id: 'levi', name: 'Levi', generation: 0, sex: 'male', reference: 'Exodus 6:16', note: 'Son of Jacob and ancestor of the house from which Moses and Aaron come.', certainty: 'explicit' },
  { id: 'caath', name: 'Caath', douay: 'Caath', generation: 1, sex: 'male', reference: 'Exodus 6:16–18', note: 'Son of Levi, father of Amram in the genealogy of Exodus 6.', certainty: 'explicit' },
  { id: 'amram', name: 'Amram', generation: 2, sex: 'male', reference: 'Exodus 6:18–20', note: 'Son of Caath, husband of Jochabed, father of Aaron and Moses.', certainty: 'explicit', emphasis: true },
  { id: 'jochebed', name: 'Jochabed', douay: 'Jochabed', generation: 2, sex: 'female', reference: 'Exodus 2:1–3 · 6:20', note: 'Wife of Amram, mother of Aaron, Moses and Miriam. She hides the child and places him in the basket.', certainty: 'explicit', emphasis: true },
  { id: 'jethro', name: 'Jethro', douay: 'Jethro', generation: 2, sex: 'male', reference: 'Exodus 2:16–21 · 3:1', note: 'Priest of Madian, called Raguel in Exodus 2:18. Father of Sephora.', certainty: 'explicit' },
  { id: 'moses', name: 'Moses', generation: 3, sex: 'male', reference: 'Exodus 2:1–6:30', note: 'Son of Amram and Jochabed, preserved in the river, shepherd of Madian, called at the bush.', certainty: 'explicit', emphasis: true },
  { id: 'aaron', name: 'Aaron', generation: 3, sex: 'male', reference: 'Exodus 4:14–16 · 6:20', note: 'Brother of Moses and his spokesman before the people and before Pharaoh.', certainty: 'explicit', emphasis: true },
  { id: 'miriam', name: 'Miriam', douay: 'Mary', generation: 3, sex: 'female', reference: 'Exodus 2:4 · 15:20', note: 'Sister of Moses and Aaron. She watches the basket and is later called a prophetess.', certainty: 'explicit' },
  { id: 'zipporah', name: 'Zipporah', douay: 'Sephora', generation: 3, sex: 'female', reference: 'Exodus 2:21–22', note: 'Daughter of Jethro and wife of Moses, mother of Gersam.', certainty: 'explicit' },
  { id: 'elizabeth', name: 'Elizabeth', douay: 'Elizabeth', generation: 3, sex: 'female', reference: 'Exodus 6:23', note: 'Daughter of Aminadab, sister of Naasson, wife of Aaron.', certainty: 'explicit' },
  { id: 'gershom', name: 'Gershom', douay: 'Gersam', generation: 4, sex: 'male', reference: 'Exodus 2:22', note: 'Son of Moses and Sephora. His name remembers being a stranger in a strange land.', certainty: 'explicit' },
  { id: 'nadab', name: 'Nadab', generation: 4, sex: 'male', reference: 'Exodus 6:23', note: 'Son of Aaron and Elizabeth.', certainty: 'explicit' },
  { id: 'abihu', name: 'Abihu', generation: 4, sex: 'male', reference: 'Exodus 6:23', note: 'Son of Aaron and Elizabeth.', certainty: 'explicit' },
  { id: 'eleazar', name: 'Eleazar', generation: 4, sex: 'male', reference: 'Exodus 6:23', note: 'Son of Aaron and Elizabeth.', certainty: 'explicit' },
  { id: 'ithamar', name: 'Ithamar', generation: 4, sex: 'male', reference: 'Exodus 6:23', note: 'Son of Aaron and Elizabeth.', certainty: 'explicit' },
]

export const EXODUS_FAMILY_EDGES: FamilyEdge[] = [
  { from: 'levi', to: 'caath', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:16' },
  { from: 'caath', to: 'amram', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:18' },
  { from: 'amram', to: 'jochebed', kind: 'spouse', certainty: 'explicit', reference: 'Exodus 6:20' },
  { from: 'amram', to: 'moses', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:20' },
  { from: 'amram', to: 'aaron', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:20' },
  { from: 'amram', to: 'miriam', kind: 'parent', certainty: 'explicit', reference: 'Numbers 26:59' },
  { from: 'jochebed', to: 'moses', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:20' },
  { from: 'jochebed', to: 'aaron', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:20' },
  { from: 'jochebed', to: 'miriam', kind: 'parent', certainty: 'explicit', reference: 'Numbers 26:59' },
  { from: 'jethro', to: 'zipporah', kind: 'parent', certainty: 'explicit', reference: 'Exodus 2:21' },
  { from: 'moses', to: 'zipporah', kind: 'spouse', certainty: 'explicit', reference: 'Exodus 2:21' },
  { from: 'moses', to: 'gershom', kind: 'parent', certainty: 'explicit', reference: 'Exodus 2:22' },
  { from: 'zipporah', to: 'gershom', kind: 'parent', certainty: 'explicit', reference: 'Exodus 2:22' },
  { from: 'aaron', to: 'elizabeth', kind: 'spouse', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'aaron', to: 'nadab', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'aaron', to: 'abihu', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'aaron', to: 'eleazar', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'aaron', to: 'ithamar', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'elizabeth', to: 'nadab', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'elizabeth', to: 'abihu', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'elizabeth', to: 'eleazar', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
  { from: 'elizabeth', to: 'ithamar', kind: 'parent', certainty: 'explicit', reference: 'Exodus 6:23' },
]

export const EXODUS_FAMILY_BY_ID: Record<string, FamilyNode> = Object.fromEntries(
  EXODUS_FAMILY.map((node) => [node.id, node]),
)

/* ------------------------------------------------------------------ */
/* Places and the journey map                                           */
/* ------------------------------------------------------------------ */

export type LocationConfidence = 'biblical' | 'traditional' | 'proposed' | 'uncertain' | 'artistic'

export const CONFIDENCE_LABEL: Record<LocationConfidence, string> = {
  biblical: 'Biblical location',
  traditional: 'Traditional identification',
  proposed: 'Proposed location',
  uncertain: 'Uncertain',
  artistic: 'Artistic reconstruction',
}

export interface ExodusLocation {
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
  characters: ExodusProfileId[]
}

export const EXODUS_LOCATIONS: ExodusLocation[] = [
  {
    id: 'goshen',
    name: 'Goshen',
    biblicalName: 'Gessen',
    kind: 'region',
    region: 'The eastern Nile delta',
    description: 'The region where the family of Israel settles. Exodus begins with the people filling the land and ends this stage with the elders gathered there.',
    confidence: 'biblical',
    confidenceNote: 'Goshen is named in Genesis and Exodus. Its exact boundaries are not given, and its identification with a specific modern district is debated.',
    point: { x: 20, y: 36 },
    scripture: ['Exodus 1:1–7', 'Exodus 4:29–31'],
    stories: [{ chapter: 0, label: 'The family in Egypt' }, { chapter: 28, label: 'The elders believe' }],
    characters: ['moses', 'aaron', 'jochebed', 'amram', 'elders'],
  },
  {
    id: 'nile',
    name: 'The Nile',
    biblicalName: 'The river',
    kind: 'water',
    region: 'Egypt',
    description: 'The river where the basket is placed and where Pharaoh’s daughter finds the child. The text does not name the exact stretch of bank.',
    confidence: 'biblical',
    confidenceNote: 'The Nile is named. The specific place of the finding is not identified.',
    point: { x: 14, y: 48 },
    scripture: ['Exodus 1:22', 'Exodus 2:3–10'],
    stories: [{ chapter: 7, label: 'The basket among the reeds' }, { chapter: 8, label: 'The child found' }],
    characters: ['moses', 'jochebed', 'miriam', 'pharaohs-daughter'],
  },
  {
    id: 'palace',
    name: 'The house of Pharaoh',
    biblicalName: 'The king’s house',
    kind: 'site',
    region: 'Egypt',
    description: 'The royal court where Moses is raised, where the midwives are commanded, and where Moses and Aaron first confront the king. Exodus gives no location for it.',
    confidence: 'artistic',
    confidenceNote: 'The text says “the king’s house” but gives no site. The hall is an artistic reconstruction.',
    point: { x: 26, y: 52 },
    scripture: ['Exodus 1:15–22', 'Exodus 2:5–10', 'Exodus 5:1–5'],
    stories: [{ chapter: 4, label: 'The midwives before the king' }, { chapter: 8, label: 'Moses raised in the house' }, { chapter: 29, label: 'The first confrontation' }],
    characters: ['pharaoh', 'pharaohs-daughter', 'moses', 'aaron', 'shiphrah', 'puah'],
  },
  {
    id: 'brick-fields',
    name: 'The brick-fields',
    biblicalName: 'The works of the earth',
    kind: 'site',
    region: 'Egypt',
    description: 'The labour areas where Israel makes bricks and builds store-cities. The text names the work, not the exact sites.',
    confidence: 'artistic',
    confidenceNote: 'The labour is described; the precise location of the brick-yards is not. The scene is an artistic reconstruction.',
    point: { x: 34, y: 42 },
    scripture: ['Exodus 1:11–14', 'Exodus 5:6–14'],
    stories: [{ chapter: 3, label: 'The burden' }, { chapter: 30, label: 'No straw, the same bricks' }],
    characters: ['moses', 'aaron', 'elders'],
  },
  {
    id: 'pithom',
    name: 'Phithom',
    biblicalName: 'Phithom',
    kind: 'city',
    region: 'The eastern delta',
    description: 'One of the store-cities the Israelites are said to have built for Pharaoh.',
    confidence: 'proposed',
    confidenceNote: 'The name is biblical. The identification with Tell el-Retaba or another site is proposed, not certain.',
    point: { x: 40, y: 30 },
    scripture: ['Exodus 1:11'],
    stories: [{ chapter: 3, label: 'The store-cities' }],
    characters: ['elders'],
  },
  {
    id: 'ramesses',
    name: 'Ramesses',
    biblicalName: 'Ramesses',
    kind: 'city',
    region: 'The eastern delta',
    description: 'The second store-city named in Exodus 1:11. The name is not a secure date for the narrative, and its identification is debated.',
    confidence: 'proposed',
    confidenceNote: 'The biblical name is clear; the archaeology and the equation with Pi-Ramesses are disputed. The project does not use it to date the exodus.',
    point: { x: 16, y: 24 },
    scripture: ['Exodus 1:11'],
    stories: [{ chapter: 3, label: 'The store-cities' }],
    characters: ['elders'],
  },
  {
    id: 'midian',
    name: 'Madian',
    biblicalName: 'Madian',
    kind: 'region',
    region: 'The desert east of the gulf',
    description: 'The land where Moses flees, marries, and keeps the flock of Jethro. The text gives a region, not a site.',
    confidence: 'biblical',
    confidenceNote: 'Madian is named in the text. The location of the Midianite territory is discussed among scholars and is not fixed precisely.',
    point: { x: 68, y: 48 },
    scripture: ['Exodus 2:15–22', 'Exodus 3:1'],
    stories: [{ chapter: 10, label: 'The flight' }, { chapter: 12, label: 'The marriage' }],
    characters: ['moses', 'zipporah', 'jethro', 'gershom'],
  },
  {
    id: 'well-midian',
    name: 'The well of Madian',
    biblicalName: 'The well',
    kind: 'site',
    region: 'Madian',
    description: 'The well where Moses defends the daughters of the priest and waters their flock. No site is identified.',
    confidence: 'artistic',
    confidenceNote: 'The narrative gives a well but no location. The well in the scene is a reconstruction.',
    point: { x: 64, y: 54 },
    scripture: ['Exodus 2:16–20'],
    stories: [{ chapter: 11, label: 'The well' }],
    characters: ['moses', 'zipporah', 'jethro'],
  },
  {
    id: 'horeb',
    name: 'Horeb / Sinai',
    biblicalName: 'Horeb',
    kind: 'mountain',
    region: 'The desert of God',
    description: 'The mountain of God where Moses sees the burning bush and receives the call. Horeb and Sinai are names for the mountain in the Pentateuch.',
    confidence: 'traditional',
    confidenceNote: 'The mountain is named in the text. Its identification with Jebel Musa or another peak is a matter of tradition and debate; the project does not settle it.',
    point: { x: 80, y: 30 },
    scripture: ['Exodus 3:1–6', 'Exodus 4:27'],
    stories: [{ chapter: 15, label: 'The burning bush' }, { chapter: 20, label: 'The Name' }],
    characters: ['moses', 'aaron'],
  },
  {
    id: 'lodging',
    name: 'The lodging place',
    biblicalName: 'The inn on the way',
    kind: 'site',
    region: 'The road to Egypt',
    description: 'The place on the return journey where the difficult encounter of Exodus 4:24–26 takes place. The text gives no name.',
    confidence: 'uncertain',
    confidenceNote: 'The text says only “by the way, at the inn.” No site can be identified.',
    point: { x: 50, y: 42 },
    scripture: ['Exodus 4:24–26'],
    stories: [{ chapter: 27, label: 'At the lodging place' }],
    characters: ['moses', 'zipporah', 'gershom'],
  },
  {
    id: 'return-road',
    name: 'The road of return',
    biblicalName: 'The way',
    kind: 'region',
    region: 'Between Madian and Egypt',
    description: 'The route Moses takes back towards Egypt with Zipporah and his sons. The text gives no itinerary.',
    confidence: 'artistic',
    confidenceNote: 'The narrative implies a journey but names no road. The line on the map follows the narrative order, not a surveyed route.',
    point: { x: 56, y: 38 },
    scripture: ['Exodus 4:18–23'],
    stories: [{ chapter: 26, label: 'The return' }],
    characters: ['moses', 'zipporah', 'gershom'],
  },
]

export const EXODUS_LOCATION_BY_ID: Record<string, ExodusLocation> = Object.fromEntries(
  EXODUS_LOCATIONS.map((item) => [item.id, item]),
)

export interface JourneyStep {
  order: number
  location: string
  chapter: number
  label: string
  scripture: string
  note: string
}

/** The order of the narrative, not a travel itinerary. */
export const EXODUS_JOURNEY: JourneyStep[] = [
  { order: 1, location: 'goshen', chapter: 0, label: 'Goshen', scripture: 'Exodus 1:1–7', note: 'The family of Israel settles and grows in Egypt.' },
  { order: 2, location: 'nile', chapter: 6, label: 'The river', scripture: 'Exodus 2:1–4', note: 'A child is hidden, and a basket is placed among the reeds.' },
  { order: 3, location: 'palace', chapter: 8, label: 'The king’s house', scripture: 'Exodus 2:5–10', note: 'Pharaoh’s daughter draws Moses out and raises him.' },
  { order: 4, location: 'brick-fields', chapter: 9, label: 'The works', scripture: 'Exodus 2:11–14', note: 'Moses sees the affliction of his brethren and kills an Egyptian.' },
  { order: 5, location: 'midian', chapter: 10, label: 'Madian', scripture: 'Exodus 2:15', note: 'Moses flees from Pharaoh into the land of Madian.' },
  { order: 6, location: 'well-midian', chapter: 11, label: 'The well', scripture: 'Exodus 2:16–20', note: 'He defends the daughters of the priest and waters their flock.' },
  { order: 7, location: 'horeb', chapter: 14, label: 'Horeb', scripture: 'Exodus 3:1', note: 'Moses drives the flock to the mountain of God.' },
  { order: 8, location: 'horeb', chapter: 15, label: 'The bush', scripture: 'Exodus 3:2–6', note: 'The bush burns and is not consumed; the ground is holy.' },
  { order: 9, location: 'horeb', chapter: 20, label: 'The Name', scripture: 'Exodus 3:13–15', note: 'God reveals the divine name and sends Moses back.' },
  { order: 10, location: 'lodging', chapter: 27, label: 'The lodging', scripture: 'Exodus 4:24–26', note: 'A difficult encounter on the road back to Egypt.' },
  { order: 11, location: 'goshen', chapter: 28, label: 'The elders', scripture: 'Exodus 4:27–31', note: 'Moses and Aaron gather the elders, and the people believe.' },
  { order: 12, location: 'palace', chapter: 29, label: 'Before Pharaoh', scripture: 'Exodus 5:1–5', note: 'The first confrontation: Pharaoh refuses to let the people go.' },
]

export const JOURNEY_BY_LOCATION: Record<string, JourneyStep[]> = EXODUS_JOURNEY.reduce(
  (acc, step) => {
    acc[step.location] = acc[step.location] ? [...acc[step.location], step] : [step]
    return acc
  },
  {} as Record<string, JourneyStep[]>,
)
