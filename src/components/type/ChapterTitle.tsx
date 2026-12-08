import type { ReactNode } from 'react'
import { RevealWords } from './Reveal'

interface ChapterTitleProps {
  index: string
  title: string
  accent?: string
  id?: string
}

/**
 * Monumental chapter heading with an index line above it.
 * The accent is set in italic serif — a deliberate change of voice.
 */
export function ChapterTitle({ index, title, accent, id }: ChapterTitleProps) {
  return (
    <header className="chapter">
      <span className="chapter__index" id={id}>
        {index}
      </span>
      <h2 className="chapter__title">
        <RevealWords text={title} />
        {accent ? (
          <>
            {' '}
            <em>
              <RevealWords text={accent} delay={0.18} />
            </em>
          </>
        ) : null}
      </h2>
    </header>
  )
}

export function ChapterNote({ children }: { children: ReactNode }) {
  return <p className="lede">{children}</p>
}
