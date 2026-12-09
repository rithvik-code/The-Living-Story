import { useAudio } from '../lib/audio/AudioProvider'
import { SoundControl } from '../components/SoundControl'
import { Reveal } from '../components/type/Reveal'
import { ChapterTitle } from '../components/type/ChapterTitle'

/**
 * The sound chamber. The audio system is real and working; this is the
 * place where the visitor is allowed to switch it on.
 */
export function Chamber() {
  const { enabled, volume, setVolume, toggle, play } = useAudio()

  return (
    <section className="section" id="chamber" data-section="chamber" aria-labelledby="chamber-title">
      <div className="section__inner">
        <div className="spread spread--reverse">
          <div>
            <ChapterTitle
              index="Chapter II · The Sound of the Place"
              title="Every silence has a room."
              accent="Listen."
              id="chamber-title"
            />
            <Reveal delay={0.06}>
              <p className="lede panel">
                The ambience is a low drone and a slow wind, made from scratch in
                the browser. No track is downloaded. Nothing plays until you ask.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="prose panel">
                Sound is part of the architecture, so it obeys the same rules as
                the light: restrained, warm, never louder than the words on the
                page.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <div className="scripture panel" style={{ borderLeftColor: 'transparent' }}>
              <p className="label">Sound design · four layers</p>
              <p className="prose" style={{ marginTop: '0.9rem' }}>
                Ambience · transitions · environment · interaction.
              </p>
              <p className="prose">
                Each layer has its own gain. All of them sit under one master
                control, and all of them can be muted at once.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="chamber panel" delay={0.1}>
          <div>
            <h3 className="chamber__title">Begin the ambience</h3>
            <p className="chamber__body">
              Your browser will only allow sound after a deliberate gesture. That
              gesture is this button — or the sound control in the header, at any
              point.
            </p>
          </div>
          <div className="chamber__controls">
            <button
              type="button"
              className="cta"
              onClick={() => {
                toggle()
                play('click')
              }}
              aria-pressed={enabled}
              data-cursor={enabled ? 'Silence the room' : 'Let it sound'}
            >
              <span className="cta__dot" aria-hidden="true" />
              {enabled ? 'Silence the room' : 'Let it sound'}
            </button>

            <div className="volume">
              <label htmlFor="volume">Volume</label>
              <input
                id="volume"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
                aria-label="Ambience volume"
              />
            </div>

            <SoundControl compact />
          </div>
        </Reveal>

        <Reveal className="invitation panel" delay={0.14}>
          <div>
            <span className="label">Part One ends here</span>
            <p className="display" style={{ fontSize: 'var(--step-3)', marginTop: '0.6rem' }}>
              The story has a room. <span className="gold-text">The story comes next.</span>
            </p>
          </div>
          <a
            className="cta"
            href="#genesis"
            style={{ whiteSpace: 'nowrap' }}
            data-cursor="Enter the Creation"
          >
            <span className="cta__dot" aria-hidden="true" />
            Enter the Creation
          </a>
        </Reveal>
      </div>
    </section>
  )
}
