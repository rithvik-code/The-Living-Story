/**
 * People, family, places and journey for Joseph — Genesis 37–50.
 *
 * Every relationship carries a certainty label:
 *   explicit    — stated in the biblical text
 *   inferred    — reasonably drawn from the text, but not stated
 *   traditional — a later identification or reading
 * Nothing here invents a family relationship. Narrative relationships
 * (master, prisoner, dreamer) are kept apart from family bonds.
 */

import type { CatechismNote } from './creation'

/* ---------- Character profiles ---------- */

export interface ProfileSection {
  label: string
  text: string
}

export type JosephProfileId =
  | 'joseph'
  | 'jacob'
  | 'rachel'
  | 'judah'
  | 'reuben'
  | 'simeon'
  | 'levi'
  | 'benjamin'
  | 'dan'
  | 'naphtali'
  | 'gad'
  | 'asher'
  | 'issachar'
  | 'zebulun'
  | 'potiphar'
  | 'potiphars-wife'
  | 'pharaoh'
  | 'cupbearer'
  | 'baker'
  | 'tamar'
  | 'er'
  | 'onan'
  | 'perez'
  | 'zerah'
  | 'aseneth'
  | 'manasseh'
  | 'ephraim'

export interface ProfileRelationship {
  name: string
  relation: string
  reference: string
  certainty: 'explicit' | 'inferred' | 'traditional'
}

export interface CharacterProfile {
  id: JosephProfileId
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

export const JOSEPH_PROFILES: Record<JosephProfileId, CharacterProfile> = {
  joseph: {
    id: 'joseph',
    name: 'Joseph',
    altNames: ['Joseph, son of Rachel', 'The dreamer', 'Zaphnath-Paaneah (Genesis 41:45)'],
    line: 'The favoured son, sold into Egypt, raised up to preserve his family',
    reference: 'Genesis 30:22–24 · 37–50',
    quote: 'I am Joseph, your brother, whom you sold into Egypt.',
    quoteRef: 'Genesis 45:4',
    sections: [
      {
        label: 'The favoured son',
        text: 'Joseph is the first son of Rachel, born after years of barrenness. His father loves him above the others and makes him a coat of divers colours. He dreams of sheaves and stars, and tells the dreams without hesitation.',
      },
      {
        label: 'Sold and enslaved',
        text: 'His brothers strip him, cast him into an empty pit and sell him to merchants going down to Egypt. There he serves Putiphar, rises in the house, refuses his master’s wife, and is imprisoned on a false charge.',
      },
      {
        label: 'Raised up',
        text: 'In prison he interprets the dreams of the cupbearer and the baker, and asks to be remembered. Two years later he is brought before Pharaoh, gives the glory to God, and is set over the whole land of Egypt.',
      },
      {
        label: 'The reveal and the mercy',
        text: 'When famine brings his brothers to Egypt, he tests them, weeps over them and finally says, “I am Joseph.” He does not deny the evil they did. He says that God turned it into good, and he feeds them instead of punishing them.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 37:3', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Mother, who dies at Benjamin’s birth', reference: 'Genesis 30:22–24 · 35:18', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Brother, son of the same mother', reference: 'Genesis 35:24', certainty: 'explicit' },
      { name: 'Judah', relation: 'Half-brother who proposes the sale, and later offers himself for Benjamin', reference: 'Genesis 37:26–27 · 44:33', certainty: 'explicit' },
      { name: 'Putiphar', relation: 'Master in Egypt', reference: 'Genesis 39:1', certainty: 'explicit' },
      { name: 'Aseneth', relation: 'Wife, daughter of the priest of Heliopolis', reference: 'Genesis 41:45', certainty: 'explicit' },
      { name: 'Manasseh and Ephraim', relation: 'Sons born in Egypt', reference: 'Genesis 41:50–52', certainty: 'explicit' },
    ],
    events: [
      { chapter: 3, label: 'The coat of divers colours' },
      { chapter: 4, label: 'The dream of the sheaves' },
      { chapter: 8, label: 'The pit at Dothan' },
      { chapter: 9, label: 'Sold into Egypt' },
      { chapter: 14, label: 'In the house of Putiphar' },
      { chapter: 15, label: 'The false accusation' },
      { chapter: 17, label: 'The cupbearer’s dream' },
      { chapter: 21, label: 'Before Pharaoh' },
      { chapter: 23, label: 'Over the granaries' },
      { chapter: 30, label: '“I am Joseph”' },
      { chapter: 36, label: '“You thought evil”' },
    ],
    locations: ['hebron', 'dothan', 'egypt', 'potiphar-house', 'prison', 'palace', 'goshen'],
    catechism: [
      { ref: 'CCC 312', summary: 'God can bring a good out of the consequences of evil, even moral evil, without being its cause.' },
      { ref: 'CCC 313', summary: 'God works all things for the good of those who love him, though the good may be hidden in suffering.' },
      { ref: 'CCC 2844', summary: 'Forgiveness chooses mercy and refuses to return evil for evil.' },
    ],
    tradition:
      'Christian tradition reads Joseph as a figure of Christ: the beloved son rejected by his brothers, sold, falsely accused, and raised up to save those who betrayed him. The New Testament uses his story as a pattern of providence in Acts 7:9–16, without turning every detail into an allegory.',
  },
  jacob: {
    id: 'jacob',
    name: 'Jacob',
    altNames: ['Israel', 'Jacob, son of Isaac'],
    line: 'The father of the twelve, who thought his favourite son was dead',
    reference: 'Genesis 37:1–50:14',
    quote: 'It is enough for me, if Joseph my son be yet living: I will go and see him before I die.',
    quoteRef: 'Genesis 45:28',
    sections: [
      {
        label: 'The father',
        text: 'Jacob loves Joseph above all his sons because he had him in his old age, and he makes him a coat of divers colours. The text names the favouritism plainly, and the brothers see it.',
      },
      {
        label: 'The grief',
        text: 'When the bloodied coat is brought to him, Jacob concludes that a beast has devoured his son. He tears his garments, refuses comfort, and says he will go down mourning to the grave. He does not know the truth.',
      },
      {
        label: 'The revival',
        text: 'When the brothers return with the news that Joseph is alive and governor of Egypt, his heart stands still. He sees the wagons, and his spirit revives. He journeys to Beersheba, where God speaks to him in the night.',
      },
      {
        label: 'The blessing and the end',
        text: 'In Goshen he blesses Pharaoh, adopts Joseph’s two sons, and gathers the twelve to speak over each one. He asks to be buried in the cave of Machpelah, and dies at a hundred and forty-seven.',
      },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Favourite son', reference: 'Genesis 37:3', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Beloved wife, mother of Joseph and Benjamin', reference: 'Genesis 29:18–30', certainty: 'explicit' },
      { name: 'Judah', relation: 'Son, who guarantees Benjamin’s safety', reference: 'Genesis 43:8–10', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Youngest son, kept at home', reference: 'Genesis 42:4', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'Host in Egypt; Jacob blesses him', reference: 'Genesis 47:7–10', certainty: 'explicit' },
    ],
    events: [
      { chapter: 3, label: 'The coat' },
      { chapter: 10, label: 'The grief of Jacob' },
      { chapter: 31, label: 'The news from Egypt' },
      { chapter: 32, label: 'Father and son reunited' },
      { chapter: 34, label: 'The blessings of the sons' },
      { chapter: 35, label: 'The death of Jacob' },
    ],
    locations: ['hebron', 'beersheba', 'goshen', 'machpelah'],
    catechism: [
      { ref: 'CCC 59', summary: 'The promise given to Abraham continues through the patriarchs and their families.' },
      { ref: 'CCC 2573', summary: 'God guides the patriarchs and accompanies them, even into a foreign land.' },
    ],
  },
  rachel: {
    id: 'rachel',
    name: 'Rachel',
    altNames: ['Rachel, daughter of Laban'],
    line: 'The beloved wife of Jacob, mother of Joseph and Benjamin',
    reference: 'Genesis 29:16–35:20 · 48:7',
    quote: 'And I buried her near the way of Ephrata, which by another name is called Bethlehem.',
    quoteRef: 'Genesis 48:7',
    sections: [
      {
        label: 'The beloved',
        text: 'Jacob serves fourteen years for Rachel, and the text says he loved her. She is barren for years and cries out in her grief. At last she bears Joseph and says, “The Lord give me another son.”',
      },
      {
        label: 'The death',
        text: 'She dies on the road to Ephrata while giving birth to Benjamin. Jacob buries her by the way, and the place is called Bethlehem. Her death is remembered in the blessing of Joseph’s sons.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Husband', reference: 'Genesis 29:28', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Son', reference: 'Genesis 30:23–24', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Son, at whose birth she dies', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Leah', relation: 'Sister and co-wife', reference: 'Genesis 29:16', certainty: 'explicit' },
    ],
    events: [{ chapter: 3, label: 'Joseph, son of Rachel' }],
    locations: ['hebron', 'bethlehem'],
    catechism: [
      { ref: 'CCC 489', summary: 'The faith and suffering of the women of the old covenant prepare for the faith of Mary.' },
    ],
  },
  judah: {
    id: 'judah',
    name: 'Judah',
    altNames: ['Juda (Douay–Rheims)'],
    line: 'The brother who proposed the sale, and later offered himself in Benjamin’s place',
    reference: 'Genesis 37:26–27 · 38 · 43–44 · 49:8–12',
    quote: 'Therefore I thy servant will stay instead of the boy in the service of my lord, and let the boy go up with his brethren.',
    quoteRef: 'Genesis 44:33',
    sections: [
      {
        label: 'The proposal',
        text: 'It is Judah who says that there is no profit in killing Joseph, and proposes selling him to the Ismaelites. The text records the reasoning and does not praise it.',
      },
      {
        label: 'Tamar',
        text: 'Judah leaves his brothers, marries a Canaanite woman, and loses two sons. He withholds Shelah from Tamar, and when she confronts him with the pledge he left, he says, “She is juster than I.”',
      },
      {
        label: 'The guarantee',
        text: 'When the famine presses and Benjamin must go to Egypt, Judah takes responsibility for him before his father. In Egypt he speaks the longest speech in Genesis, recounting the family’s grief and offering his own freedom.',
      },
      {
        label: 'The blessing',
        text: 'Jacob’s blessing gives Judah the sceptre and the lion. Christian tradition reads the promise of “him that is to be sent” in the light of Christ, while the text itself speaks first of the tribe and the royal line.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:35', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:35', certainty: 'explicit' },
      { name: 'Tamar', relation: 'Daughter-in-law, mother of Perez and Zerah', reference: 'Genesis 38:24–30', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Half-brother whom he proposed to sell', reference: 'Genesis 37:26–27', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Brother for whom he offers himself', reference: 'Genesis 44:33', certainty: 'explicit' },
    ],
    events: [
      { chapter: 9, label: 'The proposal to sell Joseph' },
      { chapter: 11, label: 'Judah departs from his brethren' },
      { chapter: 12, label: '“She is juster than I”' },
      { chapter: 29, label: 'Judah’s plea' },
      { chapter: 34, label: 'The sceptre of Judah' },
    ],
    locations: ['hebron', 'adullam', 'egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 1807', summary: 'Justice gives each person what is due; Judah’s confession and guarantee are acts of justice.' },
      { ref: 'CCC 64', summary: 'The Old Testament prepares for Christ; the line of Judah is read in that light.' },
    ],
  },
  reuben: {
    id: 'reuben',
    name: 'Reuben',
    altNames: ['Ruben (Douay–Rheims)'],
    line: 'The firstborn, who tried to save Joseph from death',
    reference: 'Genesis 37:21–22 · 42:22 · 49:3–4',
    quote: 'And Ruben hearing this, endeavoured to deliver him out of their hands, and said:',
    quoteRef: 'Genesis 37:21',
    sections: [
      {
        label: 'The attempt',
        text: 'Reuben hears the plot and intervenes. He does not speak of mercy in the abstract; he proposes the pit so that Joseph may be restored to his father. The text names his intention.',
      },
      {
        label: 'The memory',
        text: 'Years later, when the brothers are accused in Egypt, Reuben reminds them that he had warned them not to sin against the boy. He offers his own sons as surety for Benjamin, and Jacob refuses.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:32', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:32', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Brother whom he tried to save', reference: 'Genesis 37:21–22', certainty: 'explicit' },
    ],
    events: [
      { chapter: 7, label: 'Reuben intervenes' },
      { chapter: 26, label: '“We deserve to suffer”' },
    ],
    locations: ['hebron', 'dothan', 'egypt'],
    catechism: [
      { ref: 'CCC 1808', summary: 'Fortitude strengthens the resolve to do what is right even against the crowd.' },
    ],
  },
  simeon: {
    id: 'simeon',
    name: 'Simeon',
    altNames: ['Simeon, son of Leah'],
    line: 'The brother kept in Egypt until Benjamin should come',
    reference: 'Genesis 42:24 · 43:23 · 49:5–7',
    quote: 'And he turned himself away a little while, and wept: and returning he spoke to them.',
    quoteRef: 'Genesis 42:24',
    sections: [
      {
        label: 'Kept in Egypt',
        text: 'Joseph chooses Simeon to remain behind while the others carry grain home. The text does not explain the choice. Simeon is bound before them, and the brothers return without him.',
      },
      {
        label: 'The blessing',
        text: 'Jacob’s last words remember the violence of Simeon and Levi at Shechem. The blessing is a rebuke as much as a promise, and the tribe is later scattered in Israel.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:33', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:33', certainty: 'explicit' },
      { name: 'Levi', relation: 'Brother, with whom he acts at Shechem', reference: 'Genesis 34:25', certainty: 'explicit' },
    ],
    events: [
      { chapter: 26, label: 'Simeon kept in Egypt' },
      { chapter: 34, label: 'The blessing of Simeon' },
    ],
    locations: ['hebron', 'egypt'],
    catechism: [
      { ref: 'CCC 2306', summary: 'Every human life is sacred; violence cannot be justified by anger.' },
    ],
  },
  levi: {
    id: 'levi',
    name: 'Levi',
    altNames: ['Levi, son of Leah'],
    line: 'Brother of Simeon, and ancestor of the priestly tribe',
    reference: 'Genesis 29:34 · 34:25 · 49:5–7',
    quote: 'Simeon and Levi brethren: vessels of iniquity, waging war.',
    quoteRef: 'Genesis 49:5',
    sections: [
      {
        label: 'At Shechem',
        text: 'Levi and Simeon take vengeance for their sister Dinah, and Jacob remembers it at the end of his life. The text does not soften the deed.',
      },
      {
        label: 'The later tribe',
        text: 'Levi receives no tribal territory in the same way as the others. The priesthood of Aaron and the service of the tabernacle belong to later books, not to Genesis.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:34', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:34', certainty: 'explicit' },
      { name: 'Simeon', relation: 'Brother in the vengeance at Shechem', reference: 'Genesis 34:25', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Levi' }],
    locations: ['hebron'],
    catechism: [
      { ref: 'CCC 1544', summary: 'The priesthood of the old covenant is established later, in Aaron and the Levites.' },
    ],
  },
  benjamin: {
    id: 'benjamin',
    name: 'Benjamin',
    altNames: ['Benoni (Genesis 35:18)', 'Benjamin, son of the right hand'],
    line: 'The youngest son, kept at home, then tested in Egypt',
    reference: 'Genesis 35:16–20 · 42–45 · 49:27',
    quote: 'Taking the messes which they received of him: and the greater mess came to Benjamin, so that it exceeded by five parts.',
    quoteRef: 'Genesis 43:34',
    sections: [
      {
        label: 'The youngest',
        text: 'Benjamin is born on the road to Ephrata, and his mother Rachel dies in the birth. Jacob keeps him at home when the other brothers go to Egypt, because he fears to lose him too.',
      },
      {
        label: 'The test',
        text: 'Benjamin is brought to Egypt at Judah’s guarantee. At the meal his portion is five times the others, and the silver cup is found in his sack. He becomes the test of whether the brothers will abandon another favoured son.',
      },
      {
        label: 'The blessing',
        text: 'Jacob’s last word calls him a ravenous wolf. The image is fierce and brief; Genesis does not explain it further.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Mother, who dies at his birth', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Brother, son of the same mother', reference: 'Genesis 35:24', certainty: 'explicit' },
      { name: 'Judah', relation: 'Brother who guarantees his safety', reference: 'Genesis 43:8–10', certainty: 'explicit' },
    ],
    events: [
      { chapter: 27, label: 'Benjamin comes to Egypt' },
      { chapter: 28, label: 'The cup in his sack' },
      { chapter: 34, label: 'The blessing of Benjamin' },
    ],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 2204', summary: 'The family is the first place where faith and reconciliation are handed on.' },
    ],
  },
  dan: {
    id: 'dan',
    name: 'Dan',
    altNames: ['Dan, son of Bilhah'],
    line: 'Son of Rachel’s handmaid, one of the twelve',
    reference: 'Genesis 30:1–6 · 49:16–18',
    quote: 'Dan shall judge his people like another tribe in Israel.',
    quoteRef: 'Genesis 49:16',
    sections: [
      { label: 'The son', text: 'Dan is born to Bilhah, Rachel’s handmaid, and Rachel names him as her own vindication. He is one of the twelve who go down to Egypt.' },
      { label: 'The blessing', text: 'Jacob’s word speaks of judgment and of a serpent by the path. The image is difficult, and Genesis leaves it without explanation.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:5–6', certainty: 'explicit' },
      { name: 'Bilhah', relation: 'Mother', reference: 'Genesis 30:5', certainty: 'explicit' },
      { name: 'Naphtali', relation: 'Brother, son of the same mother', reference: 'Genesis 35:25', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Dan' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  naphtali: {
    id: 'naphtali',
    name: 'Naphtali',
    altNames: ['Nephthali (Douay–Rheims)'],
    line: 'Son of Bilhah, one of the twelve',
    reference: 'Genesis 30:7–8 · 49:21',
    quote: 'Nephtali, a hart let loose, and giving words of beauty.',
    quoteRef: 'Genesis 49:21',
    sections: [
      { label: 'The son', text: 'Naphtali is born to Bilhah, and Rachel names him after her struggle with her sister. The narrative gives no further scene of his own.' },
      { label: 'The blessing', text: 'Jacob’s word is short and open: a hart let loose, and words of beauty.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:7–8', certainty: 'explicit' },
      { name: 'Bilhah', relation: 'Mother', reference: 'Genesis 30:7', certainty: 'explicit' },
      { name: 'Dan', relation: 'Brother, son of the same mother', reference: 'Genesis 35:25', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Naphtali' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  gad: {
    id: 'gad',
    name: 'Gad',
    altNames: ['Gad, son of Zilpah'],
    line: 'Son of Leah’s handmaid, one of the twelve',
    reference: 'Genesis 30:9–11 · 49:19',
    quote: 'Gad, being girded, shall fight before him: and he himself shall be girded backward.',
    quoteRef: 'Genesis 49:19',
    sections: [
      { label: 'The son', text: 'Gad is born to Zilpah, Leah’s handmaid, and Leah names him for a company that has come.' },
      { label: 'The blessing', text: 'Jacob’s word is about raiders and pursuit. It is a tribal saying, not a scene in the story.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:10–11', certainty: 'explicit' },
      { name: 'Zilpah', relation: 'Mother', reference: 'Genesis 30:10', certainty: 'explicit' },
      { name: 'Asher', relation: 'Brother, son of the same mother', reference: 'Genesis 35:26', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Gad' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  asher: {
    id: 'asher',
    name: 'Asher',
    altNames: ['Aser (Douay–Rheims)'],
    line: 'Son of Zilpah, one of the twelve',
    reference: 'Genesis 30:12–13 · 49:20',
    quote: 'Aser, his bread shall be fat, and he shall yield dainties to kings.',
    quoteRef: 'Genesis 49:20',
    sections: [
      { label: 'The son', text: 'Asher is born to Zilpah, and Leah calls herself blessed because of him.' },
      { label: 'The blessing', text: 'Jacob’s word speaks of rich bread and royal delicacies. It looks to the tribe’s later place, not to an event in Joseph’s story.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:12–13', certainty: 'explicit' },
      { name: 'Zilpah', relation: 'Mother', reference: 'Genesis 30:12', certainty: 'explicit' },
      { name: 'Gad', relation: 'Brother, son of the same mother', reference: 'Genesis 35:26', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Asher' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  issachar: {
    id: 'issachar',
    name: 'Issachar',
    altNames: ['Issachar, son of Leah'],
    line: 'Son of Leah, one of the twelve',
    reference: 'Genesis 30:14–18 · 49:14–15',
    quote: 'Issachar shall be a strong ass lying down between the borders.',
    quoteRef: 'Genesis 49:14',
    sections: [
      { label: 'The son', text: 'Issachar is born to Leah after the episode of the mandrakes, and she names him for the reward God gave her.' },
      { label: 'The blessing', text: 'Jacob’s word speaks of strength and of labour under tribute. The text gives no scene of his own in Egypt.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:17–18', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 30:17', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Issachar' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  zebulun: {
    id: 'zebulun',
    name: 'Zebulun',
    altNames: ['Zabulon (Douay–Rheims)'],
    line: 'Son of Leah, one of the twelve',
    reference: 'Genesis 30:19–20 · 49:13',
    quote: 'Zabulon shall dwell on the sea shore, and in the road of ships, reaching as far as Sidon.',
    quoteRef: 'Genesis 49:13',
    sections: [
      { label: 'The son', text: 'Zebulun is born to Leah, and she names him for the good dowry God has given her.' },
      { label: 'The blessing', text: 'Jacob’s word places him by the sea and the trade routes. The tribal territories belong to later books.' },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:19–20', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 30:19', certainty: 'explicit' },
    ],
    events: [{ chapter: 34, label: 'The blessing of Zebulun' }],
    locations: ['hebron', 'egypt', 'goshen'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  potiphar: {
    id: 'potiphar',
    name: 'Putiphar',
    altNames: ['Potiphar', 'An officer of Pharaoh, chief captain of the army'],
    line: 'The Egyptian officer who buys Joseph, and later imprisons him',
    reference: 'Genesis 39:1–20',
    quote: 'And Joseph was brought into Egypt, and Putiphar an eunuch of Pharao, chief captain of the army, an Egyptian, bought him of the Ismaelites.',
    quoteRef: 'Genesis 39:1',
    sections: [
      { label: 'The master', text: 'Putiphar buys Joseph from the Ismaelites and sets him over his house. The text says that the Lord blessed the Egyptian’s house for Joseph’s sake.' },
      { label: 'The accusation', text: 'When his wife accuses Joseph, Putiphar believes her and puts Joseph in the prison where the king’s prisoners are held. The text does not say he investigated the charge.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Servant, then prisoner', reference: 'Genesis 39:1–20', certainty: 'explicit' },
      { name: 'Potiphar’s wife', relation: 'Wife, who accuses Joseph', reference: 'Genesis 39:7–20', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'Officer of the king', reference: 'Genesis 39:1', certainty: 'explicit' },
    ],
    events: [
      { chapter: 14, label: 'Joseph in his house' },
      { chapter: 15, label: 'The false accusation' },
    ],
    locations: ['potiphar-house', 'prison'],
    catechism: [
      { ref: 'CCC 2477', summary: 'False witness is a grave offence against truth and against the neighbour.' },
    ],
  },
  'potiphars-wife': {
    id: 'potiphars-wife',
    name: 'Putiphar’s wife',
    altNames: ['The mistress of the house (not named in Genesis)'],
    line: 'The woman who tries to entice Joseph and then accuses him',
    reference: 'Genesis 39:7–20',
    quote: 'And after many days his mistress cast her eyes on Joseph, and said: Lie with me.',
    quoteRef: 'Genesis 39:7',
    sections: [
      { label: 'The attempt', text: 'She presses Joseph day after day. He refuses, naming the sin against God rather than only the injury to his master.' },
      { label: 'The accusation', text: 'She keeps his garment and uses it as evidence. Her words to the household and to her husband turn the refusal into an assault. The text is clear that Joseph is innocent.' },
    ],
    relationships: [
      { name: 'Putiphar', relation: 'Husband', reference: 'Genesis 39:7', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Servant whom she accuses', reference: 'Genesis 39:7–20', certainty: 'explicit' },
    ],
    events: [{ chapter: 15, label: 'The accusation' }],
    locations: ['potiphar-house'],
    catechism: [
      { ref: 'CCC 2339', summary: 'Chastity requires respect for the dignity of every person.' },
      { ref: 'CCC 2477', summary: 'Slander and false witness are grave offences against truth.' },
    ],
  },
  pharaoh: {
    id: 'pharaoh',
    name: 'Pharaoh',
    altNames: ['The king of Egypt (not named in Genesis)'],
    line: 'The king who dreams, and sets Joseph over Egypt',
    reference: 'Genesis 41–47',
    quote: 'Behold, I have appointed thee over the whole land of Egypt.',
    quoteRef: 'Genesis 41:41',
    sections: [
      { label: 'The dreams', text: 'Pharaoh dreams of seven cows and seven ears of corn, and his wise men cannot interpret them. The cupbearer remembers Joseph.' },
      { label: 'The appointment', text: 'Pharaoh recognises the spirit of God in Joseph, sets him over his house and the land, and gives him the ring, the robe and the second chariot.' },
      { label: 'The host', text: 'He welcomes Joseph’s family, gives them the land of Goshen, and asks the brothers about their work. He is generous, and the text does not turn him into a believer.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Servant, then governor of Egypt', reference: 'Genesis 41:41', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Guest, whom Jacob blesses', reference: 'Genesis 47:7–10', certainty: 'explicit' },
    ],
    events: [
      { chapter: 19, label: 'The dreams of Pharaoh' },
      { chapter: 22, label: 'Joseph is appointed' },
      { chapter: 33, label: 'The family settles in Goshen' },
    ],
    locations: ['palace', 'goshen'],
    catechism: [
      { ref: 'CCC 218', summary: 'God’s election is free; Joseph is raised without any claim of his own.' },
      { ref: 'CCC 1807', summary: 'Authority is a service of justice, judged by how it feeds the hungry.' },
    ],
  },
  cupbearer: {
    id: 'cupbearer',
    name: 'The chief cupbearer',
    altNames: ['The chief butler (Douay–Rheims)'],
    line: 'The royal servant whose dream Joseph interprets, and who forgets him',
    reference: 'Genesis 40:1–23 · 41:9–13',
    quote: 'Only remember me, when it shall be well with thee, and do me this kindness: to put Pharao in mind to take me out of this prison.',
    quoteRef: 'Genesis 40:14',
    sections: [
      { label: 'The dream', text: 'He dreams of a vine with three branches, and Joseph interprets it as three days and restoration to his office.' },
      { label: 'The forgetting', text: 'He is restored, and he forgets Joseph. Two years pass before Pharaoh’s dream makes him remember.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Fellow prisoner who interprets his dream', reference: 'Genesis 40:5–15', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'Master', reference: 'Genesis 40:1–2', certainty: 'explicit' },
    ],
    events: [
      { chapter: 17, label: 'The cupbearer’s dream' },
      { chapter: 21, label: 'He remembers Joseph' },
    ],
    locations: ['prison', 'palace'],
    catechism: [
      { ref: 'CCC 2116', summary: 'The interpretation is God-given, not a technique of divination.' },
      { ref: 'CCC 1817', summary: 'Hope endures when gratitude is forgotten.' },
    ],
  },
  baker: {
    id: 'baker',
    name: 'The chief baker',
    altNames: ['The chief baker (not named in Genesis)'],
    line: 'The royal servant whose dream ends in death',
    reference: 'Genesis 40:16–22',
    quote: 'The chief baker seeing that he had wisely interpreted the dream, said: I also dreamed a dream, That I had three baskets of meal upon my head:',
    quoteRef: 'Genesis 40:16',
    sections: [
      { label: 'The dream', text: 'He dreams of three baskets of meal, with birds eating from the top one. Joseph gives the interpretation without softening it: three days, and death.' },
      { label: 'The outcome', text: 'On Pharaoh’s birthday the cupbearer is restored and the baker is hanged. The text reports it and does not stage it.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Fellow prisoner who interprets his dream', reference: 'Genesis 40:16–19', certainty: 'explicit' },
      { name: 'Pharaoh', relation: 'Master', reference: 'Genesis 40:1–2', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The baker’s dream' }],
    locations: ['prison'],
    catechism: [
      { ref: 'CCC 2116', summary: 'Dreams are not a tool for controlling outcomes; Joseph delivers the word he is given.' },
    ],
  },
  tamar: {
    id: 'tamar',
    name: 'Tamar',
    altNames: ['Thamar (Douay–Rheims)', 'Tamar, daughter-in-law of Judah'],
    line: 'The widow who acted to secure the child and place the family owed her',
    reference: 'Genesis 38',
    quote: 'By the man, to whom these things belong, I am with child. See whose ring, and bracelet, and staff this is.',
    quoteRef: 'Genesis 38:25',
    sections: [
      {
        label: 'The widow',
        text: 'Tamar is given to Er, then to Onan after Er dies, and then told to wait in her father’s house for Shelah. Judah fears that Shelah will die too, and the wait becomes an indefinite exile.',
      },
      {
        label: 'The pledge',
        text: 'When Judah comes to Timnah, Tamar takes off her widow’s garments, covers herself with a veil, and asks for the pledge of a ring, a bracelet and a staff. The text records the plan without inventing her words beyond the scene.',
      },
      {
        label: 'The recognition',
        text: 'When she is accused, she sends the pledge to Judah rather than denouncing him publicly. He acknowledges it and says, “She is juster than I.” She bears Perez and Zerah.',
      },
    ],
    relationships: [
      { name: 'Judah', relation: 'Father-in-law', reference: 'Genesis 38:6–26', certainty: 'explicit' },
      { name: 'Er', relation: 'First husband', reference: 'Genesis 38:6', certainty: 'explicit' },
      { name: 'Onan', relation: 'Second husband', reference: 'Genesis 38:8', certainty: 'explicit' },
      { name: 'Perez and Zerah', relation: 'Sons', reference: 'Genesis 38:27–30', certainty: 'explicit' },
    ],
    events: [
      { chapter: 11, label: 'Tamar in her father’s house' },
      { chapter: 12, label: '“She is juster than I”' },
      { chapter: 13, label: 'Perez and Zerah' },
    ],
    locations: ['adullam', 'tamar-town'],
    catechism: [
      { ref: 'CCC 1807', summary: 'Justice requires giving each person their due; Tamar is denied the protection and future the family owes her.' },
      { ref: 'CCC 1430', summary: 'Conversion begins with seeing one’s own sin honestly, as Judah does here.' },
    ],
    tradition:
      'Tamar is named in the genealogy of Jesus in Matthew 1:3. Christian tradition reads her story as part of the flawed human line through which God prepared the birth of Christ, not as an endorsement of every act in it.',
  },
  er: {
    id: 'er',
    name: 'Er',
    altNames: ['Her (Douay–Rheims)', 'Er, firstborn of Judah'],
    line: 'The firstborn son of Judah, who dies before Tamar bears a child',
    reference: 'Genesis 38:3–7',
    quote: 'And Her, the firstborn of Juda, was wicked in the sight of the Lord: and was slain by him.',
    quoteRef: 'Genesis 38:7',
    sections: [
      { label: 'The firstborn', text: 'Er is born to Judah and the Canaanite woman, and is given Tamar as his wife. The text calls him wicked and says the Lord slew him, without giving the detail of his sin.' },
    ],
    relationships: [
      { name: 'Judah', relation: 'Father', reference: 'Genesis 38:3', certainty: 'explicit' },
      { name: 'Tamar', relation: 'Wife', reference: 'Genesis 38:6', certainty: 'explicit' },
      { name: 'Onan', relation: 'Brother', reference: 'Genesis 38:4', certainty: 'explicit' },
    ],
    events: [{ chapter: 11, label: 'Judah departs from his brethren' }],
    locations: ['adullam'],
    catechism: [
      { ref: 'CCC 309', summary: 'Providence does not remove the reality of evil or the suffering it causes.' },
    ],
  },
  onan: {
    id: 'onan',
    name: 'Onan',
    altNames: ['Onan, son of Judah'],
    line: 'The second son of Judah, who refuses the duty of the levirate',
    reference: 'Genesis 38:4–10',
    quote: 'And therefore the Lord slew him, because he did a detestable thing.',
    quoteRef: 'Genesis 38:10',
    sections: [
      { label: 'The duty refused', text: 'Judah tells Onan to raise up seed for his brother. The text says he did a detestable thing, and that the Lord slew him. Genesis does not make his death a general rule for others.' },
    ],
    relationships: [
      { name: 'Judah', relation: 'Father', reference: 'Genesis 38:4', certainty: 'explicit' },
      { name: 'Tamar', relation: 'Sister-in-law, taken as wife for the levirate duty', reference: 'Genesis 38:8', certainty: 'explicit' },
      { name: 'Er', relation: 'Brother', reference: 'Genesis 38:4', certainty: 'explicit' },
    ],
    events: [{ chapter: 11, label: 'Judah departs from his brethren' }],
    locations: ['adullam'],
    catechism: [
      { ref: 'CCC 309', summary: 'Providence does not remove the reality of evil or the suffering it causes.' },
    ],
  },
  perez: {
    id: 'perez',
    name: 'Perez',
    altNames: ['Phares (Douay–Rheims)', 'Perez, son of Judah and Tamar'],
    line: 'The twin who broke through, ancestor of David and of Christ',
    reference: 'Genesis 38:27–30 · Ruth 4:18–22 · Matthew 1:3',
    quote: 'Why is the partition divided for thee? and therefore called his name Phares.',
    quoteRef: 'Genesis 38:29',
    sections: [
      { label: 'The birth', text: 'Tamar bears twins. The one who puts out his hand is marked with a scarlet thread, but the other comes forth first, and is named Perez, “a breach.”' },
      { label: 'The line', text: 'Perez becomes an ancestor of Boaz, Jesse and David, and so stands in the genealogy of Jesus in Matthew. The connection is made by later Scripture, not by Genesis 38 alone.' },
    ],
    relationships: [
      { name: 'Judah', relation: 'Father', reference: 'Genesis 38:29', certainty: 'explicit' },
      { name: 'Tamar', relation: 'Mother', reference: 'Genesis 38:29', certainty: 'explicit' },
      { name: 'Zerah', relation: 'Twin brother', reference: 'Genesis 38:30', certainty: 'explicit' },
    ],
    events: [{ chapter: 13, label: 'The line of Judah' }],
    locations: ['adullam', 'bethlehem'],
    catechism: [
      { ref: 'CCC 64', summary: 'The Old Testament prepares for Christ, and its genealogies are read in that light by the New Testament.' },
    ],
    tradition:
      'Matthew 1:3 names Tamar and Perez in the genealogy of Jesus. The line is a real human history, with sin and mercy in it, and the Church reads it as part of the preparation for the Incarnation.',
  },
  zerah: {
    id: 'zerah',
    name: 'Zerah',
    altNames: ['Zara (Douay–Rheims)', 'Zerah, twin of Perez'],
    line: 'The twin marked with the scarlet thread',
    reference: 'Genesis 38:30',
    quote: 'Afterwards his brother came out, on whose hand was the scarlet thread: and she called him Zara.',
    quoteRef: 'Genesis 38:30',
    sections: [
      { label: 'The scarlet thread', text: 'His hand comes out first, and the midwife ties a scarlet thread on it. He draws it back, and Perez is born before him. Zerah follows.' },
    ],
    relationships: [
      { name: 'Judah', relation: 'Father', reference: 'Genesis 38:30', certainty: 'explicit' },
      { name: 'Tamar', relation: 'Mother', reference: 'Genesis 38:30', certainty: 'explicit' },
      { name: 'Perez', relation: 'Twin brother', reference: 'Genesis 38:29', certainty: 'explicit' },
    ],
    events: [{ chapter: 13, label: 'The line of Judah' }],
    locations: ['adullam'],
    catechism: [{ ref: 'CCC 64', summary: 'The Old Testament prepares for Christ, and its genealogies are read in that light.' }],
  },
  aseneth: {
    id: 'aseneth',
    name: 'Aseneth',
    altNames: ['Aseneth, daughter of Putiphare'],
    line: 'The Egyptian wife given to Joseph, mother of Manasseh and Ephraim',
    reference: 'Genesis 41:45 · 41:50–52 · 46:20',
    quote: 'And he gave him to wife Aseneth the daughter of Putiphare priest of Heliopolis.',
    quoteRef: 'Genesis 41:45',
    sections: [
      { label: 'The marriage', text: 'Pharaoh gives Joseph an Egyptian name and an Egyptian wife. The text records the marriage as part of Joseph’s new life, without commenting on her religion or family.' },
      { label: 'The sons', text: 'She bears Manasseh and Ephraim. Their names carry Joseph’s memory of hardship and his fruitfulness in a foreign land.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Husband', reference: 'Genesis 41:45', certainty: 'explicit' },
      { name: 'Manasseh and Ephraim', relation: 'Sons', reference: 'Genesis 41:50–52', certainty: 'explicit' },
      { name: 'Putiphare', relation: 'Father, priest of Heliopolis', reference: 'Genesis 41:45', certainty: 'explicit' },
    ],
    events: [
      { chapter: 22, label: 'The appointment' },
      { chapter: 23, label: 'Manasseh and Ephraim' },
    ],
    locations: ['palace', 'goshen'],
    catechism: [
      { ref: 'CCC 59', summary: 'The promise continues through real families, including those formed in a foreign land.' },
    ],
    tradition:
      'Later Jewish and Christian traditions expand the figure of Aseneth considerably. This experience keeps to Genesis, which gives her name, her father and her sons, and nothing more.',
  },
  manasseh: {
    id: 'manasseh',
    name: 'Manasseh',
    altNames: ['Manasses (Douay–Rheims)', 'Manasseh, son of Joseph'],
    line: 'Firstborn son of Joseph, adopted by Jacob',
    reference: 'Genesis 41:50–52 · 48:1–20',
    quote: 'God hath made me to forget all my labours, and my father’s house.',
    quoteRef: 'Genesis 41:51',
    sections: [
      { label: 'The name', text: 'Joseph names him Manasseh because God has made him forget his hardship and his father’s house. The name is a memorial of pain and relief together.' },
      { label: 'The adoption', text: 'Jacob adopts Manasseh and Ephraim as his own sons. When Joseph places Manasseh at Jacob’s right hand, Jacob crosses his hands and gives the greater blessing to Ephraim.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Father', reference: 'Genesis 41:51', certainty: 'explicit' },
      { name: 'Aseneth', relation: 'Mother', reference: 'Genesis 41:50', certainty: 'explicit' },
      { name: 'Ephraim', relation: 'Brother', reference: 'Genesis 41:52', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Grandfather who adopts him', reference: 'Genesis 48:5', certainty: 'explicit' },
    ],
    events: [
      { chapter: 23, label: 'The birth of Manasseh' },
      { chapter: 34, label: 'The crossed hands' },
    ],
    locations: ['egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 59', summary: 'The patriarchal blessings carry the promise forward through the tribes.' },
    ],
  },
  ephraim: {
    id: 'ephraim',
    name: 'Ephraim',
    altNames: ['Ephraim, son of Joseph'],
    line: 'Second son of Joseph, who receives the greater blessing',
    reference: 'Genesis 41:50–52 · 48:1–20',
    quote: 'God hath made me to grow in the land of my poverty.',
    quoteRef: 'Genesis 41:52',
    sections: [
      { label: 'The name', text: 'Joseph names him Ephraim because God has made him fruitful in the land of his affliction. The name turns suffering into a sign of life.' },
      { label: 'The crossed hands', text: 'Jacob puts his right hand on Ephraim, the younger, and his left on Manasseh. Joseph tries to move the hands, and Jacob refuses. The text says he set Ephraim before Manasseh.' },
      { label: 'The tribes', text: 'Ephraim and Manasseh are counted as tribes of Israel, and Joseph’s own name is not given a territory in the same list. The later history of the northern kingdom belongs to other books.' },
    ],
    relationships: [
      { name: 'Joseph', relation: 'Father', reference: 'Genesis 41:52', certainty: 'explicit' },
      { name: 'Aseneth', relation: 'Mother', reference: 'Genesis 41:50', certainty: 'explicit' },
      { name: 'Manasseh', relation: 'Brother', reference: 'Genesis 41:51', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Grandfather who blesses him with crossed hands', reference: 'Genesis 48:14–20', certainty: 'explicit' },
    ],
    events: [
      { chapter: 23, label: 'The birth of Ephraim' },
      { chapter: 34, label: 'The crossed hands' },
    ],
    locations: ['egypt', 'goshen'],
    catechism: [
      { ref: 'CCC 218', summary: 'God’s election is free and unexpected; the younger receives the greater blessing.' },
    ],
  },
}

/* ---------- Family tree ---------- */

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

/** Family bonds only. Masters, prisoners and dreamers are narrative roles. */
export const JOSEPH_FAMILY: FamilyNode[] = [
  { id: 'jacob', name: 'Jacob', douay: 'Jacob', generation: 0, sex: 'male', reference: 'Genesis 37:1–50:14', note: 'Israel, father of the twelve. He loves Joseph above the others, grieves him as dead, and is reunited with him in Egypt.', certainty: 'explicit', emphasis: true },
  { id: 'rachel', name: 'Rachel', generation: 0, sex: 'female', reference: 'Genesis 29:16–35:20', note: 'Beloved wife of Jacob, mother of Joseph and Benjamin. She dies at Benjamin’s birth and is buried near Bethlehem.', certainty: 'explicit' },
  { id: 'leah', name: 'Leah', douay: 'Lia', generation: 0, sex: 'female', reference: 'Genesis 29:16–35', note: 'Wife of Jacob, mother of Judah, Simeon, Levi and others. She is buried at Machpelah with Jacob.', certainty: 'explicit' },
  { id: 'bilhah', name: 'Bilhah', douay: 'Bala', generation: 0, sex: 'female', reference: 'Genesis 30:1–8', note: 'Rachel’s handmaid, mother of Dan and Naphtali.', certainty: 'explicit' },
  { id: 'zilpah', name: 'Zilpah', douay: 'Zelpha', generation: 0, sex: 'female', reference: 'Genesis 30:9–13', note: 'Leah’s handmaid, mother of Gad and Asher.', certainty: 'explicit' },
  { id: 'joseph', name: 'Joseph', generation: 1, sex: 'male', reference: 'Genesis 30:22–24 · 37–50', note: 'Son of Rachel, sold into Egypt, governor of the land, and the one who preserves his family.', certainty: 'explicit', emphasis: true },
  { id: 'benjamin', name: 'Benjamin', generation: 1, sex: 'male', reference: 'Genesis 35:16–20', note: 'Youngest son, born to Rachel on the road to Ephrata. He is kept at home, then brought to Egypt.', certainty: 'explicit' },
  { id: 'judah', name: 'Judah', douay: 'Juda', generation: 1, sex: 'male', reference: 'Genesis 29:35 · 38 · 44', note: 'Son of Leah. He proposes the sale, fathers Perez and Zerah by Tamar, and offers himself for Benjamin.', certainty: 'explicit', emphasis: true },
  { id: 'simeon', name: 'Simeon', generation: 1, sex: 'male', reference: 'Genesis 29:33 · 42:24', note: 'Son of Leah. He is kept in Egypt until Benjamin is brought down.', certainty: 'explicit' },
  { id: 'levi', name: 'Levi', generation: 1, sex: 'male', reference: 'Genesis 29:34', note: 'Son of Leah, ancestor of the priestly tribe.', certainty: 'explicit' },
  { id: 'reuben', name: 'Reuben', douay: 'Ruben', generation: 1, sex: 'male', reference: 'Genesis 29:32 · 37:21', note: 'Firstborn, son of Leah. He tries to save Joseph from death.', certainty: 'explicit' },
  { id: 'tamar', name: 'Tamar', douay: 'Thamar', generation: 1, sex: 'female', reference: 'Genesis 38', note: 'Daughter-in-law of Judah, mother of Perez and Zerah. She is named in the genealogy of Jesus.', certainty: 'explicit', emphasis: true },
  { id: 'aseneth', name: 'Aseneth', generation: 1, sex: 'female', reference: 'Genesis 41:45', note: 'Daughter of the priest of Heliopolis, given to Joseph as wife, mother of Manasseh and Ephraim.', certainty: 'explicit' },
  { id: 'manasseh', name: 'Manasseh', douay: 'Manasses', generation: 2, sex: 'male', reference: 'Genesis 41:51 · 48', note: 'Firstborn son of Joseph, adopted by Jacob. The greater blessing is given to his younger brother.', certainty: 'explicit' },
  { id: 'ephraim', name: 'Ephraim', generation: 2, sex: 'male', reference: 'Genesis 41:52 · 48', note: 'Second son of Joseph, blessed with Jacob’s right hand. Ephraim and Manasseh are counted as tribes.', certainty: 'explicit', emphasis: true },
  { id: 'perez', name: 'Perez', douay: 'Phares', generation: 2, sex: 'male', reference: 'Genesis 38:29', note: 'Son of Judah and Tamar, ancestor of David and of Joseph, the husband of Mary.', certainty: 'explicit', emphasis: true },
  { id: 'zerah', name: 'Zerah', douay: 'Zara', generation: 2, sex: 'male', reference: 'Genesis 38:30', note: 'Twin brother of Perez, marked with the scarlet thread.', certainty: 'explicit' },
  { id: 'er', name: 'Er', douay: 'Her', generation: 1, sex: 'male', reference: 'Genesis 38:3–7', note: 'Firstborn of Judah and first husband of Tamar. The text says he was wicked and died.', certainty: 'explicit' },
  { id: 'onan', name: 'Onan', generation: 1, sex: 'male', reference: 'Genesis 38:4–10', note: 'Second son of Judah. He refuses the levirate duty and dies.', certainty: 'explicit' },
]

export const JOSEPH_FAMILY_EDGES: FamilyEdge[] = [
  { from: 'jacob', to: 'rachel', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:28' },
  { from: 'jacob', to: 'leah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:23–28' },
  { from: 'jacob', to: 'bilhah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 30:3–4' },
  { from: 'jacob', to: 'zilpah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 30:9' },
  { from: 'jacob', to: 'joseph', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:23–24' },
  { from: 'rachel', to: 'joseph', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:23' },
  { from: 'jacob', to: 'benjamin', kind: 'parent', certainty: 'explicit', reference: 'Genesis 35:18' },
  { from: 'rachel', to: 'benjamin', kind: 'parent', certainty: 'explicit', reference: 'Genesis 35:18' },
  { from: 'jacob', to: 'judah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:35' },
  { from: 'leah', to: 'judah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:35' },
  { from: 'jacob', to: 'simeon', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:33' },
  { from: 'leah', to: 'simeon', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:33' },
  { from: 'jacob', to: 'levi', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:34' },
  { from: 'leah', to: 'levi', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:34' },
  { from: 'jacob', to: 'reuben', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:32' },
  { from: 'leah', to: 'reuben', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:32' },
  { from: 'jacob', to: 'dan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:5–6' },
  { from: 'bilhah', to: 'dan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:5' },
  { from: 'jacob', to: 'naphtali', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:7–8' },
  { from: 'bilhah', to: 'naphtali', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:7' },
  { from: 'jacob', to: 'gad', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:10–11' },
  { from: 'zilpah', to: 'gad', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:10' },
  { from: 'jacob', to: 'asher', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:12–13' },
  { from: 'zilpah', to: 'asher', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:12' },
  { from: 'judah', to: 'er', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:3' },
  { from: 'judah', to: 'onan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:4' },
  { from: 'judah', to: 'perez', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:29' },
  { from: 'tamar', to: 'perez', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:29' },
  { from: 'judah', to: 'zerah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:30' },
  { from: 'tamar', to: 'zerah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:30' },
  { from: 'er', to: 'tamar', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 38:6' },
  { from: 'onan', to: 'tamar', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 38:8' },
  { from: 'joseph', to: 'aseneth', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 41:45' },
  { from: 'joseph', to: 'manasseh', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:51' },
  { from: 'aseneth', to: 'manasseh', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:50' },
  { from: 'joseph', to: 'ephraim', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:52' },
  { from: 'aseneth', to: 'ephraim', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:50' },
]

export const JOSEPH_FAMILY_BY_ID: Record<string, FamilyNode> = Object.fromEntries(
  JOSEPH_FAMILY.map((node) => [node.id, node]),
)

/* ---------- The tribes ---------- */

export interface TribeRecord {
  id: string
  name: string
  douay: string
  mother: string
  motherId: string
  order: number
  meaning: string
  blessing: string
  note: string
}

/**
 * The twelve as Genesis lists them. Joseph is represented by Ephraim and
 * Manasseh in the tribal lists of Numbers and Joshua; Genesis itself keeps
 * Joseph as one of the twelve sons and then adopts his two sons.
 */
export const JOSEPH_TRIBES: TribeRecord[] = [
  { id: 'reuben', name: 'Reuben', douay: 'Ruben', mother: 'Leah', motherId: 'leah', order: 1, meaning: '“The Lord has seen my affliction”', blessing: 'Genesis 49:3–4', note: 'Firstborn; the birthright does not remain with him.' },
  { id: 'simeon', name: 'Simeon', douay: 'Simeon', mother: 'Leah', motherId: 'leah', order: 2, meaning: '“The Lord heard that I was hated”', blessing: 'Genesis 49:5–7', note: 'His violence at Shechem is remembered in the blessing.' },
  { id: 'levi', name: 'Levi', douay: 'Levi', mother: 'Leah', motherId: 'leah', order: 3, meaning: '“Now my husband will be joined to me”', blessing: 'Genesis 49:5–7', note: 'The priestly tribe is organised later; Levi receives no ordinary territory.' },
  { id: 'judah', name: 'Judah', douay: 'Juda', mother: 'Leah', motherId: 'leah', order: 4, meaning: '“Now I will praise the Lord”', blessing: 'Genesis 49:8–12', note: 'The royal line of David, and of Christ, comes from Judah.' },
  { id: 'dan', name: 'Dan', douay: 'Dan', mother: 'Bilhah', motherId: 'bilhah', order: 5, meaning: '“God has judged me”', blessing: 'Genesis 49:16–18', note: 'Son of Rachel’s handmaid.' },
  { id: 'naphtali', name: 'Naphtali', douay: 'Nephthali', mother: 'Bilhah', motherId: 'bilhah', order: 6, meaning: '“I have wrestled with my sister”', blessing: 'Genesis 49:21', note: 'Son of Rachel’s handmaid.' },
  { id: 'gad', name: 'Gad', douay: 'Gad', mother: 'Zilpah', motherId: 'zilpah', order: 7, meaning: '“Happily”', blessing: 'Genesis 49:19', note: 'Son of Leah’s handmaid.' },
  { id: 'asher', name: 'Asher', douay: 'Aser', mother: 'Zilpah', motherId: 'zilpah', order: 8, meaning: '“Blessed am I”', blessing: 'Genesis 49:20', note: 'Son of Leah’s handmaid.' },
  { id: 'issachar', name: 'Issachar', douay: 'Issachar', mother: 'Leah', motherId: 'leah', order: 9, meaning: '“God has given me my hire”', blessing: 'Genesis 49:14–15', note: 'Son of Leah.' },
  { id: 'zebulun', name: 'Zebulun', douay: 'Zabulon', mother: 'Leah', motherId: 'leah', order: 10, meaning: '“God has endowed me with a good dowry”', blessing: 'Genesis 49:13', note: 'Son of Leah.' },
  { id: 'joseph', name: 'Joseph', douay: 'Joseph', mother: 'Rachel', motherId: 'rachel', order: 11, meaning: '“The Lord give me another son”', blessing: 'Genesis 49:22–26', note: 'In the tribal lists his two sons, Ephraim and Manasseh, are counted in his place.' },
  { id: 'benjamin', name: 'Benjamin', douay: 'Benjamin', mother: 'Rachel', motherId: 'rachel', order: 12, meaning: '“Son of the right hand”', blessing: 'Genesis 49:27', note: 'Youngest son; Rachel dies at his birth.' },
]

export const TRIBAL_TREATMENT = [
  'Genesis 49 blesses twelve sons. The tribal territories and the later organisation of the tribes belong to Exodus, Numbers, Joshua and the historical books.',
  'Levi is not given an ordinary territory in the later lists; the priesthood and the cities of the Levites are established after Sinai.',
  'In Numbers 1 and Joshua 13–19, the tribe of Joseph is represented by Ephraim and Manasseh. Joseph’s name is not missing from Israel; it is carried by his two sons.',
  'Jacob crosses his hands in Genesis 48 and gives the greater blessing to Ephraim, the younger. The text says he set Ephraim before Manasseh, and Joseph does not correct him again.',
  'Ephraim later gives its name to the northern kingdom, but that political history is not part of Genesis and is not read back into Jacob’s blessing.',
]

/* ---------- The Judah line ---------- */

export interface GenealogyStep {
  name: string
  douay?: string
  reference: string
  note: string
  kind: 'judah' | 'perez' | 'david' | 'christ'
}

export const JUDAH_LINE: GenealogyStep[] = [
  { name: 'Judah and Tamar', douay: 'Juda and Thamar', reference: 'Genesis 38:24–30', note: 'The promise of the royal line begins in a family story marked by failure and mercy.', kind: 'judah' },
  { name: 'Perez', douay: 'Phares', reference: 'Genesis 38:29', note: 'Born first, though his twin’s hand came out before him.', kind: 'perez' },
  { name: 'Hezron', douay: 'Esron', reference: 'Ruth 4:18', note: 'The genealogy in Ruth begins the line from Perez.', kind: 'perez' },
  { name: 'Ram', douay: 'Aram', reference: 'Ruth 4:19', note: 'Also spelled Aram in some translations.', kind: 'perez' },
  { name: 'Amminadab', douay: 'Aminadab', reference: 'Ruth 4:19', note: 'Father of Nahshon, prince of Judah in the wilderness.', kind: 'perez' },
  { name: 'Nahshon', douay: 'Naasson', reference: 'Ruth 4:20', note: 'The line continues through the wilderness generation.', kind: 'perez' },
  { name: 'Salmon', douay: 'Salmon', reference: 'Ruth 4:20–21', note: 'Father of Boaz by Rahab, according to Matthew 1:5.', kind: 'perez' },
  { name: 'Boaz', douay: 'Booz', reference: 'Ruth 4:21', note: 'Husband of Ruth, and ancestor of David.', kind: 'perez' },
  { name: 'Obed', douay: 'Obed', reference: 'Ruth 4:21–22', note: 'Son of Boaz and Ruth.', kind: 'david' },
  { name: 'Jesse', douay: 'Isai', reference: 'Ruth 4:22', note: 'Father of David.', kind: 'david' },
  { name: 'David', douay: 'David', reference: 'Ruth 4:22 · 1 Samuel 16', note: 'King of Israel. The promise of the sceptre in Genesis 49:10 is read with his reign in view.', kind: 'david' },
  { name: 'Joseph, husband of Mary', douay: 'Joseph', reference: 'Matthew 1:16', note: 'The legal genealogy of Jesus runs through Joseph, of the house of David.', kind: 'christ' },
  { name: 'Jesus Christ', douay: 'Jesus', reference: 'Matthew 1:1–16', note: 'The Church reads the whole line as ordered to Christ, who fulfils the promise without abolishing its history.', kind: 'christ' },
]

/* ---------- The world map ---------- */

export type LocationConfidence = 'supported' | 'traditional' | 'uncertain' | 'artistic'

export const CONFIDENCE_LABEL: Record<LocationConfidence, string> = {
  supported: 'Strongly supported',
  traditional: 'Traditionally identified',
  uncertain: 'Uncertain',
  artistic: 'Artistic reconstruction',
}

export interface JosephLocation {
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
  characters: JosephProfileId[]
}

export const JOSEPH_LOCATIONS: JosephLocation[] = [
  {
    id: 'hebron',
    name: 'Hebron',
    biblicalName: 'Hebron',
    kind: 'city',
    region: 'The hill country of Judah',
    description: 'The family’s home in Canaan, and the vale from which Jacob sends Joseph to his brothers.',
    confidence: 'supported',
    confidenceNote: 'Hebron is well identified, and the tradition of the patriarchal tombs at Machpelah is ancient.',
    point: { x: 42, y: 46 },
    scripture: ['Genesis 37:14', 'Genesis 35:27'],
    stories: [{ chapter: 6, label: 'Sent from the vale of Hebron' }],
    characters: ['jacob', 'joseph'],
  },
  {
    id: 'sichem',
    name: 'Shechem',
    biblicalName: 'Sichem',
    kind: 'city',
    region: 'The central hill country',
    description: 'Where Joseph looks for his brothers, and a man directs him on to Dothan.',
    confidence: 'supported',
    confidenceNote: 'Shechem is securely identified at Tell Balata, though the Bronze and Iron Age remains are debated in detail.',
    point: { x: 48, y: 38 },
    scripture: ['Genesis 37:12–17'],
    stories: [{ chapter: 6, label: 'The road to Dothan' }],
    characters: ['joseph'],
  },
  {
    id: 'dothan',
    name: 'Dothan',
    biblicalName: 'Dothain',
    kind: 'site',
    region: 'North of Shechem',
    description: 'The place of the flocks, the pit and the sale. The text names it, and the site is identified with Tell Dothan.',
    confidence: 'supported',
    confidenceNote: 'Tell Dothan is the accepted identification; the pit itself is not located.',
    point: { x: 51, y: 31 },
    scripture: ['Genesis 37:17–28'],
    stories: [{ chapter: 8, label: 'The pit' }, { chapter: 9, label: 'The sale' }],
    characters: ['joseph', 'reuben', 'judah'],
  },
  {
    id: 'tamar-town',
    name: 'Tamar’s town',
    biblicalName: 'Not named',
    kind: 'site',
    region: 'The Shephelah',
    description: 'The place where Tamar sits by the road, and where Judah comes to her. Genesis does not name the settlement.',
    confidence: 'artistic',
    confidenceNote: 'The narrative gives Timnah and Adullam in the region, but not the exact place of the encounter.',
    point: { x: 35, y: 52 },
    scripture: ['Genesis 38:12–19'],
    stories: [{ chapter: 12, label: 'The pledge and the recognition' }],
    characters: ['tamar', 'judah'],
  },
  {
    id: 'adullam',
    name: 'Adullam',
    biblicalName: 'Adullam',
    kind: 'site',
    region: 'The Shephelah',
    description: 'Judah’s friend Hirah is from Adullam, and Judah goes there with his flocks at shearing time.',
    confidence: 'traditional',
    confidenceNote: 'Tell esh-Sheikh Madhkur is the usual identification, but the precise site is not certain.',
    point: { x: 33, y: 55 },
    scripture: ['Genesis 38:1–20'],
    stories: [{ chapter: 11, label: 'Judah departs' }],
    characters: ['judah', 'tamar', 'er', 'onan'],
  },
  {
    id: 'egypt',
    name: 'Egypt',
    biblicalName: 'Egypt',
    kind: 'region',
    region: 'The Nile valley',
    description: 'The land where Joseph is sold, imprisoned, raised and settled. The narrative gives the country, not a single residence.',
    confidence: 'supported',
    confidenceNote: 'Egypt is a well-known historical region. The specific house, prison and palace are not identified.',
    point: { x: 20, y: 62 },
    scripture: ['Genesis 37:36', 'Genesis 39–50'],
    stories: [{ chapter: 9, label: 'Into Egypt' }],
    characters: ['joseph', 'pharaoh', 'potiphar'],
  },
  {
    id: 'potiphar-house',
    name: 'The house of Putiphar',
    biblicalName: 'Not named',
    kind: 'site',
    region: 'Egypt',
    description: 'The household where Joseph serves, rises, refuses temptation and is accused.',
    confidence: 'artistic',
    confidenceNote: 'Genesis gives no location beyond “Egypt.” The house here is an artistic reconstruction.',
    point: { x: 24, y: 58 },
    scripture: ['Genesis 39:1–20'],
    stories: [{ chapter: 14, label: 'In the house' }, { chapter: 15, label: 'The accusation' }],
    characters: ['joseph', 'potiphar', 'potiphars-wife'],
  },
  {
    id: 'prison',
    name: 'The prison',
    biblicalName: 'Not named',
    kind: 'site',
    region: 'Egypt',
    description: 'Where the king’s prisoners are held, and where Joseph interprets two dreams.',
    confidence: 'artistic',
    confidenceNote: 'The text says only that it belonged to the captain of the guard. No site is identified.',
    point: { x: 22, y: 65 },
    scripture: ['Genesis 39:20–40:23'],
    stories: [{ chapter: 16, label: 'The prison' }],
    characters: ['joseph', 'cupbearer', 'baker'],
  },
  {
    id: 'palace',
    name: 'Pharaoh’s palace',
    biblicalName: 'Not named',
    kind: 'site',
    region: 'Egypt',
    description: 'The court where Joseph interprets the dreams and is set over the land.',
    confidence: 'artistic',
    confidenceNote: 'The narrative does not name the Delta or Theban residence. The architecture here is a reconstruction.',
    point: { x: 26, y: 61 },
    scripture: ['Genesis 41'],
    stories: [{ chapter: 21, label: 'Before Pharaoh' }, { chapter: 22, label: 'The appointment' }],
    characters: ['joseph', 'pharaoh'],
  },
  {
    id: 'nile',
    name: 'The Nile',
    biblicalName: 'The river',
    kind: 'water',
    region: 'Egypt',
    description: 'The river from which the seven cows come up in Pharaoh’s dream, and the water that makes the harvest possible.',
    confidence: 'supported',
    confidenceNote: 'The Nile is a known feature; the dream is symbolic and not a map of a specific stretch.',
    point: { x: 17, y: 60 },
    scripture: ['Genesis 41:1–4'],
    stories: [{ chapter: 19, label: 'Seven cows from the river' }],
    characters: ['pharaoh'],
  },
  {
    id: 'granary',
    name: 'The granaries',
    biblicalName: 'Not named',
    kind: 'site',
    region: 'Egypt',
    description: 'The store-cities where Joseph gathers grain through the seven years of plenty.',
    confidence: 'artistic',
    confidenceNote: 'Genesis says he stored grain in every city. The architecture is reconstructed, not identified.',
    point: { x: 30, y: 66 },
    scripture: ['Genesis 41:46–49'],
    stories: [{ chapter: 23, label: 'The years of plenty' }],
    characters: ['joseph'],
  },
  {
    id: 'goshen',
    name: 'Goshen',
    biblicalName: 'Gessen',
    kind: 'region',
    region: 'The eastern Nile Delta',
    description: 'The pasture land where Pharaoh settles Joseph’s family, and where Jacob and Joseph meet.',
    confidence: 'traditional',
    confidenceNote: 'The eastern Delta is the usual identification, but the exact borders are uncertain.',
    point: { x: 34, y: 55 },
    scripture: ['Genesis 45:10', 'Genesis 46:28–34', 'Genesis 47:1–11'],
    stories: [{ chapter: 32, label: 'The reunion' }, { chapter: 33, label: 'The settlement' }],
    characters: ['jacob', 'joseph', 'pharaoh'],
  },
  {
    id: 'machpelah',
    name: 'The cave of Machpelah',
    biblicalName: 'Machpelah',
    kind: 'site',
    region: 'Hebron',
    description: 'The burial place of Abraham and Sarah, Isaac and Rebekah, and Jacob and Leah. Jacob asks to be carried there.',
    confidence: 'traditional',
    confidenceNote: 'The cave under the Haram al-Khalil in Hebron is the ancient traditional site; the identification is not proved by archaeology.',
    point: { x: 41, y: 47 },
    scripture: ['Genesis 49:29–33', 'Genesis 50:12–13'],
    stories: [{ chapter: 35, label: 'The burial of Jacob' }],
    characters: ['jacob', 'joseph'],
  },
  {
    id: 'bethlehem',
    name: 'Bethlehem',
    biblicalName: 'Bethlehem',
    kind: 'city',
    region: 'Judah',
    description: 'The place near which Rachel is buried, “Ephrata, which by another name is called Bethlehem.”',
    confidence: 'traditional',
    confidenceNote: 'The traditional site of Rachel’s tomb is north of Bethlehem; the exact spot is not certain.',
    point: { x: 39, y: 49 },
    scripture: ['Genesis 35:19', 'Genesis 48:7'],
    stories: [{ chapter: 3, label: 'Rachel, mother of Joseph' }],
    characters: ['rachel'],
  },
]

export const JOSEPH_LOCATION_BY_ID: Record<string, JosephLocation> = Object.fromEntries(
  JOSEPH_LOCATIONS.map((location) => [location.id, location]),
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

/** The order of the narrative, not a travel itinerary. */
export const JOSEPH_JOURNEY: JourneyStep[] = [
  { order: 1, location: 'hebron', chapter: 3, label: 'Hebron', scripture: 'Genesis 37:1–11', note: 'Joseph is loved, given the coat, and dreams of sheaves and stars.' },
  { order: 2, location: 'dothan', chapter: 8, label: 'Dothan', scripture: 'Genesis 37:12–24', note: 'Sent to the flocks, he is stripped and cast into an empty pit.' },
  { order: 3, location: 'dothan', chapter: 9, label: 'The sale', scripture: 'Genesis 37:25–28', note: 'The brothers sell him to merchants going down to Egypt.' },
  { order: 4, location: 'hebron', chapter: 10, label: 'Back in Hebron', scripture: 'Genesis 37:29–36', note: 'The bloodied coat is brought to Jacob, who believes his son is dead.' },
  { order: 5, location: 'adullam', chapter: 11, label: 'Judah and Tamar', scripture: 'Genesis 38', note: 'Judah leaves his brothers; Tamar bears Perez and Zerah.' },
  { order: 6, location: 'potiphar-house', chapter: 14, label: 'Egypt', scripture: 'Genesis 39:1–20', note: 'Joseph serves Putiphar, refuses his wife, and is imprisoned.' },
  { order: 7, location: 'prison', chapter: 16, label: 'The prison', scripture: 'Genesis 39:21–40:23', note: 'He interprets two dreams and is forgotten by the cupbearer.' },
  { order: 8, location: 'palace', chapter: 21, label: 'Before Pharaoh', scripture: 'Genesis 41:1–45', note: 'He interprets the dreams and is set over the whole land.' },
  { order: 9, location: 'granary', chapter: 23, label: 'The years of plenty', scripture: 'Genesis 41:46–57', note: 'Grain is stored through seven years against the famine.' },
  { order: 10, location: 'palace', chapter: 25, label: 'The brothers come', scripture: 'Genesis 42–44', note: 'The brothers bow, Benjamin is tested, and Judah offers himself.' },
  { order: 11, location: 'goshen', chapter: 32, label: 'The reunion', scripture: 'Genesis 45:16–46:30', note: 'Jacob comes down, and father and son meet at Goshen.' },
  { order: 12, location: 'machpelah', chapter: 35, label: 'The burial', scripture: 'Genesis 49:29–50:14', note: 'Jacob dies and is carried to the cave of Machpelah.' },
  { order: 13, location: 'egypt', chapter: 37, label: 'The end of Genesis', scripture: 'Genesis 50:15–26', note: 'Joseph forgives his brothers and dies in Egypt, with the promise still ahead.' },
]

export const JOURNEY_BY_LOCATION: Record<string, JourneyStep[]> = JOSEPH_JOURNEY.reduce(
  (acc, step) => {
    acc[step.location] = acc[step.location] ? [...acc[step.location], step] : [step]
    return acc
  },
  {} as Record<string, JourneyStep[]>,
)
