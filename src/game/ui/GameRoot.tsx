import { useEffect, useState } from 'react'
import { game, useGame, visibleHotspots } from '../store'
import { audio } from '../audio'
import { SCENES } from '../content/scenes'
import { ITEMS } from '../content/items'
import { WORDS, MEMORIES, CHARACTERS } from '../content/glossary'
import type { Hotspot } from '../types'
import VenText from './VenText'

const CURSOR_ICON: Record<string, string> = { eye: '👁', hand: '✋', talk: '💬', door: '🚪' }

export default function GameRoot() {
  const s = useGame()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (s.phase === 'play') game.pause()
        else if (s.phase === 'paused') game.resume()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [s.phase])

  if (s.phase === 'title') return <TitleScreen />
  return (
    <div className="game-shell">
      <TopBar />
      <SceneView />
      <DialogueLayer />
      <InventoryBar />
      {s.phase === 'paused' && <PauseOverlay />}
      {s.phase === 'over' && <GameOverOverlay />}
      {s.phase === 'actend' && <ActEndOverlay />}
      {s.phase === 'finale' && <FinaleOverlay />}
    </div>
  )
}

// ── barra superiore ──────────────────────────────────────────────────────────
function TopBar() {
  const s = useGame()
  const scene = SCENES[s.scene]
  const [panel, setPanel] = useState<'none' | 'gloss' | 'mem'>('none')
  const unlearned = WORDS.length - s.words.length
  return (
    <>
      <div className="topbar">
        <span className="scene-title">{scene?.title}</span>
        {s.susp > 0 && (
          <span className="suspicion" title={`Sospetto della guarnigione: ${s.susp}%`}>
            👁 <span className="susp-bar"><span style={{ width: `${s.susp}%` }} /></span>
          </span>
        )}
        <div className="topbar-btns">
          <button onClick={() => setPanel(panel === 'gloss' ? 'none' : 'gloss')} title="Glossario veneto">
            📖 <em>{s.words.length}</em>
          </button>
          <button onClick={() => setPanel(panel === 'mem' ? 'none' : 'mem')} title="Ricordi della visita">
            🕯️ <em>{s.mems.length}</em>
          </button>
          <button onClick={() => game.toggleMute()} title={s.muted ? 'Riattiva audio' : 'Silenzia'}>
            {s.muted ? '🔇' : '🔊'}
          </button>
          <button onClick={() => game.pause()} title="Menu (Esc)">☰</button>
        </div>
      </div>
      {panel === 'gloss' && <GlossPanel close={() => setPanel('none')} />}
      {panel === 'mem' && <MemPanel close={() => setPanel('none')} />}
      {unlearned === WORDS.length && null}
    </>
  )
}

function GlossPanel({ close }: { close: () => void }) {
  const s = useGame()
  const langs: { id: 'veneto' | 'greco'; title: string }[] = [
    { id: 'veneto', title: 'Veneto (la lingua del castello)' },
    { id: 'greco', title: 'Greco (la lingua del porto)' },
  ]
  return (
    <div className="panel" onClick={close}>
      <div className="panel-card" onClick={(e) => e.stopPropagation()}>
        <h2>📖 Glossario</h2>
        <p className="panel-sub">Le parole che senti si annotano qui. Clicca le parole sottolineate nei dialoghi per impararle.</p>
        {langs.map((L) => {
          const ws = WORDS.filter((w) => w.lang === L.id)
          const knownCount = ws.filter((w) => s.words.includes(w.id)).length
          if (L.id === 'greco' && knownCount === 0 && !s.flags['act2']) return null
          return (
            <div key={L.id}>
              <h3 className="gloss-lang">{L.title} · {knownCount}/{ws.length}</h3>
              <div className="gloss-grid">
                {ws.map((w) => {
                  const known = s.words.includes(w.id)
                  return (
                    <div key={w.id} className={`gloss-entry ${known ? '' : 'locked'}`}>
                      {known ? (
                        <>
                          <strong>{w.word}</strong> <span className="gloss-meaning">= {w.meaning}</span>
                          <p>{w.note}</p>
                        </>
                      ) : (
                        <strong>· · ·</strong>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
        <button className="btn" onClick={close}>Chiudi</button>
      </div>
    </div>
  )
}

function MemPanel({ close }: { close: () => void }) {
  const s = useGame()
  return (
    <div className="panel" onClick={close}>
      <div className="panel-card" onClick={(e) => e.stopPropagation()}>
        <h2>🕯️ Ricordi della visita</h2>
        <p className="panel-sub">Quello che la guida ha raccontato nel 2026. Qui, nel 1570, sono segreti che valgono oro.</p>
        {s.mems.length === 0 && <p className="panel-empty">Nessun ricordo ancora. Forse avresti dovuto ascoltare la guida…</p>}
        {MEMORIES.filter((m) => s.mems.includes(m.id)).map((m) => (
          <div key={m.id} className="mem-entry">
            <strong>{m.title}</strong>
            <p>{m.text}</p>
            <p className="mem-hint">💡 {m.hint}</p>
          </div>
        ))}
        <button className="btn" onClick={close}>Chiudi</button>
      </div>
    </div>
  )
}

// ── scena con hotspot ────────────────────────────────────────────────────────
function SceneView() {
  const s = useGame()
  const scene = SCENES[s.scene]
  const [hover, setHover] = useState<Hotspot | null>(null)
  // su schermi touch i punti di interesse sono già evidenziati
  const [showAll, setShowAll] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  )
  useEffect(() => { setHover(null) }, [s.scene])
  if (!scene) return null
  const hs = visibleHotspots()
  const busy = s.narrQueue.length > 0 || !!s.dlg
  return (
    <div className="scene-wrap">
      <div className="scene-box">
        <img src={scene.image} alt={scene.title} draggable={false} />
        {busy && (
          <div
            className="scene-blocker"
            onClick={() => { if (s.narrQueue.length > 0) game.advanceNarration() }}
          />
        )}
        {hs.map((h) => (
          <button
            key={h.id}
            disabled={busy}
            className={`hotspot ${hover?.id === h.id || showAll ? 'lit' : ''}`}
            style={{ left: `${h.rect[0]}%`, top: `${h.rect[1]}%`, width: `${h.rect[2]}%`, height: `${h.rect[3]}%` }}
            onMouseEnter={() => { setHover(h); audio.play('hover') }}
            onMouseLeave={() => setHover(null)}
            onClick={() => game.clickHotspot(h)}
            aria-label={h.label}
          />
        ))}
        {(hover || (s.sel && showAll)) && (
          <div className="hotspot-label">
            {s.sel ? `${ITEMS[s.sel]?.icon} ${ITEMS[s.sel]?.name} → ${hover?.label ?? '…'}` : `${CURSOR_ICON[hover?.cursor ?? 'eye']} ${hover?.label}`}
          </div>
        )}
        <button className="reveal-btn" onClick={() => setShowAll(!showAll)} title="Mostra i punti di interesse">
          {showAll ? '✨ Nascondi' : '✨ Mostra punti'}
        </button>
      </div>
    </div>
  )
}

// ── dialoghi e narrazione ────────────────────────────────────────────────────
function DialogueLayer() {
  const s = useGame()
  const node = game.currentNode()
  const choices = game.visibleChoices()
  // prima la narrazione, poi il dialogo
  if (s.dlg && node && s.narrQueue.length === 0) {
    const ch = node.speaker ? CHARACTERS[node.speaker] : null
    return (
      <div className="dlg-bar" onClick={() => { if (!node.choices) game.advanceDialogue() }}>
        {ch && <img className="portrait" src={ch.portrait} alt={ch.name} />}
        <div className="dlg-body">
          {ch && <div className="speaker">{ch.name}</div>}
          <p className="dlg-text"><VenText text={node.text} /></p>
          {node.choices ? (
            <div className="choices">
              {choices.map((c, i) => (
                <button key={i} className="choice" onClick={(e) => { e.stopPropagation(); game.choose(c) }}>
                  <VenText text={c.text} />
                </button>
              ))}
              {choices.length === 0 && (
                <div className="choices">
                  <em className="no-choice">Non hai ancora le prove o le parole giuste per convincerlo…</em>
                  <button className="choice" onClick={(e) => { e.stopPropagation(); game.choose({ text: '' }) }}>
                    Meglio tornare più tardi.
                  </button>
                </div>
              )}
            </div>
          ) : (
            <span className="continua">continua ▸</span>
          )}
        </div>
      </div>
    )
  }
  if (s.narrQueue.length > 0) {
    return (
      <div className="dlg-bar narration" onClick={() => game.advanceNarration()}>
        <div className="dlg-body">
          <p className="dlg-text"><VenText text={s.narrQueue[0]} /></p>
          <span className="continua">continua ▸</span>
        </div>
      </div>
    )
  }
  return null
}

// ── inventario ───────────────────────────────────────────────────────────────
function InventoryBar() {
  const s = useGame()
  const [inspect, setInspect] = useState<string | null>(null)
  return (
    <div className="inv-bar">
      {s.inv.length === 0 && <span className="inv-empty">le tasche sono vuote</span>}
      {s.inv.map((id) => {
        const it = ITEMS[id]
        if (!it) return null
        return (
          <button
            key={id}
            className={`inv-slot ${s.sel === id ? 'selected' : ''}`}
            title={`${it.name} — ${it.desc}`}
            onClick={() => { setInspect(inspect === id ? null : id); if (!it.passive) game.selectItem(id) }}
          >
            <span className="inv-icon">{it.icon}</span>
          </button>
        )
      })}
      {inspect && ITEMS[inspect] && (
        <div className="inv-desc">
          <strong>{ITEMS[inspect].icon} {ITEMS[inspect].name}</strong> — {ITEMS[inspect].desc}
          {!ITEMS[inspect].passive && <em> (clicca e poi clicca sulla scena per usarlo)</em>}
        </div>
      )}
    </div>
  )
}

// ── schermate ────────────────────────────────────────────────────────────────
function TitleScreen() {
  const [help, setHelp] = useState(false)
  return (
    <div className="title-screen">
      <div className="title-card">
        <div className="title-kicker">Un&apos;avventura punta e clicca</div>
        <h1>FAMAGOSTA<span>1570</span></h1>
        <div className="title-sub">Atto I — Lo Smarrimento</div>
        <p className="title-blurb">
          Cipro, oggi. Una gita, un gruppo perso di vista, una porta troppo bassa.
          Al risveglio, i soldati parlano veneto e sul pennone sventola il leone di San Marco.
          L&apos;assedio ottomano non è ancora cominciato. Ma tu sai che arriverà.
        </p>
        <div className="title-btns">
          <button className="btn primary" onClick={() => game.newGame()}>Nuova partita</button>
          <button className="btn" disabled={!hasSaveNow()} onClick={() => game.continueGame()}>Continua</button>
          <button className="btn" onClick={() => setHelp(!help)}>Come si gioca</button>
        </div>
        {help && (
          <div className="help">
            <p>🖱️ <strong>Clicca</strong> su persone e oggetti per interagire. Il pulsante ✨ mostra tutti i punti di interesse.</p>
            <p>🎒 <strong>Inventario</strong>: seleziona un oggetto, poi clicca sulla scena per usarlo.</p>
            <p>📖 <strong>Le parole venete sottolineate</strong> sono nuove: cliccale per annotarle nel glossario.</p>
            <p>🕯️ <strong>I ricordi della guida</strong> sono indizi preziosi: alcune risposte esistono solo se li hai ascoltati.</p>
            <p>👁️ <strong>Il sospetto</strong>: risposte sbagliate insospettiscono la guarnigione. A 100, le segrete.</p>
            <p>⌨️ <strong>Esc</strong> per il menu. La partita si salva da sola.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// hasSave è nel modulo store; import locale per leggibilità
import { hasSave as hasSaveNow } from '../store'

function PauseOverlay() {
  return (
    <div className="overlay">
      <div className="overlay-card">
        <h2>Pausa</h2>
        <button className="btn primary" onClick={() => game.resume()}>Riprendi</button>
        <button className="btn" onClick={() => game.toggleMute()}>Audio on/off</button>
        <button className="btn" onClick={() => { if (confirm('Ricominciare l\'atto dall\'inizio?')) game.newGame() }}>Ricomincia l&apos;atto</button>
        <button className="btn" onClick={() => game.toTitle()}>Torna al titolo</button>
      </div>
    </div>
  )
}

function GameOverOverlay() {
  const s = useGame()
  return (
    <div className="overlay dark">
      <div className="overlay-card">
        <h2 className="over-title">{s.over?.title}</h2>
        <p>{s.over?.text}</p>
        <button className="btn primary" onClick={() => game.restoreCheckpoint()}>Riprendi dal checkpoint</button>
        <button className="btn" onClick={() => game.newGame()}>Ricomincia l&apos;atto</button>
      </div>
    </div>
  )
}

function ActEndOverlay() {
  const s = useGame()
  const isAct2 = !!s.flags['finale2_done']
  return (
    <div className="overlay gold">
      <div className="overlay-card">
        <div className="title-kicker">{isAct2 ? "Fine dell'Atto II" : "Fine dell'Atto I"}</div>
        <h2>{isAct2 ? 'La città prima della tempesta' : 'Lo Smarrimento'}</h2>
        <p>
          {isAct2
            ? 'Trecentocinquanta vele sono alla fonda delle Saline. Nicosia ha settanta giorni, Famagosta undici mesi. Ma stanotte sai anche un\'altra cosa: hai qualcuno da proteggere, e non vuoi più tornare a casa.'
            : 'Il primo giugno 1570 sta finendo. La flotta ottomana è in mare, Bragadin è ancora vivo, e tu sei l\'unico uomo di Famagosta a sapere cosa accadrà.'}
        </p>
        <div className="stats">
          <div><strong>{s.words.length}</strong><span>parole imparate</span></div>
          <div><strong>{s.mems.length}</strong><span>ricordi e prove</span></div>
          <div><strong>{s.susp}%</strong><span>sospetto finale</span></div>
        </div>
        {!isAct2 && (
          <>
            <p className="next-act">Atto II — <strong>La città prima della tempesta</strong> · pronto</p>
            <button className="btn primary" onClick={() => game.startAct2()}>Continua — Atto II</button>
          </>
        )}
        {isAct2 && (
          <>
            <p className="next-act">Atto III — <strong>L&apos;assedio</strong> · pronto</p>
            <button className="btn primary" onClick={() => game.startAct3()}>Continua — Atto III</button>
          </>
        )}
        <button className="btn" onClick={() => game.closeActEnd()}>Torna al titolo</button>
      </div>
    </div>
  )
}

function FinaleOverlay() {
  const s = useGame()
  return (
    <div className="overlay gold">
      <div className="overlay-card">
        <div className="title-kicker">Fine</div>
        <h2>Famagosta 1570</h2>
        <p>
          Il mare restituisce tutto, prima o poi. I corpi, i relitti, la verità.
          E ogni tanto — una volta ogni quattrocentocinquantasei anni — restituisce anche le persone.
        </p>
        <div className="stats">
          <div><strong>{s.words.length}</strong><span>parole imparate</span></div>
          <div><strong>{s.mems.length}</strong><span>ricordi e prove</span></div>
          <div><strong>{s.susp}%</strong><span>sospetto finale</span></div>
        </div>
        <p className="next-act">Grazie per aver giocato. ΤΩΙ ΧΡΟΝΩΙ ΠΑΝΤΑ ΝΙΚΑ — al tempo, ogni cosa si rivela.</p>
        <button className="btn primary" onClick={() => game.closeActEnd()}>Torna al titolo</button>
      </div>
    </div>
  )
}
