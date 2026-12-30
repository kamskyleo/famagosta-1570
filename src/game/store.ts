// ── Famagosta 1570 — motore di stato (React store) ──────────────────────────
import { useSyncExternalStore } from 'react'
import type { Phase, Cond, Effect, Choice, DialogueNode, Hotspot } from './types'
import { SCENES } from './content/scenes'
import { DIALOGUES } from './content/dialogues'
import { audio } from './audio'

const SAVE_KEY = 'famagosta1570-save-v1'

interface Snapshot {
  scene: string
  flags: Record<string, true>
  inv: string[]
  words: string[]
  mems: string[]
  susp: number
}

interface State extends Snapshot {
  phase: Phase
  sel: string | null
  dlg: { tree: string; node: string } | null
  narrQueue: string[]
  /** scena da raggiungere appena la coda di narrazione si svuota */
  pendingScene: string | null
  checkpoint: Snapshot | null
  over: { title: string; text: string } | null
  muted: boolean
}

const initialSnapshot: Snapshot = {
  scene: 'piazza',
  flags: {},
  inv: [],
  words: [],
  mems: [],
  susp: 0,
}

let state: State = {
  ...initialSnapshot,
  phase: 'title',
  sel: null,
  dlg: null,
  narrQueue: [],
  pendingScene: null,
  checkpoint: null,
  over: null,
  muted: typeof localStorage !== 'undefined' && localStorage.getItem('famagosta1570-muted') === '1',
}

const listeners = new Set<() => void>()
function emit() {
  listeners.forEach((l) => l())
}
function set(patch: Partial<State>) {
  state = { ...state, ...patch }
  emit()
}

export function useGame(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}

// ── condizioni ──────────────────────────────────────────────────────────────
export function checkCond(c: Cond | undefined, s: State = state): boolean {
  if (!c) return true
  if (c.flag && !s.flags[c.flag]) return false
  if (c.notFlag && s.flags[c.notFlag]) return false
  if (c.item && !s.inv.includes(c.item)) return false
  if (c.notItem && s.inv.includes(c.notItem)) return false
  if (c.memory && !s.mems.includes(c.memory)) return false
  return true
}

// ── persistenza ─────────────────────────────────────────────────────────────
function snapshotOf(s: State): Snapshot {
  return { scene: s.scene, flags: s.flags, inv: s.inv, words: s.words, mems: s.mems, susp: s.susp }
}

function save() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...snapshotOf(state), checkpoint: state.checkpoint }))
  } catch {
    /* storage pieno o privato: si va avanti senza salvare */
  }
}

export function hasSave(): boolean {
  try {
    return localStorage.getItem(SAVE_KEY) !== null
  } catch {
    return false
  }
}

// ── effetti ─────────────────────────────────────────────────────────────────
function applyEffects(fx: Effect[] | undefined) {
  if (!fx) return
  for (const e of fx) {
    switch (e.type) {
      case 'flag':
        set({ flags: { ...state.flags, [e.key]: true } })
        break
      case 'unflag': {
        const flags = { ...state.flags }
        delete flags[e.key]
        set({ flags })
        break
      }
      case 'item':
        if (!state.inv.includes(e.id)) set({ inv: [...state.inv, e.id] })
        break
      case 'unitem':
        set({ inv: state.inv.filter((i) => i !== e.id), sel: state.sel === e.id ? null : state.sel })
        break
      case 'word':
        if (!state.words.includes(e.id)) {
          set({ words: [...state.words, e.id] })
          audio.play('word')
        }
        break
      case 'memory':
        if (!state.mems.includes(e.id)) set({ mems: [...state.mems, e.id] })
        break
      case 'suspicion': {
        const susp = Math.max(0, Math.min(100, state.susp + e.delta))
        set({ susp })
        if (susp >= 100) {
          set({
            phase: 'over',
            over: {
              title: 'Arrestato!',
              text: 'Il sospetto del sergente ha superato il limite. Due alabarde ti inchiodano al muro e le segrete del castello si chiudono su di te. Le risposte giuste esistono: bisogna trovarle.',
            },
            dlg: null,
          })
          audio.play('sting')
        }
        break
      }
      case 'scene':
        requestScene(e.id)
        break
      case 'narration':
        set({ narrQueue: [...state.narrQueue, e.text] })
        break
      case 'sound':
        audio.play(e.id)
        break
      case 'checkpoint':
        set({ checkpoint: snapshotOf(state) })
        break
      case 'dialogue': {
        const entry = pickEntry(e.id)
        if (!entry) break
        set({ dlg: { tree: e.id, node: entry } })
        const n = DIALOGUES[e.id]?.nodes[entry]
        if (n?.choices && n.effects) applyEffects(n.effects)
        break
      }
      case 'gameover':
        set({ phase: 'over', over: { title: e.title, text: e.text }, dlg: null, narrQueue: [], pendingScene: null })
        break
      case 'actend':
        set({ phase: 'actend', dlg: null, narrQueue: [], pendingScene: null })
        save()
        break
      case 'finale':
        set({ phase: 'finale', dlg: null, narrQueue: [], pendingScene: null })
        save()
        break
    }
  }
}

function pickEntry(treeId: string): string | null {
  const t = DIALOGUES[treeId]
  if (!t) return null
  for (const en of t.entries) if (checkCond(en.cond)) return en.node
  return t.entries[0]?.node ?? null
}

// ── navigazione ─────────────────────────────────────────────────────────────
/** cambia scena subito, oppure attende che il giocatore chiuda i testi aperti */
function requestScene(id: string) {
  if (state.narrQueue.length > 0 || state.dlg) {
    set({ pendingScene: id })
  } else {
    goScene(id)
  }
}

function goScene(id: string) {
  const sc = SCENES[id]
  if (!sc) return
  set({ scene: id, sel: null, pendingScene: null })
  audio.setAmbient(sc.ambient)
  for (const h of sc.onEnter ?? []) {
    if (!state.flags[h.once]) {
      set({ flags: { ...state.flags, [h.once]: true } })
      applyEffects(h.effects)
    }
  }
  save()
}

// ── API pubblica ────────────────────────────────────────────────────────────
export const game = {
  newGame() {
    const muted = state.muted
    state = { ...initialSnapshot, phase: 'play', sel: null, dlg: null, narrQueue: [], pendingScene: null, checkpoint: null, over: null, muted }
    emit()
    audio.ensure()
    goScene('piazza')
  },

  continueGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY)
      if (!raw) return game.newGame()
      const data = JSON.parse(raw) as Snapshot & { checkpoint: Snapshot | null }
      state = {
        ...state,
        ...data,
        checkpoint: data.checkpoint ?? null,
        phase: 'play',
        sel: null,
        dlg: null,
        narrQueue: [],
        pendingScene: null,
        over: null,
      }
      emit()
      audio.ensure()
      audio.setAmbient(SCENES[state.scene]?.ambient ?? 'none')
      // chi ha finito un atto prosegue direttamente con il successivo
      if (state.flags['finale2_done'] && !state.flags['act3']) game.startAct3()
      else if (state.flags['finale_done'] && !state.flags['act2']) game.startAct2()
    } catch {
      game.newGame()
    }
  },

  toggleMute() {
    const muted = !state.muted
    try {
      localStorage.setItem('famagosta1570-muted', muted ? '1' : '0')
    } catch { /* noop */ }
    audio.setMuted(muted)
    set({ muted })
  },

  pause() {
    if (state.phase === 'play') set({ phase: 'paused' })
  },
  resume() {
    if (state.phase === 'paused') set({ phase: 'play' })
  },
  toTitle() {
    set({ phase: 'title', dlg: null, narrQueue: [] })
  },

  clickHotspot(h: Hotspot) {
    audio.ensure()
    audio.play('click')
    // 1) oggetto selezionato → prova l'uso
    if (state.sel) {
      const use = h.useOn?.find((u) => u.item === state.sel)
      const selName = state.sel
      if (use) {
        set({ sel: null })
        if (use.text) set({ narrQueue: [...state.narrQueue, use.text] })
        applyEffects(use.effects)
      } else {
        set({ sel: null })
        set({ narrQueue: [...state.narrQueue, `Non ha senso usare questo qui. (${selName} → ${h.label.toLowerCase()})`] })
        audio.play('error')
      }
      return
    }
    // 2) dialogo
    if (h.talk) {
      const tree = DIALOGUES[h.talk]
      const entry = tree && pickEntry(h.talk)
      if (tree && entry) {
        set({ dlg: { tree: h.talk, node: entry } })
        const n = tree.nodes[entry]
        if (n?.choices && n.effects) applyEffects(n.effects)
        audio.play('talk')
        return
      }
    }
    // 3) raccolta
    if (h.take) {
      applyEffects([{ type: 'item', id: h.take }, { type: 'sound', id: 'take' }])
      save()
      return
    }
    // 4) transizione
    if (h.goto) {
      if (checkCond(h.gotoCond)) {
        audio.play('door')
        applyEffects(h.effects)
        requestScene(h.goto)
      } else {
        set({ narrQueue: [...state.narrQueue, h.gotoBlockText ?? 'Non posso andare lì, per ora.'] })
      }
      return
    }
    // 5) esamina (+ eventuali effetti, es. ricordi della guida)
    const already = h.effects?.some((e) => e.type === 'memory' && state.mems.includes(e.id))
    set({ narrQueue: [...state.narrQueue, h.examine] })
    if (!already) {
      applyEffects(h.effects)
      save()
    }
  },

  selectItem(id: string | null) {
    set({ sel: state.sel === id ? null : id })
    audio.play('click')
  },

  advanceNarration() {
    const q = [...state.narrQueue]
    q.shift()
    set({ narrQueue: q })
    audio.play('page')
    flushPending()
  },

  // ── dialoghi ──
  currentNode(): DialogueNode | null {
    if (!state.dlg) return null
    return DIALOGUES[state.dlg.tree]?.nodes[state.dlg.node] ?? null
  },

  advanceDialogue() {
    const node = game.currentNode()
    if (!node || node.choices) return
    if (node.effects) applyEffects(node.effects)
    if (state.phase !== 'play') return
    if (node.end || !node.next) {
      set({ dlg: null })
      save()
      flushPending()
      return
    }
    set({ dlg: { ...state.dlg!, node: node.next } })
    audio.play('page')
  },

  choose(c: Choice) {
    audio.play('click')
    if (c.effects) applyEffects(c.effects)
    if (state.phase !== 'play') return
    if (!c.next) {
      set({ dlg: null })
      save()
      flushPending()
      return
    }
    set({ dlg: { ...state.dlg!, node: c.next } })
    // i nodi con scelte applicano i propri effetti all'ingresso
    const entered = DIALOGUES[state.dlg!.tree]?.nodes[c.next]
    if (entered?.choices && entered.effects) applyEffects(entered.effects)
  },

  visibleChoices(): Choice[] {
    const node = game.currentNode()
    if (!node?.choices) return []
    return node.choices.filter((c) => checkCond(c.cond) && !(c.hideOnFlag && state.flags[c.hideOnFlag]))
  },

  learnWord(id: string) {
    if (!state.words.includes(id)) {
      set({ words: [...state.words, id] })
      audio.play('word')
      save()
    }
  },

  restoreCheckpoint() {
    const cp = state.checkpoint
    if (cp) {
      state = { ...state, ...cp, phase: 'play', sel: null, dlg: null, narrQueue: [], pendingScene: null, over: null }
      emit()
      audio.setAmbient(SCENES[state.scene]?.ambient ?? 'none')
    } else {
      game.newGame()
      return
    }
  },

  closeActEnd() {
    set({ phase: 'title' })
  },

  /** passa dall'Atto I all'Atto II */
  startAct2() {
    if (!state.flags['finale_done'] || state.flags['act2']) return
    set({ phase: 'play' })
    applyEffects([
      { type: 'flag', key: 'act2' },
      { type: 'scene', id: 'courtyard' },
      { type: 'checkpoint' },
      {
        type: 'narration',
        text: '2 giugno 1570. Il mattino dopo. Ho dormito tra i sacchi del magazzino, e ho sognato il mare pieno di vele. Ma quando Querini mi chiama sotto il portico, ha una lettera in mano e un lavoro per me: la città, finalmente, è aperta.',
      },
    ])
    save()
  },

  /** passa dall'Atto II all'Atto III */
  startAct3() {
    if (!state.flags['finale2_done'] || state.flags['act3']) return
    set({ phase: 'play' })
    applyEffects([
      { type: 'flag', key: 'act3' },
      { type: 'scene', id: 'courtyard' },
      { type: 'checkpoint' },
      {
        type: 'narration',
        text: '15 settembre 1570. Due mesi e mezzo dopo quella notte sulle mura. Un messaggero è arrivato all\'alba, col cavallo spossato e la faccia grigia: Nicosia è caduta sei giorni fa. La città è stata data alle fiamme, la guarnigione massacrata. E adesso, a est, resta soltanto Famagosta.',
      },
    ])
    save()
  },
}

/** esegue il cambio scena rimandato quando non ci sono più testi aperti */
function flushPending() {
  if (state.pendingScene && state.narrQueue.length === 0 && !state.dlg && state.phase === 'play') {
    goScene(state.pendingScene)
  }
}

// ── utilità per la UI ───────────────────────────────────────────────────────
export function visibleHotspots(): Hotspot[] {
  const sc = SCENES[state.scene]
  if (!sc) return []
  return sc.hotspots.filter((h) => checkCond(h.cond))
}

export { SCENES, DIALOGUES }
