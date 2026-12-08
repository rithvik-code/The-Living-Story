export type AudioCue = 'hover' | 'click' | 'discover' | 'transition'

type SourceLike = { stop: (when?: number) => void }

/**
 * A small Web Audio engine. No audio files, no licences, no autoplay:
 * ambience and cues are synthesised only after an explicit user gesture.
 *
 * Layers:
 *  - master gain (volume / mute)
 *  - ambience bus: low drone + filtered wind
 *  - cue bus: short synthesised interaction sounds
 */
export class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private cueBus: GainNode | null = null
  private ambience: GainNode | null = null
  private sources: SourceLike[] = []
  private volume = 0.6
  private droning = false

  get isReady(): boolean {
    return this.ctx !== null
  }

  get isDroning(): boolean {
    return this.droning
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

    this.master = this.ctx.createGain()
    this.master.gain.value = this.volume
    this.master.connect(this.ctx.destination)

    this.cueBus = this.ctx.createGain()
    this.cueBus.gain.value = 0.9
    this.cueBus.connect(this.master)

    this.ambience = this.ctx.createGain()
    this.ambience.gain.value = 0
    this.ambience.connect(this.master)

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume()
      } catch {
        /* the browser may still refuse; ambience simply waits for a gesture */
      }
    }

    return true
  }

  setVolume(value: number): void {
    this.volume = Math.min(1, Math.max(0, value))
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08)
    }
  }

  getVolume(): number {
    return this.volume
  }

  startAmbience(): void {
    if (!this.ctx || !this.ambience || this.droning) return
    const ctx = this.ctx
    const now = ctx.currentTime
    this.droning = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 280
    filter.Q.value = 0.4
    filter.connect(this.ambience)

    const droneGain = ctx.createGain()
    droneGain.gain.value = 0.5
    droneGain.connect(filter)

    const partials: Array<[number, OscillatorType, number]> = [
      [55, 'sine', 0.16],
      [82.41, 'sine', 0.1],
      [110, 'triangle', 0.05],
      [164.81, 'sine', 0.025],
    ]

    for (const [frequency, type, gainValue] of partials) {
      const osc = ctx.createOscillator()
      osc.type = type
      osc.frequency.value = frequency
      const gain = ctx.createGain()
      gain.gain.value = gainValue
      osc.connect(gain)
      gain.connect(droneGain)
      osc.start(now)
      this.sources.push(osc)
    }

    // Slow breathing on the drone — a room, not a tone.
    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.045
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.06
    lfo.connect(lfoGain)
    lfoGain.connect(droneGain.gain)
    lfo.start(now)
    this.sources.push(lfo)

    // Wind: filtered noise, gently swept.
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1

    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer
    noise.loop = true

    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.frequency.value = 520
    noiseFilter.Q.value = 0.5

    const noiseGain = ctx.createGain()
    noiseGain.gain.value = 0.028

    noise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(this.ambience)
    noise.start(now)
    this.sources.push(noise)

    const sweep = ctx.createOscillator()
    sweep.frequency.value = 0.03
    const sweepGain = ctx.createGain()
    sweepGain.gain.value = 260
    sweep.connect(sweepGain)
    sweepGain.connect(noiseFilter.frequency)
    sweep.start(now)
    this.sources.push(sweep)

    this.ambience.gain.cancelScheduledValues(now)
    this.ambience.gain.setValueAtTime(this.ambience.gain.value, now)
    this.ambience.gain.linearRampToValueAtTime(0.55, now + 3.2)
  }

  stopAmbience(): void {
    if (!this.ctx || !this.ambience) return
    const now = this.ctx.currentTime
    this.ambience.gain.cancelScheduledValues(now)
    this.ambience.gain.setValueAtTime(this.ambience.gain.value, now)
    this.ambience.gain.linearRampToValueAtTime(0, now + 1.2)
    this.droning = false

    const sources = this.sources
    this.sources = []
    window.setTimeout(() => {
      sources.forEach((source) => {
        try {
          source.stop()
        } catch {
          /* already stopped */
        }
      })
    }, 1500)
  }

  play(cue: AudioCue): void {
    if (!this.ctx || !this.cueBus) return
    const ctx = this.ctx
    const now = ctx.currentTime

    switch (cue) {
      case 'hover':
        this.blip(1180, 0.05, 0.14, 'sine', now)
        break
      case 'click':
        this.blip(1975, 0.09, 0.09, 'triangle', now)
        this.blip(660, 0.07, 0.16, 'sine', now + 0.01)
        break
      case 'discover': {
        const notes = [523.25, 659.25, 783.99, 1046.5]
        notes.forEach((freq, index) => {
          this.blip(freq, 0.12, 1.4, 'sine', now + index * 0.13)
        })
        this.blip(130.81, 0.1, 2.4, 'sine', now)
        break
      }
      case 'transition':
        this.sweep(now)
        break
    }
  }

  private blip(frequency: number, gainValue: number, decay: number, type: OscillatorType, at: number): void {
    if (!this.ctx || !this.cueBus) return
    const ctx = this.ctx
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

  private sweep(at: number): void {
    if (!this.ctx || !this.cueBus) return
    const ctx = this.ctx
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.4, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1

    const source = ctx.createBufferSource()
    source.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 1.4
    filter.frequency.setValueAtTime(180, at)
    filter.frequency.exponentialRampToValueAtTime(2600, at + 0.9)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(0.09, at + 0.25)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.3)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(this.cueBus)
    source.start(at)
    source.stop(at + 1.4)
  }

  dispose(): void {
    this.stopAmbience()
    this.ctx?.close().catch(() => undefined)
    this.ctx = null
    this.master = null
    this.cueBus = null
    this.ambience = null
    this.sources = []
    this.droning = false
  }
}
