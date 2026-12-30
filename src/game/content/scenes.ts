import type { Scene, Effect } from '../types'

const STREGONERIA: Effect[] = [
  { type: 'sound', id: 'sting' },
  {
    type: 'gameover', title: 'Stregoneria!',
    text: 'Lo schermo acceso brilla nel buio del Cinquecento. Grida, mani che ti afferrano, la parola "stregone" che rimbalza tra le pietre. Alcune cose del futuro devono restare nascoste.',
  },
]

export const SCENES: Record<string, Scene> = {

  // ═══ 2026: la piazza davanti alla cittadella ═══
  piazza: {
    id: 'piazza', title: 'Famagosta, oggi — la cittadella', image: '/scenes/piazza_modern.jpg', ambient: 'sea',
    onEnter: [
      { once: 'intro_piazza', effects: [{ type: 'narration', text: 'Cipro, giugno. L\'ultimo giorno della gita. Il gruppo si ferma davanti alla cittadella di Famagosta e la guida alza il suo ombrellino. Io resto un passo indietro: le mura dorate contro il cielo mi ipnotizzano ogni volta.' }] },
    ],
    hotspots: [
      // i grandi sfondi prima, i punti piccoli dopo (restano cliccabili sopra)
      {
        id: 'mura', label: 'Ammira le mura', cursor: 'eye', rect: [54, 5, 27, 50],
        examine: 'Arenaria dorata, alta due volte un palazzo moderno. La guida diceva che nessun esercito le ha mai espugnate.',
        effects: [{ type: 'memory', id: 'mura' }, { type: 'sound', id: 'memory' }],
      },
      {
        id: 'mare', label: 'Il mare', cursor: 'eye', rect: [84, 50, 16, 28],
        examine: 'Il porto di Famagosta. Quattrocentocinquant\'anni fa qui c\'erano le galere veneziane.',
      },
      {
        id: 'cartello', label: 'Leggi il cartello', cursor: 'eye', rect: [12, 48, 7, 20],
        examine: '"CITTADELLA DI FAMAGOSTA — detta Torre di Otello. Costruita dai Lusignano, rifatta dai Veneziani (1489–1571)." C\'è anche la pianta del castello: casematte, cortile col pozzo, camminamento verso il porto.',
        effects: [{ type: 'memory', id: 'pianta' }, { type: 'sound', id: 'memory' }],
      },
      {
        id: 'gruppo', label: 'Il gruppo', cursor: 'eye', rect: [27, 50, 27, 42],
        examine: 'Il gruppo si sta spostando verso l\'ingresso. Li raggiungo tra un attimo: tanto ho già sentito questa spiegazione tre volte.',
      },
      {
        id: 'guida', label: 'Parla con la guida', cursor: 'talk', rect: [54, 48, 9, 28], talk: 'guida',
        examine: 'Valeria, la nostra guida. Tre giorni di gita e non ha ancora perso il sorriso.',
      },
      {
        id: 'ingresso', label: 'Entra nella cittadella', cursor: 'door', rect: [17, 46, 9, 30], goto: 'corridor',
        examine: 'L\'ingresso della cittadella: un arco scuro nel muro dorato.',
        effects: [{ type: 'narration', text: 'Mi attardo un minuto a fotografare le mura. Quando varco l\'ingresso, del gruppo non c\'è già più traccia.' }],
      },
    ],
  },

  // ═══ 2026: il corridoio e la porta bassa ═══
  corridor: {
    id: 'corridor', title: 'Famagosta, oggi — le casematte', image: '/scenes/corridor_modern.jpg', ambient: 'room',
    onEnter: [
      { once: 'intro_corridor', effects: [{ type: 'narration', text: 'Il corridoio è fresco e silenzioso. Della guida, nemmeno l\'eco. Dev\'essere già al cortile... o forse no. L\'unica via avanti è quella porta bassa.' }] },
    ],
    hotspots: [
      {
        id: 'indietro', label: 'Torna alla piazza', cursor: 'door', rect: [0, 0, 16, 50], goto: 'piazza',
        examine: 'La luce del sole, alle spalle.',
      },
      {
        id: 'avviso', label: 'Leggi l\'avviso', cursor: 'eye', rect: [45, 14, 16, 14],
        examine: 'Un cartello sbiadito sopra l\'arco: "MIND YOUR HEAD". Sotto, qualcuno ha scritto a penna: "davvero".',
      },
      {
        id: 'porta_bassa_avv', label: 'Porta bassa', cursor: 'eye', rect: [43, 30, 20, 48],
        examine: 'Mi chino per sbirciare oltre la porta. Buio, e un ultimo scalino che... non sembra esserci. Meglio chinarsi davvero, se voglio passare.',
        effects: [{ type: 'flag', key: 'porta_warned' }],
        cond: { notFlag: 'porta_warned' },
      },
      {
        id: 'porta_bassa', label: 'Passa dalla porta bassa', cursor: 'door', rect: [43, 30, 20, 48],
        examine: 'Un arco bassissimo, scavato in un muro spesso due metri. I veneziani erano più bassi, già.',
        effects: [
          { type: 'narration', text: 'Mi chino e passo sotto l\'arco. Il pavimento scende all\'improvviso — l\'ultimo scalino non c\'è. La nuca trova la pietra prima che io trovi le parole. Il mondo diventa nero.' },
          { type: 'sound', id: 'fall' },
          { type: 'scene', id: 'guardroom' },
        ],
        cond: { flag: 'porta_warned' },
      },
    ],
  },

  // ═══ 1570: la sala delle guardie ═══
  guardroom: {
    id: 'guardroom', title: 'La sala delle guardie', image: '/scenes/guardroom_1570.jpg', ambient: 'room',
    onEnter: [
      {
        once: 'intro_guard', effects: [
          { type: 'sound', id: 'sting' },
          { type: 'narration', text: 'Voci. Una lingua quasi italiana, ma non italiana. Odore di fumo, cuoio, sudore. Apro gli occhi: torce sulle pareti, corazze, un leone alato che mi fissa da uno stendardo rosso. E due soldati che mi fissano peggio.' },
          { type: 'dialogue', id: 'zorzi_inter' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'mappa', label: 'La mappa sul tavolo', cursor: 'eye', rect: [25, 66, 50, 28],
        examine: 'Una pergamena disegnata a mano: Cipro, la costa, Famagosta cerchiata. Spilli di legno marcate "Nicosia", "Baffo", "Limassol". Niente date. Niente che mi dica che sono impazzito.',
      },
      {
        id: 'stendardo', label: 'Lo stendardo', cursor: 'eye', rect: [62, 4, 28, 32],
        examine: 'Il leone di San Marco, oro su rosso. L\'ho visto un minuto fa sul cartello turistico. Solo che adesso... è nuovo. Il tessuto è nuovo.',
      },
      {
        id: 'porta_mag', label: 'Verso il magazzino', cursor: 'door', rect: [6, 10, 15, 55], goto: 'storeroom',
        gotoCond: { flag: 'interrogation_done' },
        gotoBlockText: 'Il sergente mi inchioda con lo sguardo. Meglio non muovermi, per ora.',
        examine: 'Un arco che dà sul corridoio. Piero ha detto: il magazzino è là.',
      },
      {
        id: 'zorzi', label: 'Sier Zorzi', cursor: 'talk', rect: [68, 16, 24, 60], talk: 'zorzi_guard',
        cond: { flag: 'interrogation_done' },
        examine: 'Il sergente. Cinquant\'anni di guarnigione gli hanno scavato la faccia come il vento scava le mura.',
      },
      {
        id: 'piero', label: 'Piero', cursor: 'talk', rect: [32, 20, 17, 56], talk: 'piero_guard',
        cond: { flag: 'interrogation_done' },
        examine: 'Il soldato giovane. Mi guarda con la curiosità di un ragazzo di paese davanti a un giocoliere.',
      },
    ],
  },

  // ═══ 1570: il magazzino ═══
  storeroom: {
    id: 'storeroom', title: 'Il magazzino del castello', image: '/scenes/storeroom_1570.jpg', ambient: 'room',
    onEnter: [
      { once: 'intro_store', effects: [{ type: 'narration', text: 'Il magazzino sa di polvere, olio e grano. Piero mi spinge dentro: "Desso torno." La porta si chiude. La mia roba è qui da qualche parte — e io non vado da nessuna parte senza di essa.' }] },
    ],
    hotspots: [
      {
        id: 'botti', label: 'Botti', cursor: 'eye', rect: [35, 30, 40, 35],
        examine: 'Botti di vino e d\'aceto. Una è marcata col leone alato. Non oso pensare a quanti anni avrà questo vino... tra quattro secoli.',
      },
      {
        id: 'lanterna', label: 'Prendi la lanterna', cursor: 'hand', rect: [56, 8, 9, 24], take: 'lanterna',
        cond: { notItem: 'lanterna' },
        examine: 'Una lanterna a olio, ancora calda. Appesa, ma a portata di mano.',
      },
      {
        id: 'angolo_buio', label: 'Angolo buio', cursor: 'eye', rect: [86, 28, 14, 55],
        cond: { notFlag: 'chiave_found' },
        examine: 'Buio pesto, dietro le catene appese. Qualcosa, laggiù, potrebbe esserci — ma non ci vedo niente.',
        useOn: [
          {
            item: 'lanterna',
            text: 'Avvicino la lanterna al buio. Tra i ragni e la polvere, qualcosa di metallico luccica a terra: una chiave di ferro!',
            effects: [{ type: 'flag', key: 'chiave_found' }, { type: 'item', id: 'chiave' }, { type: 'sound', id: 'take' }],
          },
        ],
      },
      {
        id: 'sacchi', label: 'Sacchi di grano', cursor: 'eye', rect: [46, 50, 20, 22],
        examine: 'Grano, tanti sacchi. Scorte per l\'inverno... o per un assedio.',
      },
      {
        id: 'corda', label: 'Prendi la corda', cursor: 'hand', rect: [61, 68, 19, 27], take: 'corda',
        cond: { notItem: 'corda' },
        examine: 'Una gomena di canapa arrotolata per terra. Ancora buona.',
      },
      {
        id: 'cassa', label: 'Cassetta chiusa', cursor: 'hand', rect: [75, 46, 17, 20],
        cond: { notFlag: 'backpack' },
        examine: 'Una cassetta di legno con un lucchetto di ferro, sul tavolo. Scommetterei quello che non ho che la mia roba è lì dentro.',
        useOn: [
          {
            item: 'chiave',
            text: 'Il lucchetto scatta. Dentro c\'è il mio zaino, intatto: telefono, penna, opuscolo della gita. Li nascondo addosso in fretta, prima che torni Piero.',
            effects: [
              { type: 'unitem', id: 'chiave' },
              { type: 'flag', key: 'backpack' },
              { type: 'item', id: 'telefono' }, { type: 'item', id: 'penna' }, { type: 'item', id: 'opuscolo' },
              { type: 'sound', id: 'take' },
            ],
          },
        ],
      },
      {
        id: 'porta_store', label: 'Esci dal magazzino', cursor: 'door', rect: [0, 8, 12, 62], goto: 'courtyard',
        gotoCond: { flag: 'backpack' },
        gotoBlockText: 'Non esco senza la mia roba. Dev\'essere chiusa da qualche parte qui dentro.',
        examine: 'La porta è socchiusa: Piero mi aspetta fuori, in cortile.',
        effects: [{ type: 'narration', text: 'Piero mi squadrò lo zaino nascosto sotto il braccio, ma non disse niente. "Vien, foresto. El cortile." E mi aprì la porta sul sole.' }],
      },
    ],
  },

  // ═══ 1570: il cortile ═══
  courtyard: {
    id: 'courtyard', title: 'Il cortile del castello', image: '/scenes/courtyard_1570.jpg', ambient: 'sea',
    onEnter: [
      { once: 'intro_court', effects: [{ type: 'narration', text: 'Il sole del pomeriggio mi acceca. Soldati che corrono, botti, un pozzo — e sul pennone, il leone di San Marco che sventola come se niente fosse. Nessuna antenna, nessun filo elettrico. Niente di niente che venga dal mio mondo.' }] },
    ],
    hotspots: [
      {
        id: 'stendardo_c', label: 'Il Leone di San Marco', cursor: 'eye', rect: [9, 5, 23, 32],
        examine: 'Il leone alato sbatte nel vento, fiero e nuovo di zecca. La guida diceva: "queste mura non caddero mai in battaglia". Guardandolo, ci credo. Per ora.',
      },
      {
        id: 'scala', label: 'Scale del camminamento', cursor: 'door', rect: [42, 28, 13, 13], goto: 'battlements',
        gotoCond: { flag: 'has_pass' },
        gotoBlockText: 'Una guardia mi sbarra il passo: "Fermo! Su le mura no se va sensa el segn del castelan."',
        examine: 'La torre in fondo al cortile: da lì si sale al camminamento. Da lassù si vede il mare.',
      },
      {
        id: 'pozzo', label: 'Il pozzo', cursor: 'eye', rect: [36, 42, 24, 36],
        examine: 'Un pozzo di pietra con un secchio... e una corda sfilacciata, tagliata di netto. L\'acqua è laggiù, irraggiungibile.',
        useOn: [
          {
            item: 'corda',
            text: 'Annodo la mia corda al secchio e lo calo piano nel buio. Sciabordio. Quando risale, è pieno di acqua freschissima.',
            effects: [{ type: 'unitem', id: 'corda' }, { type: 'item', id: 'secchio_pieno' }, { type: 'sound', id: 'water' }],
          },
        ],
      },
      {
        id: 'piero_c', label: 'Piero', cursor: 'talk', rect: [17, 40, 21, 28], talk: 'piero_cortile',
        examine: 'Piero mi fa cenno di avvicinarmi, con un fagotto sotto il braccio.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'isepo', label: 'Il vecchio soldato', cursor: 'talk', rect: [2, 46, 12, 34], talk: 'isepo',
        examine: 'Un soldato anziano seduto all\'ombra. Si sventola, accaldato.',
        useOn: [
          {
            item: 'secchio_pieno',
            text: 'Isepo afferra il secchio con mani tremanti e beve a lungo. Poi mi guarda come si guarda una persona perbene. "Benedito, putelo. Benedito."',
            effects: [{ type: 'unitem', id: 'secchio_pieno' }, { type: 'flag', key: 'isepo_fatto' }, { type: 'sound', id: 'take' }],
          },
          { item: 'telefono', effects: STREGONERIA },
        ],
      },
      {
        id: 'zorzi_c', label: 'Sier Zorzi', cursor: 'talk', rect: [70, 40, 13, 24], talk: 'zorzi_cortile',
        examine: 'Il sergente conta botti e segna numeri su una tavoletta di cera.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'querini_c', label: 'Un ufficiale sotto il portico', cursor: 'talk', rect: [83, 40, 9, 28], talk: 'querini',
        examine: 'Un uomo fermo sotto il portico, in abiti ricchi. Non è un soldato qualsiasi: tutti gli altri gli girano alla larga.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'portone', label: 'Il portone della città', cursor: 'eye', rect: [92, 42, 8, 28],
        examine: 'Chiuso e sbarrato. Due alabarde incrociate davanti: di qui non esce nessuno senza permesso. La città di Famagosta è a un passo... e irraggiungibile.',
      },
    ],
  },

  // ═══ 1570: il camminamento — finale dell'Atto I ═══
  battlements: {
    id: 'battlements', title: 'Il camminamento, verso il mare', image: '/scenes/battlements_1570.jpg', ambient: 'wind',
    onEnter: [
      {
        once: 'intro_batt', effects: [
          { type: 'narration', text: 'Il vento sa di sale. Sotto di me: il porto pieno di galere, la torre della cattedrale, tetti dorati fino all\'orizzonte. Famagosta intera, viva, nel fiore del suo orgoglio. Dietro di me, un rumore di passi: il castellano mi raggiunge sul camminamento.' },
          { type: 'dialogue', id: 'querini_finale' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'citta', label: 'La città', cursor: 'eye', rect: [26, 15, 52, 40],
        examine: 'Famagosta: campanili, palazzi, il duomo gotico. La "città più ricca del Levante", diceva la guida. Vederla viva toglie il fiato.',
      },
      {
        id: 'porto', label: 'Il porto', cursor: 'eye', rect: [45, 55, 55, 42],
        examine: 'Galere all\'ancora, barche, mercantili. Tra poche settimane questo porto chiuderà le catene. Nessuno, laggiù, lo sa ancora.',
      },
      {
        id: 'bandiera', label: 'Il Leone di San Marco', cursor: 'eye', rect: [4, 4, 33, 45],
        examine: 'Il grande stendardo di guerra. Oggi sventola sul porto aperto. L\'anno prossimo, su queste stesse mura, vedrà l\'inferno.',
      },
      {
        id: 'querini_f', label: 'Il castellano', cursor: 'talk', rect: [60, 30, 20, 40], talk: 'querini_finale',
        cond: { flag: 'finale_done' },
        examine: 'Sier Querini guarda l\'orizzonte, una mano sull\'elsa. Sembra aspettare qualcosa che non arriva.',
      },
      {
        id: 'scala_giu', label: 'Scendi in cortile', cursor: 'door', rect: [0, 58, 14, 40], goto: 'courtyard',
        examine: 'Le scale che riportano giù, al cortile.',
      },
    ],
  },
}
