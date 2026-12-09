/**
 * People, family, places and journey for Isaac, Jacob and Esau.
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

export type JacobProfileId =
  | 'isaac'
  | 'rebekah'
  | 'esau'
  | 'jacob'
  | 'laban'
  | 'leah'
  | 'rachel'
  | 'dinah'
  | 'reuben'
  | 'simeon'
  | 'levi'
  | 'judah'
  | 'dan'
  | 'naphtali'
  | 'gad'
  | 'asher'
  | 'issachar'
  | 'zebulun'
  | 'joseph'
  | 'benjamin'

export interface ProfileRelationship {
  name: string
  relation: string
  reference: string
  certainty: 'explicit' | 'inferred' | 'traditional'
}

export interface CharacterProfile {
  id: JacobProfileId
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

export const JACOB_PROFILES: Record<JacobProfileId, CharacterProfile> = {
  isaac: {
    id: 'isaac',
    name: 'Isaac',
    altNames: ['Isaac, son of the promise'],
    line: 'The child of the promise, father of two nations',
    reference: 'Genesis 21:1–35:29',
    quote: 'And Isaac besought the Lord for his wife, because she was barren: and he heard him.',
    quoteRef: 'Genesis 25:21',
    sections: [
      {
        label: 'The son of the promise',
        text: 'Isaac is born to Abraham and Sarah in their old age. He carries the wood up Moriah and is given back on the mountain. He marries Rebekah, and the promise passes to him: God blessed Isaac his son.',
      },
      {
        label: 'The father',
        text: 'He prays for Rebekah when she is barren, and the twins are born. He loves Esau because of his venison, and Rebekah loves Jacob. The favouritism is stated in the text, and it shapes the whole story.',
      },
      {
        label: 'The old man',
        text: 'Old and blind, he asks Esau for a meal and a blessing. He is deceived by Jacob, trembles when he learns it, and cannot take the blessing back. He blesses Esau too, with a different word.',
      },
      {
        label: 'The end',
        text: 'He lives a hundred and eighty years, and his sons Esau and Jacob bury him in the cave of Machpelah. The promise continues through Jacob.',
      },
    ],
    relationships: [
      { name: 'Rebekah', relation: 'Wife, brought from Mesopotamia', reference: 'Genesis 24:67', certainty: 'explicit' },
      { name: 'Esau', relation: 'Elder son', reference: 'Genesis 25:25', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Younger son', reference: 'Genesis 25:26', certainty: 'explicit' },
      { name: 'Abraham', relation: 'Father', reference: 'Genesis 21:3', certainty: 'explicit' },
      { name: 'Ishmael', relation: 'Half-brother; they bury Abraham together', reference: 'Genesis 25:9', certainty: 'explicit' },
    ],
    events: [
      { chapter: 2, label: 'The prayer for Rebekah' },
      { chapter: 4, label: 'The birth of the twins' },
      { chapter: 7, label: 'Gerar' },
      { chapter: 9, label: 'Beersheba' },
      { chapter: 10, label: 'The blessing of Jacob' },
      { chapter: 11, label: 'The blessing of Esau' },
      { chapter: 30, label: 'The death of Isaac' },
    ],
    locations: ['beersheba', 'gerar', 'hebron'],
    catechism: [
      { ref: 'CCC 59', summary: 'The promise to Abraham continues in Isaac, the son of the promise.' },
      { ref: 'CCC 2570', summary: 'Isaac’s prayer for Rebekah belongs to the prayer of the patriarchs.' },
    ],
  },
  rebekah: {
    id: 'rebekah',
    name: 'Rebekah',
    altNames: ['Rebecca (Douay–Rheims)'],
    line: 'The woman who said “I will go,” and who planned the deception',
    reference: 'Genesis 24–27',
    quote: 'Now therefore, my son, follow my counsel.',
    quoteRef: 'Genesis 27:8',
    sections: [
      {
        label: 'At the well',
        text: 'She comes to the well with a pitcher and offers water to a stranger and his camels. She is asked whether she will go, and she says, “I will go.” She leaves her country for a promise she has not seen.',
      },
      {
        label: 'The mother',
        text: 'She is barren for twenty years, and Isaac prays for her. When the twins struggle in her womb, she goes to consult the Lord and receives the oracle: the elder shall serve the younger.',
      },
      {
        label: 'The deception',
        text: 'She hears Isaac plan to bless Esau, and she arranges the deception of her own husband. She dresses Jacob in Esau’s garments and puts the skins on his hands. The text does not praise her, and it does not hide her.',
      },
      {
        label: 'The cost',
        text: 'She sends Jacob away to save his life, and the text does not record that she saw him again. Her favouritism and her scheme divide the family she was trying to protect.',
      },
    ],
    relationships: [
      { name: 'Isaac', relation: 'Husband', reference: 'Genesis 24:67', certainty: 'explicit' },
      { name: 'Esau', relation: 'Elder son', reference: 'Genesis 25:25', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Younger son', reference: 'Genesis 25:26', certainty: 'explicit' },
      { name: 'Laban', relation: 'Brother', reference: 'Genesis 24:29', certainty: 'explicit' },
      { name: 'Bathuel', relation: 'Father', reference: 'Genesis 24:15', certainty: 'explicit' },
    ],
    events: [
      { chapter: 2, label: 'The prayer for a child' },
      { chapter: 3, label: 'The oracle' },
      { chapter: 10, label: 'The deception of Isaac' },
      { chapter: 12, label: 'Jacob’s flight' },
    ],
    locations: ['beersheba', 'hebron', 'haran'],
    catechism: [
      { ref: 'CCC 489', summary: 'The faith of the women of the old covenant prepares for the faith of Mary.' },
      { ref: 'CCC 2482', summary: 'The deception she plans is a lie, whatever her intention.' },
    ],
  },
  esau: {
    id: 'esau',
    name: 'Esau',
    altNames: ['Edom', 'Esau the hunter'],
    line: 'The elder twin, a hunter, father of Edom',
    reference: 'Genesis 25:25–36:43',
    quote: 'Hast thou only one blessing, father? I beseech thee bless me also.',
    quoteRef: 'Genesis 27:38',
    sections: [
      {
        label: 'The firstborn',
        text: 'He comes out first, red and hairy, and he is called Esau. He grows up as a cunning hunter, a man of the field, and his father loves him for his venison.',
      },
      {
        label: 'The birthright',
        text: 'He comes in from the field faint and asks for the red pottage. He sells his birthright for it, and the text says he made little account of what he had sold. He is not a monster; he is a hungry man who did not count the cost.',
      },
      {
        label: 'The cry',
        text: 'He brings the meal and asks for the blessing, and it has already gone. He cries out with a great cry, receives a lesser blessing, and plans to kill his brother.',
      },
      {
        label: 'The reunion',
        text: 'Twenty years later he comes with four hundred men. He runs to Jacob, embraces him, and weeps. He refuses the gift, then accepts it. He goes back to Seir, and his descendants become Edom.',
      },
    ],
    relationships: [
      { name: 'Isaac', relation: 'Father', reference: 'Genesis 25:25', certainty: 'explicit' },
      { name: 'Rebekah', relation: 'Mother', reference: 'Genesis 25:25', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Twin brother, younger', reference: 'Genesis 25:26', certainty: 'explicit' },
      { name: 'Basemath and Judith', relation: 'Wives from the Hittites, named in Genesis 26:34', reference: 'Genesis 26:34', certainty: 'explicit' },
    ],
    events: [
      { chapter: 4, label: 'The birth' },
      { chapter: 5, label: 'The hunter' },
      { chapter: 6, label: 'The birthright' },
      { chapter: 11, label: 'Esau’s cry' },
      { chapter: 25, label: 'The reunion' },
      { chapter: 30, label: 'The generations of Esau' },
    ],
    locations: ['beersheba', 'seir', 'edom'],
    catechism: [
      { ref: 'CCC 59', summary: 'Esau becomes the father of Edom, while the promise continues through Jacob.' },
      { ref: 'CCC 1730', summary: 'His choice to sell the birthright is a free and responsible act.' },
    ],
  },
  jacob: {
    id: 'jacob',
    name: 'Jacob',
    altNames: ['Israel (Genesis 32:28)', 'Jacob, the one who grasps'],
    line: 'The younger twin, who becomes Israel',
    reference: 'Genesis 25:26–49:33',
    quote: 'I will not let thee go except thou bless me.',
    quoteRef: 'Genesis 32:26',
    sections: [
      {
        label: 'The younger',
        text: 'He is born holding his brother’s heel, and his name carries the image of grasping. He is a plain man who dwells in tents, and his mother loves him.',
      },
      {
        label: 'The bargain and the lie',
        text: 'He buys the birthright for pottage, and later takes the blessing by pretending to be Esau. The text does not present either act as noble. It shows a man who trusts his own cleverness more than God’s word.',
      },
      {
        label: 'Bethel and Haran',
        text: 'He flees, sleeps with a stone for a pillow, and sees the ladder. He works fourteen years for Rachel, is deceived by Laban, and becomes the father of twelve sons and a daughter.',
      },
      {
        label: 'The Jabbok',
        text: 'He wrestles all night, is wounded, and receives the name Israel. He limps into the sunrise, and meets Esau with fear and with a gift.',
      },
      {
        label: 'The end',
        text: 'He returns to Bethel, buries Rachel, buries his father, and lives to see Joseph lost and found. His last years belong to the story of Joseph.',
      },
    ],
    relationships: [
      { name: 'Isaac', relation: 'Father', reference: 'Genesis 25:26', certainty: 'explicit' },
      { name: 'Rebekah', relation: 'Mother', reference: 'Genesis 25:26', certainty: 'explicit' },
      { name: 'Esau', relation: 'Twin brother, elder', reference: 'Genesis 25:25', certainty: 'explicit' },
      { name: 'Leah', relation: 'Wife', reference: 'Genesis 29:23–28', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Wife', reference: 'Genesis 29:28', certainty: 'explicit' },
      { name: 'Bilhah', relation: 'Rachel’s handmaid, mother of Dan and Naphtali', reference: 'Genesis 30:3–8', certainty: 'explicit' },
      { name: 'Zilpah', relation: 'Leah’s handmaid, mother of Gad and Asher', reference: 'Genesis 30:9–13', certainty: 'explicit' },
    ],
    events: [
      { chapter: 4, label: 'The birth' },
      { chapter: 6, label: 'The birthright' },
      { chapter: 10, label: 'The blessing' },
      { chapter: 12, label: 'The flight' },
      { chapter: 14, label: 'The dream at Bethel' },
      { chapter: 17, label: 'Leah and Rachel' },
      { chapter: 20, label: 'The departure from Haran' },
      { chapter: 23, label: 'The struggle' },
      { chapter: 24, label: 'The name Israel' },
      { chapter: 25, label: 'The reunion' },
      { chapter: 28, label: 'Return to Bethel' },
      { chapter: 31, label: 'The twelve sons' },
    ],
    locations: ['beersheba', 'bethel', 'haran', 'paddan-aram', 'mahanaim', 'jabbok', 'peniel', 'succoth', 'shechem', 'hebron'],
    catechism: [
      { ref: 'CCC 2573', summary: 'God renews his promise to Jacob, who wrestles all night and receives the name Israel.' },
      { ref: 'CCC 59', summary: 'The covenant promise continues through Jacob and his twelve sons.' },
    ],
    tradition:
      'Christian tradition reads Jacob’s ladder as a figure of Christ, who is the meeting place of heaven and earth (John 1:51).',
  },
  laban: {
    id: 'laban',
    name: 'Laban',
    altNames: ['Laban the Syrian'],
    line: 'Rebekah’s brother, Jacob’s father-in-law',
    reference: 'Genesis 24:29–31 · 29–31',
    quote: 'It is not the custom in this place, to give the younger in marriage first.',
    quoteRef: 'Genesis 29:26',
    sections: [
      {
        label: 'The host',
        text: 'He welcomes Abraham’s servant, and later welcomes Jacob. He is a herdsman and a man of property, and he knows how to make a bargain.',
      },
      {
        label: 'The deception',
        text: 'He gives Leah to Jacob instead of Rachel, and then offers Rachel for another seven years. He changes Jacob’s wages ten times. The text shows a man who treats his family as an asset.',
      },
      {
        label: 'The pursuit',
        text: 'He chases Jacob, searches for his household gods, and makes a covenant with him at Mizpah. The heap of stones is a boundary, not a friendship.',
      },
    ],
    relationships: [
      { name: 'Rebekah', relation: 'Sister', reference: 'Genesis 24:29', certainty: 'explicit' },
      { name: 'Leah', relation: 'Daughter', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Daughter', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Jacob', relation: 'Nephew and son-in-law', reference: 'Genesis 29:15–30', certainty: 'explicit' },
    ],
    events: [
      { chapter: 16, label: 'The well at Haran' },
      { chapter: 17, label: 'The marriages' },
      { chapter: 21, label: 'The witness heap' },
    ],
    locations: ['haran', 'paddan-aram'],
    catechism: [
      { ref: 'CCC 2482', summary: 'Laban’s deception is a lie, and it wounds his household.' },
      { ref: 'CCC 2404', summary: 'Goods must be used with justice; Laban’s bargaining is not just.' },
    ],
  },
  leah: {
    id: 'leah',
    name: 'Leah',
    altNames: ['Lia (Douay–Rheims)'],
    line: 'The elder daughter, mother of six sons and Dinah',
    reference: 'Genesis 29:16–35 · 30:9–21',
    quote: 'The Lord hath seen my affliction: now my husband will love me.',
    quoteRef: 'Genesis 29:32',
    sections: [
      {
        label: 'The elder daughter',
        text: 'Leah is the elder daughter of Laban. The text says her eyes were blear, and gives no other description. She is given to Jacob without her consent being recorded.',
      },
      {
        label: 'The mother',
        text: 'She bears Reuben, Simeon, Levi, Judah, Issachar, Zebulun and Dinah. Her names for her sons carry her grief and her hope: the Lord has seen my affliction; now my husband will love me.',
      },
      {
        label: 'The household',
        text: 'She is loved less than Rachel, and the text says so. She is not a villain and not a passive figure. She is a woman in a marriage she did not choose, who keeps naming her children before God.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Husband', reference: 'Genesis 29:23–28', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Sister', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Laban', relation: 'Father', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Dinah', relation: 'Daughter', reference: 'Genesis 30:21', certainty: 'explicit' },
    ],
    events: [
      { chapter: 17, label: 'The marriage' },
      { chapter: 18, label: 'The children' },
      { chapter: 27, label: 'Dinah' },
    ],
    locations: ['haran', 'paddan-aram', 'shechem', 'hebron'],
    catechism: [
      { ref: 'CCC 2374', summary: 'Children are a gift of God; Leah’s motherhood is part of the story of the promise.' },
      { ref: 'CCC 1609', summary: 'Marriage requires free consent; Leah’s marriage is arranged without it.' },
    ],
  },
  rachel: {
    id: 'rachel',
    name: 'Rachel',
    altNames: ['Rachel, mother of Joseph and Benjamin'],
    line: 'The younger daughter, loved by Jacob',
    reference: 'Genesis 29:16–30:24 · 35:16–20',
    quote: 'The Lord give me also another son.',
    quoteRef: 'Genesis 30:24',
    sections: [
      {
        label: 'At the well',
        text: 'She comes to the well with her father’s sheep. Jacob rolls away the stone, waters the flock, and weeps. She runs home to tell her father.',
      },
      {
        label: 'The wife',
        text: 'Jacob serves fourteen years for her. She is loved more than Leah, and she is barren for years while Leah bears sons. Her grief is real, and the text does not hide it.',
      },
      {
        label: 'The mother',
        text: 'She bears Joseph, and says that God has taken away her reproach. She dies on the road to Ephrath while giving birth to Benjamin, and is buried there.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Husband', reference: 'Genesis 29:28', certainty: 'explicit' },
      { name: 'Leah', relation: 'Sister', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Laban', relation: 'Father', reference: 'Genesis 29:16', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Son', reference: 'Genesis 30:23–24', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Son, at whose birth she dies', reference: 'Genesis 35:18', certainty: 'explicit' },
    ],
    events: [
      { chapter: 16, label: 'The well at Haran' },
      { chapter: 17, label: 'The marriage' },
      { chapter: 18, label: 'Joseph is born' },
      { chapter: 29, label: 'Rachel and Benjamin' },
    ],
    locations: ['haran', 'paddan-aram', 'bethel', 'hebron'],
    catechism: [
      { ref: 'CCC 2374', summary: 'The anguish of barrenness and the gift of a child are both part of Rachel’s story.' },
      { ref: 'CCC 1012', summary: 'Her death on the road is read in the light of the hope of resurrection.' },
    ],
  },
  dinah: {
    id: 'dinah',
    name: 'Dinah',
    altNames: ['Dina (Douay–Rheims)'],
    line: 'The daughter of Leah and Jacob',
    reference: 'Genesis 30:21 · 34',
    quote: 'And Dina the daughter of Lia went out to see the women of that country.',
    quoteRef: 'Genesis 34:1',
    sections: [
      {
        label: 'The daughter',
        text: 'Dinah is named as the daughter of Leah, born after Zebulun. She is the only daughter of Jacob named in Genesis, and the text gives her one action: she goes out to see the women of the land.',
      },
      {
        label: 'The violation',
        text: 'Shechem takes her and violates her. The text is brief about the act and does not describe it. It gives Dinah no words, and this project does not invent them.',
      },
      {
        label: 'The aftermath',
        text: 'Her brothers answer with a lie and then with a massacre. Jacob objects that they have made him hated among the peoples. The chapter ends with their question about their sister, and with no resolution.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:21', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 30:21', certainty: 'explicit' },
      { name: 'Simeon', relation: 'Brother, who avenges her', reference: 'Genesis 34:25', certainty: 'explicit' },
      { name: 'Levi', relation: 'Brother, who avenges her', reference: 'Genesis 34:25', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'The children' },
      { chapter: 27, label: 'Dinah and Shechem' },
    ],
    locations: ['shechem'],
    catechism: [
      { ref: 'CCC 2356', summary: 'Rape is a grave sin and an act of violence against the dignity of the person.' },
      { ref: 'CCC 2268', summary: 'The fifth commandment forbids direct and intentional killing.' },
    ],
  },
  reuben: {
    id: 'reuben',
    name: 'Reuben',
    altNames: ['Ruben (Douay–Rheims)'],
    line: 'Firstborn of Jacob and Leah',
    reference: 'Genesis 29:32 · 35:22 · 37:21–22',
    quote: 'The Lord hath seen my affliction: now my husband will love me.',
    quoteRef: 'Genesis 29:32',
    sections: [
      {
        label: 'The firstborn',
        text: 'Reuben is the first son of Jacob, born to Leah. His name carries her hope that her husband will now love her.',
      },
      {
        label: 'The loss of the birthright',
        text: 'He sleeps with Bilhah, his father’s concubine, and the text records that Israel heard of it. The firstborn’s place does not pass to him. Genesis does not soften the consequence.',
      },
      {
        label: 'The brother',
        text: 'Later he tries to save Joseph from his brothers. He is the one who says not to shed blood. His attempt fails, and the story of Joseph continues without him.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:32', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:32', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Half-brother, whom he tries to save', reference: 'Genesis 37:21–22', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'The children' },
      { chapter: 31, label: 'The twelve sons' },
    ],
    locations: ['paddan-aram', 'hebron'],
    catechism: [
      { ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' },
    ],
  },
  simeon: {
    id: 'simeon',
    name: 'Simeon',
    altNames: ['Simeon, son of Leah'],
    line: 'Second son of Jacob and Leah',
    reference: 'Genesis 29:33 · 34:25–31',
    quote: 'Should they abuse our sister as a strumpet?',
    quoteRef: 'Genesis 34:31',
    sections: [
      {
        label: 'The second son',
        text: 'Simeon is the second son of Leah. His name is linked in the text to the Lord hearing that she was hated.',
      },
      {
        label: 'The vengeance',
        text: 'With Levi he takes his sword and kills the men of Shechem after the violation of Dinah. The text reports it and does not praise it. Jacob says they have made him hated among the peoples.',
      },
      {
        label: 'The later story',
        text: 'His later place among the tribes is worked out in the books that follow Genesis. This project does not read the later tribal arrangements back into the family list.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:33', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:33', certainty: 'explicit' },
      { name: 'Dinah', relation: 'Sister, whom he avenges', reference: 'Genesis 34:25', certainty: 'explicit' },
      { name: 'Levi', relation: 'Brother, with whom he acts', reference: 'Genesis 34:25', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'The children' },
      { chapter: 27, label: 'Dinah and Shechem' },
    ],
    locations: ['paddan-aram', 'shechem'],
    catechism: [
      { ref: 'CCC 2302', summary: 'The desire for revenge is a disorder of the heart, and the massacre is not justice.' },
    ],
  },
  levi: {
    id: 'levi',
    name: 'Levi',
    altNames: ['Levi, son of Leah'],
    line: 'Third son of Jacob and Leah, ancestor of the priests',
    reference: 'Genesis 29:34 · 34:25–31',
    quote: 'You have troubled me, and made me hateful to the Chanaanites.',
    quoteRef: 'Genesis 34:30',
    sections: [
      {
        label: 'The third son',
        text: 'Levi is the third son of Leah. His name is linked in the text to her hope that her husband will now be joined to her.',
      },
      {
        label: 'The sword',
        text: 'With Simeon he kills the men of Shechem. Jacob’s rebuke is recorded, and so is their answer. The text does not call the massacre righteous.',
      },
      {
        label: 'The priesthood',
        text: 'The tribe of Levi later becomes the priestly tribe. That development belongs to Exodus and Leviticus, not to Genesis. The family list here is not yet the tribal system.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:34', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:34', certainty: 'explicit' },
      { name: 'Dinah', relation: 'Sister, whom he avenges', reference: 'Genesis 34:25', certainty: 'explicit' },
      { name: 'Simeon', relation: 'Brother, with whom he acts', reference: 'Genesis 34:25', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'The children' },
      { chapter: 27, label: 'Dinah and Shechem' },
    ],
    locations: ['paddan-aram', 'shechem'],
    catechism: [
      { ref: 'CCC 1539', summary: 'The priesthood of the old covenant is linked to Levi; it is fulfilled in Christ.' },
    ],
  },
  judah: {
    id: 'judah',
    name: 'Judah',
    altNames: ['Juda (Douay–Rheims)'],
    line: 'Fourth son of Jacob and Leah, ancestor of the royal line',
    reference: 'Genesis 29:35 · 38 · 49:8–12',
    quote: 'Now I will praise the Lord.',
    quoteRef: 'Genesis 29:35',
    sections: [
      {
        label: 'The fourth son',
        text: 'Judah is the fourth son of Leah. His name is linked to praise, and the text gives him a leading place among the brothers.',
      },
      {
        label: 'The brother who speaks',
        text: 'He proposes selling Joseph rather than killing him, and later he offers himself in Benjamin’s place. The text shows a man who grows in responsibility.',
      },
      {
        label: 'The blessing',
        text: 'Jacob’s blessing in Genesis 49 gives Judah the sceptre and the ruler’s staff. The royal line of David, and Christ, come from Judah. That is a later development, read back from the whole Bible.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 29:35', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 29:35', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Half-brother, whom he proposes to sell', reference: 'Genesis 37:26–27', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'The children' },
      { chapter: 31, label: 'The twelve sons' },
    ],
    locations: ['paddan-aram', 'hebron'],
    catechism: [
      { ref: 'CCC 62', summary: 'The people of Israel are prepared through the patriarchs for the coming of Christ.' },
    ],
  },
  dan: {
    id: 'dan',
    name: 'Dan',
    altNames: ['Dan, son of Bilhah'],
    line: 'Son of Jacob and Bilhah',
    reference: 'Genesis 30:1–6',
    quote: 'God hath judged me, and hath heard my voice.',
    quoteRef: 'Genesis 30:6',
    sections: [
      {
        label: 'The son of Bilhah',
        text: 'Dan is born to Bilhah, Rachel’s handmaid, and Rachel names him. His name is linked to judgement: God has judged me and heard my voice.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Dan appears later in the settlement and in the book of Judges. Genesis gives the birth and the name, not the territory.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:5–6', certainty: 'explicit' },
      { name: 'Bilhah', relation: 'Mother', reference: 'Genesis 30:5', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Her mistress, who names him', reference: 'Genesis 30:6', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  naphtali: {
    id: 'naphtali',
    name: 'Naphtali',
    altNames: ['Nephthali (Douay–Rheims)'],
    line: 'Son of Jacob and Bilhah',
    reference: 'Genesis 30:7–8',
    quote: 'I have wrestled with my sister, and I have prevailed.',
    quoteRef: 'Genesis 30:8',
    sections: [
      {
        label: 'The son of Bilhah',
        text: 'Naphtali is the second son of Bilhah. Rachel names him with the image of a struggle with her sister, and of prevailing.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Naphtali is named later in the settlement and the prophets. Genesis gives the birth and the name only.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:7–8', certainty: 'explicit' },
      { name: 'Bilhah', relation: 'Mother', reference: 'Genesis 30:7', certainty: 'explicit' },
      { name: 'Dan', relation: 'Brother, son of the same mother', reference: 'Genesis 30:6–8', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  gad: {
    id: 'gad',
    name: 'Gad',
    altNames: ['Gad, son of Zilpah'],
    line: 'Son of Jacob and Zilpah',
    reference: 'Genesis 30:9–11',
    quote: 'Happily.',
    quoteRef: 'Genesis 30:11',
    sections: [
      {
        label: 'The son of Zilpah',
        text: 'Gad is born to Zilpah, Leah’s handmaid. Leah names him, and the text gives her a short word of good fortune.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Gad is named later, east of the Jordan. Genesis gives the birth and the name, not the territory.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:10–11', certainty: 'explicit' },
      { name: 'Zilpah', relation: 'Mother', reference: 'Genesis 30:10', certainty: 'explicit' },
      { name: 'Asher', relation: 'Brother, son of the same mother', reference: 'Genesis 30:12–13', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  asher: {
    id: 'asher',
    name: 'Asher',
    altNames: ['Aser (Douay–Rheims)'],
    line: 'Son of Jacob and Zilpah',
    reference: 'Genesis 30:12–13',
    quote: 'Blessed am I, and the women will call me blessed.',
    quoteRef: 'Genesis 30:13',
    sections: [
      {
        label: 'The son of Zilpah',
        text: 'Asher is the second son of Zilpah. Leah names him with a word of blessing, and the women will call her blessed.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Asher is named later in the settlement. Genesis gives the birth and the name only.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:12–13', certainty: 'explicit' },
      { name: 'Zilpah', relation: 'Mother', reference: 'Genesis 30:12', certainty: 'explicit' },
      { name: 'Gad', relation: 'Brother, son of the same mother', reference: 'Genesis 30:10–13', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  issachar: {
    id: 'issachar',
    name: 'Issachar',
    altNames: ['Issachar, son of Leah'],
    line: 'Son of Jacob and Leah',
    reference: 'Genesis 30:14–18',
    quote: 'God hath given me my hire.',
    quoteRef: 'Genesis 30:18',
    sections: [
      {
        label: 'The son of Leah',
        text: 'Issachar is born to Leah after the episode of the mandrakes. She names him with the word hire, because she has given her handmaid to her husband.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Issachar is named later in the settlement. Genesis gives the birth and the name only.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:17–18', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 30:17', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  zebulun: {
    id: 'zebulun',
    name: 'Zebulun',
    altNames: ['Zabulon (Douay–Rheims)'],
    line: 'Son of Jacob and Leah',
    reference: 'Genesis 30:19–20',
    quote: 'God hath endowed me with a good dowry.',
    quoteRef: 'Genesis 30:20',
    sections: [
      {
        label: 'The son of Leah',
        text: 'Zebulun is the sixth son of Leah. She names him with the hope that her husband will now dwell with her, because she has borne him six sons.',
      },
      {
        label: 'The tribe',
        text: 'The tribe of Zebulun is named later in the settlement and the prophets. Genesis gives the birth and the name only.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:19–20', certainty: 'explicit' },
      { name: 'Leah', relation: 'Mother', reference: 'Genesis 30:19', certainty: 'explicit' },
      { name: 'Dinah', relation: 'Sister, born after him', reference: 'Genesis 30:21', certainty: 'explicit' },
    ],
    events: [{ chapter: 18, label: 'The children' }, { chapter: 31, label: 'The twelve sons' }],
    locations: ['paddan-aram'],
    catechism: [{ ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' }],
  },
  joseph: {
    id: 'joseph',
    name: 'Joseph',
    altNames: ['Joseph, son of Rachel'],
    line: 'Son of Jacob and Rachel, sold into Egypt',
    reference: 'Genesis 30:22–24 · 37–50',
    quote: 'The Lord give me also another son.',
    quoteRef: 'Genesis 30:24',
    sections: [
      {
        label: 'The son of Rachel',
        text: 'Joseph is born to Rachel after years of barrenness. His name carries her prayer for another son, and he is loved by Jacob above the others.',
      },
      {
        label: 'The beloved son',
        text: 'His father gives him a coat of many colours. His dreams and his brothers’ jealousy lead to his being sold into Egypt. The story belongs to Part 07.',
      },
      {
        label: 'The providence',
        text: 'In Egypt he rises, is imprisoned, and becomes the man who saves his family from famine. His words to his brothers are the key to the whole story: you thought evil, but God turned it to good.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 30:23–24', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Mother', reference: 'Genesis 30:23', certainty: 'explicit' },
      { name: 'Benjamin', relation: 'Brother, son of the same mother', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Judah', relation: 'Half-brother', reference: 'Genesis 37:26–27', certainty: 'explicit' },
    ],
    events: [
      { chapter: 18, label: 'Joseph is born' },
      { chapter: 31, label: 'The twelve sons' },
    ],
    locations: ['paddan-aram', 'hebron'],
    catechism: [
      { ref: 'CCC 312', summary: 'God can bring good out of evil; the story of Joseph is the great biblical example.' },
      { ref: 'CCC 59', summary: 'The promise continues through the family of Jacob, even through slavery in Egypt.' },
    ],
    tradition:
      'Christian tradition reads Joseph as a figure of Christ: rejected by his brothers, sold, and made the saviour of those who rejected him.',
  },
  benjamin: {
    id: 'benjamin',
    name: 'Benjamin',
    altNames: ['Benoni (Genesis 35:18)', 'Benjamin, son of the right hand'],
    line: 'Youngest son of Jacob, born to Rachel',
    reference: 'Genesis 35:16–20 · 42–45',
    quote: 'The son of my pain.',
    quoteRef: 'Genesis 35:18',
    sections: [
      {
        label: 'The birth',
        text: 'Benjamin is born on the road to Ephrath. His mother Rachel dies in the birth, and names him Benoni, son of my pain. Jacob names him Benjamin, son of the right hand.',
      },
      {
        label: 'The youngest',
        text: 'He is the youngest of the twelve, and his father keeps him close. In the story of Joseph he becomes the test of the brothers’ change of heart.',
      },
    ],
    relationships: [
      { name: 'Jacob', relation: 'Father', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Rachel', relation: 'Mother, who dies at his birth', reference: 'Genesis 35:18', certainty: 'explicit' },
      { name: 'Joseph', relation: 'Brother, son of the same mother', reference: 'Genesis 35:24', certainty: 'explicit' },
    ],
    events: [
      { chapter: 29, label: 'Rachel and Benjamin' },
      { chapter: 31, label: 'The twelve sons' },
    ],
    locations: ['bethel', 'hebron'],
    catechism: [
      { ref: 'CCC 62', summary: 'The twelve sons of Jacob are the foundation of the people of Israel.' },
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

export const JACOB_FAMILY: FamilyNode[] = [
  { id: 'isaac', name: 'Isaac', generation: 0, sex: 'male', reference: 'Genesis 25:19–35:29', note: 'Son of Abraham and Sarah, father of Esau and Jacob. He blesses both sons and dies at a hundred and eighty.', certainty: 'explicit', emphasis: true },
  { id: 'rebekah', name: 'Rebekah', douay: 'Rebecca', generation: 0, sex: 'female', reference: 'Genesis 24–27', note: 'Wife of Isaac, mother of the twins. She receives the oracle about the two nations and plans the deception of Isaac.', certainty: 'explicit', emphasis: true },
  { id: 'laban', name: 'Laban', generation: 0, sex: 'male', reference: 'Genesis 24:29 · 29–31', note: 'Brother of Rebekah, father of Leah and Rachel, and Jacob’s father-in-law for twenty years.', certainty: 'explicit' },
  { id: 'esau', name: 'Esau', douay: 'Esau', generation: 1, sex: 'male', reference: 'Genesis 25:25 · 36', note: 'Elder twin, a hunter. He sells his birthright, loses the blessing, and later reconciles with Jacob. He is Edom.', certainty: 'explicit' },
  { id: 'jacob', name: 'Jacob', douay: 'Jacob', generation: 1, sex: 'male', reference: 'Genesis 25:26–49:33', note: 'Younger twin, who becomes Israel. Father of the twelve sons and Dinah.', certainty: 'explicit', emphasis: true },
  { id: 'leah', name: 'Leah', douay: 'Lia', generation: 1, sex: 'female', reference: 'Genesis 29:16–35', note: 'Elder daughter of Laban, given to Jacob without her consent being recorded. Mother of six sons and Dinah.', certainty: 'explicit' },
  { id: 'rachel', name: 'Rachel', generation: 1, sex: 'female', reference: 'Genesis 29:16–30:24', note: 'Younger daughter of Laban, loved by Jacob. Mother of Joseph and Benjamin; she dies at Benjamin’s birth.', certainty: 'explicit' },
  { id: 'bilhah', name: 'Bilhah', douay: 'Bala', generation: 1, sex: 'female', reference: 'Genesis 30:1–8', note: 'Rachel’s handmaid, given to Jacob, mother of Dan and Naphtali.', certainty: 'explicit' },
  { id: 'zilpah', name: 'Zilpah', douay: 'Zelpha', generation: 1, sex: 'female', reference: 'Genesis 30:9–13', note: 'Leah’s handmaid, given to Jacob, mother of Gad and Asher.', certainty: 'explicit' },
  { id: 'reuben', name: 'Reuben', douay: 'Ruben', generation: 2, sex: 'male', reference: 'Genesis 29:32', note: 'Firstborn, son of Leah. He loses the birthright after sleeping with Bilhah.', certainty: 'explicit' },
  { id: 'simeon', name: 'Simeon', generation: 2, sex: 'male', reference: 'Genesis 29:33', note: 'Son of Leah. With Levi he kills the men of Shechem after the violation of Dinah.', certainty: 'explicit' },
  { id: 'levi', name: 'Levi', generation: 2, sex: 'male', reference: 'Genesis 29:34', note: 'Son of Leah. Ancestor of the priestly tribe; the priesthood is organised later, in Exodus.', certainty: 'explicit' },
  { id: 'judah', name: 'Judah', douay: 'Juda', generation: 2, sex: 'male', reference: 'Genesis 29:35', note: 'Son of Leah. Ancestor of the royal line of David and of Christ.', certainty: 'explicit' },
  { id: 'issachar', name: 'Issachar', generation: 2, sex: 'male', reference: 'Genesis 30:14–18', note: 'Son of Leah.', certainty: 'explicit' },
  { id: 'zebulun', name: 'Zebulun', douay: 'Zabulon', generation: 2, sex: 'male', reference: 'Genesis 30:19–20', note: 'Son of Leah.', certainty: 'explicit' },
  { id: 'dinah', name: 'Dinah', douay: 'Dina', generation: 2, sex: 'female', reference: 'Genesis 30:21 · 34', note: 'Daughter of Leah, the only daughter of Jacob named in Genesis. She is violated at Shechem.', certainty: 'explicit', emphasis: true },
  { id: 'joseph', name: 'Joseph', generation: 2, sex: 'male', reference: 'Genesis 30:22–24', note: 'Son of Rachel, sold into Egypt. His story belongs to Part 07.', certainty: 'explicit', emphasis: true },
  { id: 'benjamin', name: 'Benjamin', generation: 2, sex: 'male', reference: 'Genesis 35:16–20', note: 'Youngest son, born to Rachel on the road to Ephrath. She dies at his birth.', certainty: 'explicit' },
  { id: 'dan', name: 'Dan', generation: 2, sex: 'male', reference: 'Genesis 30:1–6', note: 'Son of Bilhah.', certainty: 'explicit' },
  { id: 'naphtali', name: 'Naphtali', douay: 'Nephthali', generation: 2, sex: 'male', reference: 'Genesis 30:7–8', note: 'Son of Bilhah.', certainty: 'explicit' },
  { id: 'gad', name: 'Gad', generation: 2, sex: 'male', reference: 'Genesis 30:9–11', note: 'Son of Zilpah.', certainty: 'explicit' },
  { id: 'asher', name: 'Asher', douay: 'Aser', generation: 2, sex: 'male', reference: 'Genesis 30:12–13', note: 'Son of Zilpah.', certainty: 'explicit' },
]

export const JACOB_FAMILY_EDGES: FamilyEdge[] = [
  { from: 'isaac', to: 'rebekah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 24:67' },
  { from: 'isaac', to: 'esau', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:25' },
  { from: 'isaac', to: 'jacob', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:26' },
  { from: 'rebekah', to: 'esau', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:25' },
  { from: 'rebekah', to: 'jacob', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:26' },
  { from: 'laban', to: 'leah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:16' },
  { from: 'laban', to: 'rachel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:16' },
  { from: 'jacob', to: 'leah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:23–28' },
  { from: 'jacob', to: 'rachel', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:28' },
  { from: 'jacob', to: 'bilhah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 30:3–4' },
  { from: 'jacob', to: 'zilpah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 30:9' },
  { from: 'jacob', to: 'reuben', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:32' },
  { from: 'leah', to: 'reuben', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:32' },
  { from: 'jacob', to: 'simeon', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:33' },
  { from: 'leah', to: 'simeon', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:33' },
  { from: 'jacob', to: 'levi', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:34' },
  { from: 'leah', to: 'levi', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:34' },
  { from: 'jacob', to: 'judah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:35' },
  { from: 'leah', to: 'judah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:35' },
  { from: 'jacob', to: 'issachar', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:17–18' },
  { from: 'leah', to: 'issachar', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:17' },
  { from: 'jacob', to: 'zebulun', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:19–20' },
  { from: 'leah', to: 'zebulun', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:19' },
  { from: 'jacob', to: 'dinah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:21' },
  { from: 'leah', to: 'dinah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:21' },
  { from: 'jacob', to: 'joseph', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:23–24' },
  { from: 'rachel', to: 'joseph', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:23' },
  { from: 'jacob', to: 'benjamin', kind: 'parent', certainty: 'explicit', reference: 'Genesis 35:18' },
  { from: 'rachel', to: 'benjamin', kind: 'parent', certainty: 'explicit', reference: 'Genesis 35:18' },
  { from: 'jacob', to: 'dan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:5–6' },
  { from: 'bilhah', to: 'dan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:5' },
  { from: 'jacob', to: 'naphtali', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:7–8' },
  { from: 'bilhah', to: 'naphtali', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:7' },
  { from: 'jacob', to: 'gad', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:10–11' },
  { from: 'zilpah', to: 'gad', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:10' },
  { from: 'jacob', to: 'asher', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:12–13' },
  { from: 'zilpah', to: 'asher', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:12' },
]

export const JACOB_FAMILY_BY_ID: Record<string, FamilyNode> = Object.fromEntries(
  JACOB_FAMILY.map((node) => [node.id, node]),
)

/* ---------- The twelve tribes ---------- */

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
 * The twelve sons as Genesis lists them, with their mothers. The tribal
 * territories and the later organisation of the tribes belong to Exodus,
 * Numbers, Joshua and the historical books, not to this list.
 */
export const TWELVE_TRIBES: TribeRecord[] = [
  { id: 'reuben', name: 'Reuben', douay: 'Ruben', mother: 'Leah', motherId: 'leah', order: 1, meaning: '“The Lord has seen my affliction”', blessing: 'Genesis 49:3–4', note: 'Firstborn, and the birthright does not remain with him.' },
  { id: 'simeon', name: 'Simeon', douay: 'Simeon', mother: 'Leah', motherId: 'leah', order: 2, meaning: '“The Lord heard that I was hated”', blessing: 'Genesis 49:5–7', note: 'His violence at Shechem is remembered in Jacob’s blessing.' },
  { id: 'levi', name: 'Levi', douay: 'Levi', mother: 'Leah', motherId: 'leah', order: 3, meaning: '“Now my husband will be joined to me”', blessing: 'Genesis 49:5–7', note: 'The priestly tribe is organised later, in Exodus and Leviticus.' },
  { id: 'judah', name: 'Judah', douay: 'Juda', mother: 'Leah', motherId: 'leah', order: 4, meaning: '“Now I will praise the Lord”', blessing: 'Genesis 49:8–12', note: 'The royal line of David, and of Christ, comes from Judah.' },
  { id: 'dan', name: 'Dan', douay: 'Dan', mother: 'Bilhah', motherId: 'bilhah', order: 5, meaning: '“God has judged me”', blessing: 'Genesis 49:16–18', note: 'Son of Rachel’s handmaid.' },
  { id: 'naphtali', name: 'Naphtali', douay: 'Nephthali', mother: 'Bilhah', motherId: 'bilhah', order: 6, meaning: '“I have wrestled with my sister”', blessing: 'Genesis 49:21', note: 'Son of Rachel’s handmaid.' },
  { id: 'gad', name: 'Gad', douay: 'Gad', mother: 'Zilpah', motherId: 'zilpah', order: 7, meaning: '“Happily”', blessing: 'Genesis 49:19', note: 'Son of Leah’s handmaid.' },
  { id: 'asher', name: 'Asher', douay: 'Aser', mother: 'Zilpah', motherId: 'zilpah', order: 8, meaning: '“Blessed am I”', blessing: 'Genesis 49:20', note: 'Son of Leah’s handmaid.' },
  { id: 'issachar', name: 'Issachar', douay: 'Issachar', mother: 'Leah', motherId: 'leah', order: 9, meaning: '“God has given me my hire”', blessing: 'Genesis 49:14–15', note: 'Son of Leah.' },
  { id: 'zebulun', name: 'Zebulun', douay: 'Zabulon', mother: 'Leah', motherId: 'leah', order: 10, meaning: '“God has endowed me with a good dowry”', blessing: 'Genesis 49:13', note: 'Son of Leah.' },
  { id: 'joseph', name: 'Joseph', douay: 'Joseph', mother: 'Rachel', motherId: 'rachel', order: 11, meaning: '“The Lord give me another son”', blessing: 'Genesis 49:22–26', note: 'His two sons, Ephraim and Manasseh, are later counted as tribes.' },
  { id: 'benjamin', name: 'Benjamin', douay: 'Benjamin', mother: 'Rachel', motherId: 'rachel', order: 12, meaning: '“Son of the right hand”', blessing: 'Genesis 49:27', note: 'Youngest son; Rachel dies at his birth.' },
]

/* ---------- The world map ---------- */

export type LocationConfidence = 'supported' | 'traditional' | 'uncertain' | 'artistic'

export const CONFIDENCE_LABEL: Record<LocationConfidence, string> = {
  supported: 'Strongly supported',
  traditional: 'Traditionally identified',
  uncertain: 'Uncertain',
  artistic: 'Artistic reconstruction',
}

export interface JacobLocation {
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
  characters: JacobProfileId[]
}

export const JACOB_LOCATIONS: JacobLocation[] = [
  {
    id: 'beersheba',
    name: 'Beersheba',
    biblicalName: 'Bersabee',
    kind: 'site',
    region: 'The Negev',
    description: 'Isaac’s home in the south, where God renews the promise and where Jacob begins his flight to Haran.',
    confidence: 'supported',
    confidenceNote: 'Tell es-Seba is widely accepted as biblical Beersheba; the patriarchal-period occupation is debated.',
    point: { x: 40, y: 66 },
    scripture: ['Genesis 26:23–33', 'Genesis 28:10'],
    stories: [{ chapter: 9, label: 'The covenant at Beersheba' }, { chapter: 12, label: 'Jacob’s flight' }],
    characters: ['isaac', 'rebekah', 'jacob'],
  },
  {
    id: 'gerar',
    name: 'Gerar',
    biblicalName: 'Gerara',
    kind: 'site',
    region: 'Between the Negev and the sea',
    description: 'Where Isaac goes in the famine, and where he says that Rebekah is his sister.',
    confidence: 'uncertain',
    confidenceNote: 'Tell Haror and Tell Abu Hureira have both been proposed; the identification is not settled.',
    point: { x: 36, y: 62 },
    scripture: ['Genesis 26:1–11'],
    stories: [{ chapter: 7, label: 'Sojourn in this land' }],
    characters: ['isaac', 'rebekah'],
  },
  {
    id: 'bethel',
    name: 'Bethel',
    biblicalName: 'Bethel',
    kind: 'site',
    region: 'North of Jerusalem',
    description: 'The place of Jacob’s dream, the stone and the vow. He returns there at God’s command in Genesis 35.',
    confidence: 'traditional',
    confidenceNote: 'Usually identified with Beitin, though a case has also been made for el-Bireh.',
    point: { x: 44, y: 55 },
    scripture: ['Genesis 28:10–22', 'Genesis 35:1–15'],
    stories: [{ chapter: 14, label: 'The ladder' }, { chapter: 28, label: 'Return to Bethel' }],
    characters: ['jacob'],
  },
  {
    id: 'shechem',
    name: 'Shechem',
    biblicalName: 'Sichem',
    kind: 'city',
    region: 'The hill country of Ephraim',
    description: 'Where Jacob settles after his return, and where Dinah is violated and her brothers take vengeance.',
    confidence: 'traditional',
    confidenceNote: 'Tell Balata is the usual identification, supported by the biblical geography and by excavation.',
    point: { x: 47, y: 47 },
    scripture: ['Genesis 33:18–20', 'Genesis 34'],
    stories: [{ chapter: 26, label: 'The parting' }, { chapter: 27, label: 'Dinah and Shechem' }],
    characters: ['jacob', 'dinah', 'simeon', 'levi'],
  },
  {
    id: 'hebron',
    name: 'Hebron',
    biblicalName: 'Hebron',
    kind: 'city',
    region: 'The hill country of Judah',
    description: 'Where Isaac lives and dies, and where Esau and Jacob bury him in the cave of Machpelah.',
    confidence: 'supported',
    confidenceNote: 'Identified with Tell Rumeida and the old city of Hebron; the cave itself has not been excavated.',
    point: { x: 43, y: 62 },
    scripture: ['Genesis 35:27–29'],
    stories: [{ chapter: 30, label: 'The death of Isaac' }],
    characters: ['isaac', 'esau', 'jacob'],
  },
  {
    id: 'haran',
    name: 'Haran',
    biblicalName: 'Haran',
    kind: 'city',
    region: 'Upper Mesopotamia',
    description: 'Laban’s home, where Jacob works fourteen years for Rachel and Leah and becomes the father of twelve sons.',
    confidence: 'supported',
    confidenceNote: 'The identification with Harran in south-eastern Turkey is widely accepted.',
    point: { x: 60, y: 36 },
    scripture: ['Genesis 28:10', 'Genesis 29:1–30'],
    stories: [{ chapter: 16, label: 'The well at Haran' }, { chapter: 17, label: 'Leah and Rachel' }],
    characters: ['jacob', 'laban', 'leah', 'rachel'],
  },
  {
    id: 'paddan-aram',
    name: 'Paddan-Aram',
    biblicalName: 'Mesopotamia of Syria',
    kind: 'region',
    region: 'Upper Mesopotamia',
    description: 'The region of Laban’s household, and the place where most of Jacob’s children are born.',
    confidence: 'supported',
    confidenceNote: 'A region, not a site. Its exact extent is not defined in the text.',
    point: { x: 64, y: 32 },
    scripture: ['Genesis 28:5–7', 'Genesis 31:18'],
    stories: [{ chapter: 20, label: 'The departure' }],
    characters: ['jacob', 'laban', 'leah', 'rachel'],
  },
  {
    id: 'mahanaim',
    name: 'Mahanaim',
    biblicalName: 'Mahanaim',
    kind: 'site',
    region: 'Gilead, east of the Jordan',
    description: 'Where the angels of God meet Jacob, and he names the place “Camps.”',
    confidence: 'uncertain',
    confidenceNote: 'The site is not identified with certainty; proposals lie in the Gilead region.',
    point: { x: 53, y: 50 },
    scripture: ['Genesis 32:1–2'],
    stories: [{ chapter: 22, label: 'The camps of God' }],
    characters: ['jacob'],
  },
  {
    id: 'jabbok',
    name: 'The Jabbok',
    biblicalName: 'Jaboc',
    kind: 'water',
    region: 'East of the Jordan',
    description: 'The river where Jacob sends his family across and is left alone. The struggle happens at the ford.',
    confidence: 'supported',
    confidenceNote: 'The river is identified with the Wadi Zarqa; the exact ford is not known.',
    point: { x: 52, y: 53 },
    scripture: ['Genesis 32:22–32'],
    stories: [{ chapter: 23, label: 'The struggle' }],
    characters: ['jacob'],
  },
  {
    id: 'peniel',
    name: 'Peniel',
    biblicalName: 'Phanuel',
    kind: 'site',
    region: 'East of the Jordan',
    description: 'The place Jacob names “the face of God,” after the struggle. He passes it as the sun rises, limping.',
    confidence: 'uncertain',
    confidenceNote: 'The site is not identified. The name is preserved in the narrative, not in a known ruin.',
    point: { x: 54, y: 55 },
    scripture: ['Genesis 32:30–31'],
    stories: [{ chapter: 24, label: 'The new name' }],
    characters: ['jacob'],
  },
  {
    id: 'succoth',
    name: 'Succoth',
    biblicalName: 'Socoth',
    kind: 'site',
    region: 'East of the Jordan',
    description: 'Where Jacob builds a house and pitches tents after the reunion, and calls the place “Tents.”',
    confidence: 'uncertain',
    confidenceNote: 'Several sites in the Jordan valley have been proposed; none is established.',
    point: { x: 51, y: 56 },
    scripture: ['Genesis 33:17'],
    stories: [{ chapter: 26, label: 'The parting' }],
    characters: ['jacob'],
  },
  {
    id: 'seir',
    name: 'Mount Seir',
    biblicalName: 'Seir',
    kind: 'mountain',
    region: 'Edom, south-east of the Dead Sea',
    description: 'The land where Esau settles, and where he comes from to meet Jacob with four hundred men.',
    confidence: 'supported',
    confidenceNote: 'The region is well attested; the exact settlements of Esau’s clan are not located.',
    point: { x: 58, y: 64 },
    scripture: ['Genesis 32:3', 'Genesis 33:14–16', 'Genesis 36:8'],
    stories: [{ chapter: 25, label: 'The reunion' }, { chapter: 30, label: 'The generations of Esau' }],
    characters: ['esau', 'jacob'],
  },
  {
    id: 'edom',
    name: 'Edom',
    biblicalName: 'Edom',
    kind: 'region',
    region: 'South-east of the Dead Sea',
    description: 'The land of Esau and his descendants. The name is given to Esau himself in Genesis 25:30.',
    confidence: 'supported',
    confidenceNote: 'The region is well known from the Bible and from archaeology; its borders changed over time.',
    point: { x: 61, y: 68 },
    scripture: ['Genesis 25:30', 'Genesis 36:1–43'],
    stories: [{ chapter: 30, label: 'The generations of Esau' }],
    characters: ['esau'],
  },
]

export const JACOB_LOCATION_BY_ID: Record<string, JacobLocation> = Object.fromEntries(
  JACOB_LOCATIONS.map((location) => [location.id, location]),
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
export const JACOB_JOURNEY: JourneyStep[] = [
  { order: 1, location: 'beersheba', chapter: 2, label: 'Beersheba', scripture: 'Genesis 25:11–21', note: 'Isaac lives by the well, prays for Rebekah, and the twins are born.' },
  { order: 2, location: 'gerar', chapter: 7, label: 'Gerar', scripture: 'Genesis 26:1–11', note: 'A famine drives Isaac to the Philistine country, and he repeats his father’s lie.' },
  { order: 3, location: 'beersheba', chapter: 9, label: 'Back to Beersheba', scripture: 'Genesis 26:23–33', note: 'God renews the promise at night, and Isaac builds an altar and digs a well.' },
  { order: 4, location: 'bethel', chapter: 14, label: 'Bethel', scripture: 'Genesis 28:10–22', note: 'Jacob sleeps with a stone for a pillow and sees the ladder.' },
  { order: 5, location: 'haran', chapter: 16, label: 'Haran', scripture: 'Genesis 29:1–14', note: 'Jacob meets Rachel at the well and stays with Laban.' },
  { order: 6, location: 'paddan-aram', chapter: 20, label: 'Paddan-Aram', scripture: 'Genesis 31:1–21', note: 'After twenty years Jacob leaves in secret with his family and flocks.' },
  { order: 7, location: 'mahanaim', chapter: 22, label: 'Mahanaim', scripture: 'Genesis 32:1–8', note: 'The angels meet him, and he divides his household in fear of Esau.' },
  { order: 8, location: 'jabbok', chapter: 23, label: 'The ford of the Jabbok', scripture: 'Genesis 32:22–25', note: 'Jacob is left alone and wrestles until morning.' },
  { order: 9, location: 'peniel', chapter: 24, label: 'Peniel', scripture: 'Genesis 32:26–32', note: 'He receives the name Israel and names the place “the face of God.”' },
  { order: 10, location: 'succoth', chapter: 26, label: 'Succoth', scripture: 'Genesis 33:17', note: 'After the reunion he builds a house and pitches tents.' },
  { order: 11, location: 'shechem', chapter: 27, label: 'Shechem', scripture: 'Genesis 33:18–34:31', note: 'He buys land, and Dinah is violated; her brothers take vengeance.' },
  { order: 12, location: 'bethel', chapter: 28, label: 'Bethel again', scripture: 'Genesis 35:1–15', note: 'God sends him back, and the name Israel is confirmed.' },
  { order: 13, location: 'hebron', chapter: 30, label: 'Hebron', scripture: 'Genesis 35:27–29', note: 'Isaac dies, and his two sons bury him.' },
]

export const JOURNEY_BY_LOCATION: Record<string, JourneyStep[]> = JACOB_JOURNEY.reduce(
  (acc, step) => {
    acc[step.location] = acc[step.location] ? [...acc[step.location], step] : [step]
    return acc
  },
  {} as Record<string, JourneyStep[]>,
)
