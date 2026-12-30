import type { WordDef, MemoryDef, CharacterDef } from '../types'

// ── Glossario del veneto del 1570 ────────────────────────────────────────────
export const WORDS: WordDef[] = [
  { id: 'xe', word: 'xe', meaning: 'è', note: 'Il verbo essere. La parola più veneta che esista: la sentirai ovunque.' },
  { id: 'foresto', word: 'foresto', meaning: 'straniero, forestiero', note: 'Così ti chiamano tutti. Tu, per loro, sei "el foresto".' },
  { id: 'strassi', word: 'strassi', meaning: 'stracci, vestiti vecchi', note: 'I tuoi vestiti moderni attirano troppa attenzione: meglio coprirli.' },
  { id: 'magazen', word: 'magazen', meaning: 'magazzino', note: 'Dove hanno chiuso la tua roba. Ogni fortezza ne ha uno.' },
  { id: 'ancuo', word: 'ancuo', meaning: 'oggi', note: '"Ancuo" e "doman": oggi e domani.' },
  { id: 'desso', word: 'desso', meaning: 'adesso, ora', note: 'Quando un soldato dice "desso", non è il momento di discutere.' },
  { id: 'ghe', word: 'ghe', meaning: 'ci / vi / gli', note: 'Particella tuttofare: "ghe vado" = ci vado, "daghe" = dagli.' },
  { id: 'paron', word: 'paron', meaning: 'padrone, signore', note: 'Chi comanda. A Venezia, il paron era quasi sempre un altro.' },
  { id: 'sior', word: 'sior', meaning: 'signore', note: 'Titolo di rispetto: "sior sì", "sior no".' },
  { id: 'galera', word: 'galera', meaning: 'nave da guerra a remi', note: 'La spina dorsale della flotta veneziana. Veloce, temuta, affollata.' },
  { id: 'scudi', word: 'scudi', meaning: 'monete d\'argento', note: 'La paga di un soldato. Pochi, e sempre in ritardo.' },
  { id: 'putelo', word: 'putelo', meaning: 'ragazzo, giovanotto', note: 'Affettuoso o sprezzante, dipende dal tono.' },
  { id: 'braghesse', word: 'braghesse', meaning: 'pantaloni', note: 'I tuoi jeans qui non esistono: ma i calzoni sì.' },
  { id: 'ostrega', word: 'ostrega!', meaning: 'diamine! (esclamazione)', note: 'Imprecazione gentile. Si può dire anche davanti al castellano.' },
  { id: 'saver', word: 'saver', meaning: 'sapere', note: '"Saver letereghe": saper leggere. Merce rara tra i soldati.' },
  { id: 'castelan', word: 'castelan', meaning: 'castellano, comandante della fortezza', note: 'L\'autorità massima dentro queste mura.' },
]

export const MEMORIES: MemoryDef[] = [
  {
    id: 'mura',
    title: 'Le mura inviolate',
    text: 'La guida: "Le mura veneziane di Famagosta non caddero mai in battaglia. La città resisté undici mesi e si arrese solo per fame."',
    hint: 'Nessun assalto poté mai espugnare queste mura. Se qualcuno dubita della loro forza, puoi confermarla.',
  },
  {
    id: 'bragadin',
    title: 'La fine di Bragadin',
    text: 'La guida: "Dopo la resa, Mustafa Pascià ruppe i patti. Il 17 agosto 1571 Marcantonio Bragadin fu scorticato vivo; la sua pelle impagliata fu mandata a Costantinopoli."',
    hint: 'Nel 1570 Bragadin è ancora vivo. Il suo destino è scritto nella tua memoria, non ancora nella storia.',
  },
  {
    id: 'otello',
    title: 'Il Moro di Cipro',
    text: 'La guida: "La torre è detta di Otello: la tradizione lega Shakespeare a Cristoforo Moro, luogotenente veneto di Cipro."',
    hint: 'La gelosia di un capitano veneziano divenne tragedia. Le storie di questo castello viaggiano lontano.',
  },
  {
    id: 'pianta',
    title: 'La pianta del castello',
    text: 'Dal cartello e dall\'opuscolo: casematte a est, cortile centrale col pozzo, camminamento sulle mura a ovest, verso il porto.',
    hint: 'Conosci già la strada: magazzino, cortile, camminamento. Difficile perdersi, se si conosce la pianta.',
  },
  {
    id: 'porte',
    title: 'Attenti alla testa',
    text: 'La guida, ridendo: "Attenti alle porte basse! I veneziani erano più bassi di noi."',
    hint: 'Le porte basse ti hanno mandato qui. Forse una porta bassa può riportarti indietro.',
  },
]

export const CHARACTERS: Record<string, CharacterDef> = {
  guida: { id: 'guida', name: 'Valeria, la guida', portrait: '/portraits/guida.jpg' },
  zorzi: { id: 'zorzi', name: 'Sier Zorzi, sergente', portrait: '/portraits/zorzi.jpg' },
  piero: { id: 'piero', name: 'Piero, soldato', portrait: '/portraits/piero.jpg' },
  querini: { id: 'querini', name: 'Sier Querini, castellano', portrait: '/portraits/querini.jpg' },
}
