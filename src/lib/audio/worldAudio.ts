/**
 * Sound for the world after Eden.
 *
 * Synthesised in the browser: no audio files. A harmonic bed, wind, rain and
 * distant thunder. Every level stays under the visitor's control through the
 * shared two-bus provider.
 */

type WorldCue =
  | 'hover'
  | 'select'
  | 'reveal'
  | 'transition'
  | 'thunder'
  | 'rain'
  | 'judgement'
  | 'dove'
  | 'covenant'
  | 'build'
  | 'confusion'

interface PadVoice {
  osc: OscillatorNode
  ratio: number
}

/** Roots (Hz) for the movement's tone. Minor until the covenant resolves. */
const ROOTS = [130.81, 130.81, 138.59, 123.47, 110.0, 98.0, 116.54, 103.83]

const TONES: Array<{ cutoff: number; wind: number; rain: number }> = [
  { cutoff: 900, wind: 0.3, rain: 0.0 },
  { cutoff: 860, wind: 0.28, rain: 0.0 },
  { cutoff: 760, wind: 0.3, rain: 0.0 },
  { cutoff: 620, wind: 0.36, rain: 0.05 },
  { cutoff: 460, wind: 0.5, rain: 0.34 },
  { cutoff: 520, wind: 0.24, rain: 0.06 },
  { cutoff: 700, wind: 0.26, rain: 0.1 },
  { cutoff: 1100, wind: 0.2, rain: 0.03 },
]

/** Babel is dry and hot: less wind, a low drone, no rain. */
const BABEL_TONES: Array<{ cutoff: number; wind: number; rain: number }> = [
  { cutoff: 540, wind: 0.2, rain: 0 },
  { cutoff: 500, wind: 0.22, rain: 0 },
  { cutoff: 430, wind: 0.26, rain: 0 },
  { cutoff: 390, wind: 0.3, rain: 0 },
  { cutoff: 620, wind: 0.18, rain: 0 },
]

/**
 * Exodus 1–6 has four soundscapes, passed as act 4–7:
 * Egypt (dry, pressed, little wind), Madian (open desert wind),
 * Horeb (thin air, a wide sky) and the return (tension, low and close).
 */
const EXODUS_ROOTS: Record<number, number[]> = {
  4: [110.0, 110.0, 103.83, 98.0, 92.5, 87.31, 82.41, 98.0],
  5: [146.83, 138.59, 130.81, 123.47, 116.54, 110.0, 103.83, 123.47],
  6: [164.81, 155.56, 146.83, 138.59, 130.81, 123.47, 116.54, 138.59],
  7: [98.0, 98.0, 92.5, 87.31, 82.41, 77.78, 73.42, 87.31],
}

const EXODUS_TONES: Record<number, Array<{ cutoff: number; wind: number; rain: number }>> = {
  4: [
    { cutoff: 420, wind: 0.08, rain: 0 },
    { cutoff: 460, wind: 0.1, rain: 0 },
    { cutoff: 400, wind: 0.12, rain: 0 },
    { cutoff: 360, wind: 0.1, rain: 0 },
    { cutoff: 340, wind: 0.08, rain: 0 },
    { cutoff: 380, wind: 0.1, rain: 0 },
    { cutoff: 440, wind: 0.12, rain: 0 },
    { cutoff: 500, wind: 0.14, rain: 0 },
  ],
  5: [
    { cutoff: 640, wind: 0.3, rain: 0 },
    { cutoff: 680, wind: 0.34, rain: 0 },
    { cutoff: 600, wind: 0.28, rain: 0 },
    { cutoff: 560, wind: 0.36, rain: 0 },
    { cutoff: 520, wind: 0.32, rain: 0 },
    { cutoff: 580, wind: 0.3, rain: 0 },
    { cutoff: 620, wind: 0.26, rain: 0 },
    { cutoff: 700, wind: 0.22, rain: 0 },
  ],
  6: [
    { cutoff: 900, wind: 0.1, rain: 0 },
    { cutoff: 860, wind: 0.12, rain: 0 },
    { cutoff: 780, wind: 0.08, rain: 0 },
    { cutoff: 700, wind: 0.06, rain: 0 },
    { cutoff: 620, wind: 0.08, rain: 0 },
    { cutoff: 540, wind: 0.06, rain: 0 },
    { cutoff: 460, wind: 0.05, rain: 0 },
    { cutoff: 520, wind: 0.05, rain: 0 },
  ],
  7: [
    { cutoff: 380, wind: 0.16, rain: 0 },
    { cutoff: 360, wind: 0.18, rain: 0 },
    { cutoff: 320, wind: 0.16, rain: 0 },
    { cutoff: 300, wind: 0.2, rain: 0 },
    { cutoff: 280, wind: 0.18, rain: 0 },
    { cutoff: 320, wind: 0.16, rain: 0 },
    { cutoff: 360, wind: 0.14, rain: 0 },
    { cutoff: 420, wind: 0.12, rain: 0 },
  ],
}

export class WorldAudio {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private musicBus: GainNode | null = null
  private ambientBus: GainNode | null = null
  private cueBus: GainNode | null = null
  private windGain: GainNode | null = null
  private rainGain: GainNode | null = null
  private padFilter: BiquadFilterNode | null = null
  private voices: PadVoice[] = []
  private noiseSources: AudioBufferSourceNode[] = []
  private musicVolume = 0.42
  private ambientVolume = 0.6
  private muted = false
  private running = false
  private mood = 0
  private act = 0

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
        /* the next gesture resumes it */
      }
    }

    return true
  }

  start(): void {
    if (!this.ctx || this.running) return
    this.running = true
    this.buildPad()
    this.buildWind()
    this.buildRain()
    this.setMood(0, 0, false)
  }

  stop(): void {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    this.musicBus?.gain.setTargetAtTime(0, now, 0.5)
    this.ambientBus?.gain.setTargetAtTime(0, now, 0.5)
    this.running = false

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

  /** Retune for a movement. `act` selects the character of the world. */
  setMood(mood: number, act = 0, glide = true): void {
    this.mood = Math.min(7, Math.max(0, mood))
    this.act = act
    if (!this.ctx) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const time = glide ? 2.6 : 0.05
    const exodus = this.act >= 4 ? EXODUS_ROOTS[this.act] : null
    const root = exodus ? exodus[this.mood] ?? ROOTS[this.mood] : ROOTS[this.mood]
    const tone =
      this.act === 3
        ? BABEL_TONES[Math.min(4, this.mood)]
        : this.act >= 4
          ? EXODUS_TONES[this.act]?.[this.mood] ?? TONES[this.mood]
          : TONES[this.mood]

    this.voices.forEach((voice) => {
      if (voice.ratio > 0) voice.osc.frequency.setTargetAtTime(root * voice.ratio, now, time)
    })

    if (this.padFilter) this.padFilter.frequency.setTargetAtTime(tone.cutoff, now, glide ? 2.2 : 0.05)
    if (this.windGain) this.windGain.gain.setTargetAtTime(tone.wind, now, glide ? 2 : 0.05)
    if (this.rainGain) this.rainGain.gain.setTargetAtTime(tone.rain, now, glide ? 2 : 0.05)
  }

  cue(cue: WorldCue): void {
    if (!this.ctx || !this.cueBus) return
    const now = this.ctx.currentTime

    switch (cue) {
      case 'hover':
        this.blip(1480, 0.03, 0.1, 'sine', now)
        break
      case 'select':
        this.blip(740, 0.07, 0.22, 'sine', now)
        this.blip(1108, 0.05, 0.26, 'sine', now + 0.03)
        break
      case 'reveal': {
        ;[392, 493.88, 587.33, 783.99].forEach((f, i) =>
          this.blip(f, 0.07, 1.4, 'sine', now + i * 0.1),
        )
        break
      }
      case 'transition':
        this.sweep(now, 220, 1600, 0.055)
        break
      case 'thunder':
        this.blip(41, 0.16, 3.4, 'sine', now)
        this.sweep(now + 0.02, 180, 48, 0.12, 2.4)
        break
      case 'rain':
        this.sweep(now, 900, 2200, 0.05, 1.4)
        break
      case 'judgement':
        this.blip(55, 0.12, 4.2, 'sine', now)
        this.blip(82.4, 0.06, 3.6, 'triangle', now + 0.2)
        break
      case 'dove': {
        ;[1046.5, 1318.5, 1568].forEach((f, i) =>
          this.blip(f, 0.045, 0.5, 'sine', now + i * 0.09),
        )
        break
      }
      case 'covenant': {
        ;[261.63, 329.63, 392, 523.25, 659.25].forEach((f, i) =>
          this.blip(f, 0.07, 3.2, 'sine', now + i * 0.22),
        )
        break
      }
      case 'build':
        this.blip(140, 0.09, 0.5, 'square', now)
        this.blip(96, 0.07, 0.6, 'sine', now + 0.12)
        break
      case 'confusion':
        ;[311, 329.6, 349.2, 370].forEach((f, i) =>
          this.blip(f, 0.035, 2.4, 'triangle', now + i * 0.16),
        )
        break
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
    delay.delayTime.value = 0.38
    const feedback = ctx.createGain()
    feedback.gain.value = 0.24
    const wet = ctx.createGain()
    wet.gain.value = 0.22
    delay.connect(feedback)
    feedback.connect(delay)
    delay.connect(wet)
    wet.connect(this.musicBus)
    filter.connect(delay)

    const partials: Array<[number, OscillatorType, number]> = [
      [1, 'sine', 0.2],
      [1.5, 'sine', 0.09],
      [2, 'sine', 0.05],
      [2.5, 'triangle', 0.025],
    ]

    partials.forEach(([ratio, type, gainValue]) => {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.frequency.value = ROOTS[0] * ratio
      const gain = ctx.createGain()
      gain.gain.value = gainValue
      osc.connect(gain)
      gain.connect(filter)
      osc.start(now)
      this.voices.push({ osc, ratio })
    })

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.04
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 120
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
    filter.frequency.value = 380
    filter.Q.value = 0.5

    const gain = ctx.createGain()
    gain.gain.value = 0.3

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.ambientBus)
    source.start(ctx.currentTime)

    const drift = ctx.createOscillator()
    drift.frequency.value = 0.03
    const driftGain = ctx.createGain()
    driftGain.gain.value = 140
    drift.connect(driftGain)
    driftGain.connect(filter.frequency)
    drift.start(ctx.currentTime)
    this.voices.push({ osc: drift, ratio: 0 })

    this.noiseSources.push(source)
    this.windGain = gain
  }

  private buildRain(): void {
    const ctx = this.ctx
    if (!ctx || !this.ambientBus) return
    const buffer = this.noiseBuffer(6, false)
    if (!buffer) return

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 1800
    filter.Q.value = 0.6

    const gain = ctx.createGain()
    gain.gain.value = 0

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.ambientBus)
    source.start(ctx.currentTime)

    this.noiseSources.push(source)
    this.rainGain = gain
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

  private sweep(at: number, from: number, to: number, level: number, length = 1.6): void {
    const ctx = this.ctx
    if (!ctx || !this.cueBus) return
    const buffer = this.noiseBuffer(length, false)
    if (!buffer) return

    const source = ctx.createBufferSource()
    source.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.0
    filter.frequency.setValueAtTime(from, at)
    filter.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + length * 0.8)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(level, at + 0.3)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.cueBus)
    source.start(at)
    source.stop(at + length + 0.1)
  }
}

export const worldAudio = new WorldAudio()
