/**
 * The Genesis index: one source of truth for the whole book.
 *
 * Part 04F does not add another biblical story. It connects the stories that
 * already exist, gives every chapter of Genesis 1–50 a reading entry, and
 * names the few passages that had no scene of their own.
 *
 * Nothing here invents a date, a site or a family bond. Where the text gives
 * no chronology, the entry says so.
 */

/* ---------- Movements ---------- */

export interface GenesisBeat {
  label: string
  reference: string
}

export interface GenesisMovement {
  id: 'creation' | 'abraham' | 'jacob' | 'joseph'
  numeral: string
  title: string
  bookRange: string
  reference: string
  subtitle: string
  summary: string
  accent: string
  route: string
  beats: GenesisBeat[]
}

export const GENESIS_MOVEMENTS: GenesisMovement[] = [
  {
    id: 'creation',
    numeral: 'I',
    title: 'Creation and humanity',
    bookRange: 'Genesis 1–11',
    reference: 'Genesis 1:1–11:32',
    subtitle: 'The world, the garden, the first sin, the flood and the nations',
    summary:
      'God creates, and calls the creation good. The garden is given, lost and guarded. Sin spreads from a brother’s field to a flooded world, and the nations scatter from Babel. The book ends this movement with a genealogy that will lead to Abram.',
    accent: '#e8d7ad',
    route: '#genesis',
    beats: [
      { label: 'The creation of the world', reference: 'Genesis 1–2' },
      { label: 'The garden and the first sin', reference: 'Genesis 2–3' },
      { label: 'Cain and Abel', reference: 'Genesis 4' },
      { label: 'The generations of humanity', reference: 'Genesis 5 · 10 · 11:10–26' },
      { label: 'Noah, the flood and the covenant', reference: 'Genesis 6–9' },
      { label: 'The Tower of Babel', reference: 'Genesis 11:1–9' },
    ],
  },
  {
    id: 'abraham',
    numeral: 'II',
    title: 'Abraham and the covenant',
    bookRange: 'Genesis 12–25',
    reference: 'Genesis 11:27–25:18',
    subtitle: 'A promise, a journey, a son and a test',
    summary:
      'Abram is called out of Haran and given a promise that outruns his life. He journeys into Canaan, meets Melchizedek, receives a covenant, takes Hagar, laughs at the promise, and is asked to give Isaac back. The movement closes with Sarah’s death, Isaac’s marriage and Abraham’s burial.',
    accent: '#e5c48c',
    route: '#abraham',
    beats: [
      { label: 'The call of Abram', reference: 'Genesis 12:1–9' },
      { label: 'Abram and Lot; Melchizedek', reference: 'Genesis 13–14' },
      { label: 'The covenant and the stars', reference: 'Genesis 15' },
      { label: 'Hagar and Ishmael', reference: 'Genesis 16 · 21' },
      { label: 'The covenant of circumcision', reference: 'Genesis 17' },
      { label: 'Sodom, Gomorrah and Lot', reference: 'Genesis 18–19' },
      { label: 'Abraham and Abimelech', reference: 'Genesis 20' },
      { label: 'The birth of Isaac', reference: 'Genesis 21:1–7' },
      { label: 'The binding of Isaac', reference: 'Genesis 22' },
      { label: 'The death of Sarah', reference: 'Genesis 23' },
      { label: 'Isaac and Rebekah', reference: 'Genesis 24' },
      { label: 'Keturah, Ishmael and the death of Abraham', reference: 'Genesis 25:1–18' },
    ],
  },
  {
    id: 'jacob',
    numeral: 'III',
    title: 'Isaac, Jacob and Israel',
    bookRange: 'Genesis 25–36',
    reference: 'Genesis 25:19–36:43',
    subtitle: 'Twins, a blessing, a ladder and a new name',
    summary:
      'The promise passes to a second generation and then to twins who struggle before they are born. Jacob takes the birthright and the blessing, dreams at Bethel, serves Laban, marries Leah and Rachel, wrestles through the night and is named Israel. He is reconciled with Esau, and his household becomes the family of the twelve.',
    accent: '#d9b98c',
    route: '#jacob',
    beats: [
      { label: 'Isaac and Rebekah; Jacob and Esau born', reference: 'Genesis 25:19–28' },
      { label: 'The birthright sold for bread', reference: 'Genesis 25:29–34' },
      { label: 'Isaac, Gerar and the wells', reference: 'Genesis 26' },
      { label: 'The blessing taken', reference: 'Genesis 27' },
      { label: 'The dream at Bethel', reference: 'Genesis 28:10–22' },
      { label: 'Laban, Leah and Rachel', reference: 'Genesis 29–30' },
      { label: 'The flight from Haran', reference: 'Genesis 31' },
      { label: 'The struggle and the name Israel', reference: 'Genesis 32' },
      { label: 'Reconciliation with Esau', reference: 'Genesis 33' },
      { label: 'Dinah and Shechem', reference: 'Genesis 34' },
      { label: 'Bethel, Rachel’s death and the twelve sons', reference: 'Genesis 35' },
      { label: 'The generations of Esau in Edom', reference: 'Genesis 36' },
    ],
  },
  {
    id: 'joseph',
    numeral: 'IV',
    title: 'Joseph and Egypt',
    bookRange: 'Genesis 37–50',
    reference: 'Genesis 37:1–50:26',
    subtitle: 'Dreams, betrayal, famine and forgiveness',
    summary:
      'A favoured son is sold into Egypt, falsely accused, imprisoned and then raised over the land. Famine brings his brothers to him, and the family is reconciled and settled in Goshen. The last chapters bless the tribes, bury Jacob at Machpelah and end with Joseph’s coffin in Egypt and the promise still ahead.',
    accent: '#cfd8e2',
    route: '#joseph',
    beats: [
      { label: 'The coat and the dreams', reference: 'Genesis 37:1–11' },
      { label: 'The pit at Dothan and the sale', reference: 'Genesis 37:12–36' },
      { label: 'Judah and Tamar', reference: 'Genesis 38' },
      { label: 'Potiphar’s house and the prison', reference: 'Genesis 39–40' },
      { label: 'Pharaoh’s dreams and Joseph’s rise', reference: 'Genesis 41' },
      { label: 'The brothers in Egypt', reference: 'Genesis 42–44' },
      { label: 'The reveal and the forgiveness', reference: 'Genesis 45' },
      { label: 'Jacob comes to Egypt', reference: 'Genesis 46–47' },
      { label: 'Ephraim and Manasseh; the blessings', reference: 'Genesis 48–49' },
      { label: 'The death of Jacob and of Joseph', reference: 'Genesis 50' },
    ],
  },
]

/* ---------- The implemented stories ---------- */

export type StoryStatus = 'implemented' | 'reading-entry'

export interface GenesisStory {
  id: string
  title: string
  reference: string
  movement: GenesisMovement['id']
  route: string
  chapters: number[]
  status: StoryStatus
  modes: Array<'cinematic' | 'exploration' | 'reading'>
  summary: string
  characters: string[]
  locations: string[]
}

export const GENESIS_STORIES: GenesisStory[] = [
  {
    id: 'creation',
    title: 'The Creation',
    reference: 'Genesis 1:1–2:3',
    movement: 'creation',
    route: '#genesis',
    chapters: [1, 2],
    status: 'implemented',
    modes: ['cinematic', 'reading'],
    summary: 'The six days of creation, the seventh day of rest, and the world given a form and a purpose.',
    characters: ['adam', 'eve'],
    locations: ['eden'],
  },
  {
    id: 'eden',
    title: 'The Garden of Eden',
    reference: 'Genesis 2:4–3:24',
    movement: 'creation',
    route: '#eden',
    chapters: [2, 3],
    status: 'implemented',
    modes: ['cinematic', 'exploration', 'reading'],
    summary: 'The garden, the woman and the man, the command, the serpent, the fall and the first promise of mercy.',
    characters: ['adam', 'eve'],
    locations: ['eden'],
  },
  {
    id: 'after-eden',
    title: 'After Eden: Cain, Noah and Babel',
    reference: 'Genesis 4–9 · 11:1–9',
    movement: 'creation',
    route: '#after-eden',
    chapters: [4, 5, 6, 7, 8, 9, 11],
    status: 'implemented',
    modes: ['cinematic', 'exploration', 'reading'],
    summary: 'Cain and Abel, the generations of humanity, the flood, the covenant with Noah and the Tower of Babel.',
    characters: ['cain', 'abel', 'seth', 'noah', 'shem', 'ham', 'japheth', 'nimrod'],
    locations: ['eden', 'ararat', 'babel'],
  },
  {
    id: 'abraham',
    title: 'Abraham and the Promise',
    reference: 'Genesis 11:27–25:11',
    movement: 'abraham',
    route: '#abraham',
    chapters: [11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25],
    status: 'implemented',
    modes: ['cinematic', 'exploration', 'reading'],
    summary: 'The call, the covenant, Hagar and Ishmael, Sodom, the birth of Isaac, the binding and the burial at Machpelah.',
    characters: ['abraham', 'sarah', 'hagar', 'lot', 'ishmael', 'isaac', 'rebekah', 'melchizedek', 'abimelech'],
    locations: ['ur', 'haran', 'shechem', 'bethel', 'hebron', 'sodom', 'gerar', 'beersheba', 'moriah', 'machpelah'],
  },
  {
    id: 'jacob',
    title: 'Isaac, Jacob and Esau',
    reference: 'Genesis 25:19–36:43',
    movement: 'jacob',
    route: '#jacob',
    chapters: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36],
    status: 'implemented',
    modes: ['cinematic', 'exploration', 'reading'],
    summary: 'The birthright and the blessing, Bethel, Laban, Leah and Rachel, the struggle at the Jabbok, the name Israel and the twelve sons.',
    characters: ['isaac', 'rebekah', 'jacob', 'esau', 'leah', 'rachel', 'bilhah', 'zilpah', 'dinah', 'reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun', 'joseph', 'benjamin'],
    locations: ['beersheba', 'gerar', 'bethel', 'haran', 'jabbok', 'seir', 'shechem', 'bethlehem', 'hebron'],
  },
  {
    id: 'joseph',
    title: 'Joseph: Dreams, Betrayal and Forgiveness',
    reference: 'Genesis 37:1–50:26',
    movement: 'joseph',
    route: '#joseph',
    chapters: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
    status: 'implemented',
    modes: ['cinematic', 'exploration', 'reading'],
    summary: 'The coat and the dreams, the pit, Egypt, prison, Pharaoh, the famine, the brothers, the reveal and the burial in hope.',
    characters: ['joseph', 'jacob', 'judah', 'reuben', 'simeon', 'benjamin', 'tamar', 'perez', 'zerah', 'potiphar', 'pharaoh', 'aseneth', 'manasseh', 'ephraim'],
    locations: ['hebron', 'dothan', 'egypt', 'goshen', 'machpelah'],
  },

  /* Reading entries for the passages that had no scene of their own. */
  {
    id: 'table-of-nations',
    title: 'The table of nations',
    reference: 'Genesis 10',
    movement: 'creation',
    route: '#genesis-complete/10',
    chapters: [10],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'The descendants of Noah’s sons are listed by clan, language and land. The chapter is a genealogy and a map of peoples, not a narrative scene.',
    characters: ['noah', 'shem', 'ham', 'japheth', 'nimrod'],
    locations: ['babel', 'ararat'],
  },
  {
    id: 'shem-to-terah',
    title: 'From Shem to Terah',
    reference: 'Genesis 11:10–26',
    movement: 'creation',
    route: '#genesis-complete/11',
    chapters: [11],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'A second genealogy carries the line from Shem to Terah, the father of Abram, and prepares the call that follows.',
    characters: ['shem', 'abraham'],
    locations: ['ur', 'haran'],
  },
  {
    id: 'sodom-aftermath',
    title: 'The daughters of Lot',
    reference: 'Genesis 19:30–38',
    movement: 'abraham',
    route: '#genesis-complete/19',
    chapters: [19],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'Lot and his daughters leave Zoar. The text reports the origin of Moab and Ammon without approving the act; the entry is given in reading only and not staged.',
    characters: ['lot'],
    locations: ['sodom'],
  },
  {
    id: 'abimelech',
    title: 'Abraham and Abimelech',
    reference: 'Genesis 20',
    movement: 'abraham',
    route: '#genesis-complete/20',
    chapters: [20],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'Abraham again calls Sarah his sister, and Abimelech of Gerar takes her. God warns the king in a dream, and the deception is exposed.',
    characters: ['abraham', 'sarah', 'abimelech'],
    locations: ['gerar'],
  },
  {
    id: 'keturah-ishmael',
    title: 'Keturah, Ishmael and the death of Abraham',
    reference: 'Genesis 25:1–18',
    movement: 'abraham',
    route: '#genesis-complete/25',
    chapters: [25],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'Abraham’s later sons by Keturah are named, Ishmael’s descendants are listed, and Abraham dies and is buried by Isaac and Ishmael at Machpelah.',
    characters: ['abraham', 'ishmael', 'isaac'],
    locations: ['machpelah', 'hebron'],
  },
  {
    id: 'reuben-bilhah',
    title: 'Reuben, Bilhah and the twelve sons',
    reference: 'Genesis 35:21–26',
    movement: 'jacob',
    route: '#genesis-complete/35',
    chapters: [35],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'Reuben lies with Bilhah, and the text records it without comment. A list of the twelve sons follows, grouped by mother.',
    characters: ['jacob', 'reuben', 'bilhah', 'leah', 'rachel', 'zilpah'],
    locations: ['bethlehem'],
  },
  {
    id: 'esau-generations',
    title: 'The generations of Esau in Edom',
    reference: 'Genesis 36:9–43',
    movement: 'jacob',
    route: '#genesis-complete/36',
    chapters: [36],
    status: 'reading-entry',
    modes: ['reading'],
    summary: 'The clans and kings of Edom are listed. The genealogy marks the fulfilment of the earlier word that Esau would become a nation, and it closes the Jacob movement.',
    characters: ['esau'],
    locations: ['seir'],
  },
]

export const GENESIS_STORY_BY_ID: Record<string, GenesisStory> = Object.fromEntries(
  GENESIS_STORIES.map((story) => [story.id, story]),
)

/* ---------- Chapter coverage ---------- */

export type Coverage = 'full' | 'partial' | 'reading'

export interface ChapterCoverage {
  chapter: number
  title: string
  verses: string
  narrative: string
  storyId: string
  characters: string[]
  locations: string[]
  themes: string[]
  reading: true
  cinematic: boolean
  exploration: boolean
  coverage: Coverage
  note?: string
}

interface Row {
  chapter: number
  title: string
  verses: string
  narrative: string
  storyId: string
  characters: string[]
  locations: string[]
  themes: string[]
  coverage?: Coverage
  note?: string
}

const ROWS: Row[] = [
  { chapter: 1, title: 'The creation of the world', verses: '1:1–31', narrative: 'The six days', storyId: 'creation', characters: ['adam', 'eve'], locations: ['eden'], themes: ['creation', 'dignity'] },
  { chapter: 2, title: 'The garden and the woman', verses: '2:1–25', narrative: 'The seventh day and the garden', storyId: 'eden', characters: ['adam', 'eve'], locations: ['eden'], themes: ['creation', 'dignity', 'family'] },
  { chapter: 3, title: 'The fall', verses: '3:1–24', narrative: 'The serpent, the sin and the promise', storyId: 'eden', characters: ['adam', 'eve'], locations: ['eden'], themes: ['sin', 'mercy', 'salvation'] },
  { chapter: 4, title: 'Cain and Abel', verses: '4:1–26', narrative: 'The first murder and the line of Seth', storyId: 'after-eden', characters: ['adam', 'eve', 'cain', 'abel', 'seth'], locations: ['eden'], themes: ['sin', 'mercy', 'worship'] },
  { chapter: 5, title: 'The generations of Adam', verses: '5:1–32', narrative: 'The generations from Adam to Noah', storyId: 'after-eden', characters: ['adam', 'seth', 'noah'], locations: [], themes: ['family', 'salvation'], coverage: 'partial', note: 'The genealogy is read in full; the experience gives a cinematic summary of the line.' },
  { chapter: 6, title: 'The wickedness of the earth', verses: '6:1–22', narrative: 'The corruption and the call of Noah', storyId: 'after-eden', characters: ['noah'], locations: ['ararat'], themes: ['sin', 'mercy', 'covenant'] },
  { chapter: 7, title: 'The flood', verses: '7:1–24', narrative: 'The ark and the waters', storyId: 'after-eden', characters: ['noah'], locations: ['ararat'], themes: ['sin', 'mercy', 'covenant'] },
  { chapter: 8, title: 'The waters recede', verses: '8:1–22', narrative: 'The dove, the dry land and the altar', storyId: 'after-eden', characters: ['noah'], locations: ['ararat'], themes: ['mercy', 'covenant', 'worship'] },
  { chapter: 9, title: 'The covenant with Noah', verses: '9:1–29', narrative: 'The rainbow, the covenant and Noah’s sons', storyId: 'after-eden', characters: ['noah', 'shem', 'ham', 'japheth'], locations: ['ararat'], themes: ['covenant', 'dignity', 'sin'], coverage: 'partial', note: 'The covenant is a full scene; the incident of Noah’s vineyard is given in reading.' },
  { chapter: 10, title: 'The table of nations', verses: '10:1–32', narrative: 'The peoples of the earth', storyId: 'table-of-nations', characters: ['noah', 'shem', 'ham', 'japheth', 'nimrod'], locations: ['babel'], themes: ['family', 'salvation'], coverage: 'reading', note: 'A genealogy and a map of peoples. It was not built as a scene.' },
  { chapter: 11, title: 'Babel and the line of Shem', verses: '11:1–32', narrative: 'The tower, the scattering and the line to Abram', storyId: 'after-eden', characters: ['shem', 'abraham'], locations: ['babel', 'ur', 'haran'], themes: ['sin', 'mercy', 'promise'], coverage: 'partial', note: 'Babel is a full scene; 11:10–26 is a reading entry.' },
  { chapter: 12, title: 'The call of Abram', verses: '12:1–20', narrative: 'The call, Canaan, Egypt and the promise', storyId: 'abraham', characters: ['abraham', 'sarah'], locations: ['haran', 'shechem', 'bethel', 'egypt'], themes: ['promise', 'faith', 'covenant'] },
  { chapter: 13, title: 'Abram and Lot', verses: '13:1–18', narrative: 'The separation and the promise of land', storyId: 'abraham', characters: ['abraham', 'lot'], locations: ['bethel', 'hebron'], themes: ['promise', 'faith', 'family'] },
  { chapter: 14, title: 'Melchizedek', verses: '14:1–24', narrative: 'The rescue of Lot and the priest-king', storyId: 'abraham', characters: ['abraham', 'lot', 'melchizedek'], locations: ['sodom', 'hebron'], themes: ['worship', 'sacrifice', 'typology'] },
  { chapter: 15, title: 'The covenant and the stars', verses: '15:1–21', narrative: 'The promise, the faith and the covenant', storyId: 'abraham', characters: ['abraham'], locations: ['hebron'], themes: ['covenant', 'faith', 'promise'] },
  { chapter: 16, title: 'Hagar and Ishmael', verses: '16:1–16', narrative: 'The handmaid, the flight and the angel', storyId: 'abraham', characters: ['abraham', 'sarah', 'hagar', 'ishmael'], locations: ['hebron'], themes: ['family', 'mercy', 'promise'] },
  { chapter: 17, title: 'The covenant of circumcision', verses: '17:1–27', narrative: 'The sign of the covenant and the promise of Isaac', storyId: 'abraham', characters: ['abraham', 'sarah', 'ishmael'], locations: ['hebron'], themes: ['covenant', 'promise', 'faith'] },
  { chapter: 18, title: 'The three visitors', verses: '18:1–33', narrative: 'The promise of a son and the plea for Sodom', storyId: 'abraham', characters: ['abraham', 'sarah'], locations: ['hebron', 'sodom'], themes: ['promise', 'mercy', 'intercession'] },
  { chapter: 19, title: 'Sodom and Gomorrah', verses: '19:1–38', narrative: 'The judgement, the rescue of Lot and the aftermath', storyId: 'abraham', characters: ['lot', 'abraham'], locations: ['sodom'], themes: ['sin', 'mercy', 'judgement'], coverage: 'partial', note: '19:1–29 is a scene; 19:30–38 is a restrained reading entry.' },
  { chapter: 20, title: 'Abraham and Abimelech', verses: '20:1–18', narrative: 'The deception at Gerar and the warning to the king', storyId: 'abimelech', characters: ['abraham', 'sarah', 'abimelech'], locations: ['gerar'], themes: ['sin', 'mercy', 'faith'], coverage: 'reading', note: 'The passage had no scene in the Abraham experience. It is now a labelled reading entry.' },
  { chapter: 21, title: 'Isaac and Ishmael', verses: '21:1–34', narrative: 'The birth of Isaac, Hagar sent away and the covenant at Beersheba', storyId: 'abraham', characters: ['abraham', 'sarah', 'hagar', 'ishmael', 'isaac'], locations: ['beersheba', 'gerar'], themes: ['promise', 'family', 'mercy'] },
  { chapter: 22, title: 'The binding of Isaac', verses: '22:1–24', narrative: 'The test on the mountain and the ram', storyId: 'abraham', characters: ['abraham', 'isaac'], locations: ['moriah'], themes: ['faith', 'sacrifice', 'typology', 'promise'] },
  { chapter: 23, title: 'The death of Sarah', verses: '23:1–20', narrative: 'The purchase of the cave of Machpelah', storyId: 'abraham', characters: ['abraham', 'sarah'], locations: ['hebron', 'machpelah'], themes: ['family', 'promise', 'death'] },
  { chapter: 24, title: 'Isaac and Rebekah', verses: '24:1–67', narrative: 'The servant, the well and the marriage', storyId: 'abraham', characters: ['abraham', 'isaac', 'rebekah'], locations: ['hebron', 'haran'], themes: ['family', 'promise', 'faith'] },
  { chapter: 25, title: 'Keturah, Ishmael and Jacob', verses: '25:1–34', narrative: 'Abraham’s later sons, his death, and the birth of Jacob and Esau', storyId: 'jacob', characters: ['abraham', 'ishmael', 'isaac', 'rebekah', 'jacob', 'esau'], locations: ['machpelah', 'beersheba', 'hebron'], themes: ['family', 'promise', 'faith'], coverage: 'partial', note: '25:19–34 is a full scene; 25:1–18 is a reading entry.' },
  { chapter: 26, title: 'Isaac in Gerar', verses: '26:1–35', narrative: 'The wells, the promise renewed and the oath', storyId: 'jacob', characters: ['isaac', 'rebekah', 'esau', 'jacob'], locations: ['gerar', 'beersheba'], themes: ['promise', 'faith', 'family'] },
  { chapter: 27, title: 'The blessing taken', verses: '27:1–46', narrative: 'The stolen blessing and Esau’s grief', storyId: 'jacob', characters: ['isaac', 'rebekah', 'jacob', 'esau'], locations: ['beersheba'], themes: ['sin', 'promise', 'family'] },
  { chapter: 28, title: 'The dream at Bethel', verses: '28:1–22', narrative: 'The ladder, the promise and the stone', storyId: 'jacob', characters: ['jacob', 'esau'], locations: ['bethel', 'haran'], themes: ['promise', 'worship', 'faith'] },
  { chapter: 29, title: 'Laban, Leah and Rachel', verses: '29:1–35', narrative: 'The well, the years of service and the first sons', storyId: 'jacob', characters: ['jacob', 'laban', 'leah', 'rachel'], locations: ['haran'], themes: ['family', 'faith', 'sin'] },
  { chapter: 30, title: 'The children of Jacob', verses: '30:1–43', narrative: 'The handmaids, the sons and the flocks', storyId: 'jacob', characters: ['jacob', 'leah', 'rachel', 'bilhah', 'zilpah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun', 'joseph'], locations: ['haran'], themes: ['family', 'promise'] },
  { chapter: 31, title: 'The flight from Haran', verses: '31:1–55', narrative: 'The departure, the household gods and the covenant', storyId: 'jacob', characters: ['jacob', 'laban', 'leah', 'rachel'], locations: ['haran', 'jabbok'], themes: ['family', 'faith', 'covenant'] },
  { chapter: 32, title: 'The struggle at the Jabbok', verses: '32:1–32', narrative: 'The prayer, the wrestling and the name Israel', storyId: 'jacob', characters: ['jacob', 'esau'], locations: ['jabbok'], themes: ['faith', 'struggle', 'promise'], coverage: 'partial', note: '32:9–21, Jacob’s prayer, is read in full but is not a separate scene.' },
  { chapter: 33, title: 'Reconciliation with Esau', verses: '33:1–20', narrative: 'The meeting, the embrace and the altar', storyId: 'jacob', characters: ['jacob', 'esau'], locations: ['jabbok', 'shechem'], themes: ['reconciliation', 'forgiveness', 'family'] },
  { chapter: 34, title: 'Dinah and Shechem', verses: '34:1–31', narrative: 'The violation and the vengeance of Simeon and Levi', storyId: 'jacob', characters: ['jacob', 'leah', 'dinah', 'simeon', 'levi'], locations: ['shechem'], themes: ['sin', 'judgement', 'dignity'], note: 'The text is given; the violation is not staged.' },
  { chapter: 35, title: 'Bethel, Rachel and the twelve', verses: '35:1–29', narrative: 'The return to Bethel, Rachel’s death and the sons of Israel', storyId: 'jacob', characters: ['jacob', 'rachel', 'benjamin', 'reuben', 'bilhah', 'isaac'], locations: ['bethel', 'bethlehem', 'hebron'], themes: ['family', 'promise', 'death'], coverage: 'partial', note: 'The return, Rachel’s death and Isaac’s death are scenes; 35:21–26 is a reading entry.' },
  { chapter: 36, title: 'The generations of Esau', verses: '36:1–43', narrative: 'The clans and kings of Edom', storyId: 'esau-generations', characters: ['esau'], locations: ['seir'], themes: ['family', 'promise'], coverage: 'partial', note: '36:1–8 is a scene; 36:9–43 is a reading entry.' },
  { chapter: 37, title: 'The coat and the dreams', verses: '37:1–36', narrative: 'The favouritism, the dreams, the pit and the sale', storyId: 'joseph', characters: ['joseph', 'jacob', 'reuben', 'judah', 'benjamin'], locations: ['hebron', 'dothan', 'egypt'], themes: ['family', 'providence', 'sin'] },
  { chapter: 38, title: 'Judah and Tamar', verses: '38:1–30', narrative: 'Er, Onan, Tamar and the birth of Perez and Zerah', storyId: 'joseph', characters: ['judah', 'tamar', 'er', 'onan', 'perez', 'zerah'], locations: ['adullam'], themes: ['sin', 'mercy', 'family', 'typology'], note: 'The deaths are reported, not staged.' },
  { chapter: 39, title: 'Potiphar’s house', verses: '39:1–23', narrative: 'Service, temptation, refusal and imprisonment', storyId: 'joseph', characters: ['joseph', 'potiphar', 'potiphars-wife'], locations: ['egypt'], themes: ['faith', 'chastity', 'providence'] },
  { chapter: 40, title: 'The dreams in prison', verses: '40:1–23', narrative: 'The cupbearer, the baker and the forgotten request', storyId: 'joseph', characters: ['joseph', 'cupbearer', 'baker'], locations: ['egypt'], themes: ['providence', 'faith', 'hope'] },
  { chapter: 41, title: 'Pharaoh’s dreams', verses: '41:1–57', narrative: 'The cows, the grain, the interpretation and the rise', storyId: 'joseph', characters: ['joseph', 'pharaoh', 'cupbearer'], locations: ['egypt'], themes: ['providence', 'wisdom', 'promise'] },
  { chapter: 42, title: 'The brothers come to Egypt', verses: '42:1–38', narrative: 'The first journey, the accusation and Simeon kept', storyId: 'joseph', characters: ['joseph', 'jacob', 'reuben', 'simeon', 'benjamin'], locations: ['egypt', 'hebron'], themes: ['providence', 'family', 'sin'] },
  { chapter: 43, title: 'Benjamin comes to Egypt', verses: '43:1–34', narrative: 'The guarantee, the meal and the cup', storyId: 'joseph', characters: ['joseph', 'judah', 'benjamin'], locations: ['egypt'], themes: ['family', 'reconciliation', 'providence'] },
  { chapter: 44, title: 'Judah’s plea', verses: '44:1–34', narrative: 'The cup found and Judah offers himself', storyId: 'joseph', characters: ['joseph', 'judah', 'benjamin'], locations: ['egypt'], themes: ['reconciliation', 'sacrifice', 'family'] },
  { chapter: 45, title: '“I am Joseph”', verses: '45:1–28', narrative: 'The reveal, the forgiveness and the invitation', storyId: 'joseph', characters: ['joseph', 'judah', 'benjamin', 'jacob'], locations: ['egypt'], themes: ['forgiveness', 'providence', 'reconciliation'] },
  { chapter: 46, title: 'Jacob comes to Egypt', verses: '46:1–34', narrative: 'The journey, the vision at Beersheba and the reunion', storyId: 'joseph', characters: ['jacob', 'joseph', 'benjamin'], locations: ['beersheba', 'goshen', 'egypt'], themes: ['family', 'providence', 'promise'] },
  { chapter: 47, title: 'Goshen and the famine', verses: '47:1–31', narrative: 'The settlement, the audience with Pharaoh and Joseph’s oath', storyId: 'joseph', characters: ['jacob', 'joseph', 'pharaoh'], locations: ['goshen', 'egypt'], themes: ['providence', 'family', 'promise'] },
  { chapter: 48, title: 'Ephraim and Manasseh', verses: '48:1–22', narrative: 'The adoption and the crossed hands', storyId: 'joseph', characters: ['jacob', 'joseph', 'manasseh', 'ephraim'], locations: ['goshen'], themes: ['promise', 'family', 'typology'] },
  { chapter: 49, title: 'The blessings of the sons', verses: '49:1–33', narrative: 'The twelve blessings and the charge to bury Jacob', storyId: 'joseph', characters: ['jacob', 'judah', 'joseph', 'benjamin'], locations: ['goshen', 'machpelah'], themes: ['promise', 'family', 'typology'] },
  { chapter: 50, title: 'The end of Genesis', verses: '50:1–26', narrative: 'The burial, the forgiveness and the death of Joseph', storyId: 'joseph', characters: ['joseph', 'jacob'], locations: ['machpelah', 'egypt'], themes: ['forgiveness', 'providence', 'promise', 'death'] },
]

const MOVEMENT_SEQUENCE: Array<{ from: number; to: number; id: GenesisMovement['id'] }> = [
  { from: 1, to: 11, id: 'creation' },
  { from: 12, to: 25, id: 'abraham' },
  { from: 26, to: 36, id: 'jacob' },
  { from: 37, to: 50, id: 'joseph' },
]

export const GENESIS_COVERAGE: ChapterCoverage[] = ROWS.map((row) => {
  const story = GENESIS_STORY_BY_ID[row.storyId]
  const cinematic = story ? story.modes.includes('cinematic') : false
  const exploration = story ? story.modes.includes('exploration') : false
  return {
    chapter: row.chapter,
    title: row.title,
    verses: row.verses,
    narrative: row.narrative,
    storyId: row.storyId,
    characters: row.characters,
    locations: row.locations,
    themes: row.themes,
    reading: true,
    cinematic,
    exploration,
    coverage: row.coverage ?? 'full',
    note: row.note,
  }
})

export const GENESIS_COVERAGE_BY_CHAPTER: Record<number, ChapterCoverage> = Object.fromEntries(
  GENESIS_COVERAGE.map((entry) => [entry.chapter, entry]),
)

export const movementForChapter = (chapter: number): GenesisMovement['id'] =>
  MOVEMENT_SEQUENCE.find((range) => chapter >= range.from && chapter <= range.to)?.id ?? 'creation'

/* ---------- People ---------- */

export interface GenesisPerson {
  id: string
  name: string
  altNames: string[]
  reference: string
  generation: number
  note: string
  experience: string
  chapters: number[]
  /** Detailed profile exists in the part that tells this person's story. */
  profile: boolean
}

export const GENESIS_PEOPLE: GenesisPerson[] = [
  { id: 'adam', name: 'Adam', altNames: ['The man'], reference: 'Genesis 2:7 · 5:5', generation: 0, note: 'Formed from the earth and given the garden to keep. The father of Cain, Abel and Seth.', experience: '#eden', chapters: [2, 3, 4, 5], profile: true },
  { id: 'eve', name: 'Eve', altNames: ['The woman', 'Mother of all the living'], reference: 'Genesis 2:22 · 3:20', generation: 0, note: 'Taken from the man’s side and named the mother of all the living after the fall.', experience: '#eden', chapters: [2, 3, 4], profile: true },
  { id: 'cain', name: 'Cain', altNames: ['Cain'], reference: 'Genesis 4:1–16', generation: 1, note: 'The firstborn, a tiller of the ground, who kills his brother and is sent away.', experience: '#after-eden', chapters: [4], profile: true },
  { id: 'abel', name: 'Abel', altNames: ['Abel'], reference: 'Genesis 4:2–10', generation: 1, note: 'A keeper of sheep whose offering is accepted, and who is killed by his brother.', experience: '#after-eden', chapters: [4], profile: true },
  { id: 'seth', name: 'Seth', altNames: ['Seth'], reference: 'Genesis 4:25–5:8', generation: 1, note: 'Born after Abel’s death; the line through which the genealogy continues to Noah.', experience: '#after-eden', chapters: [4, 5], profile: true },
  { id: 'noah', name: 'Noah', altNames: ['Noe (Douay–Rheims)'], reference: 'Genesis 5:29–9:29', generation: 9, note: 'A just man in a corrupt generation, who builds the ark and receives the covenant of the rainbow.', experience: '#after-eden', chapters: [6, 7, 8, 9, 10], profile: true },
  { id: 'shem', name: 'Shem', altNames: ['Sem (Douay–Rheims)'], reference: 'Genesis 9:26 · 11:10–26', generation: 10, note: 'Noah’s son, whose line the genealogy carries from Ararat to Terah and Abram.', experience: '#after-eden', chapters: [9, 10, 11], profile: true },
  { id: 'ham', name: 'Ham', altNames: ['Cham (Douay–Rheims)'], reference: 'Genesis 9:22 · 10:6', generation: 10, note: 'Noah’s son, whose descendants the table of nations lists in Africa and Canaan.', experience: '#after-eden', chapters: [9, 10], profile: true },
  { id: 'japheth', name: 'Japheth', altNames: ['Japheth'], reference: 'Genesis 9:27 · 10:2', generation: 10, note: 'Noah’s son, whose descendants are listed among the peoples of the north and the coastlands.', experience: '#after-eden', chapters: [9, 10], profile: true },
  { id: 'nimrod', name: 'Nimrod', altNames: ['Nemrod (Douay–Rheims)'], reference: 'Genesis 10:8–12', generation: 11, note: 'A mighty hunter whose kingdom begins at Babel and extends into Assyria.', experience: '#after-eden', chapters: [10], profile: false },
  { id: 'terah', name: 'Terah', altNames: ['Thare (Douay–Rheims)'], reference: 'Genesis 11:24–32', generation: 11, note: 'The father of Abram, Nahor and Haran, who leaves Ur and settles at Haran, where he dies.', experience: '#abraham', chapters: [11], profile: false },
  { id: 'haran', name: 'Haran', altNames: ['Aran (Douay–Rheims)'], reference: 'Genesis 11:26–29', generation: 12, note: 'Terah’s son and Lot’s father, who dies before his father in the land of his birth.', experience: '#abraham', chapters: [11], profile: false },
  { id: 'abraham', name: 'Abraham', altNames: ['Abram', 'Abram before Genesis 17:5'], reference: 'Genesis 11:27–25:11', generation: 12, note: 'Called out of Haran, given the covenant and the promise of a multitude of nations.', experience: '#abraham', chapters: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25], profile: true },
  { id: 'sarah', name: 'Sarah', altNames: ['Sarai', 'Sara (Douay–Rheims)'], reference: 'Genesis 11:29–23:20', generation: 12, note: 'Abraham’s wife, who bears Isaac in old age and is buried at Machpelah.', experience: '#abraham', chapters: [11, 12, 16, 17, 18, 20, 21, 23], profile: true },
  { id: 'hagar', name: 'Hagar', altNames: ['Agar (Douay–Rheims)'], reference: 'Genesis 16 · 21:8–21', generation: 12, note: 'Sarah’s handmaid, the mother of Ishmael, met by an angel in the wilderness.', experience: '#abraham', chapters: [16, 21], profile: true },
  { id: 'keturah', name: 'Keturah', altNames: ['Cetura (Douay–Rheims)'], reference: 'Genesis 25:1–6', generation: 12, note: 'Abraham’s wife in his later years, mother of sons who are sent east with gifts. The text calls her a wife, not a concubine.', experience: '#abraham', chapters: [25], profile: false },
  { id: 'lot', name: 'Lot', altNames: ['Lot'], reference: 'Genesis 11:27–19:38', generation: 12, note: 'Abraham’s nephew, who chooses the plain of Jordan and is rescued from Sodom.', experience: '#abraham', chapters: [11, 12, 13, 14, 18, 19], profile: true },
  { id: 'ishmael', name: 'Ishmael', altNames: ['Ismael (Douay–Rheims)'], reference: 'Genesis 16 · 21 · 25:12–18', generation: 13, note: 'Abraham’s son by Hagar, blessed and made a nation, but not the son of the promise.', experience: '#abraham', chapters: [16, 17, 21, 25], profile: true },
  { id: 'isaac', name: 'Isaac', altNames: ['Isaac'], reference: 'Genesis 21–28', generation: 13, note: 'The son of the promise, bound on Moriah, married to Rebekah, father of Jacob and Esau.', experience: '#jacob', chapters: [21, 22, 24, 25, 26, 27, 28], profile: true },
  { id: 'rebekah', name: 'Rebekah', altNames: ['Rebecca (Douay–Rheims)'], reference: 'Genesis 22:23–27:46', generation: 13, note: 'Isaac’s wife, mother of the twins, who secures the blessing for Jacob.', experience: '#jacob', chapters: [24, 25, 26, 27, 28], profile: true },
  { id: 'laban', name: 'Laban', altNames: ['Laban'], reference: 'Genesis 24:29–31:55', generation: 13, note: 'Rebekah’s brother and the father of Leah and Rachel, for whom Jacob serves fourteen years.', experience: '#jacob', chapters: [24, 29, 30, 31], profile: true },
  { id: 'melchizedek', name: 'Melchizedek', altNames: ['Melchisedech (Douay–Rheims)'], reference: 'Genesis 14:18–20', generation: 12, note: 'King of Salem and priest of the most high God, who blesses Abram and receives a tenth.', experience: '#abraham', chapters: [14], profile: true },
  { id: 'abimelech', name: 'Abimelech', altNames: ['Abimelech'], reference: 'Genesis 20 · 26', generation: 13, note: 'King of Gerar, warned by God in a dream, who restores Sarah and later makes a covenant with Isaac.', experience: '#abraham', chapters: [20, 26], profile: false },
  { id: 'jacob', name: 'Jacob', altNames: ['Israel', 'Jacob before Genesis 32:28'], reference: 'Genesis 25:19–50:14', generation: 14, note: 'The younger twin, who takes the blessing, dreams at Bethel, serves Laban and is named Israel.', experience: '#jacob', chapters: [25, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 42, 45, 46, 47, 48, 49, 50], profile: true },
  { id: 'esau', name: 'Esau', altNames: ['Edom', 'Esau before Genesis 25:30'], reference: 'Genesis 25:21–36:43', generation: 14, note: 'The elder twin, who sells the birthright, loses the blessing and becomes the father of Edom.', experience: '#jacob', chapters: [25, 26, 27, 28, 32, 33, 36], profile: true },
  { id: 'leah', name: 'Leah', altNames: ['Lia (Douay–Rheims)'], reference: 'Genesis 29:16–35:26', generation: 14, note: 'Jacob’s first wife, mother of Reuben, Simeon, Levi, Judah and others.', experience: '#jacob', chapters: [29, 30, 31, 34, 35], profile: true },
  { id: 'rachel', name: 'Rachel', altNames: ['Rachel'], reference: 'Genesis 29:16–35:20', generation: 14, note: 'Jacob’s beloved wife, mother of Joseph and Benjamin, who dies at Benjamin’s birth.', experience: '#jacob', chapters: [29, 30, 31, 35, 48], profile: true },
  { id: 'bilhah', name: 'Bilhah', altNames: ['Bala (Douay–Rheims)'], reference: 'Genesis 29:29 · 30:1–8 · 35:22', generation: 14, note: 'Rachel’s handmaid, mother of Dan and Naphtali.', experience: '#jacob', chapters: [29, 30, 35], profile: true },
  { id: 'zilpah', name: 'Zilpah', altNames: ['Zelpha (Douay–Rheims)'], reference: 'Genesis 29:24 · 30:9–13', generation: 14, note: 'Leah’s handmaid, mother of Gad and Asher.', experience: '#jacob', chapters: [29, 30], profile: true },
  { id: 'dinah', name: 'Dinah', altNames: ['Dina (Douay–Rheims)'], reference: 'Genesis 34', generation: 15, note: 'Daughter of Leah, whose violation at Shechem is reported and not staged.', experience: '#jacob', chapters: [34], profile: true },
  { id: 'reuben', name: 'Reuben', altNames: ['Ruben (Douay–Rheims)'], reference: 'Genesis 29:32 · 35:22 · 37:21', generation: 15, note: 'The firstborn, who tries to save Joseph and later offers his sons as surety for Benjamin.', experience: '#joseph', chapters: [29, 30, 35, 37, 42, 43], profile: true },
  { id: 'simeon', name: 'Simeon', altNames: ['Simeon'], reference: 'Genesis 29:33 · 34:25 · 42:24', generation: 15, note: 'Son of Leah, kept in Egypt until Benjamin should come.', experience: '#joseph', chapters: [29, 30, 34, 42, 43], profile: true },
  { id: 'levi', name: 'Levi', altNames: ['Levi'], reference: 'Genesis 29:34 · 34:25', generation: 15, note: 'Son of Leah, brother of Simeon at Shechem, ancestor of the priestly tribe.', experience: '#joseph', chapters: [29, 30, 34], profile: true },
  { id: 'judah', name: 'Judah', altNames: ['Juda (Douay–Rheims)'], reference: 'Genesis 29:35 · 38 · 44', generation: 15, note: 'Son of Leah, who proposes the sale, fathers Perez and Zerah by Tamar, and offers himself for Benjamin.', experience: '#joseph', chapters: [29, 30, 37, 38, 43, 44, 49], profile: true },
  { id: 'dan', name: 'Dan', altNames: ['Dan'], reference: 'Genesis 30:1–6 · 49:16–18', generation: 15, note: 'Son of Bilhah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'naphtali', name: 'Naphtali', altNames: ['Nephthali (Douay–Rheims)'], reference: 'Genesis 30:7–8 · 49:21', generation: 15, note: 'Son of Bilhah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'gad', name: 'Gad', altNames: ['Gad'], reference: 'Genesis 30:9–11 · 49:19', generation: 15, note: 'Son of Zilpah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'asher', name: 'Asher', altNames: ['Aser (Douay–Rheims)'], reference: 'Genesis 30:12–13 · 49:20', generation: 15, note: 'Son of Zilpah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'issachar', name: 'Issachar', altNames: ['Issachar'], reference: 'Genesis 30:14–18 · 49:14–15', generation: 15, note: 'Son of Leah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'zebulun', name: 'Zebulun', altNames: ['Zabulon (Douay–Rheims)'], reference: 'Genesis 30:19–20 · 49:13', generation: 15, note: 'Son of Leah, one of the twelve.', experience: '#joseph', chapters: [30, 49], profile: true },
  { id: 'joseph', name: 'Joseph', altNames: ['Joseph', 'Zaphnath-Paaneah (Genesis 41:45)'], reference: 'Genesis 30:22–24 · 37–50', generation: 15, note: 'Son of Rachel, sold into Egypt, raised over the land, and given the grace to forgive.', experience: '#joseph', chapters: [30, 35, 37, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50], profile: true },
  { id: 'benjamin', name: 'Benjamin', altNames: ['Benoni (Genesis 35:18)'], reference: 'Genesis 35:16–20 · 42–45', generation: 15, note: 'The youngest son, kept at home, brought to Egypt, and tested with the silver cup.', experience: '#joseph', chapters: [35, 42, 43, 44, 45, 49], profile: true },
  { id: 'tamar', name: 'Tamar', altNames: ['Thamar (Douay–Rheims)'], reference: 'Genesis 38', generation: 15, note: 'Daughter-in-law of Judah, mother of Perez and Zerah, named in the genealogy of Jesus.', experience: '#joseph', chapters: [38], profile: true },
  { id: 'er', name: 'Er', altNames: ['Her (Douay–Rheims)'], reference: 'Genesis 38:3–7', generation: 16, note: 'Firstborn of Judah and first husband of Tamar.', experience: '#joseph', chapters: [38], profile: true },
  { id: 'onan', name: 'Onan', altNames: ['Onan'], reference: 'Genesis 38:4–10', generation: 16, note: 'Second son of Judah, who refuses the levirate duty.', experience: '#joseph', chapters: [38], profile: true },
  { id: 'perez', name: 'Perez', altNames: ['Phares (Douay–Rheims)'], reference: 'Genesis 38:27–30 · Ruth 4:18–22 · Matthew 1:3', generation: 16, note: 'Twin son of Judah and Tamar, ancestor of David and of the house of Christ.', experience: '#joseph', chapters: [38], profile: true },
  { id: 'zerah', name: 'Zerah', altNames: ['Zara (Douay–Rheims)'], reference: 'Genesis 38:30', generation: 16, note: 'Twin of Perez, marked with the scarlet thread.', experience: '#joseph', chapters: [38], profile: true },
  { id: 'potiphar', name: 'Putiphar', altNames: ['Potiphar'], reference: 'Genesis 39:1–20', generation: 16, note: 'An officer of Pharaoh who buys Joseph and later imprisons him.', experience: '#joseph', chapters: [39], profile: true },
  { id: 'potiphars-wife', name: 'Putiphar’s wife', altNames: ['The mistress of the house'], reference: 'Genesis 39:7–20', generation: 16, note: 'She accuses Joseph falsely after he refuses her. Not named in Genesis.', experience: '#joseph', chapters: [39], profile: true },
  { id: 'pharaoh', name: 'Pharaoh', altNames: ['The king of Egypt'], reference: 'Genesis 41–47', generation: 16, note: 'The king who dreams of cows and grain, sets Joseph over Egypt and welcomes his family.', experience: '#joseph', chapters: [41, 42, 45, 46, 47], profile: true },
  { id: 'cupbearer', name: 'The chief cupbearer', altNames: ['The chief butler (Douay–Rheims)'], reference: 'Genesis 40–41:13', generation: 16, note: 'A prisoner whose dream Joseph interprets; he forgets Joseph until Pharaoh dreams.', experience: '#joseph', chapters: [40, 41], profile: true },
  { id: 'baker', name: 'The chief baker', altNames: ['The chief baker'], reference: 'Genesis 40:16–22', generation: 16, note: 'A prisoner whose dream ends in death. Not named in Genesis.', experience: '#joseph', chapters: [40], profile: true },
  { id: 'aseneth', name: 'Aseneth', altNames: ['Aseneth, daughter of Putiphare'], reference: 'Genesis 41:45 · 46:20', generation: 16, note: 'Daughter of the priest of Heliopolis, given to Joseph as wife, mother of Manasseh and Ephraim.', experience: '#joseph', chapters: [41, 46], profile: true },
  { id: 'manasseh', name: 'Manasseh', altNames: ['Manasses (Douay–Rheims)'], reference: 'Genesis 41:51 · 48:1–20', generation: 17, note: 'Firstborn son of Joseph, adopted by Jacob; the greater blessing goes to his younger brother.', experience: '#joseph', chapters: [41, 48], profile: true },
  { id: 'ephraim', name: 'Ephraim', altNames: ['Ephraim'], reference: 'Genesis 41:52 · 48:1–20', generation: 17, note: 'Second son of Joseph, blessed with Jacob’s right hand; Ephraim and Manasseh are counted as tribes.', experience: '#joseph', chapters: [41, 48], profile: true },
]

export const GENESIS_PERSON_BY_ID: Record<string, GenesisPerson> = Object.fromEntries(
  GENESIS_PEOPLE.map((person) => [person.id, person]),
)

/* ---------- Places ---------- */

export type PlaceConfidence = 'supported' | 'traditional' | 'uncertain' | 'artistic'

export const CONFIDENCE_LABEL: Record<PlaceConfidence, string> = {
  supported: 'Strongly supported',
  traditional: 'Traditionally identified',
  uncertain: 'Uncertain',
  artistic: 'Artistic reconstruction',
}

export interface GenesisPlace {
  id: string
  name: string
  douay?: string
  kind: 'city' | 'region' | 'mountain' | 'water' | 'site'
  region: string
  description: string
  confidence: PlaceConfidence
  confidenceNote: string
  point: { x: number; y: number }
  scripture: string[]
  stories: string[]
}

export const GENESIS_PLACES: GenesisPlace[] = [
  { id: 'eden', name: 'Eden', kind: 'region', region: 'The beginning', description: 'The garden planted by God, with the tree of life and the tree of knowledge.', confidence: 'uncertain', confidenceNote: 'Genesis gives rivers and a garden, not a location on any modern map. The point is symbolic.', point: { x: 84, y: 26 }, scripture: ['Genesis 2:8–14'], stories: ['creation', 'eden'] },
  { id: 'ararat', name: 'The mountains of Ararat', douay: 'Armenia', kind: 'mountain', region: 'The north', description: 'Where the ark comes to rest as the waters recede.', confidence: 'traditional', confidenceNote: '“Ararat” names a region in eastern Anatolia; the specific peak is a later tradition, not a Genesis identification.', point: { x: 70, y: 12 }, scripture: ['Genesis 8:4'], stories: ['after-eden'] },
  { id: 'babel', name: 'Babel', douay: 'Babylon', kind: 'city', region: 'Shinar', description: 'The plain where the tower is begun and the languages are scattered.', confidence: 'traditional', confidenceNote: 'Babylon is the usual identification of Babel; the tower itself has not been located.', point: { x: 84, y: 40 }, scripture: ['Genesis 11:1–9'], stories: ['after-eden', 'table-of-nations'] },
  { id: 'ur', name: 'Ur of the Chaldees', douay: 'Ur of the Chaldees', kind: 'city', region: 'Mesopotamia', description: 'The family’s starting point before Terah leads them toward Haran.', confidence: 'supported', confidenceNote: 'Tell el-Muqayyar in southern Iraq is the standard identification; the exactlink to the patriarchal family is debated.', point: { x: 78, y: 52 }, scripture: ['Genesis 11:28–31'], stories: ['abraham'] },
  { id: 'haran', name: 'Haran', douay: 'Haran', kind: 'city', region: 'Upper Mesopotamia', description: 'Where Terah’s family settles, and from which Abram is called.', confidence: 'supported', confidenceNote: 'The site is identified at Harran in south-eastern Turkey; the biblical stories fit the region, not a single excavated house.', point: { x: 67, y: 30 }, scripture: ['Genesis 11:31–12:5', 'Genesis 29'], stories: ['abraham', 'jacob'] },
  { id: 'shechem', name: 'Shechem', douay: 'Sichem', kind: 'city', region: 'The central hill country', description: 'Abram’s first altar in Canaan, and the place of Dinah’s violation and the vengeance of her brothers.', confidence: 'supported', confidenceNote: 'Tell Balata is the accepted identification, though the details of the Bronze and Iron Age remains are debated.', point: { x: 42, y: 32 }, scripture: ['Genesis 12:6–7', 'Genesis 34'], stories: ['abraham', 'jacob'] },
  { id: 'bethel', name: 'Bethel', douay: 'Bethel', kind: 'site', region: 'The hill country', description: 'The place of Jacob’s dream, the stone and the promise; later a sanctuary.', confidence: 'supported', confidenceNote: 'Usually identified with Beitin, though some scholars argue for el-Bireh. The identification is not settled in every detail.', point: { x: 38, y: 40 }, scripture: ['Genesis 12:8', 'Genesis 28:10–22', 'Genesis 35:1–15'], stories: ['abraham', 'jacob'] },
  { id: 'hebron', name: 'Hebron', douay: 'Hebron', kind: 'city', region: 'The hill country of Judah', description: 'The family’s home in Canaan, and the vale from which Joseph is sent to his brothers.', confidence: 'supported', confidenceNote: 'Hebron is well identified, and the tradition of the patriarchal tombs at Machpelah is ancient.', point: { x: 40, y: 48 }, scripture: ['Genesis 13:18', 'Genesis 35:27', 'Genesis 37:14'], stories: ['abraham', 'jacob', 'joseph'] },
  { id: 'machpelah', name: 'The cave of Machpelah', douay: 'Machpelah', kind: 'site', region: 'Hebron', description: 'The cave Abraham buys for Sarah, where Abraham, Isaac, Rebekah, Jacob and Leah are buried.', confidence: 'traditional', confidenceNote: 'The cave under the Haram al-Khalil in Hebron is the ancient traditional site; archaeology cannot prove the identification.', point: { x: 39, y: 50 }, scripture: ['Genesis 23', 'Genesis 49:29–33', 'Genesis 50:12–13'], stories: ['abraham', 'joseph'] },
  { id: 'sodom', name: 'Sodom and Gomorrah', kind: 'region', region: 'The plain of Jordan', description: 'The cities of the plain, destroyed in judgement, from which Lot is rescued.', confidence: 'uncertain', confidenceNote: 'The location is contested. Proposals range around the Dead Sea, and no identification is accepted by all scholars.', point: { x: 45, y: 57 }, scripture: ['Genesis 13:10–13', 'Genesis 18–19'], stories: ['abraham', 'sodom-aftermath'] },
  { id: 'gerar', name: 'Gerar', kind: 'city', region: 'The Negev', description: 'The Philistine region where Abraham and Isaac both encounter Abimelech.', confidence: 'uncertain', confidenceNote: 'Tell Abu Hureyra and Tell Haror have been proposed; the exact site is not settled.', point: { x: 28, y: 55 }, scripture: ['Genesis 20', 'Genesis 26'], stories: ['abraham', 'jacob', 'abimelech'] },
  { id: 'beersheba', name: 'Beersheba', douay: 'Bersabee', kind: 'site', region: 'The Negev', description: 'The well and oath of Abraham and Abimelech, and the southern edge of the land.', confidence: 'supported', confidenceNote: 'Tell es-Seba is the standard identification of biblical Beersheba.', point: { x: 33, y: 53 }, scripture: ['Genesis 21:22–34', 'Genesis 26:23–33', 'Genesis 46:1–5'], stories: ['abraham', 'jacob', 'joseph'] },
  { id: 'moriah', name: 'The land of Moriah', douay: 'Moriah', kind: 'mountain', region: 'The hill country', description: 'The mountain where Abraham is told to offer Isaac, and where a ram is provided.', confidence: 'traditional', confidenceNote: '2 Chronicles 3:1 links Moriah with the temple mount in Jerusalem; the exact mountain of Genesis 22 is not named.', point: { x: 41, y: 43 }, scripture: ['Genesis 22:1–14'], stories: ['abraham'] },
  { id: 'egypt', name: 'Egypt', douay: 'Egypt', kind: 'region', region: 'The Nile valley', description: 'The land where Abram goes in famine, and where Joseph is sold, imprisoned, raised and settled.', confidence: 'supported', confidenceNote: 'Egypt is a known historical region. The specific house, prison and palace of Joseph are not identified.', point: { x: 12, y: 58 }, scripture: ['Genesis 12:10–20', 'Genesis 37:36', 'Genesis 39–50'], stories: ['abraham', 'joseph'] },
  { id: 'dothan', name: 'Dothan', douay: 'Dothain', kind: 'site', region: 'North of Shechem', description: 'The place of the flocks, the pit and the sale of Joseph.', confidence: 'supported', confidenceNote: 'Tell Dothan is the accepted identification; the pit itself is not located.', point: { x: 46, y: 27 }, scripture: ['Genesis 37:17–28'], stories: ['joseph'] },
  { id: 'jabbok', name: 'The Jabbok', douay: 'Jaboc', kind: 'water', region: 'East of the Jordan', description: 'The ford where Jacob sends his family across and wrestles through the night.', confidence: 'uncertain', confidenceNote: 'The river is known; the exact ford and the site of Peniel are not identified with certainty.', point: { x: 53, y: 24 }, scripture: ['Genesis 32:22–32'], stories: ['jacob'] },
  { id: 'seir', name: 'Seir and Edom', douay: 'Seir', kind: 'region', region: 'South-east of the Dead Sea', description: 'The hill country of Esau, and the land of the Edomite clans and kings.', confidence: 'supported', confidenceNote: 'The region is well identified; the individual Edomite sites in Genesis 36 are not all located.', point: { x: 52, y: 62 }, scripture: ['Genesis 32:3', 'Genesis 36'], stories: ['jacob', 'esau-generations'] },
  { id: 'bethlehem', name: 'Bethlehem', douay: 'Bethlehem', kind: 'city', region: 'Judah', description: 'Near the place Rachel dies, “Ephrata, which by another name is called Bethlehem.”', confidence: 'traditional', confidenceNote: 'The traditional site of Rachel’s tomb is north of Bethlehem; the exact spot is not certain.', point: { x: 37, y: 45 }, scripture: ['Genesis 35:16–20', 'Genesis 48:7'], stories: ['jacob', 'reuben-bilhah'] },
  { id: 'goshen', name: 'Goshen', douay: 'Gessen', kind: 'region', region: 'The eastern Nile Delta', description: 'The pasture land where Pharaoh settles Joseph’s family, and where Jacob and Joseph meet.', confidence: 'traditional', confidenceNote: 'The eastern Delta is the usual identification, but the exact borders are uncertain.', point: { x: 17, y: 50 }, scripture: ['Genesis 45:10', 'Genesis 46:28–34', 'Genesis 47:1–11'], stories: ['joseph'] },
  { id: 'adullam', name: 'Adullam and Timnah', douay: 'Adullam', kind: 'site', region: 'The Shephelah', description: 'The lowland where Judah keeps his flocks and where Tamar meets him by the road.', confidence: 'traditional', confidenceNote: 'Tell esh-Sheikh Madhkur is the usual identification of Adullam; the place of the encounter in Genesis 38 is not named.', point: { x: 34, y: 52 }, scripture: ['Genesis 38'], stories: ['joseph'] },
]

export const GENESIS_PLACE_BY_ID: Record<string, GenesisPlace> = Object.fromEntries(
  GENESIS_PLACES.map((place) => [place.id, place]),
)

/* ---------- Timeline ---------- */

export type ChronologyBasis =
  | 'narrative-order'
  | 'genealogical-age'
  | 'traditional-chronology'
  | 'scholarly-estimate'
  | 'undated'
  | 'contested'

export const CHRONOLOGY_LABEL: Record<ChronologyBasis, string> = {
  'narrative-order': 'Order within the narrative',
  'genealogical-age': 'Age given in the genealogy',
  'traditional-chronology': 'Traditional chronology',
  'scholarly-estimate': 'Scholarly estimate',
  undated: 'Undated in the text',
  contested: 'Contested',
}

export interface GenesisTimelineEntry {
  id: string
  order: number
  era: 'Beginnings' | 'The patriarchs' | 'Israel in Egypt'
  label: string
  reference: string
  basis: ChronologyBasis
  note: string
  story: string
}

export const GENESIS_TIMELINE: GenesisTimelineEntry[] = [
  { id: 'creation', order: 1, era: 'Beginnings', label: 'The creation of the world', reference: 'Genesis 1', basis: 'undated', note: 'The text gives no date and no duration before the first day. It presents the world as God’s work, not as a dated event.', story: 'creation' },
  { id: 'fall', order: 2, era: 'Beginnings', label: 'The garden and the fall', reference: 'Genesis 2–3', basis: 'undated', note: 'No interval is given between the creation and the fall.', story: 'eden' },
  { id: 'cain', order: 3, era: 'Beginnings', label: 'Cain and Abel', reference: 'Genesis 4', basis: 'undated', note: 'The narrative follows the fall without a stated interval.', story: 'after-eden' },
  { id: 'flood', order: 4, era: 'Beginnings', label: 'The flood', reference: 'Genesis 6–9', basis: 'undated', note: 'Genesis gives the ages of the patriarchs, but no absolute date. Traditional and scholarly chronologies differ widely.', story: 'after-eden' },
  { id: 'babel', order: 5, era: 'Beginnings', label: 'The Tower of Babel', reference: 'Genesis 11:1–9', basis: 'undated', note: 'The scattering is placed after the flood and before the line of Terah, with no date.', story: 'after-eden' },
  { id: 'call', order: 6, era: 'The patriarchs', label: 'The call of Abram', reference: 'Genesis 12:1–9', basis: 'undated', note: 'Abram is 75 when he leaves Haran (Genesis 12:4), but the year in world history is not given.', story: 'abraham' },
  { id: 'covenant-abram', order: 7, era: 'The patriarchs', label: 'The covenant with Abram', reference: 'Genesis 15', basis: 'narrative-order', note: 'The covenant follows the separation from Lot and the promise of an heir.', story: 'abraham' },
  { id: 'ishmael', order: 8, era: 'The patriarchs', label: 'The birth of Ishmael', reference: 'Genesis 16:15–16', basis: 'genealogical-age', note: 'Abram is 86 when Ishmael is born.', story: 'abraham' },
  { id: 'isaac', order: 9, era: 'The patriarchs', label: 'The birth of Isaac', reference: 'Genesis 21:1–7', basis: 'genealogical-age', note: 'Abraham is 100 and Sarah 90 at Isaac’s birth (Genesis 17:17; 21:5).', story: 'abraham' },
  { id: 'binding', order: 10, era: 'The patriarchs', label: 'The binding of Isaac', reference: 'Genesis 22', basis: 'undated', note: 'The text calls Isaac a boy but gives no age.', story: 'abraham' },
  { id: 'sarah-death', order: 11, era: 'The patriarchs', label: 'The death of Sarah', reference: 'Genesis 23:1–2', basis: 'genealogical-age', note: 'Sarah lives 127 years.', story: 'abraham' },
  { id: 'isaac-marriage', order: 12, era: 'The patriarchs', label: 'Isaac and Rebekah', reference: 'Genesis 24', basis: 'narrative-order', note: 'The marriage follows Sarah’s death and Abraham’s provision for a wife from his kindred.', story: 'abraham' },
  { id: 'abraham-death', order: 13, era: 'The patriarchs', label: 'The death of Abraham', reference: 'Genesis 25:7–11', basis: 'genealogical-age', note: 'Abraham lives 175 years and is buried by Isaac and Ishmael at Machpelah.', story: 'abraham' },
  { id: 'twins', order: 14, era: 'The patriarchs', label: 'The birth of Jacob and Esau', reference: 'Genesis 25:19–26', basis: 'genealogical-age', note: 'Isaac is 60 when the twins are born (Genesis 25:26).', story: 'jacob' },
  { id: 'birthright', order: 15, era: 'The patriarchs', label: 'The birthright sold', reference: 'Genesis 25:29–34', basis: 'undated', note: 'The text gives no age for the brothers at the sale.', story: 'jacob' },
  { id: 'blessing', order: 16, era: 'The patriarchs', label: 'The blessing taken', reference: 'Genesis 27', basis: 'undated', note: 'Isaac is old and his eyes are dim; no year is given.', story: 'jacob' },
  { id: 'bethel', order: 17, era: 'The patriarchs', label: 'The dream at Bethel', reference: 'Genesis 28:10–22', basis: 'narrative-order', note: 'Jacob stops for the night on his way to Haran.', story: 'jacob' },
  { id: 'laban', order: 18, era: 'The patriarchs', label: 'The years with Laban', reference: 'Genesis 29–31', basis: 'narrative-order', note: 'The text gives the years of service for Leah and Rachel, and Jacob’s long stay; the total is not stated in one place.', story: 'jacob' },
  { id: 'jabbok', order: 19, era: 'The patriarchs', label: 'The struggle at the Jabbok', reference: 'Genesis 32:22–32', basis: 'narrative-order', note: 'The night before the meeting with Esau.', story: 'jacob' },
  { id: 'dinah', order: 20, era: 'The patriarchs', label: 'Dinah and Shechem', reference: 'Genesis 34', basis: 'undated', note: 'The text gives no age for Dinah or her brothers.', story: 'jacob' },
  { id: 'rachel-death', order: 21, era: 'The patriarchs', label: 'The death of Rachel', reference: 'Genesis 35:16–20', basis: 'undated', note: 'Rachel dies on the road to Ephrata, at Benjamin’s birth.', story: 'jacob' },
  { id: 'joseph-sold', order: 22, era: 'Israel in Egypt', label: 'Joseph sold into Egypt', reference: 'Genesis 37:2–36', basis: 'genealogical-age', note: 'Joseph is 17 when the story of the coat and the dreams begins.', story: 'joseph' },
  { id: 'joseph-rise', order: 23, era: 'Israel in Egypt', label: 'Joseph before Pharaoh', reference: 'Genesis 41', basis: 'narrative-order', note: 'Two years pass after the cupbearer’s dream before Pharaoh dreams (Genesis 41:1).', story: 'joseph' },
  { id: 'famine', order: 24, era: 'Israel in Egypt', label: 'The famine and the brothers', reference: 'Genesis 42–45', basis: 'narrative-order', note: 'The seven years of plenty are followed by seven years of famine (Genesis 41:29–30).', story: 'joseph' },
  { id: 'jacob-egypt', order: 25, era: 'Israel in Egypt', label: 'Jacob comes to Egypt', reference: 'Genesis 46–47', basis: 'genealogical-age', note: 'Jacob is 130 when he stands before Pharaoh (Genesis 47:9).', story: 'joseph' },
  { id: 'jacob-death', order: 26, era: 'Israel in Egypt', label: 'The death of Jacob', reference: 'Genesis 49:33', basis: 'genealogical-age', note: 'Jacob lives 147 years (Genesis 47:28).', story: 'joseph' },
  { id: 'joseph-death', order: 27, era: 'Israel in Egypt', label: 'The death of Joseph', reference: 'Genesis 50:26', basis: 'genealogical-age', note: 'Joseph lives 110 years. Genesis gives no date for the Exodus that follows.', story: 'joseph' },
]

/* ---------- Theological connections ---------- */

export type ConnectionType = 'direct' | 'wider' | 'catholic' | 'typology'

export const CONNECTION_LABEL: Record<ConnectionType, string> = {
  direct: 'Direct biblical theme',
  wider: 'Wider biblical connection',
  catholic: 'Catholic theological interpretation',
  typology: 'Christian typology',
}

export interface ThemeConnection {
  type: ConnectionType
  label: string
  reference: string
  story: string
  note: string
}

export interface GenesisTheme {
  id: string
  title: string
  summary: string
  connections: ThemeConnection[]
}

export const GENESIS_THEMES: GenesisTheme[] = [
  {
    id: 'creation',
    title: 'Creation',
    summary: 'God makes the world, sees it as good, and gives it order, fruitfulness and rest.',
    connections: [
      { type: 'direct', label: 'The six days and the seventh', reference: 'Genesis 1–2:3', story: 'creation', note: 'The chapter presents the world as God’s deliberate work, not as an accident or a rival power.' },
      { type: 'wider', label: 'Creation in the Psalms', reference: 'Psalm 8 · Psalm 104', story: 'creation', note: 'The Psalms return to creation as a reason for praise and as the setting of human dignity.' },
      { type: 'catholic', label: 'Creation and the Creator', reference: 'CCC 279–289', story: 'creation', note: 'The Church teaches that the world is good, created from nothing, and ordered to God’s glory.' },
    ],
  },
  {
    id: 'dignity',
    title: 'Human dignity',
    summary: 'The human person is made in the image of God, male and female, and given a share in creation’s care.',
    connections: [
      { type: 'direct', label: 'The image of God', reference: 'Genesis 1:26–28', story: 'creation', note: 'The text grounds human dignity in creation, not in achievement or status.' },
      { type: 'wider', label: 'The sanctity of life', reference: 'Genesis 4:9–11 · Genesis 9:5–6', story: 'after-eden', note: 'The blood of Abel cries out, and the covenant with Noah protects human life.' },
      { type: 'catholic', label: 'The image of God in Catholic teaching', reference: 'CCC 355–357 · 1700', story: 'creation', note: 'Every person is created in God’s image and possesses a dignity that cannot be lost.' },
    ],
  },
  {
    id: 'holiness',
    title: 'Original holiness and justice',
    summary: 'The first human beings are given friendship with God and a harmony that sin breaks.',
    connections: [
      { type: 'direct', label: 'The garden and the command', reference: 'Genesis 2:15–17', story: 'eden', note: 'The command is given inside a relationship, not as an arbitrary test.' },
      { type: 'catholic', label: 'Original holiness', reference: 'CCC 374–379', story: 'eden', note: 'The Church reads the garden as the state of original holiness and justice, lost by sin.' },
      { type: 'wider', label: 'The new creation', reference: 'Romans 5:12–21', story: 'eden', note: 'Paul sets Adam and Christ against each other: one brings death, the other life.' },
    ],
  },
  {
    id: 'sin',
    title: 'Sin',
    summary: 'Sin enters through a choice, spreads through a family and reaches the whole world, but it never has the last word.',
    connections: [
      { type: 'direct', label: 'The first sin', reference: 'Genesis 3', story: 'eden', note: 'The text names the serpent’s lie, the woman’s and man’s choice, and the shame that follows.' },
      { type: 'direct', label: 'The first murder', reference: 'Genesis 4:1–16', story: 'after-eden', note: 'Cain’s sin is shown as a choice that must be mastered, and then as a deed that cries out.' },
      { type: 'catholic', label: 'The doctrine of original sin', reference: 'CCC 396–400 · 404', story: 'eden', note: 'The Church teaches that the first sin wounded human nature and that its effects are inherited.' },
    ],
  },
  {
    id: 'mercy',
    title: 'Mercy',
    summary: 'With every judgement in Genesis there is a rescue: a garment, an ark, a ram, a preserved family.',
    connections: [
      { type: 'direct', label: 'The first promise', reference: 'Genesis 3:15', story: 'eden', note: 'The curse is not the last word; the offspring of the woman is promised.' },
      { type: 'direct', label: 'The covenant after the flood', reference: 'Genesis 9:8–17', story: 'after-eden', note: 'God binds himself to the creation with a sign in the sky.' },
      { type: 'catholic', label: 'Mercy and the promise', reference: 'CCC 55–58 · 1846', story: 'eden', note: 'The Church reads the whole of Genesis as the beginning of a history of mercy that leads to Christ.' },
    ],
  },
  {
    id: 'covenant',
    title: 'Covenant',
    summary: 'God binds himself to creation, to Noah, to Abram and to Isaac’s line, and the promise is carried forward by his faithfulness.',
    connections: [
      { type: 'direct', label: 'The covenant with Noah', reference: 'Genesis 9:8–17', story: 'after-eden', note: 'The covenant is made with Noah, his descendants and every living creature.' },
      { type: 'direct', label: 'The covenant with Abram', reference: 'Genesis 15 · 17', story: 'abraham', note: 'The promise of land, descendants and blessing is sealed in a covenant.' },
      { type: 'catholic', label: 'The covenants in salvation history', reference: 'CCC 56–64 · 72', story: 'abraham', note: 'The Church reads the covenants of the Old Testament as stages of one plan, fulfilled in Christ.' },
    ],
  },
  {
    id: 'faith',
    title: 'Faith',
    summary: 'Abram believes a promise he cannot yet see; his faith is counted to him as righteousness, and it is tested.',
    connections: [
      { type: 'direct', label: 'Abram believes', reference: 'Genesis 15:6', story: 'abraham', note: 'The text says Abram believed the Lord, and it was reputed to him unto justice.' },
      { type: 'wider', label: 'The faith of Abraham in Romans', reference: 'Romans 4:1–25', story: 'abraham', note: 'Paul reads Abraham’s faith as the pattern of justification by faith.' },
      { type: 'catholic', label: 'The obedience of faith', reference: 'CCC 144–146 · 2570', story: 'abraham', note: 'Faith is a free assent to God, and Abraham is named the model of that obedience.' },
    ],
  },
  {
    id: 'providence',
    title: 'Divine providence',
    summary: 'God guides his purpose through human choices, including evil ones, without causing the evil or calling it good.',
    connections: [
      { type: 'direct', label: '“God turned it into good”', reference: 'Genesis 50:20', story: 'joseph', note: 'Joseph names two intentions: the brothers meant harm, and God meant preservation.' },
      { type: 'wider', label: 'All things work together', reference: 'Romans 8:28', story: 'joseph', note: 'Paul does not say that evil is good; he says that God works for the good of those who love him.' },
      { type: 'catholic', label: 'Providence and evil', reference: 'CCC 302–314', story: 'joseph', note: 'God is the sovereign Lord of his plan and can bring good out of evil without being its cause.' },
    ],
  },
  {
    id: 'family',
    title: 'Family',
    summary: 'Genesis is a family history: its bonds are real, its favouritism is costly, and its households carry the promise.',
    connections: [
      { type: 'direct', label: 'The households of the patriarchs', reference: 'Genesis 12–50', story: 'jacob', note: 'The promise is handed on through families, with all their conflict and partiality.' },
      { type: 'wider', label: 'The twelve sons and the tribes', reference: 'Genesis 49 · Numbers 1', story: 'joseph', note: 'The family becomes the people; Joseph is carried by Ephraim and Manasseh in the tribal lists.' },
      { type: 'catholic', label: 'The family and the domestic church', reference: 'CCC 2204 · 2223', story: 'jacob', note: 'The Church sees the family as the first place where faith is handed on.' },
    ],
  },
  {
    id: 'promise',
    title: 'Promise',
    summary: 'A promise of land, descendants and blessing is given, repeated and carried through generations that do not live to see it fulfilled.',
    connections: [
      { type: 'direct', label: 'The promise to Abram', reference: 'Genesis 12:1–3', story: 'abraham', note: 'The promise is given before Abram has any claim to it.' },
      { type: 'direct', label: 'The promise to Jacob', reference: 'Genesis 28:13–15', story: 'jacob', note: 'The promise is repeated at Bethel, in a dream, to a man in flight.' },
      { type: 'catholic', label: 'The promise fulfilled in Christ', reference: 'CCC 59 · 706', story: 'joseph', note: 'The Church reads the promise to the patriarchs as ordered to Christ and to the gathering of the nations.' },
    ],
  },
  {
    id: 'sacrifice',
    title: 'Sacrifice',
    summary: 'Genesis shows the first offerings, the tithe of Abram, and the test of Isaac, and it never treats sacrifice as cheap.',
    connections: [
      { type: 'direct', label: 'The offering of Abel', reference: 'Genesis 4:3–5', story: 'after-eden', note: 'The text distinguishes the offerings without explaining the difference in detail.' },
      { type: 'direct', label: 'The ram in place of Isaac', reference: 'Genesis 22:9–14', story: 'abraham', note: 'A ram is provided, and Abraham names the place for God’s provision.' },
      { type: 'typology', label: 'Isaac and Christ', reference: 'Genesis 22 · Romans 8:32', story: 'abraham', note: 'Christian tradition reads the beloved son offered on the mountain as a figure of Christ, while the text itself speaks first of Abraham’s test.' },
    ],
  },
  {
    id: 'forgiveness',
    title: 'Forgiveness',
    summary: 'Joseph does not deny the harm he suffered. He names it, weeps, and chooses not to return evil for evil.',
    connections: [
      { type: 'direct', label: '“You thought evil”', reference: 'Genesis 50:20', story: 'joseph', note: 'Joseph holds together the brothers’ guilt and God’s good purpose.' },
      { type: 'direct', label: '“I am Joseph”', reference: 'Genesis 45:1–15', story: 'joseph', note: 'The reveal is followed by weeping and an invitation, not by revenge.' },
      { type: 'catholic', label: 'Forgiveness in Catholic teaching', reference: 'CCC 2842–2844', story: 'joseph', note: 'Forgiveness is a decision to choose mercy, and it does not require calling the evil good.' },
    ],
  },
  {
    id: 'reconciliation',
    title: 'Reconciliation',
    summary: 'Jacob and Esau embrace; Joseph and his brothers are restored; the family is reunited in Egypt.',
    connections: [
      { type: 'direct', label: 'Jacob and Esau meet', reference: 'Genesis 33:1–11', story: 'jacob', note: 'Esau runs to meet Jacob and embraces him, and the text does not explain his change of heart.' },
      { type: 'direct', label: 'Judah offers himself', reference: 'Genesis 44:18–34', story: 'joseph', note: 'Judah’s plea shows a change in the brother who once proposed the sale.' },
      { type: 'catholic', label: 'Reconciliation and the sacrament', reference: 'CCC 1469 · 2844', story: 'joseph', note: 'The Church sees reconciliation as a work of mercy that restores the sinner to communion.' },
    ],
  },
  {
    id: 'salvation',
    title: 'Salvation history',
    summary: 'Genesis begins a long history of promise and rescue that the New Testament reads as ordered to Christ.',
    connections: [
      { type: 'direct', label: 'The line from Adam to Abram', reference: 'Genesis 5 · 11:10–26', story: 'shem-to-terah', note: 'The genealogies narrow the story from humanity to a family and then to one man.' },
      { type: 'wider', label: 'The line of Judah', reference: 'Genesis 38 · Ruth 4 · Matthew 1', story: 'joseph', note: 'Perez, son of Judah and Tamar, stands in the genealogy of David and of Jesus.' },
      { type: 'catholic', label: 'The Old Testament prepares for the New', reference: 'CCC 128–130 · 522', story: 'joseph', note: 'The Church reads the Old Testament as divinely inspired and ordered to Christ, without treating every detail as an allegory.' },
    ],
  },
]

export const GENESIS_THEME_BY_ID: Record<string, GenesisTheme> = Object.fromEntries(
  GENESIS_THEMES.map((theme) => [theme.id, theme]),
)

/* ---------- The completion sequence ---------- */

export const GENESIS_COMPLETION = {
  title: 'GENESIS — COMPLETE',
  subtitle: 'From the beginning of creation to the family of Israel in Egypt.',
  body:
    'Fifty chapters, one book, and a promise that has not yet become a nation. What began with a word and a garden now ends with a coffin in Egypt and a family preserved for a purpose still ahead.',
  note: 'The subtitle and this paragraph are editorial summary, not Scripture.',
  exodus: {
    first: 'THE FAMILY HAD FOUND A HOME IN EGYPT.',
    second: 'BUT THEIR STORY WAS FAR FROM OVER.',
    title: 'THE BOOK OF EXODUS',
    subtitle: 'MOSES. FREEDOM. COVENANT. THE PROMISED LAND.',
    note: 'Part 05A begins here: Moses, from Egypt to the burning bush. The plagues, the Passover, the sea and Sinai remain ahead.',
  },
} as const

export const GENESIS_TRANSLATION_NOTE =
  'Scripture: Douay–Rheims (Challoner), public domain, taken from drbo.org and checked against modern verse divisions. Commentary, coverage notes, timelines and visual notes belong to this project. Catechism references are summaries, not quotations.'

/* ---------- The family: one set of bonds for the whole book ---------- */

export type BondKind = 'parent' | 'spouse' | 'union' | 'sibling' | 'line' | 'levirate'
export type BondCertainty = 'explicit' | 'inferred' | 'traditional'

export const BOND_LABEL: Record<BondKind, string> = {
  parent: 'Parent and child',
  spouse: 'Marriage',
  union: 'Union outside marriage',
  sibling: 'Brother or sister',
  line: 'Genealogical line',
  levirate: 'Levirate marriage',
}

export interface GenesisBond {
  id: string
  from: string
  to: string
  kind: BondKind
  certainty: BondCertainty
  reference: string
  note: string
}

/**
 * Every bond below is stated or directly implied by Genesis, unless the
 * certainty field says otherwise. The compressed genealogies are marked as
 * 'line' rather than drawn person by person.
 */
export const GENESIS_BONDS: GenesisBond[] = [
  { id: 'adam-eve', from: 'adam', to: 'eve', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 2:22–24', note: 'The woman is brought to the man, and the two become one flesh.' },
  { id: 'adam-cain', from: 'adam', to: 'cain', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:1', note: 'Eve bears Cain and says she has gotten a man through God.' },
  { id: 'adam-abel', from: 'adam', to: 'abel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:2', note: 'Abel is the second son.' },
  { id: 'adam-seth', from: 'adam', to: 'seth', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:25', note: 'Seth is given in place of Abel.' },
  { id: 'eve-cain', from: 'eve', to: 'cain', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:1', note: 'Eve names her firstborn.' },
  { id: 'eve-abel', from: 'eve', to: 'abel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:2', note: '' },
  { id: 'eve-seth', from: 'eve', to: 'seth', kind: 'parent', certainty: 'explicit', reference: 'Genesis 4:25', note: '' },
  { id: 'cain-abel', from: 'cain', to: 'abel', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 4:2–8', note: 'Brothers; the elder kills the younger in the field.' },
  { id: 'seth-noah', from: 'seth', to: 'noah', kind: 'line', certainty: 'explicit', reference: 'Genesis 5:6–29', note: 'Nine generations: Enos, Cainan, Malaleel, Jared, Henoch, Mathusala, Lamech, Noah.' },
  { id: 'noah-shem', from: 'noah', to: 'shem', kind: 'parent', certainty: 'explicit', reference: 'Genesis 5:32', note: '' },
  { id: 'noah-ham', from: 'noah', to: 'ham', kind: 'parent', certainty: 'explicit', reference: 'Genesis 5:32', note: '' },
  { id: 'noah-japheth', from: 'noah', to: 'japheth', kind: 'parent', certainty: 'explicit', reference: 'Genesis 5:32', note: '' },
  { id: 'shem-terah', from: 'shem', to: 'terah', kind: 'line', certainty: 'explicit', reference: 'Genesis 11:10–26', note: 'The line runs through Arphaxad, Sale, Heber, Phaleg, Reu, Sarug and Nachor.' },
  { id: 'ham-nimrod', from: 'ham', to: 'nimrod', kind: 'line', certainty: 'explicit', reference: 'Genesis 10:6–8', note: 'Chus begot Nemrod; the text calls him a mighty hunter before the Lord.' },
  { id: 'terah-haran', from: 'terah', to: 'haran', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:26–27', note: '' },
  { id: 'terah-abraham', from: 'terah', to: 'abraham', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:26–27', note: 'Abram is named with Nahor and Haran as the sons of Terah.' },
  { id: 'terah-sarah', from: 'terah', to: 'sarah', kind: 'parent', certainty: 'traditional', reference: 'Genesis 20:12', note: 'Abram calls Sarai the daughter of his father but not of his mother; the text does not name her mother.' },
  { id: 'haran-lot', from: 'haran', to: 'lot', kind: 'parent', certainty: 'explicit', reference: 'Genesis 11:27', note: '' },
  { id: 'abraham-sarah', from: 'abraham', to: 'sarah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 11:29', note: '' },
  { id: 'abraham-hagar', from: 'abraham', to: 'hagar', kind: 'union', certainty: 'explicit', reference: 'Genesis 16:2–4', note: 'Sarai gives her handmaid to Abram; the child is counted as Abram’s.' },
  { id: 'abraham-keturah', from: 'abraham', to: 'keturah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 25:1', note: 'The text calls Keturah a wife; her sons are sent east with gifts.' },
  { id: 'abraham-ishmael', from: 'abraham', to: 'ishmael', kind: 'parent', certainty: 'explicit', reference: 'Genesis 16:15', note: '' },
  { id: 'abraham-isaac', from: 'abraham', to: 'isaac', kind: 'parent', certainty: 'explicit', reference: 'Genesis 21:2–3', note: '' },
  { id: 'hagar-ishmael', from: 'hagar', to: 'ishmael', kind: 'parent', certainty: 'explicit', reference: 'Genesis 16:15', note: '' },
  { id: 'sarah-isaac', from: 'sarah', to: 'isaac', kind: 'parent', certainty: 'explicit', reference: 'Genesis 21:1–2', note: '' },
  { id: 'ishmael-isaac', from: 'ishmael', to: 'isaac', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 21:9–10', note: 'Half-brothers; Ishmael is sent away with Hagar.' },
  { id: 'isaac-rebekah', from: 'isaac', to: 'rebekah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 24:67', note: '' },
  { id: 'rebekah-laban', from: 'rebekah', to: 'laban', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 24:29', note: 'Brother and sister; Bethuel is named as their father.' },
  { id: 'isaac-esau', from: 'isaac', to: 'esau', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:24–26', note: '' },
  { id: 'isaac-jacob', from: 'isaac', to: 'jacob', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:24–26', note: '' },
  { id: 'rebekah-esau', from: 'rebekah', to: 'esau', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:24–26', note: '' },
  { id: 'rebekah-jacob', from: 'rebekah', to: 'jacob', kind: 'parent', certainty: 'explicit', reference: 'Genesis 25:24–26', note: '' },
  { id: 'jacob-esau', from: 'jacob', to: 'esau', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 25:24–26', note: 'Twins; Esau is born first, and the struggle begins before birth.' },
  { id: 'jacob-leah', from: 'jacob', to: 'leah', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:23–30', note: 'Jacob is given Leah first, then Rachel for a second seven years.' },
  { id: 'jacob-rachel', from: 'jacob', to: 'rachel', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 29:28–30', note: '' },
  { id: 'jacob-bilhah', from: 'jacob', to: 'bilhah', kind: 'union', certainty: 'explicit', reference: 'Genesis 30:3–8', note: 'Rachel gives her handmaid; the sons are counted as Jacob’s.' },
  { id: 'jacob-zilpah', from: 'jacob', to: 'zilpah', kind: 'union', certainty: 'explicit', reference: 'Genesis 30:9–13', note: 'Leah gives her handmaid; the sons are counted as Jacob’s.' },
  { id: 'laban-leah', from: 'laban', to: 'leah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:16', note: '' },
  { id: 'laban-rachel', from: 'laban', to: 'rachel', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:16', note: '' },
  { id: 'leah-reuben', from: 'leah', to: 'reuben', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:32', note: '' },
  { id: 'leah-simeon', from: 'leah', to: 'simeon', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:33', note: '' },
  { id: 'leah-levi', from: 'leah', to: 'levi', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:34', note: '' },
  { id: 'leah-judah', from: 'leah', to: 'judah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 29:35', note: '' },
  { id: 'leah-issachar', from: 'leah', to: 'issachar', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:17–18', note: '' },
  { id: 'leah-zebulun', from: 'leah', to: 'zebulun', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:19–20', note: '' },
  { id: 'leah-dinah', from: 'leah', to: 'dinah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:21', note: 'Dinah is named as the daughter of Leah.' },
  { id: 'rachel-joseph', from: 'rachel', to: 'joseph', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:22–24', note: '' },
  { id: 'rachel-benjamin', from: 'rachel', to: 'benjamin', kind: 'parent', certainty: 'explicit', reference: 'Genesis 35:16–18', note: 'Rachel dies after naming him Benoni; Jacob calls him Benjamin.' },
  { id: 'bilhah-dan', from: 'bilhah', to: 'dan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:5–6', note: '' },
  { id: 'bilhah-naphtali', from: 'bilhah', to: 'naphtali', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:7–8', note: '' },
  { id: 'zilpah-gad', from: 'zilpah', to: 'gad', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:10–11', note: '' },
  { id: 'zilpah-asher', from: 'zilpah', to: 'asher', kind: 'parent', certainty: 'explicit', reference: 'Genesis 30:12–13', note: '' },
  { id: 'judah-tamar', from: 'judah', to: 'tamar', kind: 'union', certainty: 'explicit', reference: 'Genesis 38:15–18', note: 'Judah does not know that the woman by the road is his daughter-in-law.' },
  { id: 'judah-er', from: 'judah', to: 'er', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:3', note: '' },
  { id: 'judah-onan', from: 'judah', to: 'onan', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:4', note: '' },
  { id: 'er-tamar', from: 'er', to: 'tamar', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 38:6', note: 'Tamar is given to Er, Judah’s firstborn.' },
  { id: 'onan-tamar', from: 'onan', to: 'tamar', kind: 'levirate', certainty: 'explicit', reference: 'Genesis 38:8', note: 'Judah tells Onan to raise up seed for his brother; Onan refuses.' },
  { id: 'tamar-perez', from: 'tamar', to: 'perez', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:27–29', note: '' },
  { id: 'tamar-zerah', from: 'tamar', to: 'zerah', kind: 'parent', certainty: 'explicit', reference: 'Genesis 38:30', note: '' },
  { id: 'perez-zerah', from: 'perez', to: 'zerah', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 38:27–30', note: 'Twins; Zerah’s hand comes out first and is marked with a scarlet thread.' },
  { id: 'perez-david', from: 'perez', to: 'david', kind: 'line', certainty: 'explicit', reference: 'Ruth 4:18–22 · Matthew 1:3', note: 'Supplied by later Scripture, not by Genesis 38. The line runs from Perez to David and to Christ.' },
  { id: 'joseph-aseneth', from: 'joseph', to: 'aseneth', kind: 'spouse', certainty: 'explicit', reference: 'Genesis 41:45', note: '' },
  { id: 'joseph-manasseh', from: 'joseph', to: 'manasseh', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:51', note: '' },
  { id: 'joseph-ephraim', from: 'joseph', to: 'ephraim', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:52', note: '' },
  { id: 'aseneth-manasseh', from: 'aseneth', to: 'manasseh', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:50–51', note: '' },
  { id: 'aseneth-ephraim', from: 'aseneth', to: 'ephraim', kind: 'parent', certainty: 'explicit', reference: 'Genesis 41:50–52', note: '' },
  { id: 'manasseh-ephraim', from: 'manasseh', to: 'ephraim', kind: 'sibling', certainty: 'explicit', reference: 'Genesis 41:51–52', note: 'Brothers; Jacob crosses his hands and gives the greater blessing to Ephraim.' },
  { id: 'jacob-manasseh', from: 'jacob', to: 'manasseh', kind: 'line', certainty: 'explicit', reference: 'Genesis 48:5–6', note: 'Jacob adopts Joseph’s two sons: “they shall be mine as Ruben and Simeon.”' },
  { id: 'jacob-ephraim', from: 'jacob', to: 'ephraim', kind: 'line', certainty: 'explicit', reference: 'Genesis 48:5–6', note: 'The adoption is stated for both sons; the blessing is given with crossed hands.' },
]

export const GENESIS_BONDS_BY_PERSON: Record<string, GenesisBond[]> = GENESIS_BONDS.reduce(
  (map, bond) => {
    ;(map[bond.from] ??= []).push(bond)
    ;(map[bond.to] ??= []).push(bond)
    return map
  },
  {} as Record<string, GenesisBond[]>,
)

/* ---------- Family tree layout ---------- */

export interface FamilyRow {
  y: number
  label: string
}

export const GENESIS_FAMILY_ROWS: FamilyRow[] = [
  { y: 0, label: 'The first family' },
  { y: 1, label: 'The first brothers' },
  { y: 2, label: 'Noah' },
  { y: 3, label: 'The sons of Noah' },
  { y: 4, label: 'After the flood' },
  { y: 5, label: 'Terah and his children' },
  { y: 6, label: 'Abraham and his household' },
  { y: 7, label: 'Isaac and Rebekah' },
  { y: 8, label: 'Jacob, Leah, Rachel and the handmaids' },
  { y: 9, label: 'The twelve sons and Dinah' },
  { y: 10, label: 'Judah, Tamar and Joseph’s house' },
  { y: 11, label: 'Ephraim and Manasseh' },
]

/** Coordinates are in an unscaled 1440 × 1290 canvas. */
export const GENESIS_FAMILY_LAYOUT: Record<string, { x: number; y: number }> = {
  adam: { x: 620, y: 20 },
  eve: { x: 740, y: 20 },
  cain: { x: 500, y: 138 },
  abel: { x: 610, y: 138 },
  seth: { x: 780, y: 138 },
  noah: { x: 780, y: 256 },
  shem: { x: 640, y: 374 },
  ham: { x: 780, y: 374 },
  japheth: { x: 920, y: 374 },
  terah: { x: 340, y: 492 },
  nimrod: { x: 860, y: 492 },
  haran: { x: 140, y: 610 },
  lot: { x: 250, y: 610 },
  abraham: { x: 480, y: 610 },
  sarah: { x: 600, y: 610 },
  hagar: { x: 720, y: 610 },
  keturah: { x: 840, y: 610 },
  ishmael: { x: 720, y: 728 },
  isaac: { x: 480, y: 728 },
  rebekah: { x: 370, y: 728 },
  laban: { x: 260, y: 728 },
  esau: { x: 660, y: 846 },
  jacob: { x: 480, y: 846 },
  leah: { x: 360, y: 846 },
  rachel: { x: 260, y: 846 },
  bilhah: { x: 160, y: 846 },
  zilpah: { x: 60, y: 846 },
  reuben: { x: 70, y: 964 },
  simeon: { x: 160, y: 964 },
  levi: { x: 250, y: 964 },
  judah: { x: 340, y: 964 },
  dan: { x: 430, y: 964 },
  naphtali: { x: 520, y: 964 },
  gad: { x: 610, y: 964 },
  asher: { x: 700, y: 964 },
  issachar: { x: 790, y: 964 },
  zebulun: { x: 880, y: 964 },
  dinah: { x: 970, y: 964 },
  joseph: { x: 1060, y: 964 },
  benjamin: { x: 1150, y: 964 },
  er: { x: 300, y: 1082 },
  onan: { x: 390, y: 1082 },
  tamar: { x: 490, y: 1082 },
  perez: { x: 590, y: 1082 },
  zerah: { x: 680, y: 1082 },
  aseneth: { x: 1060, y: 1082 },
  manasseh: { x: 990, y: 1200 },
  ephraim: { x: 1100, y: 1200 },
}

export interface SiblingGroup {
  id: string
  mother: string
  father: string
  children: string[]
  reference: string
}

export const GENESIS_SIBLING_GROUPS: SiblingGroup[] = [
  { id: 'leah', mother: 'Leah', father: 'Jacob', children: ['reuben', 'simeon', 'levi', 'judah', 'issachar', 'zebulun', 'dinah'], reference: 'Genesis 29:32–30:21' },
  { id: 'rachel', mother: 'Rachel', father: 'Jacob', children: ['joseph', 'benjamin'], reference: 'Genesis 30:22–24 · 35:16–18' },
  { id: 'bilhah', mother: 'Bilhah', father: 'Jacob', children: ['dan', 'naphtali'], reference: 'Genesis 30:5–8' },
  { id: 'zilpah', mother: 'Zilpah', father: 'Jacob', children: ['gad', 'asher'], reference: 'Genesis 30:10–13' },
]

/* ---------- Journeys ---------- */

export interface GenesisRoute {
  id: string
  name: string
  person: string
  reference: string
  note: string
  places: string[]
}

export const GENESIS_ROUTES: GenesisRoute[] = [
  {
    id: 'noah',
    name: 'Noah and the ark',
    person: 'Noah',
    reference: 'Genesis 6–9',
    note: 'The text gives no starting point and no travelled route after the flood. The ark comes to rest on the mountains of Ararat, and the covenant is made there.',
    places: ['ararat'],
  },
  {
    id: 'abraham',
    name: 'The journeys of Abraham',
    person: 'Abraham',
    reference: 'Genesis 11:31–25:10',
    note: 'Narrative order, not one continuous journey. Ur and Haran belong to Terah’s family; Egypt is a visit in famine; Machpelah is a purchase for burial.',
    places: ['ur', 'haran', 'shechem', 'bethel', 'egypt', 'bethel', 'hebron', 'gerar', 'beersheba', 'moriah', 'hebron', 'machpelah'],
  },
  {
    id: 'isaac',
    name: 'Isaac in the Negev',
    person: 'Isaac',
    reference: 'Genesis 26',
    note: 'Isaac stays in the land during a famine, goes to Gerar, and returns to Beersheba after the dispute over the wells.',
    places: ['beersheba', 'gerar', 'beersheba'],
  },
  {
    id: 'jacob',
    name: 'Jacob from Beersheba to Hebron',
    person: 'Jacob',
    reference: 'Genesis 28–35',
    note: 'The outward journey to Haran, the return, the night at the Jabbok, and the slow way back to Hebron. The text does not give a single itinerary.',
    places: ['beersheba', 'bethel', 'haran', 'jabbok', 'shechem', 'bethel', 'bethlehem', 'hebron'],
  },
  {
    id: 'joseph',
    name: 'Joseph into Egypt',
    person: 'Joseph',
    reference: 'Genesis 37–50',
    note: 'Hebron to Dothan, then Egypt. The later journey to Machpelah is the burial of Jacob, after which Joseph returns to Egypt.',
    places: ['hebron', 'dothan', 'egypt', 'goshen', 'machpelah', 'egypt'],
  },
  {
    id: 'into-egypt',
    name: 'Jacob’s family into Egypt',
    person: 'Jacob and his sons',
    reference: 'Genesis 46:1–7',
    note: 'The family comes to Beersheba, where God speaks to Jacob in the night, and then goes on into Goshen.',
    places: ['beersheba', 'goshen'],
  },
]

/* ---------- Overlapping narratives ---------- */

export interface GenesisOverlap {
  id: string
  title: string
  reference: string
  owners: string[]
  resolution: string
}

/**
 * The six experiences overlap at their seams. This list is the editorial
 * answer to “which chapter belongs to which story”, so no event is told twice
 * as if it were two events.
 */
export const GENESIS_OVERLAPS: GenesisOverlap[] = [
  {
    id: 'genesis-2',
    title: 'The seventh day and the garden',
    reference: 'Genesis 2:1–25',
    owners: ['creation', 'eden'],
    resolution: 'Genesis 2:1–3 closes the week of creation and belongs to the Creation experience. Genesis 2:4–25 begins the garden narrative and belongs to Eden. The chapter is shared, the passage is not.',
  },
  {
    id: 'genesis-25',
    title: 'The death of Abraham and the birth of Jacob',
    reference: 'Genesis 25:1–34',
    owners: ['abraham', 'jacob'],
    resolution: 'Genesis 25:1–18 (Keturah, Ishmael, Abraham’s death) closes the Abraham movement and appears as a reading entry. Genesis 25:19–34 (the twins, the birthright) opens the Jacob experience.',
  },
  {
    id: 'genesis-35-36',
    title: 'The end of Jacob and the generations of Esau',
    reference: 'Genesis 35:27–36:43',
    owners: ['jacob'],
    resolution: 'Both chapters are told inside the Jacob experience. Genesis 36 is a genealogy of Edom, not a second story; 36:9–43 is a reading entry.',
  },
  {
    id: 'genesis-37',
    title: 'Jacob settled, and Joseph sold',
    reference: 'Genesis 37:1–2',
    owners: ['jacob', 'joseph'],
    resolution: 'Genesis 37:1–2 places Jacob in the land of his father’s sojourning and introduces Joseph. The Jacob experience ends with the family in the land; the Joseph experience begins with the same verse and does not repeat the settlement.',
  },
  {
    id: 'genesis-38',
    title: 'Judah and Tamar inside the Joseph story',
    reference: 'Genesis 38',
    owners: ['joseph'],
    resolution: 'Genesis 38 interrupts Joseph’s story to follow Judah. It is told in the Joseph experience as a separate chapter, with the deaths reported and not staged, and it is never merged with the Joseph narrative.',
  },
  {
    id: 'genesis-46-47',
    title: 'Jacob in Egypt',
    reference: 'Genesis 46–47',
    owners: ['joseph'],
    resolution: 'The migration and the audience with Pharaoh belong to the Joseph experience. The Jacob experience stops at the family in Canaan and does not tell the Egyptian chapters a second time.',
  },
  {
    id: 'isaac-26-27',
    title: 'Isaac’s own story',
    reference: 'Genesis 26–27',
    owners: ['jacob'],
    resolution: 'Isaac has no separate experience. Genesis 26 and 27 are told within the Jacob experience because they establish the wells, the blessing and the family conflict that the Jacob narrative depends on.',
  },
]

/* ---------- The reader’s place ---------- */

export const GENESIS_RESUME_KEY = 'genesis.last-chapter'

