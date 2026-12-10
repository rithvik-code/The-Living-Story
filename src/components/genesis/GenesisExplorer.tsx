import { useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  BOND_LABEL,
  GENESIS_BONDS_BY_PERSON,
  GENESIS_MOVEMENTS,
  GENESIS_OVERLAPS,
  GENESIS_PEOPLE,
  GENESIS_PERSON_BY_ID,
  GENESIS_STORIES,
  GENESIS_STORY_BY_ID,
  type GenesisPerson,
} from '../../data/genesisIndex'
import { genesisIndex, openReading, setTab, type GenesisTab } from '../../lib/genesis/genesisStore'
import { GenesisFamilyTree } from './GenesisFamilyTree'
import { GenesisWorldMap } from './GenesisWorldMap'
import { GenesisTimeline } from './GenesisTimeline'
import { GenesisThemes } from './GenesisThemes'
import { GenesisScripture } from './GenesisScripture'

const TABS: Array<{ id: GenesisTab; label: string }> = [
  { id: 'stories', label: 'Stories' },
  { id: 'people', label: 'People' },
  { id: 'places', label: 'Places' },
  { id: 'time', label: 'Time' },
  { id: 'themes', label: 'Themes' },
  { id: 'scripture', label: 'Scripture' },
]

const movementName = (id: string) =>
  GENESIS_MOVEMENTS.find((movement) => movement.id === id)?.title ?? id

export function GenesisExplorer() {
  const state = useSyncExternalStore(genesisIndex.subscribe, genesisIndex.get, genesisIndex.get)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((tab) => tab.id === state.tab)
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      const next =
        event.key === 'ArrowRight'
          ? (index + 1) % TABS.length
          : (index - 1 + TABS.length) % TABS.length
      setTab(TABS[next].id)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <section className="gx-explorer" id="gx-explorer" aria-labelledby="gx-explorer-title">
      <header className="gx-section-head">
        <p className="gx-eyebrow">One book, six ways in</p>
        <h2 className="gx-h2" id="gx-explorer-title">
          Explore the whole of Genesis
        </h2>
        <p className="gx-lede">
          The stories, people, places, dates, themes and verses below are drawn from one data set.
          The family tree, the map and the timeline are the same Genesis the experiences tell, only
          gathered and labelled.
        </p>
      </header>

      <div
        className="gx-tabs"
        role="tablist"
        aria-label="Ways into Genesis"
        onKeyDown={onKeyDown}
      >
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`gx-tab-${tab.id}`}
            aria-selected={state.tab === tab.id}
            aria-controls={`gx-panel-${tab.id}`}
            tabIndex={state.tab === tab.id ? 0 : -1}
            className="gx-tab"
            onClick={() => setTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="gx-panel"
        role="tabpanel"
        id={`gx-panel-${state.tab}`}
        aria-labelledby={`gx-tab-${state.tab}`}
        tabIndex={0}
      >
        {state.tab === 'stories' ? <Stories /> : null}
        {state.tab === 'people' ? <People /> : null}
        {state.tab === 'places' ? <GenesisWorldMap /> : null}
        {state.tab === 'time' ? <GenesisTimeline /> : null}
        {state.tab === 'themes' ? <GenesisThemes /> : null}
        {state.tab === 'scripture' ? <GenesisScripture /> : null}
      </div>
    </section>
  )
}

function Stories() {
  return (
    <div className="gx-stories">
      <ul className="gx-story-list">
        {GENESIS_STORIES.map((story) => (
          <li className="gx-story" key={story.id} data-status={story.status}>
            <p className="gx-story__movement">{movementName(story.movement)}</p>
            <h3 className="gx-story__title">{story.title}</h3>
            <p className="gx-story__ref">{story.reference}</p>
            <p className="gx-story__summary">{story.summary}</p>
            <p className="gx-story__meta">
              {story.status === 'implemented' ? 'Experience' : 'Reading entry'} · chapters{' '}
              {story.chapters.join(', ')}
            </p>
            <div className="gx-story__actions">
              {story.status === 'implemented' ? (
                <a className="gx-link" href={story.route}>
                  Open the experience
                </a>
              ) : (
                <a className="gx-link" href={story.route}>
                  Read the passage
                </a>
              )}
              {story.modes.includes('reading') ? (
                <button
                  type="button"
                  className="gx-link"
                  onClick={() => openReading(story.chapters[0])}
                >
                  Reading mode
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <section className="gx-overlaps" aria-labelledby="gx-overlaps-title">
        <h3 className="gx-h3" id="gx-overlaps-title">
          Where the stories meet
        </h3>
        <p className="gx-body">
          The experiences overlap at their seams. These are the editorial decisions that keep one
          event from being told twice as though it were two.
        </p>
        <ul>
          {GENESIS_OVERLAPS.map((overlap) => (
            <li key={overlap.id}>
              <p className="gx-overlap__head">
                <strong>{overlap.title}</strong>
                <span>{overlap.reference}</span>
              </p>
              <p className="gx-overlap__owners">
                {overlap.owners.map((id) => GENESIS_STORY_BY_ID[id]?.title ?? id).join(' · ')}
              </p>
              <p>{overlap.resolution}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function People() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string>('adam')
  const [tree, setTree] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 720,
  )
  const selected = GENESIS_PERSON_BY_ID[selectedId] ?? GENESIS_PEOPLE[0]

  const people = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return GENESIS_PEOPLE
    return GENESIS_PEOPLE.filter(
      (person) =>
        person.name.toLowerCase().includes(q) ||
        person.altNames.some((name) => name.toLowerCase().includes(q)) ||
        person.note.toLowerCase().includes(q),
    )
  }, [query])

  const bonds = GENESIS_BONDS_BY_PERSON[selected.id] ?? []

  return (
    <div className="gx-people">
      <div className="gx-people__bar">
        <label className="gx-search">
          <span>Search the people of Genesis</span>
          <input
            type="search"
            value={query}
            placeholder="Adam, Sarai, Thamar…"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="gx-btn"
          aria-pressed={tree}
          onClick={() => setTree((value) => !value)}
        >
          {tree ? 'Show the list' : 'Show the family tree'}
        </button>
      </div>

      {tree ? (
        <GenesisFamilyTree selectedId={selectedId} onSelect={setSelectedId} />
      ) : (
        <ul className="gx-person-grid" aria-label="People of Genesis">
          {people.map((person) => (
            <li key={person.id}>
              <button
                type="button"
                className="gx-person"
                data-selected={person.id === selectedId}
                aria-pressed={person.id === selectedId}
                onClick={() => setSelectedId(person.id)}
              >
                <span className="gx-person__name">{person.name}</span>
                <span className="gx-person__ref">{person.reference}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <PersonDetail person={selected} bonds={bonds} />
    </div>
  )
}

function PersonDetail({
  person,
  bonds,
}: {
  person: GenesisPerson
  bonds: Array<{
    id: string
    from: string
    to: string
    kind: keyof typeof BOND_LABEL
    certainty: string
    reference: string
    note: string
  }>
}) {
  const story = Object.values(GENESIS_STORY_BY_ID).find(
    (item) => item.status === 'implemented' && item.route === person.experience,
  )
  const nameOf = (id: string) => GENESIS_PERSON_BY_ID[id]?.name ?? (id === 'david' ? 'David (later Scripture)' : id)

  return (
    <aside className="gx-person-detail" aria-live="polite">
      <p className="gx-eyebrow">{person.reference}</p>
      <h3 className="gx-h3">{person.name}</h3>
      {person.altNames.length ? (
        <p className="gx-person-detail__alt">Also called: {person.altNames.join(' · ')}</p>
      ) : null}
      <p className="gx-body">{person.note}</p>

      <p className="gx-person-detail__label">Chapters</p>
      <div className="gx-chiprow">
        {person.chapters.map((chapter) => (
          <button
            key={chapter}
            type="button"
            className="gx-chip gx-chip--small"
            onClick={() => openReading(chapter)}
          >
            {chapter}
          </button>
        ))}
      </div>

      {bonds.length ? (
        <>
          <p className="gx-person-detail__label">Relationships</p>
          <ul className="gx-bonds">
            {bonds.map((bond) => (
              <li key={bond.id} data-certainty={bond.certainty}>
                <span className="gx-bonds__kind">{BOND_LABEL[bond.kind]}</span>
                <strong>{nameOf(bond.from === person.id ? bond.to : bond.from)}</strong>
                <span className="gx-bonds__ref">
                  {bond.reference} · {bond.certainty}
                </span>
                {bond.note ? <span className="gx-bonds__note">{bond.note}</span> : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      <div className="gx-person-detail__actions">
        {person.chapters.length ? (
          <button
            type="button"
            className="gx-btn gx-btn--gold"
            onClick={() => openReading(person.chapters[0])}
          >
            Read the first chapter
          </button>
        ) : null}
        {story ? (
          <a className="gx-link" href={story.route}>
            Open the experience
          </a>
        ) : (
          <a className="gx-link" href={person.experience}>
            Open the experience
          </a>
        )}
      </div>
    </aside>
  )
}
