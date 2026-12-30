// ── Famagosta 1570 — tipi del motore punta & clicca ──────────────────────────

export type Phase = 'title' | 'play' | 'paused' | 'over' | 'actend' | 'finale'

export type CursorKind = 'eye' | 'hand' | 'talk' | 'door'

/** Condizione opzionale: tutte le chiavi presenti devono essere vere */
export interface Cond {
  flag?: string
  notFlag?: string
  item?: string
  notItem?: string
  memory?: string
}

export type Effect =
  | { type: 'flag'; key: string }
  | { type: 'unflag'; key: string }
  | { type: 'item'; id: string }
  | { type: 'unitem'; id: string }
  | { type: 'word'; id: string }
  | { type: 'memory'; id: string }
  | { type: 'suspicion'; delta: number }
  | { type: 'scene'; id: string }
  | { type: 'narration'; text: string }
  | { type: 'sound'; id: string }
  | { type: 'checkpoint' }
  | { type: 'dialogue'; id: string }
  | { type: 'gameover'; title: string; text: string }
  | { type: 'actend' }
  | { type: 'finale' }

export interface Choice {
  text: string
  next?: string
  effects?: Effect[]
  cond?: Cond
  /** se true, la scelta sparisce dopo essere stata usata (richiede un effetto flag) */
  hideOnFlag?: string
}

export interface DialogueNode {
  speaker?: string // id personaggio, oppure assente = voce narrante
  text: string
  next?: string
  choices?: Choice[]
  effects?: Effect[]
  end?: boolean
}

export interface DialogueTree {
  id: string
  /** primo nodo la cui condizione (se presente) è vera */
  entries: { node: string; cond?: Cond }[]
  nodes: Record<string, DialogueNode>
}

export interface Hotspot {
  id: string
  label: string
  cursor: CursorKind
  /** rettangolo in percentuale della scena 16:9: [x, y, w, h] */
  rect: [number, number, number, number]
  /** azione principale */
  talk?: string // id albero di dialogo
  goto?: string // id scena (se cond permette)
  take?: string // id oggetto da raccogliere
  effects?: Effect[]
  /** testo mostrato quando si esamina / azione di default non disponibile */
  examine: string
  /** uso di oggetti dell'inventario su questo hotspot: itemId → effetti + testo */
  useOn?: { item: string; text?: string; effects: Effect[] }[]
  /** condizioni di visibilità/attivazione */
  cond?: Cond
  gotoCond?: Cond
  gotoBlockText?: string
}

export interface Scene {
  id: string
  title: string
  image: string
  ambient: 'sea' | 'room' | 'wind' | 'none'
  hotspots: Hotspot[]
  /** effetti una tantum all'ingresso (guidati da flag interni) */
  onEnter?: { once: string; effects: Effect[] }[]
}

export interface ItemDef {
  id: string
  name: string
  icon: string // emoji
  desc: string
  /** true se non si può selezionare per l'uso */
  passive?: boolean
}

export interface WordDef {
  id: string
  lang: 'veneto' | 'greco'
  word: string
  meaning: string
  note: string
}

export interface MemoryDef {
  id: string
  title: string
  text: string
  hint: string
}

export interface CharacterDef {
  id: string
  name: string
  portrait: string
}
