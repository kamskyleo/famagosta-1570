import type { Scene, Effect } from '../types'

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

const img = (p: string) => import.meta.env.BASE_URL + p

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
    id: 'piazza', title: 'Famagosta, oggi — la cittadella', image: img('scenes/piazza_modern.jpg'), ambient: 'sea',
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
    id: 'corridor', title: 'Famagosta, oggi — le casematte', image: img('scenes/corridor_modern.jpg'), ambient: 'room',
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
    id: 'guardroom', title: 'La sala delle guardie', image: img('scenes/guardroom_1570.jpg'), ambient: 'room',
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
        id: 'bragadin', label: 'Il capitano Bragadin', cursor: 'talk', rect: [45, 15, 17, 50], talk: 'bragadin',
        cond: { flag: 'act2' },
        examine: 'Marcantonio Bragadin, capitano di Famagosta. Nella mia guida turistica del 2026 è una fotografia su un pannello. Qui è un uomo stanco, vivo, che conta i sacchi di grano.',
      },
      {
        id: 'porta_mag', label: 'Verso il magazzino', cursor: 'door', rect: [6, 10, 15, 55], goto: 'storeroom',
        cond: { notFlag: 'act2' },
        gotoCond: { flag: 'interrogation_done' },
        gotoBlockText: 'Il sergente mi inchioda con lo sguardo. Meglio non muovermi, per ora.',
        examine: 'Un arco che dà sul corridoio. Piero ha detto: il magazzino è là.',
      },
      {
        id: 'porta_cort', label: 'Verso il cortile', cursor: 'door', rect: [6, 10, 15, 55], goto: 'courtyard',
        cond: { flag: 'act2' },
        examine: 'La porta che riporta al cortile. Bragadin rimane alle sue carte: quando avrò qualcosa di solido, lui sarà qui.',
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
    id: 'storeroom', title: 'Il magazzino del castello', image: img('scenes/storeroom_1570.jpg'), ambient: 'room',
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
    id: 'courtyard', title: 'Il cortile del castello', image: img('scenes/courtyard_1570.jpg'), ambient: 'sea',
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
        id: 'scala_notte', label: 'Monta di guardia', cursor: 'door', rect: [42, 28, 13, 13], goto: 'walls_night',
        cond: { flag: 'finale2_ready', notFlag: 'finale2_done' },
        examine: 'È quasi sera. Stanotte si monta di guardia doppia: Querini mi aspetta sul camminamento.',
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
        cond: { notFlag: 'act2' },
        examine: 'Un uomo fermo sotto il portico, in abiti ricchi. Non è un soldato qualsiasi: tutti gli altri gli girano alla larga.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'querini_a2', label: 'Il castellano Querini', cursor: 'talk', rect: [83, 40, 9, 28], talk: 'querini_act2',
        cond: { flag: 'act2', notFlag: 'act3' },
        examine: 'Il castellano conta le provviste con la faccia di chi fa i conti che non tornano.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'querini_a3', label: 'Il castellano Querini', cursor: 'talk', rect: [83, 40, 9, 28], talk: 'querini_act3',
        cond: { flag: 'act3' },
        examine: 'Il castellano non conta più le provviste: conta i giorni. E non fa finta che tornino, i conti.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'sala_guardie', label: 'Sala delle guardie', cursor: 'door', rect: [62, 12, 30, 24], goto: 'guardroom',
        cond: { flag: 'act2' },
        examine: 'Sotto il portico, la sala delle guardie: mappe, ordini, e da qualche giorno anche il capitano Bragadin in persona.',
      },
      {
        id: 'portone', label: 'Il portone della città', cursor: 'eye', rect: [92, 42, 8, 28],
        cond: { notFlag: 'act2_intro' },
        examine: 'Chiuso e sbarrato. Due alabarde incrociate davanti: di qui non esce nessuno senza permesso. La città di Famagosta è a un passo... e irraggiungibile.',
      },
      {
        id: 'scala_assedio', label: 'Su le mura', cursor: 'door', rect: [42, 28, 13, 13], goto: 'walls_siege',
        cond: { flag: 'finale3_ready', notFlag: 'ritorno_2026' },
        examine: 'Il camminamento. Il capitano mi aspetta lassù, con la decisione più difficile della sua vita.',
      },
      {
        id: 'portone_assedio', label: 'Verso la città', cursor: 'door', rect: [92, 42, 8, 28], goto: 'market_siege',
        cond: { flag: 'act3_intro' },
        examine: 'Il portone è aperto, ma la città oltre non è più quella di giugno: adesso ha fame, e paura.',
      },
      {
        id: 'portone_aperto', label: 'Verso la città', cursor: 'door', rect: [92, 42, 8, 28], goto: 'market',
        cond: { flag: 'act2_intro', notFlag: 'act3' },
        examine: 'Il portone è aperto. La guardia vede il contrassegno e si toglie l\'elmo: "Passa, foresto."',
        effects: [{ type: 'narration', text: 'Oltre il portone, Famagosta mi investe come un\'onda: voci, odori, stoffe, animali, campane. Una città viva, ricca, felice. Che non sa niente.' }],
      },
    ],
  },

  // ═══ 1570: il camminamento — finale dell'Atto I ═══
  battlements: {
    id: 'battlements', title: 'Il camminamento, verso il mare', image: img('scenes/battlements_1570.jpg'), ambient: 'wind',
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
        examine: 'Sier Querini guarda l\'orizzonte, una mano sull\'elsa. Sembra aspettare qualcosa che non arriva.',
      },
      {
        id: 'eleni_mura', label: 'Eleni', cursor: 'talk', rect: [36, 35, 12, 40], talk: 'eleni_mura',
        cond: { flag: 'udienza_fatta', notFlag: 'finale2_ready' },
        examine: 'Eleni è salita sulle mura con una scusa qualsiasi. Il vento le porta via il fazzoletto e lei lo lascia fare, ridendo.',
      },
      {
        id: 'scala_giu', label: 'Scendi in cortile', cursor: 'door', rect: [0, 58, 14, 40], goto: 'courtyard',
        examine: 'Le scale che riportano giù, al cortile.',
      },
    ],
  },

  // ═══ ATTO II — Il mercato ═══
  market: {
    id: 'market', title: 'Famagosta — il mercato', image: img('scenes/market_1570.jpg'), ambient: 'sea',
    onEnter: [
      {
        once: 'intro_market', effects: [
          { type: 'narration', text: 'Il mercato di Famagosta: spezie d\'Oriente, seta, olio, vino, e un brusio di lingue che non finisce mai. E poi il profumo — pesce fresco su marmo bianco.' },
          { type: 'dialogue', id: 'confisca', },
        ],
      },
    ],
    hotspots: [
      {
        id: 'rissa_banco', label: 'Il banco del pesce', cursor: 'talk', rect: [28, 30, 14, 42], talk: 'confisca',
        cond: { notFlag: 'confisca_fatta' },
        examine: 'Al banco del pesce è successo qualcosa: guardie, una cesta rovesciata, una ragazza che urla.',
      },
      {
        id: 'banco_spezie', label: 'Banco delle spezie', cursor: 'eye', rect: [0, 45, 24, 42],
        examine: 'Pepe, cannella, zafferano: una fortuna a cucchiaio. Nel 2026 questa piazza è un parcheggio. Preferisco il mercato.',
      },
      {
        id: 'banco_eleni', label: 'Eleni', cursor: 'talk', rect: [28, 30, 14, 42], talk: 'eleni_mercato',
        cond: { flag: 'eleni_conosciuta' },
        examine: 'Eleni al suo banco, di nuovo padrona del suo pesce.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'banco_eleni_freddo', label: 'La pescivendola', cursor: 'talk', rect: [28, 30, 14, 42], talk: 'eleni_freda',
        cond: { flag: 'mercato_zitto', notFlag: 'eleni_conosciuta' },
        examine: 'La ragazza della confisca. Mi ha visto guardare senza fare niente. Devo rimediare.',
      },
      {
        id: 'banco_tessuti', label: 'Banco dei tessuti', cursor: 'eye', rect: [85, 28, 15, 52],
        examine: 'Sete di Damasco e velluti di Venezia. Una stoffa rossa e oro mi ricorda qualcosa... lo stendardo. È ovunque, quel leone.',
      },
      {
        id: 'verso_cattedrale', label: 'Verso San Nicola', cursor: 'door', rect: [30, 0, 16, 26], goto: 'cathedral',
        examine: 'In fondo alla piazza, le torri gotiche della cattedrale di San Nicola.',
      },
      {
        id: 'verso_porto', label: 'Verso il porto', cursor: 'door', rect: [67, 20, 18, 22], goto: 'port',
        examine: 'Giù per la discesa, il porto: barche, reti e il Barilotto.',
      },
      {
        id: 'verso_quartiere', label: 'Il quartiere greco', cursor: 'door', rect: [0, 22, 10, 24], goto: 'greek_quarter',
        gotoCond: { flag: 'eleni_conosciuta' },
        gotoBlockText: 'I vicoli si attorcigliano su se stessi: senza una guida, mi perderei in dieci passi.',
        examine: 'Un vicolo bianco e blu che scende verso il quartiere greco.',
      },
      {
        id: 'verso_castello', label: 'Torna al castello', cursor: 'door', rect: [46, 4, 15, 22], goto: 'courtyard',
        examine: 'Le mura del castello, sopra i tetti.',
      },
    ],
  },

  // ═══ ATTO II — La cattedrale di San Nicola ═══
  cathedral: {
    id: 'cathedral', title: 'Piazza San Nicola', image: img('scenes/cathedral_1570.jpg'), ambient: 'sea',
    onEnter: [
      { once: 'intro_cath', effects: [{ type: 'narration', text: 'La cattedrale di San Nicola: guglie gotiche e un rosone che sembra scolpito nella luce. Nel 2026 l\'ho vista con altri occhi: è la moschea di Lala Mustafa Pascià. Tra un anno, il suo nome cambierà. Per ora è solo... bellissima.' }] },
    ],
    hotspots: [
      {
        id: 'rosone', label: 'Il rosone', cursor: 'eye', rect: [38, 8, 40, 48],
        examine: 'Pietra e luce. Penso a quanti matrimoni, funerali e preghiere ha visto... e a quello che vedrà. Se solo i muri potessero scegliere.',
      },
      {
        id: 'fedeli', label: 'I fedeli', cursor: 'eye', rect: [38, 58, 42, 32],
        examine: 'Nobili veneziani in velluto entrano dalla porta grande; donne greche con la candela entrano dalla porticina laterale. Stessa fede? Stesso Dio. Diversi gradini.',
      },
      {
        id: 'scriptorium_porta', label: 'La casa del domenicano', cursor: 'door', rect: [25, 46, 14, 30], goto: 'scriptorium',
        examine: 'Una porticina laterale: fra\' Calepio vive e scrive qui.',
      },
      {
        id: 'cath_indietro', label: 'Torna al mercato', cursor: 'door', rect: [80, 62, 20, 36], goto: 'market',
        examine: 'La piazza del mercato, alle spalle.',
      },
    ],
  },

  // ═══ ATTO II — Lo scriptorium di fra' Calepio ═══
  scriptorium: {
    id: 'scriptorium', title: "Lo studio di fra' Calepio", image: img('scenes/scriptorium_1570.jpg'), ambient: 'room',
    onEnter: [
      { once: 'intro_scr', effects: [{ type: 'narration', text: 'Candele, pergamene, odore di cera e inchiostro. Un astrolabio d\'ottone lucica tra i codici. E un frate domenicano che scrive, scrive, scrive — come se il tempo avesse fretta.' }] },
    ],
    hotspots: [
      {
        id: 'calepio', label: "Fra' Calepio", cursor: 'talk', rect: [10, 25, 30, 70], talk: 'calepio',
        examine: 'Fra\' Angelo Calepio, domenicano. La sua cronaca esiste davvero: nel 2026 si può ancora leggere. Chissà se ci sono anch\'io, in quelle pagine.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'astrolabio', label: 'L\'astrolabio', cursor: 'eye', rect: [37, 28, 13, 22],
        examine: 'Ottone inciso: misura le stelle. In un mondo senza orologi precisi, questo disco e l\'almanacco sono il massimo della tecnologia. Il mio telefono scarico gli fa una pippa.',
      },
      {
        id: 'codici', label: 'I codici', cursor: 'eye', rect: [0, 10, 22, 45],
        examine: 'Pile di manoscritti: cronache, effemeridi, lettere da Candia e da Venezia. La biblioteca di un uomo che vuole capire tutto.',
      },
      {
        id: 'scr_finestra', label: 'La finestra sul mare', cursor: 'eye', rect: [55, 5, 22, 40],
        examine: 'Il mare, calmo e innocente. Da qualche parte là fuori, una flotta sta navigando verso di noi.',
      },
      {
        id: 'scr_indietro', label: 'Torna in piazza', cursor: 'door', rect: [0, 55, 8, 40], goto: 'cathedral',
        examine: 'La porticina che dà sulla piazza.',
      },
    ],
  },

  // ═══ ATTO II — Il porto ═══
  port: {
    id: 'port', title: 'Il porto di Famagosta', image: img('scenes/port_1570.jpg'), ambient: 'sea',
    onEnter: [
      { once: 'intro_port', effects: [{ type: 'narration', text: 'Il porto: catrame, sale, reti bagnate. Una galera veneziana dorme all\'ancora come un cane da guardia. E il Barilotto, la taverna del molo, già piena di voci anche se non è ancora sera.' }] },
    ],
    hotspots: [
      {
        id: 'kyriakos', label: 'Kyriakos', cursor: 'talk', rect: [22, 55, 22, 32], talk: 'kyriakos',
        examine: 'Kyriakos rammenda la rete con la stessa tenerezza di un orso che spella un coniglio.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'barca_kyriakos', label: 'La barca di Kyriakos', cursor: 'door', rect: [60, 62, 38, 34], goto: 'village',
        cond: { flag: 'invito' },
        examine: 'Kyriakos batte la mano sulla tolda: "Sali, xenos. E non bagnarti i piedi, che le scarpe da scrivano costano."',
      },
      {
        id: 'galera', label: 'La galera veneziana', cursor: 'eye', rect: [46, 10, 28, 45],
        examine: 'Centoventi remi, un sperone di bronzo, il leone a poppa. Quando arriveranno le trecento, sarà sola. Penso "sarà sola" e mi viene un nodo in gola.',
      },
      {
        id: 'taverna', label: 'Taverna del Barilotto', cursor: 'eye', rect: [0, 4, 32, 50],
        cond: { notFlag: 'taverna_fatta' },
        examine: 'Voci e odore di vino tagliato. Il retro è buio: di giorno non si sente niente, e di notte senza luce non ci si avvicina.',
        useOn: [
          {
            item: 'lanterna',
            text: 'Aspetto il buio. Con la lanterna spenta in mano mi apposto dietro le botti del retro. Voci basse, due lingue: "—To karavi tha erthi stis Salines, nychta choris feggari. —La nave verrà alle Saline, notte senza luna. Dopo, il prezzo del pesce non importerà più a nessuno." (risate) Luogo e data, da bocche nemiche. Ora ho tutto.',
            effects: [
              { type: 'flag', key: 'taverna_fatta' },
              { type: 'memory', id: 'salines' },
              { type: 'item', id: 'testimonianza' },
              { type: 'sound', id: 'sting' },
            ],
          },
        ],
      },
      {
        id: 'pescatori', label: 'I pescatori', cursor: 'eye', rect: [0, 55, 14, 38],
        examine: 'Rammendano, imprecano, ridono. Nessuno di loro ha paura del mare. Il mare, tra un mese, avrà paura di loro mancare.',
      },
      {
        id: 'port_indietro', label: 'Torna al mercato', cursor: 'door', rect: [34, 38, 9, 25], goto: 'market',
        examine: 'La salita verso il mercato.',
      },
    ],
  },

  // ═══ ATTO II — Il quartiere greco ═══
  greek_quarter: {
    id: 'greek_quarter', title: 'Il quartiere greco', image: img('scenes/greek_quarter_1570.jpg'), ambient: 'sea',
    onEnter: [
      { once: 'intro_greek', effects: [{ type: 'narration', text: 'Un altro mondo: case bianche e porte blu, panni stesi, icone che vegliamo dagli angoli. Qui il veneto suona stonato e il greco scorre come il vino. La santella della Panagia brilla di un lumino sempre acceso.' }] },
    ],
    hotspots: [
      {
        id: 'casa_eleni', label: 'Casa di Eleni', cursor: 'talk', rect: [18, 10, 22, 55], talk: 'eleni_casa',
        examine: 'Una porta azzurra con una ghirlanda di origano secco. La casa di Kyriakos ed Eleni.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'santella', label: 'La santella della Panagia', cursor: 'eye', rect: [72, 12, 26, 45],
        examine: 'Una nicchia con un\'icona della Madre di Dio, fiori freschi e un lumino. Qualcuno cambia i fiori ogni giorno. Ogni. Giorno.',
      },
      {
        id: 'vicoli', label: 'I vicoli', cursor: 'eye', rect: [38, 40, 25, 25],
        examine: 'Bianco, blu, bougainvillea. Bambini che giocano a "veneziani e turchi": i turchi vincono sempre. Lo trovo... significativo.',
      },
      {
        id: 'gatto', label: 'Il gatto', cursor: 'eye', rect: [61, 50, 10, 15],
        examine: 'Un gatto dorme sul muretto, indifferente a veneziani, turchi e viaggiatori del tempo. Il padrone vero del quartiere.',
      },
      {
        id: 'greek_indietro', label: 'Torna al mercato', cursor: 'door', rect: [40, 70, 22, 30], goto: 'market',
        examine: 'Verso la piazza del mercato.',
      },
    ],
  },

  // ═══ ATTO II — Il villaggio presso le Saline ═══
  village: {
    id: 'village', title: 'Il villaggio presso le Saline', image: img('scenes/village_1570.jpg'), ambient: 'sea',
    onEnter: [
      { once: 'intro_vill', effects: [{ type: 'narration', text: 'Mezza giornata di mare verso sud: case bianche, barche tirate a secco, il lago salato che luccica rosa dietro gli ulivi. Il villaggio di Eleni. Tranquillo come un disegno — e proprio qui, tra poche settimane, sbarcheranno trecentocinquanta navi.' }] },
    ],
    hotspots: [
      {
        id: 'proedros', label: 'Il proedros', cursor: 'talk', rect: [8, 55, 18, 40], talk: 'proedros',
        examine: 'Il capo del villaggio: bastone d\'ulivo, sopracciglia bianche, e settant\'anni di diffidenza verso chiunque arrivi dal mare.',
      },
      {
        id: 'barche_secco', label: 'Le barche a secco', cursor: 'eye', rect: [30, 50, 35, 32],
        examine: 'Barche capovolte come tartarughe addormentate. La sussistenza di un villaggio intero, appoggiata sulla sabbia.',
      },
      {
        id: 'lago_salato', label: 'Il lago salato', cursor: 'eye', rect: [55, 33, 45, 16],
        examine: 'Rosa e immobile. La guida del 2026 diceva che d\'inverno si riempie di fenicotteri. Oggi è solo un foglio di vetro rosa.',
      },
      {
        id: 'asino', label: 'L\'asino', cursor: 'eye', rect: [75, 55, 15, 35],
        examine: 'Un asino all\'ombra dell\'ulivo. Mi guarda con l\'indifferenza millenaria di chi ha visto passare persiani, romani, crociati e veneziani. Forse ha ragione lui.',
      },
      {
        id: 'vill_indietro', label: 'Torna al porto', cursor: 'door', rect: [88, 45, 12, 40], goto: 'port',
        examine: 'La barca che riporta a Famagosta.',
      },
    ],
  },

  // ═══ ATTO II — Le mura, notte del 2 luglio ═══
  walls_night: {
    id: 'walls_night', title: 'Le mura — notte senza luna', image: img('scenes/walls_night_1570.jpg'), ambient: 'wind',
    onEnter: [
      {
        once: 'intro_night', effects: [
          { type: 'narration', text: '2 luglio 1570. Notte senza luna. Le torce delle mura tremano nel vento, e all\'orizzonte... all\'orizzonte il mare è pieno di fuochi. Centinaia. Come stelle cadute in acqua.' },
          { type: 'dialogue', id: 'querini_finale2' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'querini_n2', label: 'Il castellano', cursor: 'talk', rect: [8, 30, 18, 55], talk: 'querini_finale2',
        cond: { notFlag: 'finale2_done' },
        examine: 'Il castellano non riesce a stare fermo: va su e giù per il camminamento, contando i fuochi all\'orizzonte.',
      },
      {
        id: 'fuochi', label: 'I fuochi all\'orizzonte', cursor: 'eye', rect: [45, 32, 55, 50],
        examine: 'Lanterne di nave e fuochi di campo alle Saline. Trecentocinquanta vele, dice il guardiamarina. Io lo so già. Lo so da quattrocentocinquantasei anni.',
      },
      {
        id: 'torce', label: 'Le torce delle mura', cursor: 'eye', rect: [0, 22, 18, 45],
        examine: 'Le sentinelle le riaccendono a turno. Da stanotte, nessuno a Famagosta dormirà più davvero.',
      },
      {
        id: 'night_indietro', label: 'Scendi in cortile', cursor: 'door', rect: [14, 40, 12, 35], goto: 'courtyard',
        examine: 'Le scale che scendono al cortile.',
      },
    ],
  },

  // ═══ ATTO III — Il mercato dell'assedio ═══
  market_siege: {
    id: 'market_siege', title: 'Famagosta — il mercato della fame', image: img('scenes/market_siege.jpg'), ambient: 'wind',
    onEnter: [
      { once: 'intro_market3', effects: [{ type: 'narration', text: 'Un anno dopo, lo stesso mercato. I banchi delle spezie sono chiusi, le sete un ricordo: al loro posto, una coda silenziosa per il pane. Ma in mezzo alla coda c\'è Eleni, che distribuisce il suo pesce come se fosse oro. E forse, adesso, lo è.' }] },
    ],
    hotspots: [
      {
        id: 'eleni_s', label: 'Eleni', cursor: 'talk', rect: [28, 30, 14, 42], talk: 'eleni_siege',
        examine: 'Eleni, le maniche rimboccate, una cesta di pesce in braccio. L\'assedio non l\'ha piegata: l\'ha solo resa più testarda.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'calepio_s', label: "Fra' Calepio", cursor: 'talk', rect: [48, 35, 16, 45], talk: 'calepio_siege',
        examine: 'Fra\' Calepio, seduto su una cassa: distribuisce pane con una mano e scrive la sua cronaca con l\'altra.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'coda_pane', label: 'La coda per il pane', cursor: 'eye', rect: [64, 40, 22, 45],
        examine: 'Facce che un anno fa ridevano al mercato. Ognuno guarda il proprio piatto, e poi le mura, e poi il piatto. La fame è un nemico che non alza mai la voce.',
      },
      {
        id: 'banchi_vuoti', label: 'I banchi chiusi', cursor: 'eye', rect: [0, 45, 24, 42],
        examine: 'Il banco delle spezie, sprangato. Il padrone è sulle mura, a fare la guardia. Il pepe non serve, per difendere una città. Servono polvere, grano e coraggio: e il coraggio è l\'unica cosa che non manca.',
      },
      {
        id: 'verso_porto3', label: 'Verso il porto', cursor: 'door', rect: [88, 20, 12, 26], goto: 'port_siege',
        gotoCond: { flag: 'viveri_fatti' },
        gotoBlockText: 'Prima c\'è da sfamare la gente: la cesta di Eleni non si porta da sola.',
        examine: 'Giù per la discesa, il porto: le catene, la galera ferma, e la barca di Kyriakos.',
      },
      {
        id: 'torna_castello3', label: 'Torna al castello', cursor: 'door', rect: [42, 4, 15, 22], goto: 'courtyard',
        examine: 'Le mura del castello, sopra i tetti. Querini mi aspetta.',
      },
    ],
  },

  // ═══ ATTO III — Il porto delle catene ═══
  port_siege: {
    id: 'port_siege', title: 'Il porto delle catene', image: img('scenes/port_siege.jpg'), ambient: 'sea',
    onEnter: [
      { once: 'intro_port3', effects: [{ type: 'narration', text: 'Il porto delle catene. A gennaio la speranza è passata di qui: quattro navi di sier Marcantonio Querini, il fratello del castellano, entrate di notte con polvere e grano. È durata un mese. Adesso la darsena è quasi vuota, e i pescatori guardano l\'orizzonte come si guarda una tomba.' }] },
    ],
    hotspots: [
      {
        id: 'kyriakos_s', label: 'Kyriakos', cursor: 'talk', rect: [22, 55, 22, 32], talk: 'kyriakos_siege',
        examine: 'Kyriakos ripara la sua barca col furore silenzioso di chi sa qualcosa che non dice.',
        useOn: [{ item: 'telefono', effects: STREGONERIA }],
      },
      {
        id: 'catene_porto', label: 'Le catene del porto', cursor: 'eye', rect: [0, 30, 40, 25],
        examine: 'Catene spesse come tronchi, calate a chiudere la darsena. Tengono fuori le navi turche. Tengono dentro anche noi.',
      },
      {
        id: 'galera_ferma', label: 'La galera ferma', cursor: 'eye', rect: [46, 10, 28, 40],
        examine: 'La galera veneziana, all\'ancora da mesi: senza viveri per i rematori non può più uscire in mare. Un cane da guardia troppo debole per abbaiare.',
      },
      {
        id: 'torna_mercato3', label: 'Torna al mercato', cursor: 'door', rect: [34, 38, 9, 25], goto: 'market_siege',
        examine: 'La salita verso il mercato.',
      },
    ],
  },

  // ═══ ATTO III — Le mura sotto il cannone ═══
  walls_siege: {
    id: 'walls_siege', title: 'Le mura — agosto 1571', image: img('scenes/walls_siege.jpg'), ambient: 'wind',
    onEnter: [
      {
        once: 'intro_walls3', effects: [
          { type: 'narration', text: 'Agosto 1571. Undici mesi di assedio: sortite, mine, carestia. I bastioni tengono ancora, ma la polvere da sparo è finita, e con lei il rumore dei cannoni. Il silenzio, sulle mura, è la cosa più spaventosa che abbia mai sentito.' },
          { type: 'dialogue', id: 'bragadin_siege' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'bragadin_s', label: 'Il capitano Bragadin', cursor: 'talk', rect: [45, 15, 17, 50], talk: 'bragadin_siege',
        examine: 'Marcantonio Bragadin. Un anno fa contava i sacchi di grano: adesso conta i giorni. Ha la stessa schiena dritta di allora.',
      },
      {
        id: 'cannoni_muti', label: 'I cannoni muti', cursor: 'eye', rect: [0, 30, 30, 40],
        examine: 'Bronzo freddo. Le ultime polveri sono andate a giugno, per respingere l\'ultima mina. Adesso i cannoni sono solo un modo elegante di dire: è finita.',
      },
      {
        id: 'campo_turco', label: 'L\'accampamento ottomano', cursor: 'eye', rect: [45, 55, 55, 42],
        examine: 'Tende rosse a perdita d\'occhio, e in mezzo il padiglione di Lala Mustafa Pascià. So cosa succederà lì dentro, il 5 agosto. L\'ho letto quattrocentocinquantasei anni dopo. Vorrei non averlo mai letto.',
      },
      {
        id: 'alba_5agosto', label: 'L\'alba del 5 agosto', cursor: 'talk', rect: [70, 25, 28, 40], talk: 'scelta_finale',
        cond: { flag: 'resa_decisa' },
        examine: 'Il sole sta sorgendo sul giorno che conosco da sempre. È ora di scegliere dove essere.',
      },
      {
        id: 'torna_cortile3', label: 'Scendi in cortile', cursor: 'door', rect: [0, 58, 14, 40], goto: 'courtyard',
        examine: 'Le scale che riportano giù, al cortile.',
      },
    ],
  },

  // ═══ ATTO III — Il campo di Mustafa (finale negativo) ═══
  surrender_camp: {
    id: 'surrender_camp', title: 'L\'accampamento di Mustafa Pascià', image: img('scenes/surrender_camp.jpg'), ambient: 'wind',
    onEnter: [
      {
        once: 'intro_camp', effects: [
          { type: 'narration', text: 'Il campo ottomano: un mare di tende rosse, cavalli, fuochi. E in mezzo, il padiglione del pascià, grande come una chiesa. Il seguito di Bragadin avanza in silenzio. Io sono l\'ultimo della fila, e il mio cuore batte più forte dei tamburi.' },
          { type: 'dialogue', id: 'cerimonia' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'seguito_campo', label: 'Il seguito del capitano', cursor: 'talk', rect: [10, 40, 25, 45], talk: 'cerimonia',
        examine: 'Gli uomini di Bragadin, in fila verso il padiglione. Ognuno di loro ha un nome, una casa, una madre. Nessuno di loro tornerà.',
      },
      {
        id: 'padiglione', label: 'Il padiglione del pascià', cursor: 'eye', rect: [30, 20, 40, 50],
        examine: 'Dentro quella tenda, tra pochi minuti, la storia scriverà una delle sue pagine più nere. Ci sono entrato con le mie gambe.',
      },
      {
        id: 'giannizzeri', label: 'I giannizzeri', cursor: 'eye', rect: [0, 30, 25, 55],
        examine: 'Immobile come statue, e altrettanto pietosi. Non guardano noi: guardano il segnale che ancora non è arrivato.',
      },
    ],
  },

  // ═══ ATTO III — Il sacco del quartiere greco ═══
  quarter_fire: {
    id: 'quarter_fire', title: 'Il quartiere greco — il sacco', image: img('scenes/quarter_fire.jpg'), ambient: 'wind',
    onEnter: [
      {
        once: 'intro_quarter', effects: [
          { type: 'narration', text: 'Il mio quartiere. Le case bianche e le porte blu, la santella della Panagia, i vicoli dove i bambini giocavano a "veneziani e turchi". Stanotte non è più il mio quartiere: è una trappola di fumo e grida. E da qualche parte, qui in mezzo, c\'è ancora una strada per uscirne vivi.' },
          { type: 'dialogue', id: 'sacco' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'eleni_q', label: 'Eleni', cursor: 'talk', rect: [40, 20, 20, 45], talk: 'sacco',
        examine: 'Eleni, il viso rigato dalla cenere. Finché siamo insieme, una strada per uscirne vivi la troviamo.',
      },
      {
        id: 'santella_fuoco', label: 'La santella della Panagia', cursor: 'eye', rect: [72, 12, 26, 45],
        examine: 'Il lumino brucia ancora: qualcuno ha cambiato i fiori perfino oggi. Ogni. Giorno. Se c\'è una cosa che i turchi non prenderanno, è questa.',
      },
      {
        id: 'vicoli_fuoco', label: 'I vicoli', cursor: 'eye', rect: [38, 40, 25, 25],
        examine: 'Fumo, grida, porte sfondate. I bambini che giocavano a "veneziani e turchi": spero che stiano correndo più veloci di quanto giocassero.',
      },
    ],
  },

  // ═══ ATTO III — La porta bassa ═══
  ruins_door: {
    id: 'ruins_door', title: 'Il corridoio — la porta bassa', image: img('scenes/ruins_door.jpg'), ambient: 'room',
    onEnter: [
      { once: 'intro_ruins', effects: [{ type: 'narration', text: 'Il corridoio del castello: lo riconoscerei tra mille. La stessa pietra, lo stesso odore di calce e fumo. E in fondo, lei: la porta bassa. Troppo bassa. Ci sono passato quattrocentocinquantasei anni fa — o domani mattina, dipende dai punti di vista. Dietro di me, voci turche e passi che corrono.' }] },
    ],
    hotspots: [
      {
        id: 'porta_bassa', label: 'La porta bassa', cursor: 'door', rect: [30, 25, 40, 60],
        examine: 'La porta dove tutto è cominciato. Chino la testa, entro —',
        effects: [
          { type: 'narration', text: 'Chino la testa per passare sotto l\'architrave, proprio come quel giorno. E proprio come quel giorno, il mio naso sbaglia i conti di qualche centimetro...' },
          { type: 'narration', text: 'BAM.' },
          { type: 'narration', text: 'Buio. Poi voci. Una lingua che conosco benissimo, perché è la mia. Una mano che mi scuote. Una voce di donna: "Signore! Si è svegliato! Chiamate la guida!"' },
          { type: 'flag', key: 'ritorno_2026' },
          { type: 'sound', id: 'fall' },
          { type: 'scene', id: 'modern_2026' },
        ],
      },
      {
        id: 'corridoio_torcia', label: 'Le torce', cursor: 'eye', rect: [0, 10, 20, 45],
        examine: 'Le torce tremano: fuori, la città sta morendo. Ma questo corridoio, in qualche modo, è fuori dal tempo. Lo è sempre stato.',
      },
    ],
  },

  // ═══ ATTO III — Epilogo: Famagosta 2026 ═══
  modern_2026: {
    id: 'modern_2026', title: 'Famagosta — 2026', image: img('scenes/modern_2026.jpg'), ambient: 'sea',
    onEnter: [
      {
        once: 'intro_modern', effects: [
          { type: 'narration', text: 'Apro gli occhi: sole, un cartello turistico, una scolaresca che ride. Il castello di Famagosta. Il MIO castello — solo che adesso ha i corrimano e i pannelli in plexiglass. È successo di nuovo. Sono tornato.' },
          { type: 'narration', text: 'Valeria arriva di corsa: "Leonardo! Mezz\'ora che ti cerchiamo! Sei caduto? Ti sei fatto male?" Mezz\'ora. Quattordici mesi per me, mezz\'ora per il mondo. Le sorrido. Non saprei nemmeno da dove cominciare a spiegare.' },
        ],
      },
    ],
    hotspots: [
      {
        id: 'guida_2026', label: 'Valeria, la guida', cursor: 'eye', rect: [0, 30, 18, 50],
        examine: 'Valeria mi fa la predica: "Nei castelli medievali le porte sono BASSE, ci si china sempre!". Lo so, Valeria. Lo so meglio di chiunque altro al mondo.',
      },
      {
        id: 'telefono_2026', label: 'Il telefono', cursor: 'hand', rect: [20, 60, 12, 22],
        examine: 'Riaccendo il telefono: 47% di batteria, trenta notifiche, data di oggi. Apro la galleria: l\'ultima foto sono io davanti alle mura, scattata prima della "caduta". Quelle mura. Le guardo DAVVERO, adesso.',
      },
      {
        id: 'ulivo_2026', label: 'Qualcosa in tasca', cursor: 'hand', rect: [36, 55, 14, 25],
        examine: 'In tasca, qualcosa punge le dita: un ramoscello d\'ulivo, secco ma intero. Vecchio di quattrocentocinquantasei anni... o di un\'estate, dipende dai punti di vista. Non è stato un sogno. Non è MAI stato un sogno.',
        effects: [{ type: 'flag', key: 'prova_ulivo' }, { type: 'sound', id: 'memory' }],
      },
      {
        id: 'cronaca_2026', label: 'La cronaca di Calepio', cursor: 'eye', rect: [52, 60, 16, 25],
        cond: { flag: 'cronaca_promessa' },
        examine: 'Cerco la cronaca di Angelo Calepio sul telefono. C\'è, digitalizzata, alla fine del volume terzo: "...e vi fu un FORESTO, che savea le cose future, e avvisò la terra: onde molti si salvarono." Ci sono anch\'io, fra\' Angelo. Ci sono anch\'io, in quelle pagine.',
      },
      {
        id: 'eleni_2026', label: 'La ragazza della taverna', cursor: 'talk', rect: [70, 25, 26, 60], talk: 'eleni_epilogo',
        cond: { flag: 'prova_ulivo' },
        examine: 'Una tavernetta di pesce tra i bastioni, sedie azzurre. E una ragazza che sistema i tavoli. Il cuore mi batte come quel giorno al mercato, quattrocentocinquantasei anni fa.',
      },
    ],
  },
}
