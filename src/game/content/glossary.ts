import type { WordDef, MemoryDef, CharacterDef } from '../types'

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

// ── Glossario: il veneto del 1570 e il greco di Cipro ───────────────────────
export const WORDS: WordDef[] = [
  // — veneto —
  { id: 'xe', lang: 'veneto', word: 'xe', meaning: 'è', note: 'Il verbo essere. La parola più veneta che esista: la sentirai ovunque.' },
  { id: 'foresto', lang: 'veneto', word: 'foresto', meaning: 'straniero, forestiero', note: 'Così ti chiamano tutti. Tu, per loro, sei "el foresto".' },
  { id: 'strassi', lang: 'veneto', word: 'strassi', meaning: 'stracci, vestiti vecchi', note: 'I tuoi vestiti moderni attirano troppa attenzione: meglio coprirli.' },
  { id: 'magazen', lang: 'veneto', word: 'magazen', meaning: 'magazzino', note: 'Dove hanno chiuso la tua roba. Ogni fortezza ne ha uno.' },
  { id: 'ancuo', lang: 'veneto', word: 'ancuo', meaning: 'oggi', note: '"Ancuo" e "doman": oggi e domani.' },
  { id: 'desso', lang: 'veneto', word: 'desso', meaning: 'adesso, ora', note: 'Quando un soldato dice "desso", non è il momento di discutere.' },
  { id: 'ghe', lang: 'veneto', word: 'ghe', meaning: 'ci / vi / gli', note: 'Particella tuttofare: "ghe vado" = ci vado, "daghe" = dagli.' },
  { id: 'paron', lang: 'veneto', word: 'paron', meaning: 'padrone, signore', note: 'Chi comanda. A Venezia, il paron era quasi sempre un altro.' },
  { id: 'sior', lang: 'veneto', word: 'sior', meaning: 'signore', note: 'Titolo di rispetto: "sior sì", "sior no".' },
  { id: 'galera', lang: 'veneto', word: 'galera', meaning: 'nave da guerra a remi', note: 'La spina dorsale della flotta veneziana. Veloce, temuta, affollata.' },
  { id: 'scudi', lang: 'veneto', word: 'scudi', meaning: 'monete d\'argento', note: 'La paga di un soldato. Pochi, e sempre in ritardo.' },
  { id: 'putelo', lang: 'veneto', word: 'putelo', meaning: 'ragazzo, giovanotto', note: 'Affettuoso o sprezzante, dipende dal tono.' },
  { id: 'braghesse', lang: 'veneto', word: 'braghesse', meaning: 'pantaloni', note: 'I tuoi jeans qui non esistono: ma i calzoni sì.' },
  { id: 'ostrega', lang: 'veneto', word: 'ostrega!', meaning: 'diamine! (esclamazione)', note: 'Imprecazione gentile. Si può dire anche davanti al castellano.' },
  { id: 'saver', lang: 'veneto', word: 'saver', meaning: 'sapere', note: '"Saver letereghe": saper leggere. Merce rara tra i soldati.' },
  { id: 'castelan', lang: 'veneto', word: 'castelan', meaning: 'castellano, comandante della fortezza', note: 'L\'autorità massima dentro queste mura.' },
  // — greco (in grafia latina, come lo sente Leonardo) —
  { id: 'xenos', lang: 'greco', word: 'xenos', meaning: 'straniero', note: 'Il "foresto" greco. Eleni ti chiama così: mezzo scherzo, mezzo titolo.' },
  { id: 'kalimera', lang: 'greco', word: 'kalimera', meaning: 'buongiorno', note: 'La prima parola che ti ha insegnato Eleni. Detta sorridendo, apre ogni porta.' },
  { id: 'efcharisto', lang: 'greco', word: 'efcharisto', meaning: 'grazie', note: 'Da dire spesso. Ai greci di Cipro nessuno la dice mai in greco.' },
  { id: 'nai', lang: 'greco', word: 'nai', meaning: 'sì', note: 'Attenzione: suona come un "no" italiano. La trappola classica.' },
  { id: 'ohi', lang: 'greco', word: 'ohi', meaning: 'no', note: 'Secco e gentile insieme. Kyriakos lo usa moltissimo.' },
  { id: 'thalassa', lang: 'greco', word: 'thalassa', meaning: 'mare', note: 'Per i pescatori è "lei": il mare che dà e il mare che prende.' },
  { id: 'psari', lang: 'greco', word: 'psari', meaning: 'pesce', note: 'Il mestiere di Eleni e Kyriakos. Il banco più profumato del mercato.' },
  { id: 'filos', lang: 'greco', word: 'filos', meaning: 'amico', note: 'Parola grande. Un greco non la regala: la concede.' },
  { id: 'avrio', lang: 'greco', word: 'avrio', meaning: 'domani', note: '"Avrio" è la parola più importante di questa storia: tutto dipende dal domani.' },
  { id: 'agapi', lang: 'greco', word: 'agapi', meaning: 'amore', note: 'Non ancora detta ad alta voce. Ma c\'è.' },
  { id: 'papas', lang: 'greco', word: 'papas', meaning: 'prete ortodosso', note: 'La guida vera del quartiere greco, più di qualsiasi funzionario veneziano.' },
  { id: 'proedros', lang: 'greco', word: 'proedros', meaning: 'capo del villaggio', note: 'L\'anziano che decide. Se convinci lui, convinci tutti.' },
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
  {
    id: 'luna_nuova',
    title: 'Tre fuste, luna nuova',
    text: 'La lettera greca intercettata da Querini: "tre fuste alla fonda, luna nuova". Non era contrabbando: era una ricognizione ottomana del punto di sbarco.',
    hint: '"Luna nuova" è una data precisa. Chi ha un almanacco può calcolarla: fra\' Calepio, per esempio.',
  },
  {
    id: 'salines',
    title: 'Le Saline di Larnaca',
    text: 'Sentito alla taverna del Barilotto: "To karavi tha erthi stis Salines, nychta choris feggari" — la nave verrà alle Saline, notte senza luna.',
    hint: 'Luogo e data confermati da due fonti indipendenti. Ora anche Bragadin deve ascoltarti.',
  },
]

export const CHARACTERS: Record<string, CharacterDef> = {
  guida: { id: 'guida', name: 'Valeria, la guida', portrait: img('portraits/guida.jpg') },
  zorzi: { id: 'zorzi', name: 'Sier Zorzi, sergente', portrait: img('portraits/zorzi.jpg') },
  piero: { id: 'piero', name: 'Piero, soldato', portrait: img('portraits/piero.jpg') },
  querini: { id: 'querini', name: 'Sier Querini, castellano', portrait: img('portraits/querini.jpg') },
  eleni: { id: 'eleni', name: 'Eleni', portrait: img('portraits/eleni.jpg') },
  kyriakos: { id: 'kyriakos', name: 'Kyriakos, pescatore', portrait: img('portraits/kyriakos.jpg') },
  calepio: { id: 'calepio', name: "Fra' Angelo Calepio", portrait: img('portraits/calepio.jpg') },
  bragadin: { id: 'bragadin', name: 'Marcantonio Bragadin', portrait: img('portraits/bragadin.jpg') },
  eleni_moderna: { id: 'eleni_moderna', name: 'Eleni', portrait: img('portraits/eleni_moderna.jpg') },
}
