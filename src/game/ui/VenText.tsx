import { WORDS } from '../content/glossary'
import { game, useGame } from '../store'

// Rende un testo con le parole venete [[così]] cliccabili: cliccarle le
// aggiunge al glossario. Le parole imparate mostrano il significato al passaggio.
export default function VenText({ text }: { text: string }) {
  const s = useGame()
  const parts = text.split(/\[\[([^\]]+)\]\]/g)
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) return <span key={i}>{p}</span>
        const def = WORDS.find((w) => w.word === p || w.word === p + '!' || w.id === p.toLowerCase())
        if (!def) return <span key={i}>{p}</span>
        const learned = s.words.includes(def.id)
        return (
          <button
            key={i}
            className={`ven-word ${learned ? 'known' : 'unknown'}`}
            title={learned ? `${def.word} = ${def.meaning}` : 'Parola nuova: cliccala per annotarla nel glossario'}
            onClick={(e) => {
              e.stopPropagation()
              game.learnWord(def.id)
            }}
          >
            {p}
          </button>
        )
      })}
    </>
  )
}
