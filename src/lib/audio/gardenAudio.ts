/**
 * Sound for the garden.
 *
 * Synthesised in the browser: no audio files. A warm harmonic bed, wind and
 * water in the environment bus, and short cues. The water source is placed
 * in the garden, so exploration gets a simple distance-and-pan mix.
 */

type GardenCue =
  | 'hover'
  | 'select'
  | 'reveal'
  | 'transition'
  | 'water'
  | 'bird'
  | 'serpent'
  | 'fall'
  | 'promise'

interface PadVoice {
  osc: OscillatorNode
  ratio: number
}

/** Roots (Hz) for the nine movements. Minor-leaning, resolved at the promise. */
const MOOD_ROOTS = [146.83, 146.83, 130.81, 155.56, 146.83, 116.54, 110.0, 103.83, 146.83]

const MOOD_TONE: Array<{ cutoff: number; wind: number; water: number; birds: boolean }> = [
  { cutoff: 900, wind: 0.3, water: 0.55, birds: true },
  { cutoff: 950, wind: 0.26, water: 0.7, birds: true },
  { cutoff: 820, wind: 0.2, water: 0.45, birds: true },
  { cutoff: 880, wind: 0.22, water: 0.42, birds: true },
  { cutoff: 760, wind: 0.24, water: 0.4, birds: true },
  { cutoff: 520, wind: 0.34, water: 0.22, birds: false },
  { cutoff: 380, wind: 0.44, water: 0.16, birds: false },
  { cutoff: 300, wind: 0.5, water: 0.1, birds: false },
  { cutoff: 1200, wind: 0.2, water: 0.34, birds: true },
]

export class GardenAudio {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private musicBus: GainNode | null = null
  private ambientBus: GainNode | null = null
  private cueBus: GainNode | null = null
  private waterPan: StereoPannerNode | null = null
  private waterGain: GainNode | null = null
  private windFilter: BiquadFilterNode | null = null
  private windGain: GainNode | null = null
  private padFilter: BiquadFilterNode | null = null
  private voices: PadVoice[] = []
  private noiseSources: AudioBufferSourceNode[] = []
  private chirpTimer: number | null = null
  private musicVolume = 0.42
  private ambientVolume = 0.6
  private muted = false
  private running = false
  private mood = 0

  get ready(): boolean {
    return this.ctx !== null
  }

  get isRunning(): boolean {
    return this.running
  }

  async init(): Promise<boolean> {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        try {
          await this.ctx.resume()
        } catch {
          return false
        }
      }
      return true
    }

    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return false

    try {
      this.ctx = new Ctor()
    } catch {
      return false
    }

    const ctx = this.ctx
    this.master = ctx.createGain()
    this.master.gain.value = this.muted ? 0 : 1
    this.master.connect(ctx.destination)

    this.musicBus = ctx.createGain()
    this.musicBus.gain.value = this.musicVolume
    this.musicBus.connect(this.master)

    this.ambientBus = ctx.createGain()
    this.ambientBus.gain.value = this.ambientVolume
    this.ambientBus.connect(this.master)

    this.cueBus = ctx.createGain()
    this.cueBus.gain.value = 0.8
    this.cueBus.connect(this.master)

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        /* the next gesture will resume it */
      }
    }

    return true
  }

  start(mood = 0): void {
    if (!this.ctx || this.running) return
    this.running = true
    this.buildPad()
    this.buildWind()
    this.buildWater()
    this.setMood(mood, false)
    this.scheduleBirds()
  }

  stop(): void {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    this.musicBus?.gain.setTargetAtTime(0, now, 0.5)
    this.ambientBus?.gain.setTargetAtTime(0, now, 0.5)
    this.running = false
    if (this.chirpTimer) {
      window.clearTimeout(this.chirpTimer)
      this.chirpTimer = null
    }

    const voices = this.voices
    const sources = this.noiseSources
    this.voices = []
    this.noiseSources = []
    window.setTimeout(() => {
      voices.forEach(({ osc }) => {
        try {
          osc.stop()
        } catch {
          /* already stopped */
        }
      })
      sources.forEach((source) => {
        try {
          source.stop()
        } catch {
          /* already stopped */
        }
      })
    }, 1400)
  }

  setMusicVolume(value: number): void {
    this.musicVolume = Math.min(1, Math.max(0, value))
    if (this.ctx && this.musicBus) {
      this.musicBus.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.12)
    }
  }

  setAmbientVolume(value: number): void {
    this.ambientVolume = Math.min(1, Math.max(0, value))
    if (this.ctx && this.ambientBus) {
      this.ambientBus.gain.setTargetAtTime(this.ambientVolume, this.ctx.currentTime, 0.12)
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.16)
    }
  }

  /** Retune the garden for a movement of the story. */
  setMood(mood: number, glide = true): void {
    this.mood = Math.min(8, Math.max(0, mood))
    if (!this.ctx) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const time = glide ? 2.6 : 0.05
    const root = MOOD_ROOTS[this.mood]
    const tone = MOOD_TONE[this.mood]

    this.voices.forEach((voice) => {
      voice.osc.frequency.setTargetAtTime(root * voice.ratio, now, time)
    })

    if (this.padFilter) {
      this.padFilter.frequency.setTargetAtTime(tone.cutoff, now, glide ? 2.2 : 0.05)
    }
    if (this.windGain) {
      this.windGain.gain.setTargetAtTime(tone.wind, now, glide ? 2 : 0.05)
    }
    if (this.waterGain) {
      this.waterGain.gain.setTargetAtTime(tone.water, now, glide ? 2 : 0.05)
    }
    if (tone.birds) this.scheduleBirds()
  }

  /**
   * Simple spatial mix: the river sits in the middle of the garden, so its
   * level falls and its pan follows the listener. Good enough to place sound
   * in space without a full binaural rig.
   */
  setListener(x: number, z: number): void {
    if (!this.ctx || !this.waterPan || !this.waterGain) return
    const now = this.ctx.currentTime
    const dx = x
    const dz = z + 16
    const distance = Math.sqrt(dx * dx + dz * dz)
    const near = Math.min(1, Math.max(0.14, 1 - distance / 90))
    const tone = MOOD_TONE[this.mood]
    this.waterGain.gain.setTargetAtTime(tone.water * near, now, 0.3)
    this.waterPan.pan.setTargetAtTime(Math.max(-0.8, Math.min(0.8, dx / 45)), now, 0.3)
  }

  cue(cue: GardenCue): void {
    if (!this.ctx || !this.cueBus) return
    const now = this.ctx.currentTime

    switch (cue) {
      case 'hover':
        this.blip(1560, 0.03, 0.1, 'sine', now)
        break
      case 'select':
        this.blip(784, 0.07, 0.22, 'sine', now)
        this.blip(1174, 0.05, 0.26, 'sine', now + 0.03)
        break
      case 'reveal': {
        ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
          this.blip(f, 0.075, 1.4, 'sine', now + i * 0.1),
        )
        break
      }
      case 'transition':
        this.sweep(now, 240, 1800, 0.06)
        break
      case 'water':
        this.sweep(now, 420, 880, 0.05)
        break
      case 'bird':
        this.blip(1820 + Math.random() * 500, 0.03, 0.12, 'sine', now)
        break
      case 'serpent':
        this.blip(92, 0.1, 2.4, 'sawtooth', now)
        this.blip(97, 0.06, 2.2, 'sine', now + 0.1)
        break
      case 'fall':
        this.sweep(now, 900, 110, 0.1)
        this.blip(55, 0.12, 3.2, 'sine', now)
        break
      case 'promise': {
        ;[392, 523.25, 659.25, 783.99].forEach((f, i) =>
          this.blip(f, 0.07, 2.6, 'sine', now + i * 0.24),
        )
        break
      }
    }
  }

  dispose(): void {
    this.stop()
    this.ctx?.close().catch(() => undefined)
    this.ctx = null
    this.master = null
    this.musicBus = null
    this.ambientBus = null
    this.cueBus = null
    this.voices = []
    this.noiseSources = []
    this.running = false
  }

  /* ---------- builders ---------- */

  private buildPad(): void {
    const ctx = this.ctx
    if (!ctx || !this.musicBus) return
    const now = ctx.currentTime

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 900
    filter.Q.value = 0.4
    filter.connect(this.musicBus)

    const delay = ctx.createDelay(1.4)
    delay.delayTime.value = 0.36
    const feedback = ctx.createGain()
    feedback.gain.value = 0.22
    const wet = ctx.createGain()
    wet.gain.value = 0.24
    delay.connect(feedback)
    feedback.connect(delay)
    delay.connect(wet)
    wet.connect(this.musicBus)
    filter.connect(delay)

    const partials: Array<[number, OscillatorType, number]> = [
      [1, 'sine', 0.2],
      [1.5, 'sine', 0.1],
      [2, 'sine', 0.05],
      [2.5, 'triangle', 0.028],
    ]

    partials.forEach(([ratio, type, gainValue]) => {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.frequency.value = MOOD_ROOTS[0] * ratio
      const gain = ctx.createGain()
      gain.gain.value = gainValue
      osc.connect(gain)
      gain.connect(filter)
      osc.start(now)
      this.voices.push({ osc, ratio })
    })

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.045
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 140
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start(now)
    this.voices.push({ osc: lfo, ratio: 0 })

    this.padFilter = filter
  }

  private noiseBuffer(seconds: number, brown = true): AudioBuffer | null {
    const ctx = this.ctx
    if (!ctx) return null
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1
      if (brown) {
        last = (last + 0.02 * white) / 1.02
        data[i] = last * 3.2
      } else {
        data[i] = white * 0.5
      }
    }
    return buffer
  }

  private buildWind(): void {
    const ctx = this.ctx
    if (!ctx || !this.ambientBus) return
    const buffer = this.noiseBuffer(7)
    if (!buffer) return

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420
    filter.Q.value = 0.5

    const gain = ctx.createGain()
    gain.gain.value = 0.26

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.ambientBus)
    source.start(ctx.currentTime)

    const drift = ctx.createOscillator()
    drift.frequency.value = 0.03
    const driftGain = ctx.createGain()
    driftGain.gain.value = 160
    drift.connect(driftGain)
    driftGain.connect(filter.frequency)
    drift.start(ctx.currentTime)
    this.voices.push({ osc: drift, ratio: 0 })

    this.noiseSources.push(source)
    this.windFilter = filter
    this.windGain = gain
  }

  private buildWater(): void {
    const ctx = this.ctx
    if (!ctx || !this.ambientBus) return
    const buffer = this.noiseBuffer(5, false)
    if (!buffer) return

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 700
    filter.Q.value = 0.8

    const pan = ctx.createStereoPanner()
    const gain = ctx.createGain()
    gain.gain.value = 0.5

    source.connect(filter)
    filter.connect(gain)
    gain.connect(pan)
    pan.connect(this.ambientBus)
    source.start(ctx.currentTime)

    this.noiseSources.push(source)
    this.waterPan = pan
    this.waterGain = gain
  }

  /** Occasional bird calls, softly, only in the green movements. */
  private scheduleBirds(): void {
    if (this.chirpTimer) {
      window.clearTimeout(this.chirpTimer)
      this.chirpTimer = null
    }
    if (!this.running) return
    const tone = MOOD_TONE[this.mood]
    if (!tone.birds) return

    this.chirpTimer = window.setTimeout(() => {
      if (!this.running) return
      this.cue('bird')
      if (Math.random() > 0.55) window.setTimeout(() => this.cue('bird'), 180)
      this.scheduleBirds()
    }, 3800 + Math.random() * 6200)
  }

  private blip(
    frequency: number,
    gainValue: number,
    decay: number,
    type: OscillatorType,
    at: number,
  ): void {
    const ctx = this.ctx
    if (!ctx || !this.cueBus) return
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, at)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(gainValue, at + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay)

    osc.connect(gain)
    gain.connect(this.cueBus)
    osc.start(at)
    osc.stop(at + decay + 0.05)
  }

  private sweep(at: number, from: number, to: number, level: number): void {
    const ctx = this.ctx
    if (!ctx || !this.cueBus) return
    const buffer = this.noiseBuffer(1.6, false)
    if (!buffer) return

    const source = ctx.createBufferSource()
    source.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.0
    filter.frequency.setValueAtTime(from, at)
    filter.frequency.exponentialRampToValueAtTime(to, at + 1.2)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(level, at + 0.3)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.6)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.cueBus)
    source.start(at)
    source.stop(at + 1.7)
  }
}

export const gardenAudio = new GardenAudio()
