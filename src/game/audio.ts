// ── Famagosta 1570 — audio sintetizzato (Web Audio, nessun file esterno) ────

type Ambient = 'sea' | 'room' | 'wind' | 'none'

class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private ambientGain: GainNode | null = null
  private ambientNodes: AudioScheduledSourceNode[] = []
  private currentAmbient: Ambient = 'none'
  private muted = false
  private noiseBuf: AudioBuffer | null = null

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume()
      return
    }
    try {
      this.ctx = new AudioContext()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.8
      this.master.connect(this.ctx.destination)
      this.ambientGain = this.ctx.createGain()
      this.ambientGain.gain.value = 0.35
      this.ambientGain.connect(this.master)
      const len = this.ctx.sampleRate * 2
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
      const d = this.noiseBuf.getChannelData(0)
      let last = 0
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1
        last = (last + 0.02 * white) / 1.02 // brown-ish
        d[i] = last * 3.5
      }
      this.setAmbient(this.currentAmbient)
    } catch {
      this.ctx = null
    }
  }

  setMuted(m: boolean) {
    this.muted = m
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05)
  }

  setAmbient(kind: Ambient) {
    this.currentAmbient = kind
    if (!this.ctx || !this.ambientGain || !this.noiseBuf) return
    const t = this.ctx.currentTime
    for (const n of this.ambientNodes) {
      try { n.stop(t + 0.4) } catch { /* noop */ }
    }
    this.ambientNodes = []
    if (kind === 'none') return

    const mk = (freq: number, q: number, gain: number, lfoHz: number, lfoDepth: number) => {
      const src = this.ctx!.createBufferSource()
      src.buffer = this.noiseBuf!
      src.loop = true
      const f = this.ctx!.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.value = freq
      f.Q.value = q
      const g = this.ctx!.createGain()
      g.gain.value = 0
      g.gain.setTargetAtTime(gain, t, 0.8)
      const lfo = this.ctx!.createOscillator()
      lfo.frequency.value = lfoHz
      const lg = this.ctx!.createGain()
      lg.gain.value = lfoDepth
      lfo.connect(lg)
      lg.connect(g.gain)
      src.connect(f)
      f.connect(g)
      g.connect(this.ambientGain!)
      src.start()
      lfo.start()
      this.ambientNodes.push(src, lfo)
    }

    if (kind === 'sea') {
      mk(500, 0.8, 0.5, 0.12, 0.25) // onde lente
      mk(2400, 0.5, 0.06, 0.3, 0.03) // brezza alta
    } else if (kind === 'wind') {
      mk(900, 1.2, 0.35, 0.25, 0.2)
    } else if (kind === 'room') {
      mk(180, 0.6, 0.5, 0.06, 0.1) // risonanza di pietra
    }
  }

  private tone(freq: number, dur: number, type: OscillatorType, vol: number, when = 0, slideTo?: number) {
    if (!this.ctx || !this.master) return
    const t = this.ctx.currentTime + when
    const o = this.ctx.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g)
    g.connect(this.master)
    o.start(t)
    o.stop(t + dur + 0.05)
  }

  private noise(dur: number, freq: number, vol: number, when = 0) {
    if (!this.ctx || !this.master || !this.noiseBuf) return
    const t = this.ctx.currentTime + when
    const src = this.ctx.createBufferSource()
    src.buffer = this.noiseBuf
    const f = this.ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.value = freq
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(vol, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start(t)
    src.stop(t + dur + 0.05)
  }

  play(id: string) {
    this.ensure()
    if (!this.ctx) return
    switch (id) {
      case 'click': this.tone(660, 0.06, 'triangle', 0.15); break
      case 'hover': this.tone(880, 0.03, 'sine', 0.04); break
      case 'talk': this.tone(440, 0.08, 'triangle', 0.1); this.tone(520, 0.08, 'triangle', 0.08, 0.08); break
      case 'take': this.tone(523, 0.1, 'sine', 0.18); this.tone(784, 0.14, 'sine', 0.16, 0.09); break
      case 'memory': this.tone(392, 0.35, 'sine', 0.1); this.tone(523, 0.5, 'sine', 0.09, 0.15); break
      case 'word': this.tone(587, 0.12, 'sine', 0.1); this.tone(880, 0.18, 'sine', 0.08, 0.1); break
      case 'page': this.noise(0.12, 3000, 0.08); break
      case 'door': this.noise(0.35, 300, 0.2); this.tone(90, 0.3, 'sine', 0.15, 0, 60); break
      case 'water': this.noise(0.5, 1200, 0.15); this.noise(0.4, 800, 0.1, 0.2); break
      case 'error': this.tone(220, 0.15, 'square', 0.06); break
      case 'fall':
        this.tone(400, 0.5, 'sine', 0.2, 0, 80)
        this.noise(0.6, 250, 0.25, 0.35)
        break
      case 'sting':
        this.tone(110, 1.2, 'sawtooth', 0.14)
        this.tone(116, 1.2, 'sawtooth', 0.14)
        this.tone(220, 0.9, 'triangle', 0.1, 0.1, 165)
        break
      case 'fanfare':
        [392, 494, 587, 784].forEach((f, i) => this.tone(f, 0.5, 'triangle', 0.12, i * 0.16))
        this.tone(392, 1.4, 'sine', 0.07, 0.64)
        this.tone(587, 1.4, 'sine', 0.07, 0.64)
        break
    }
  }
}

export const audio = new AudioEngine()
