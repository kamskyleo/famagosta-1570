# Famagosta 1570 — Atto I: Lo Smarrimento

Un'avventura punta e clicca ambientata a Cipro, tra il 2026 e il 1570.

**La storia.** Cipro, oggi. Durante una gita a Famagosta ti perdi dal gruppo,
sbatti la testa in una porta troppo bassa della cittadella... e ti risvegli nel
giugno del 1570. I soldati parlano veneto, sul pennone sventola il leone di San
Marco, e tu sei l'unico a sapere che tra poche settimane la flotta ottomana
sbarcherà a Cipro.

## Come si gioca

- **Clicca** su persone e oggetti per interagire. Il pulsante ✨ mostra tutti i punti di interesse.
- **Inventario**: seleziona un oggetto, poi clicca sulla scena per usarlo.
- **Le parole venete sottolineate** sono nuove: cliccale per annotarle nel glossario 📖.
- **I ricordi della guida** 🕯️ sono indizi preziosi: alcune risposte esistono solo se hai ascoltato il tour nel 2026.
- **Il sospetto** 👁️: risposte sbagliate insospettiscono la guarnigione. A 100, le segrete.
- **Esc** per il menu. La partita si salva da sola nel browser.

## Sviluppo

```bash
npm install
npm run dev      # sviluppo
npm run build    # build di produzione in dist/
npm run preview  # prova la build
```

## Struttura

```
src/game/
  types.ts            tipi del motore (scene, dialoghi, effetti, hotspot)
  store.ts            stato di gioco, effetti, salvataggio localStorage
  audio.ts            audio sintetizzato con Web Audio (effetti + ambient)
  content/
    scenes.ts         le 6 scene con hotspot e transizioni
    dialogues.ts      tutti gli alberi di dialogo (italiano + veneto)
    items.ts          inventario
    glossary.ts       glossario veneto, ricordi, personaggi
  ui/
    GameRoot.tsx      interfaccia completa (scene, dialoghi, pannelli, schermate)
    VenText.tsx       rendering dei testi con parole venete cliccabili
public/
  scenes/*.jpg        illustrazioni delle scene (generate con AI)
  portraits/*.jpg     ritratti dei personaggi (generati con AI)
```

## Atti

- **Atto I — Lo Smarrimento** ✅ (questo capitolo)
- Atto II — La città prima della tempesta (in arrivo)
- Atto III — L'assedio (in arrivo)

Vedi `CREDITS.md` per i crediti.
