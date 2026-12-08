export interface SectionLink {
  id: string
  label: string
  short: string
  /** Not yet built in Part One. Navigation still shows it, honestly. */
  forthcoming?: boolean
}

export const SECTIONS: SectionLink[] = [
  { id: 'threshold', label: 'Threshold', short: 'I' },
  { id: 'foundations', label: 'Foundations', short: 'II' },
  { id: 'chamber', label: 'Sound', short: 'III' },
  { id: 'characters', label: 'Characters', short: 'IV', forthcoming: true },
  { id: 'stories', label: 'Stories', short: 'V', forthcoming: true },
  { id: 'timeline', label: 'Timeline', short: 'VI', forthcoming: true },
  { id: 'places', label: 'Places', short: 'VII', forthcoming: true },
]
