/**
 * Sound for the Creation sequence.
 *
 * Everything is synthesised in the browser: no audio files, no licences.
 * Two independent buses — music and environment — sit under one mute.
 * Nothing starts until a user gesture calls init().
 */

type Cue = 'hover' | 'select' | 'reveal' | 'transition' | 'water'

interface Voice {
  osc: OscillatorNode
  ratio: number
}

const ROOTS = [55, 55, 73.42, 49, 55, 43.65, 65.41, 43.65]

const DAY_AMBIENCE: Array<{ type: BiquadFilterType; frequency: number; q: number; gain: number }> = [
  { type: 'lowpass', frequency: 180, q: 0.6, gain: 0.5 },
  { type: 'bandpass', frequency: 320, q: 0.7, gain: 0.3 },
  { type: 'bandpass', frequency: 520, q: 0.5, gain: 0.6 },
  { type: 'bandpass', frequency: 900, q: 0.4, gain: 0.42 },
  { type: 'lowpass', frequency: 130, q: 0.5, gain: 0.35 },
  { type: 'bandpass', frequency: 760, q: 0.6, gain: 0.6 },
  { type: 'bandpass', frequency: 1150, q: 0.45, gain: 0.32 },
  { type: 'lowpass', frequency: 420, q: 0.4, gain: 0.22 },
]

export class CreationAudio {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private musicBus: GainNode | null = null
  private ambientBus: GainNode | null = null
  private cueBus: GainNode | null = null
  private voices: Voice[] = []
  private noise: AudioBufferSourceNode | null = null
  private noiseFilter: BiquadFilterNode | null = null
  private noiseGain: GainNode | null = null
  private musicVolume = 0.5
  private ambientVolume = 0.55
  private muted = false
  private running = false
  private day = 0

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
    this.cueBus.gain.value = 0.85
    this.cueBus.connect(this.master)

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume()
      } catch {
        /* waits for the next gesture */
      }
    }

    return true
  }

  start(day = 0): void {
    if (!this.ctx || this.running) return
    this.running = true
    this.buildMusic()
    this.buildAmbience()
    this.setDay(day, false)
  }

  stop(): void {
    if (!this.ctx) return
    const now = this.ctx.currentTime
    this.musicBus?.gain.setTargetAtTime(0, now, 0.4)
    this.ambientBus?.gain.setTargetAtTime(0, now, 0.4)
    this.running = false

    const voices = this.voices
    this.voices = []
    window.setTimeout(() => {
      voices.forEach(({ osc }) => {
        try {
          osc.stop()
        } catch {
          /* already stopped */
        }
      })
      try {
        this.noise?.stop()
      } catch {
        /* already stopped */
      }
      this.noise = null
    }, 1200)
  }

  setMusicVolume(value: number): void {
    this.musicVolume = Math.min(1, Math.max(0, value))
    if (this.ctx && this.musicBus) {
      this.musicBus.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.1)
    }
  }

  setAmbientVolume(value: number): void {
    this.ambientVolume = Math.min(1, Math.max(0, value))
    if (this.ctx && this.ambientBus) {
      this.ambientBus.gain.setTargetAtTime(this.ambientVolume, this.ctx.currentTime, 0.1)
    }
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.15)
    }
  }

  /** Retune the harmonic bed and the environment when the day changes. */
  setDay(day: number, glide = true): void {
    this.day = Math.min(7, Math.max(0, day))
    if (!this.ctx) return
    const ctx = this.ctx
    const now = ctx.currentTime
    const root = ROOTS[this.day] ?? 55
    const constant = glide ? 2.2 : 0.05

    this.voices.forEach((voice) => {
      voice.osc.frequency.setTargetAtTime(root * voice.ratio, now, constant)
    })

    const profile = DAY_AMBIENCE[this.day] ?? DAY_AMBIENCE[0]
    if (this.noiseFilter && this.noiseGain) {
      this.noiseFilter.type = profile.type
      this.noiseFilter.frequency.setTargetAtTime(profile.frequency, now, 1.6)
      this.noiseFilter.Q.setTargetAtTime(profile.q, now, 1.6)
      this.noiseGain.gain.setTargetAtTime(profile.gain, now, 1.8)
    }
  }

  cue(cue: Cue): void {
    if (!this.ctx || !this.cueBus) return
    const ctx = this.ctx
    const now = ctx.currentTime

    switch (cue) {
      case 'hover':
        this.blip(1480, 0.035, 0.12, 'sine', now)
        break
      case 'select':
        this.blip(880, 0.08, 0.18, 'sine', now)
        this.blip(1320, 0.05, 0.22, 'sine', now + 0.02)
        break
      case 'reveal': {
        const notes = [523.25, 659.25, 783.99, 1046.5]
        notes.forEach((f, i) => this.blip(f, 0.09, 1.5, 'sine', now + i * 0.11))
        this.blip(130.81, 0.09, 2.2, 'sine', now)
        break
      }
      case 'transition':
        this.sweep(now, 180, 2400, 0.08)
        break
      case 'water':
        this.sweep(now, 400, 900, 0.05)
        break
    }
  }

  private buildMusic(): void {
    const ctx = this.ctx
    if (!ctx || !this.musicBus) return
    const now = ctx.currentTime

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 720
    filter.Q.value = 0.5
    filter.connect(this.musicBus)

    const delay = ctx.createDelay(1.2)
    delay.delayTime.value = 0.42
    const feedback = ctx.createGain()
    feedback.gain.value = 0.28
    const wet = ctx.createGain()
    wet.gain.value = 0.3
    delay.connect(feedback)
    feedback.connect(delay)
    delay.connect(wet)
    wet.connect(this.musicBus)
    filter.connect(delay)

    const partials: Array<[number, OscillatorType, number]> = [
      [1, 'sine', 0.22],
      [1.5, 'sine', 0.09],
      [2, 'triangle', 0.045],
      [3, 'sine', 0.022],
    ]

    partials.forEach(([ratio, type, gainValue]) => {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.frequency.value = 55 * ratio
      const gain = ctx.createGain()
      gain.gain.value = gainValue
      osc.connect(gain)
      gain.connect(filter)
      osc.start(now)
      this.voices.push({ osc, ratio })
    })

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.05
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 120
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start(now)
    this.voices.push({ osc: lfo, ratio: 0 })
  }

  private buildAmbience(): void {
    const ctx = this.ctx
    if (!ctx || !this.ambientBus) return
    const now = ctx.currentTime

    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 6), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let i = 0; i < data.length; i += 1) {
      const white = Math.random() * 2 - 1
      last = (last + 0.02 * white) / 1.02
      data[i] = last * 3.2
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    noise.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 320
    filter.Q.value = 0.7

    const gain = ctx.createGain()
    gain.gain.value = 0.3

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.ambientBus)
    noise.start(now)

    const drift = ctx.createOscillator()
    drift.frequency.value = 0.035
    const driftGain = ctx.createGain()
    driftGain.gain.value = 180
    drift.connect(driftGain)
    driftGain.connect(filter.frequency)
    drift.start(now)

    this.noise = noise
    this.noiseFilter = filter
    this.noiseGain = gain
    this.voices.push({ osc: drift, ratio: 0 })
  }

  private blip(frequency: number, gainValue: number, decay: number, type: OscillatorType, at: number): void {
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
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.6), ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1

    const source = ctx.createBufferSource()
    source.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.1
    filter.frequency.setValueAtTime(from, at)
    filter.frequency.exponentialRampToValueAtTime(to, at + 1.1)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(level, at + 0.25)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.5)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.cueBus)
    source.start(at)
    source.stop(at + 1.6)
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
    this.running = false
  }
}

/** One engine for the whole experience; safe to call before a gesture. */
export const creationAudio = new CreationAudio()
