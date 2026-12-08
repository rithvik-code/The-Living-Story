import { Reveal, RevealWords } from '../components/type/Reveal'
import { ChapterTitle } from '../components/type/ChapterTitle'

const FOUNDATIONS = [
  {
    index: 'I',
    title: 'A directed eye',
    body: 'The camera is not a slider. Each scroll is a shot: approach, push-in, dolly, release. Light is placed where a film would place it.',
  },
  {
    index: 'II',
    title: 'A world of stone',
    body: 'Sandstone, bronze and air. Built in real time, low in polygons, high in atmosphere — so the world stays smooth on ordinary machines.',
  },
  {
    index: 'III',
    title: 'Room for silence',
    body: 'Sound waits for your permission. Motion yields to reduced-motion settings. Nothing here demands your attention; everything invites it.',
  },
]

/**
 * The foundations spread: the manifesto of the visual system, set as an
 * editorial page rather than a feature grid.
 */
export function Foundations() {
  return (
    <section
      className="section"
      id="foundations"
      data-section="foundations"
      aria-labelledby="foundations-title"
    >
      <div className="section__inner">
        <div className="spread">
          <div>
            <ChapterTitle
              index="Chapter I · The Foundation"
              title="The world is not empty."
              accent="It is waiting."
              id="foundations-title"
            />
            <Reveal delay={0.05}>
              <p className="lede panel">
                Before a single story is told, the room must be built. This release
                builds the light, the stone, the camera and the quiet.
              </p>
            </Reveal>
            <div style={{ marginTop: '1.75rem' }}>
              <Reveal delay={0.12}>
                <p className="prose panel">
                  The Living Story treats Scripture as a landscape. You do not
                  scroll through a document here. You move through a place that
                  remembers. Part One lays that place down: a threshold of columns,
                  a warm light from the east, dust drifting in the beam.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="prose panel">
                  The mechanics must disappear. What remains is attention — the
                  oldest way of reading sacred text.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal className="scripture panel" delay={0.22}>
            <p className="scripture__text">
              “In the beginning God created heaven, and earth.”
            </p>
            <span className="scripture__cite">Genesis 1:1 · Douay–Rheims</span>
          </Reveal>
        </div>

        <div className="foundations">
          {FOUNDATIONS.map((item, index) => (
            <Reveal key={item.title} className="foundation panel" delay={0.08 * index}>
              <span className="foundation__index">{item.index}</span>
              <h3 className="foundation__title">
                <RevealWords text={item.title} delay={0.1 + index * 0.05} />
              </h3>
              <p className="foundation__body">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
