/**
 * One reader for the whole of Genesis.
 *
 * The five experiences each keep their own annotated chapters. This module
 * gathers them by chapter number so the Genesis index can show the exact
 * Douay–Rheims text beside the commentary that already exists, without
 * copying a single paragraph.
 */

import { CREATION_DAYS } from '../../data/creation'
import { EDEN_CHAPTERS } from '../../data/eden'
import { AFTER_EDEN_CHAPTERS } from '../../data/afterEden'
import { ABRAHAM_CHAPTERS } from '../../data/abraham'
import { JACOB_CHAPTERS } from '../../data/jacob'
import { JOSEPH_CHAPTERS } from '../../data/joseph'
import { genesisVerses, type BibleVerse } from '../../data/genesisBible'
import {
  GENESIS_COVERAGE_BY_CHAPTER,
  GENESIS_PLACES,
  GENESIS_STORY_BY_ID,
  GENESIS_THEMES,
  movementForChapter,
  type ChapterCoverage,
  type GenesisMovement,
  type GenesisPlace,
  type GenesisStory,
} from '../../data/genesisIndex'

export interface SceneBlock {
  source: 'creation' | 'eden' | 'after-eden' | 'abraham' | 'jacob' | 'joseph'
  title: string
  verseRef: string
  commentary: string[]
  interpretation: string
  catechism: Array<{ ref: string; summary: string }>
}

export interface ChapterReading {
  chapter: number
  verses: BibleVerse[]
  coverage: ChapterCoverage
  movement: GenesisMovement['id']
  story: GenesisStory | null
  blocks: SceneBlock[]
  places: GenesisPlace[]
  themes: Array<{ id: string; title: string }>
  crossReferences: Array<{ label: string; reference: string; type: string; note: string }>
  note?: string
}

const chapterOf = (verseRef: string): number | null => {
  const match = verseRef.match(/Genesis\s+(\d+)/)
  return match ? Number(match[1]) : null
}

const push = (
  map: Map<number, SceneBlock[]>,
  source: SceneBlock['source'],
  chapters: Array<{
    title: string
    verseRef: string
    commentary: string[]
    interpretation: string
    catechism: Array<{ ref: string; summary: string }>
  }>,
) => {
  for (const chapter of chapters) {
    const n = chapterOf(chapter.verseRef)
    if (n === null) continue
    const block: SceneBlock = {
      source,
      title: chapter.title,
      verseRef: chapter.verseRef,
      commentary: chapter.commentary,
      interpretation: chapter.interpretation,
      catechism: chapter.catechism,
    }
    const list = map.get(n)
    if (list) list.push(block)
    else map.set(n, [block])
  }
}

const SCENES = new Map<number, SceneBlock[]>()
push(SCENES, 'creation', CREATION_DAYS)
push(SCENES, 'eden', EDEN_CHAPTERS)
push(SCENES, 'after-eden', AFTER_EDEN_CHAPTERS)
push(SCENES, 'abraham', ABRAHAM_CHAPTERS)
push(SCENES, 'jacob', JACOB_CHAPTERS)
push(SCENES, 'joseph', JOSEPH_CHAPTERS)

export function sceneBlocks(chapter: number): SceneBlock[] {
  return SCENES.get(chapter) ?? []
}

/** Every chapter number that has an annotated scene somewhere in the app. */
export const ANNOTATED_CHAPTERS: number[] = [...SCENES.keys()].sort((a, b) => a - b)

export function chapterReading(chapter: number): ChapterReading {
  const coverage = GENESIS_COVERAGE_BY_CHAPTER[chapter]
  const storyId = coverage?.storyId ?? 'creation'
  const story = GENESIS_STORY_BY_ID[storyId] ?? null
  const movement = movementForChapter(chapter)
  const blocks = sceneBlocks(chapter)
  const placeIds = new Set(coverage?.locations ?? [])
  const places = GENESIS_PLACES.filter((place) => placeIds.has(place.id))
  const themes = (coverage?.themes ?? [])
    .map((id) => GENESIS_THEMES.find((theme) => theme.id === id))
    .filter((theme): theme is (typeof GENESIS_THEMES)[number] => Boolean(theme))
    .map((theme) => ({ id: theme.id, title: theme.title }))

  const crossReferences: ChapterReading['crossReferences'] = []
  for (const theme of GENESIS_THEMES) {
    if (!themes.some((item) => item.id === theme.id)) continue
    for (const connection of theme.connections) {
      if (connection.reference.includes(`Genesis ${chapter}`)) {
        crossReferences.push({
          label: connection.label,
          reference: connection.reference,
          type: connection.type,
          note: connection.note,
        })
      }
    }
  }

  return {
    chapter,
    verses: genesisVerses(chapter),
    coverage,
    movement,
    story,
    blocks,
    places,
    themes,
    crossReferences,
    note: coverage?.note,
  }
}

/**
 * The Douay–Rheims follows the Vulgate in Genesis 49, which ends at verse 32.
 * Modern editions count the closing verse as 49:33. The app cites 49:33, so
 * the reader says so rather than inventing a verse.
 */
export const VULGATE_NOTE: Record<number, string> = {
  49: 'The Douay–Rheims follows the Vulgate’s numbering here and ends this chapter at verse 32. Modern editions count the same closing verse as Genesis 49:33; the app cites 49:33.',
}

export const verseLabel = (chapter: number, n: number): string => {
  if (chapter === 49 && n === 33) return '49:32–33'
  return `${chapter}:${n}`
}
