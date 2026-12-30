import type { DialogueTree } from '../types'

// ═══════════════════════════════════════════════════════════════════════════
// FAMAGOSTA 1570 — Atto I: tutti i dialoghi
// Le parole tra [[parentesi]] entrano nel glossario quando ci clicchi sopra.
// ═══════════════════════════════════════════════════════════════════════════

export const DIALOGUES: Record<string, DialogueTree> = {

  // ── PROLOGO: la guida turistica ──────────────────────────────────────────
  guida: {
    id: 'guida',
    entries: [{ node: 'g0' }],
    nodes: {
      g0: {
        speaker: 'guida',
        text: 'Benvenuti alla cittadella di Famagosta! Tra queste mura i veneziani scrissero una delle pagine più drammatiche del Cinquecento. Prima di entrare: ci sono domande?',
        choices: [
          { text: 'Perché la chiamano "Torre di Otello"?', next: 'g_otello', hideOnFlag: 'ask_otello' },
          { text: 'Come finì l\'assedio del 1571?', next: 'g_asedio', hideOnFlag: 'ask_asedio' },
          { text: 'Le mura sono ancora quelle originali?', next: 'g_mura', hideOnFlag: 'ask_mura' },
          { text: 'Nessuna domanda, grazie.', next: 'g_fine' },
        ],
      },
      g_otello: {
        speaker: 'guida',
        text: 'Bella domanda! La tradizione vuole che Shakespeare si sia ispirato a Cristoforo Moro, luogotenente veneto di Cipro: un capitano, una moglie, la gelosia... Vi suona familiare?',
        effects: [{ type: 'flag', key: 'ask_otello' }, { type: 'memory', id: 'otello' }, { type: 'sound', id: 'memory' }],
        next: 'g0',
      },
      g_asedio: {
        speaker: 'guida',
        text: 'Male. Malissimo. Famagosta resisté undici mesi, poi si arrese a patti. Mustafa Pascià promise la vita ai difensori... e ruppe ogni patto. Il 17 agosto 1571 Marcantonio Bragadin fu scorticato vivo in quella piazza. La sua pelle, impagliata, fu mandata a Costantinopoli come trofeo.',
        effects: [{ type: 'flag', key: 'ask_asedio' }, { type: 'memory', id: 'bragadin' }, { type: 'sound', id: 'memory' }],
        next: 'g0',
      },
      g_mura: {
        speaker: 'guida',
        text: 'Sì, quasi tutte. E pensate: non caddero mai in battaglia. Nessun assalto ottomano riuscì mai a espugnarle. La città si arrese per fame, non per le cannonate.',
        effects: [{ type: 'flag', key: 'ask_mura' }, { type: 'memory', id: 'mura' }, { type: 'sound', id: 'memory' }],
        next: 'g0',
      },
      g_fine: {
        speaker: 'guida',
        text: 'Bene! Allora: il gruppo si ritrova tra venti minuti al pullman. E mi raccomando, attenti alle porte basse delle casematte: i veneziani erano più bassi di noi! (ride)',
        effects: [{ type: 'memory', id: 'porte' }, { type: 'flag', key: 'guida_done' }, { type: 'sound', id: 'memory' }],
        end: true,
      },
    },
  },

  // ── L\'INTERROGATORIO: sier Zorzi ────────────────────────────────────────
  zorzi_inter: {
    id: 'zorzi_inter',
    entries: [{ node: 'z0' }],
    nodes: {
      z0: {
        speaker: 'zorzi',
        text: '[[Desso]] te me conti tutto, [[foresto]]. Chi [[xe]] ti, e da ndove vien? Parla, che la pazienza no la xe la mia virtù.',
        effects: [{ type: 'word', id: 'desso' }, { type: 'word', id: 'foresto' }, { type: 'word', id: 'xe' }],
        choices: [
          { text: '"Sono... Leonardo. Un mercante. Vengo da Venezia."', next: 'z_merc' },
          { text: '"Ho sbattuto la testa... non ricordo bene."', next: 'z_botta' },
          { text: '"Non credereste mai alla verità."', next: 'z_indovin' },
        ],
      },
      z_merc: {
        speaker: 'zorzi',
        text: 'Da Venezia? Co\' quela voce lì? Ti no parla gnanca venexian, [[putelo]]. Un mercante... de cossa, poi?',
        effects: [{ type: 'suspicion', delta: 20 }, { type: 'word', id: 'putelo' }],
        choices: [
          { text: '"Viva San Marco!" (ti giochi l\'unica cosa che sai per certa)', next: 'z_sanmarco', cond: { memory: 'mura' } },
          { text: '"Viva San Marco!"', next: 'z_sanmarco' },
          { text: '"Mia madre era greca. Sono cresciuto lontano, molto lontano."', next: 'z_grego' },
        ],
      },
      z_sanmarco: {
        speaker: 'zorzi',
        text: '...San Marco, sì. Almeno el Leon lo conossi. (si gratta la barba) Ben. Ma i oci te li tegnemo adosso, [[foresto]].',
        effects: [{ type: 'suspicion', delta: -10 }],
        next: 'z_sack',
      },
      z_grego: {
        speaker: 'zorzi',
        text: 'Un grego-venezian... [[ostrega]], de ste parte ne riva de tutti i colori. Sarà vero, sarà no.',
        effects: [{ type: 'suspicion', delta: 5 }, { type: 'word', id: 'ostrega' }],
        next: 'z_sack',
      },
      z_botta: {
        speaker: 'piero',
        text: 'Povero fiol... el gà ciapà na botta in testa, sier Zorzi. Ghe xe anca el segno, guardà qua.',
        next: 'z_botta2',
      },
      z_botta2: {
        speaker: 'zorzi',
        text: 'Na botta, sa. Comoda, na botta: la spiega tutto e la no spiega niente.',
        effects: [{ type: 'suspicion', delta: 10 }],
        next: 'z_sack',
      },
      z_indovin: {
        speaker: 'zorzi',
        text: 'Ah no? (si avvicina) A mi le verità strane le me piase. Provela, la tua verità. Ma se ti xe un spion turco, qua drento te marcisssi.',
        effects: [{ type: 'suspicion', delta: 25 }],
        choices: [
          { text: '"Sono Leonardo, un mercante. Vengo da Venezia."', next: 'z_merc' },
          { text: '"Ho sbattuto la testa. È tutto quello che so."', next: 'z_botta' },
        ],
      },
      z_sack: {
        speaker: 'zorzi',
        text: 'E desso... (indica lo zaino) cossa xe quel saco strano che te porti drio?',
        choices: [
          { text: '(Mostra l\'opuscolo) "Solo carta. Disegni di... viaggi."', next: 'z_carta' },
          { text: '"Roba da poco. Vestiti, carte vecchie."', next: 'z_controlla' },
          { text: '(Tira fuori il telefono e lo accendi)', next: 'z_phone' },
        ],
      },
      z_carta: {
        speaker: 'zorzi',
        text: '(sfoglia, stupito) Carta stampada cussì fina... Roba da stampador de lusso, questa. Tenitela, che a mi la carta me ven mal de testa.',
        effects: [{ type: 'memory', id: 'pianta' }, { type: 'sound', id: 'memory' }],
        next: 'z_fine',
      },
      z_controlla: {
        speaker: 'zorzi',
        text: 'Veremo. Piero, catar fora tutto e serrarlo in te la cassa del [[magazen]]. Se xe robba de valore, ghe la rendemo. Se xe robba de spia... peggio per elo.',
        effects: [{ type: 'word', id: 'magazen' }],
        next: 'z_fine',
      },
      z_phone: {
        speaker: 'zorzi',
        text: '(lo schermo si accende) LUX IN TENEBRIS! (indietreggia, si fa il segno della croce) FUSSO! STRAGON! CIAPA LO! BRUSE LO PRIMA CHE\'L NE STREGHI TUTTI!',
        effects: [
          { type: 'gameover', title: 'Stregoneria!', text: 'Lo schermo acceso ti è costato caro. Ti trascinano nelle segrete gridando "stregone", e nessuno ascolta le tue spiegazioni. Alcune cose del futuro devono restare nascoste.' },
        ],
      },
      z_fine: {
        speaker: 'zorzi',
        text: 'Piero! Portelo in [[magazen]], daghe [[ghe]] dei [[strassi]], e che no fasa schersi. E ti, [[foresto]]: un passo falso, e te buto in mar co na piera al colo.',
        effects: [
          { type: 'word', id: 'strassi' }, { type: 'word', id: 'ghe' },
          { type: 'flag', key: 'interrogation_done' },
          { type: 'checkpoint' },
          { type: 'narration', text: 'Piero mi prende sottobraccio con un sorriso. "Andemo, che i strassi i xe mejo de quela roba strana che te ghe indosso." Il magazzino è oltre il corridoio.' },
        ],
        end: true,
      },
    },
  },

  // ── Sala delle guardie, dopo l\'interrogatorio ───────────────────────────
  zorzi_guard: {
    id: 'zorzi_guard',
    entries: [
      { node: 'zg_act2', cond: { flag: 'act2' } },
      { node: 'zg_after', cond: { flag: 'interrogation_done' } },
    ],
    nodes: {
      zg_act2: {
        speaker: 'zorzi',
        text: 'Aò, foresto. Te xe meritào el portone, disi? Ben. Ma in sità tiente basa la cresta: co la flota in mar, bastona prima e interoga dopo. Anca mi, che te conosso.',
        end: true,
      },
      zg_after: {
        speaker: 'zorzi',
        text: 'Ti xe ancora qua? El magazen xe in fondo al coridor, a destra. Móviti, che qua no se sta con le man in man.',
        end: true,
      },
    },
  },

  piero_guard: {
    id: 'piero_guard',
    entries: [
      { node: 'pg_act2', cond: { flag: 'act2' } },
      { node: 'pg0' },
    ],
    nodes: {
      pg_act2: {
        speaker: 'piero',
        text: 'Foresto! La penna! La scrive ANCORA! El scrivan del vescovo el me gà dà tre scudi d\'argento, tre, co la promessa de no dirghe dove la gò ciapada. Ti xe el mio porta-fortuna, no lo sapevi?',
        end: true,
      },
      pg0: {
        speaker: 'piero',
        text: 'No sta\' ver paura del sergente: el barufa tanto, ma el xe bon. Vien, che te fazzo veder el magazen.',
        end: true,
      },
    },
  },

  // ── Cortile: Piero e lo scambio ──────────────────────────────────────────
  piero_cortile: {
    id: 'piero_cortile',
    entries: [
      { node: 'pc_chat', cond: { flag: 'dressed' } },
      { node: 'pc_trade' },
    ],
    nodes: {
      pc_trade: {
        speaker: 'piero',
        text: 'Ecchelo, el [[foresto]]! I [[strassi]] ghe li gò, ma... (si gratta) el sergente el dise che tutto el gà un prezzo. Cossa me dai in scambio, ti?',
        choices: [
          { text: '(Dagli la penna a sfera)', next: 'pc_penna', cond: { item: 'penna' } },
          { text: '"Non ho niente da darti."', next: 'pc_niente' },
        ],
      },
      pc_penna: {
        speaker: 'piero',
        text: '(la prova sul palmo della mano) [[Ostrega]]...! La scrive sensa inciostro! Co\' sta roba qua el scrivan el me paga in [[scudi]] d\'argento! Tiè, i strassi xe tosi. Metiteli, [[desso]]!',
        effects: [
          { type: 'unitem', id: 'penna' },
          { type: 'flag', key: 'dressed' },
          { type: 'word', id: 'scudi' },
          { type: 'sound', id: 'take' },
          { type: 'narration', text: 'Mi cambio dietro le botti. Calze di lana, camicia ruvida, giubba consunta: puzzo di fumo e di cavallo, ma finalmente sembro uno di loro. Tengo lo zaino ben nascosto sotto la giubba.' },
        ],
        end: true,
      },
      pc_niente: {
        speaker: 'piero',
        text: 'Niente? (sospira) Alora niente strassi, che vusto che ghe faza. Torna quando te ghe qualcosa de interessante.',
        end: true,
      },
      pc_chat: {
        speaker: 'piero',
        text: 'Aò! Co\' quei strassi te par quasi un de noaltri! Cossa vuto [[saver]], [[foresto]]?',
        effects: [{ type: 'word', id: 'saver' }],
        choices: [
          { text: '"Dove siamo, esattamente?"', next: 'pc_dove', hideOnFlag: 'ask_dove' },
          { text: '"Che anno è?"', next: 'pc_anno', hideOnFlag: 'ask_anno' },
          { text: '"Come ti chiami?"', next: 'pc_nome', hideOnFlag: 'ask_nome' },
          { text: '"Niente, grazie Piero."', next: 'pc_bye' },
        ],
      },
      pc_dove: {
        speaker: 'piero',
        text: 'Castel de Famagosta, isola de Cipro, dominio de la Serenissima! No lo sa nisun? Tuti i lo sa! (ride)',
        effects: [{ type: 'flag', key: 'ask_dove' }],
        next: 'pc_chat',
      },
      pc_anno: {
        speaker: 'piero',
        text: 'El mile-cinquecento-settanta, [[putelo]]. (ti guarda storto) T\'a\' ciapà proprio na gran botta in testa, ti.',
        effects: [
          { type: 'flag', key: 'ask_anno' },
          { type: 'narration', text: 'Millecinquecentosettanta. L\'ho sentito con le mie orecchie. Un anno prima della fine. La guida... le mura... Bragadin è ancora vivo. Devo sedermi un momento.' },
        ],
        next: 'pc_chat',
      },
      pc_nome: {
        speaker: 'piero',
        text: 'Piero da Treviso, fante de la Serenissima, tre [[scudi]] al mese e mai visti! (ride) E ti te ciami...? No, lassà star: per mi ti xe "el foresto" e basta.',
        effects: [{ type: 'flag', key: 'ask_nome' }],
        next: 'pc_chat',
      },
      pc_bye: {
        speaker: 'piero',
        text: 'Va ben, [[foresto]]. Se te serve qualcosa, mi son qua. De solito a far niente, ma son qua.',
        end: true,
      },
    },
  },

  // ── Cortile: ordini di Zorzi ─────────────────────────────────────────────
  zorzi_cortile: {
    id: 'zorzi_cortile',
    entries: [
      { node: 'zc_done', cond: { flag: 'isepo_fatto' } },
      { node: 'zc_order', cond: { flag: 'dressed' } },
      { node: 'zc_vestiti' },
    ],
    nodes: {
      zc_vestiti: {
        speaker: 'zorzi',
        text: 'Vístite prima, che te par un mato scappà dal manicomio. Ghe xe Piero coi strassi, là in cortil.',
        end: true,
      },
      zc_order: {
        speaker: 'zorzi',
        text: 'Aò, foresto, zà che te xe vestio da omo, farte utile: el vecio Isepo el monta de guardia su le mura e el crepa de séte. Porteghe un secio d\'aqua dal pozo. La corda la xe rota: ingegnate.',
        end: true,
      },
      zc_done: {
        speaker: 'zorzi',
        text: 'Ben, almeno a qualcosa ti servi. (ti squadra) El [[castelan]] el te vol veder: el xe sotto al portico. No far figuraze, che me ghe rimetto mi.',
        effects: [{ type: 'word', id: 'castelan' }, { type: 'flag', key: 'querini_open' }],
        end: true,
      },
    },
  },

  // ── Isepo, il vecchio soldato ────────────────────────────────────────────
  isepo: {
    id: 'isepo',
    entries: [
      { node: 'i_grazie', cond: { flag: 'isepo_fatto' } },
      { node: 'i_sete' },
    ],
    nodes: {
      i_sete: {
        speaker: 'piero', // nessun ritratto dedicato: uso un testo parlato generico
        text: '(il vecchio soldato tossisce) "Aqua... ghe vol aqua, putelo. Ste mura le xe un forno."',
        end: true,
      },
      i_grazie: {
        speaker: 'piero',
        text: '(Isepo si asciuga la bocca) "Che\'l Signor te lo renda, [[putelo]]. Se tutti i foresti i fusse come ti..."',
        end: true,
      },
    },
  },

  // ── Il castellano e la lettera greca ─────────────────────────────────────
  querini: {
    id: 'querini',
    entries: [
      { node: 'q_after', cond: { flag: 'has_pass' } },
      { node: 'q0', cond: { flag: 'querini_open' } },
      { node: 'q_blocco' },
    ],
    nodes: {
      q_blocco: {
        speaker: 'querini',
        text: '(ti fissa dall\'alto in basso) Nove facce no me piasen, de sti tempi. Torna dal sergente, [[foresto]].',
        end: true,
      },
      q0: {
        speaker: 'querini',
        text: 'Ti xe el foresto. Zorzi el dise che te [[saver]] letereghe. (ti porge un foglio stropicciato) Sta carta la gera adosso a un marcadante che el xurlava troppo in taverna. Mi no leso el grego. Ti?',
        choices: [
          { text: '"È greco. Mia nonna era di Corfù... Fatemi vedere."', next: 'q_letta' },
          { text: '"Non lo so leggere."', next: 'q_no' },
        ],
      },
      q_no: {
        speaker: 'querini',
        text: 'Peccà. Torna quando te xe più utile, foresto.',
        end: true,
      },
      q_letta: {
        speaker: 'querini',
        text: '(leggi lentamente) "...tre fuste a la fonda, luna nuova..." Cossa?! Fuste turchesche, soto casa nostra? [[Ostrega]]... (ti fissa a lungo) Te me xe stà utile, foresto. Forse più de quanto te imagini.',
        effects: [{ type: 'suspicion', delta: -20 }, { type: 'memory', id: 'luna_nuova' }],
        next: 'q_pass',
      },
      q_pass: {
        speaker: 'querini',
        text: 'Tiè. (ti mette in mano un dischetto di legno) El segn del [[castelan]]: co\' questo ti poi salir su le mura fin al caminamento. Và a veder el mar, che el mar el dis sempre la verità.',
        effects: [
          { type: 'item', id: 'contrassegno' },
          { type: 'flag', key: 'has_pass' },
          { type: 'sound', id: 'take' },
          { type: 'checkpoint' },
        ],
        end: true,
      },
      q_after: {
        speaker: 'querini',
        text: 'El caminamento te spetta, foresto. E ricorda: quel che te vedi de qua sora, el resta de qua sora.',
        end: true,
      },
    },
  },

  // ── Finale dell\'Atto I, sul camminamento ────────────────────────────────
  querini_finale: {
    id: 'querini_finale',
    entries: [
      { node: 'qf_loop', cond: { flag: 'finale_done' } },
      { node: 'qf0' },
    ],
    nodes: {
      qf0: {
        speaker: 'querini',
        text: 'Bel colpo d\'ocio, eh? (spalanca un braccio sul porto) Godite la vista, foresto: [[ancuo]], primo zugno del mile-cinquecento-settanta, Famagosta xe la più bela fortezza de la Serenissima.',
        effects: [{ type: 'word', id: 'ancuo' }],
        next: 'qf1',
      },
      qf1: {
        text: 'Primo giugno 1570. L\'ho sentito con le mie orecchie. Mancano poche settimane: a luglio la flotta ottomana sbarcherà a Cipro. Nicosia cadrà in settembre. E queste mura... queste mura resisteranno undici mesi, fino alla fine di Bragadin. Lo so. L\'ho saputo tutto il tempo.',
        next: 'qf2',
      },
      qf2: {
        speaker: 'querini',
        text: '(abbassa la voce) Ancuo el xe rivà un veliero da Candia. Flota turca in mar, al largo de Soria. I mercanti i parla, i preti i prega, e mi... mi me fido de ste mura. (ti guarda) Ti ghe na faccia strana, foresto. Come chi el save zà come la va a finir.',
        next: 'qf3',
      },
      qf3: {
        text: 'Non posso dirglielo. Non posso dire niente. Ma mentre il sole affonda nel mare e il leone di San Marco sbatte nel vento, una cosa è chiara: sono rimasto indietro di quattrocentocinquantasei anni. E il conto alla rovescia è già cominciato.',
        effects: [{ type: 'flag', key: 'finale_done' }, { type: 'sound', id: 'fanfare' }],
        next: 'qf_end',
      },
      qf_end: {
        speaker: 'querini',
        text: 'Và a riposar, foresto. Doman se parla de lavoro. (sorride appena) Benvegnuo a Famagosta.',
        effects: [{ type: 'actend' }],
        end: true,
      },
      qf_loop: {
        speaker: 'querini',
        text: 'Ancora qua, foresto? Godite el tramonto: da doman, se sgava.',
        end: true,
      },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════
  // ATTO II — La città prima della tempesta
  // ═══════════════════════════════════════════════════════════════════════

  // ── Querini nell'Atto II: intro, prove, udienza, finale ──────────────────
  querini_act2: {
    id: 'querini_act2',
    entries: [
      { node: 'qu_dopo', cond: { flag: 'udienza_fatta' } },
      { node: 'qu_si', cond: { item: 'appunti', memory: 'salines' } },
      { node: 'qu_no', cond: { flag: 'lettera_consegnata' } },
      { node: 'qa_later', cond: { flag: 'act2_intro' } },
      { node: 'qa0' },
    ],
    nodes: {
      qa0: {
        speaker: 'querini',
        text: 'Foresto! Secondo zorno, e ti xe ancora intiero: bon segno. (ti tira una lettera sigillata) Ghe xe un laoro per un che saver letereghe: porta sta letera a fra\' Calepio, el domenican de San Nicola. E senti qua: iera notte xe rivà un veliero da Candia — la flota turca la xe partia.',
        next: 'qa1',
      },
      qa1: {
        speaker: 'querini',
        text: '(ti mette una mano sulla spalla) Da ancuo el portone xe verto anca per ti: mostra el segn e te lassar passar. Ma ricorda: in sità ti xe soto la mia protezion. No farla pentir, la mia protezion.',
        effects: [
          { type: 'flag', key: 'act2_intro' },
          { type: 'item', id: 'lettera_querini' },
          { type: 'sound', id: 'take' },
          { type: 'narration', text: 'La flotta è partita. Un mese, forse meno. E oltre quel portone c\'è una città intera che non sa niente: il mercato, la cattedrale, il porto. La VERA Famagosta.' },
        ],
        end: true,
      },
      qa_later: {
        speaker: 'querini',
        text: 'El domenican te spetta, foresto. San Nicola, la torre più alta: no te pol perder. E se in sità ghe xe nove... mi le vogio saver prima dei altri.',
        end: true,
      },
      qu_no: {
        speaker: 'querini',
        text: 'Nove da Candia, almanacchi, taverne... ti vogio ben, foresto, ma el capitano Bragadin no el se sveja per voci. Porteme PROVE: la data scrita da chi sa le stelle, e el posto dito da chi serve el nemigo. Allora, e solo allora, te porto da lu.',
        end: true,
      },
      qu_si: {
        speaker: 'querini',
        text: '(sfoglia gli appunti di Calepio, poi ti ascolta raccontare la taverna. Impallidisce) Data e posto. Da due fonti che no se conossen. (si alza) El capitano te vol veder. DESSO. E pesa le parole, foresto: Bragadin el xe un omo giusto, ma el xe stanco, e i omeni stanchi i sbaja de furia.',
        effects: [{ type: 'flag', key: 'udienza_fissata' }],
        end: true,
      },
      qu_dopo: {
        speaker: 'querini',
        text: 'I avisi ai vilagi xe partii, le patuglie raddopiae. Tutto quel che se pol far senza romper le regole de la Serenissima. (ti guarda) Stasera se monta de guardia dopio su le mura. Vien anca ti, foresto. Me fido più dei to oci che de mità de la guarnigion.',
        effects: [{ type: 'flag', key: 'finale2_ready' }],
        end: true,
      },
    },
  },

  // ── Il mercato: la confisca del pesce ────────────────────────────────────
  confisca: {
    id: 'confisca',
    entries: [{ node: 'c0' }],
    nodes: {
      c0: {
        text: 'Al banco del pesce due guardie hanno appena rovesciato una cesta: sarde dappertutto, e una ragazza greca che gli grida in faccia senza un filo di paura.',
        next: 'c1',
      },
      c1: {
        speaker: 'eleni',
        text: 'Ta psaria mu! Il mio pesce! La tassa l\'abbiamo pagata IERI, e lo sapete! Eiste kleftes! LADRI! Ladri con l\'elmo!',
        next: 'c2',
      },
      c2: {
        text: '(la guardia più anziana alza il banco per portarlo via) "Basta, grega. La tassa se paga in scudi, no a parole. El banco se confisca."',
        choices: [
          { text: '(Mostro il contrassegno del castellano) "Questo banco non si tocca. Ordine del castello."', next: 'c_interv' },
          { text: '(Le parlo in greco, piano) "Kalimera. Respira — adesso li fermo io."', next: 'c_greco' },
          { text: '(Resto a guardare. Non sono affari miei.)', next: 'c_zitto' },
        ],
      },
      c_interv: {
        text: '(la guardia fissa il leone di legno, poi te, poi di nuovo il leone) "...El segn del castelan. Come lo gà un foresto, stò segn... (sputa per terra) Va ben. Ma doman, el banco paga dopio." (se ne vanno)',
        effects: [{ type: 'flag', key: 'mercato_fatto' }, { type: 'sound', id: 'take' }],
        next: 'c_grazie',
      },
      c_greco: {
        text: '(le sorrido, poi mostro il contrassegno alle guardie) "Amici del castellano. Il banco resta." (le guardie borbottano, ma il leone di legno comanda più di loro) "Andemo, andemo..."',
        effects: [{ type: 'flag', key: 'mercato_fatto' }, { type: 'word', id: 'kalimera' }, { type: 'sound', id: 'take' }],
        next: 'c_grazie_greco',
      },
      c_zitto: {
        text: '(le guardie portano via il banco e il pesce. La ragazza resta ferma, i pugni chiusi, gli occhi lucidi e duri. Quando incrocia il tuo sguardo, non dice niente. Non deve dirlo.)',
        effects: [{ type: 'flag', key: 'mercato_zitto' }, { type: 'suspicion', delta: 0 }],
        end: true,
      },
      c_grazie: {
        speaker: 'eleni',
        text: '(mi fissa a lungo) Aspetta. Tu. [[Xenos]]. Perché lo hai fatto? Nessuno fa niente per noi. Nessuno che parli il veneto, almeno.',
        effects: [{ type: 'word', id: 'xenos' }, { type: 'flag', key: 'eleni_conosciuta' }],
        next: 'c_present',
      },
      c_grazie_greco: {
        speaker: 'eleni',
        text: '(sgrana gli occhi, poi ride — una risata piena) Μιλάς ελληνικά! Parli greco! Uno [[xenos]] che parla greco al mercato di Famagosta... oggi ho visto tutto. TUTTO.',
        effects: [{ type: 'word', id: 'xenos' }, { type: 'flag', key: 'eleni_conosciuta' }, { type: 'flag', key: 'eleni_greco' }],
        next: 'c_present',
      },
      c_present: {
        speaker: 'eleni',
        text: 'Eleni. Vendo il pesce di mio padre — Kyriakos, il pescatore più testardo del porto: lo dice lui stesso, eh, non sono cattiva io. E tu, [[xenos]]? Come ti chiami, e da dove vieni DAVVERO?',
        choices: [
          { text: '"Leonardo. Da... molto lontano. Più lontano di quanto credi."', next: 'c_nome' },
          { text: '"Leonardo. Mia nonna era di Corfù: il greco l\'ho imparato da lei."', next: 'c_nonna' },
        ],
      },
      c_nome: {
        speaker: 'eleni',
        text: '(sorride) "Molto lontano." Mmh. Gli uomini misteriosi o sono poeti o sono guai, e i poeti non hanno il contrassegno del castellano. (ti tende la mano) Piacere, Leonardo-da-molto-lontano.',
        next: 'c_fine',
      },
      c_nonna: {
        speaker: 'eleni',
        text: '(le si illumina il viso) Di Corfù! Kerkyra! Allora sei quasi uno di noi. Quasi. (ti tende la mano) Piacere, Leonardo-quasi-dei-nostri.',
        effects: [{ type: 'flag', key: 'eleni_nonna' }],
        next: 'c_fine',
      },
      c_fine: {
        speaker: 'eleni',
        text: 'Senti: se vuoi imparare il greco vero — non quello dei libri, quello del porto — vieni a trovarmi. E se vedi mio padre al molo... (sospira) abbi pazienza con lui. Lui con i veneti non ne ha più, di pazienza. [[Efcharisto]], Leonardo.',
        effects: [{ type: 'word', id: 'efcharisto' }],
        end: true,
      },
    },
  },

  // ── Eleni fredda (chi è rimasto a guardare) ──────────────────────────────
  eleni_freda: {
    id: 'eleni_freda',
    entries: [{ node: 'ef0' }],
    nodes: {
      ef0: {
        speaker: 'eleni',
        text: '(ti squadra, fredda come il marmo del banco) Cosa vuoi? Comprare? Non c\'è più NIENTE da comprare, grazie ai tuoi amici con l\'elmo. E grazie anche a chi guarda e non fa niente.',
        choices: [
          { text: '"Hai ragione. Lascia che rimedi: domani il banco lo risolleviamo insieme, con queste mani."', next: 'ef1' },
          { text: '"...Scusa."', next: 'ef2' },
        ],
      },
      ef1: {
        speaker: 'eleni',
        text: '(ti studia a lungo. Poi sospira, e il ghiaccio si incrina) ...Torna domani, [[xenos]]. Vedremo se le tue parole hanno le braccia. Io sono Eleni. Mio padre è Kyriakos, al porto: non dirgli che mi hai vista piangere, o ti butta in mare.',
        effects: [
          { type: 'flag', key: 'eleni_conosciuta' }, { type: 'word', id: 'xenos' },
          { type: 'narration', text: 'Giorno dopo giorno, una cesta alla volta, il banco è tornato in piedi. E con esso, qualcos\'altro.' },
        ],
        end: true,
      },
      ef2: {
        speaker: 'eleni',
        text: '(annuisce appena, e torna alle sue reti) "Scusa" non ripaga il pesce, straniero. Ma è più di quanto dice la maggior parte della gente.',
        end: true,
      },
    },
  },

  // ── Eleni al mercato (dopo la confisca) ──────────────────────────────────
  eleni_mercato: {
    id: 'eleni_mercato',
    entries: [{ node: 'em0' }],
    nodes: {
      em0: {
        speaker: 'eleni',
        text: '[[Kalimera]], [[xenos]]! (sistema il pesce sul marmo) Il banco è ancora qui, merito tuo. Cosa ti porta al mercato oggi?',
        choices: [
          { text: '"Insegnami il greco del porto." (lezione)', next: 'em_lezione', cond: { notFlag: 'lezione1' } },
          { text: '"Parlami di tuo padre."', next: 'em_padre', hideOnFlag: 'ask_padre' },
          { text: '"Cosa si dice in giro? Al porto, intendo."', next: 'em_voci', cond: { notFlag: 'eleni_hint_taverna' } },
          { text: '"Solo di vedere come stai."', next: 'em_dolce' },
        ],
      },
      em_lezione: {
        speaker: 'eleni',
        text: 'Ah, vuoi studiare? Benissimo, signor professore-dei-miei-stivali. Regola uno: [[nai]] è SÌ, anche se suona come un no. Regola due: [[ohi]] è no. Regola tre: se un pescatore ti dice "[[thalassa]]" con QUEL tono, non sta parlando del mare. Sta parlando della sua vita.',
        effects: [
          { type: 'word', id: 'nai' }, { type: 'word', id: 'ohi' }, { type: 'word', id: 'thalassa' },
          { type: 'flag', key: 'lezione1' },
        ],
        next: 'em0',
      },
      em_padre: {
        speaker: 'eleni',
        text: '(abbassa la voce) Kyriakos. Cinquant\'anni di mare e tre barche: una persa in una tempesta, una requisita dai veneziani "per necessità della Serenissima" e mai ripagata, una sola rimasta. Lui dice: i turchi non possono essere peggio. Io... io non lo so, Leonardo. Tu che ne pensi?',
        effects: [{ type: 'flag', key: 'ask_padre' }],
        next: 'em0',
      },
      em_voci: {
        speaker: 'eleni',
        text: '(si avvicina, voce bassa) Da quando hanno arrestato quel mercante — quello della lettera, lo sai? — i suoi soci non dormono. Si incontrano la notte alla taverna del Barilotto, sul molo, nel retro. Parlano basso e in due lingue. Se vuoi sapere cosa bolle in pentola... ma non l\'ho detto io.',
        effects: [{ type: 'flag', key: 'eleni_hint_taverna' }, { type: 'sound', id: 'memory' }],
        next: 'em0',
      },
      em_dolce: {
        speaker: 'eleni',
        text: '(arrossisce appena, poi ti lancia una sarda) Tieniti questa, poeta. E vattene prima che mio padre ti veda parlare con me: per lui sei comunque un veneto, contrassegno o no.',
        end: true,
      },
    },
  },

  // ── Kyriakos al porto ────────────────────────────────────────────────────
  kyriakos: {
    id: 'kyriakos',
    entries: [
      { node: 'k_caldo', cond: { flag: 'villaggio_salvato' } },
      { node: 'k0' },
    ],
    nodes: {
      k0: {
        speaker: 'kyriakos',
        text: '(non alza lo sguardo dalla rete) Ti kanis tin vardia mu, veneto? Hai il segno del castello addosso: lo vedo da qui. Lo vedono tutti. Cosa vuoi da un vecchio pescatore?',
        choices: [
          { text: '"Kalimera, Kyriakos. Eleni mi ha parlato di te."', next: 'k_eleni', cond: { flag: 'eleni_conosciuta' } },
          { text: '"Non andare a pescare verso le Saline, ai primi di luglio."', next: 'k_avviso' },
          { text: '"Niente. Solo... buon mare."', next: 'k_buonmare' },
        ],
      },
      k_eleni: {
        speaker: 'kyriakos',
        text: '(alza lo sguardo, lento) Ah. Sei TU lo [[xenos]]. Quello del banco. (pausa lunga) Eleni dice che parli greco. A ME non parlare greco, però: con me parla chiaro, come un uomo. Cosa vuoi?',
        choices: [
          { text: '"Di dirti una cosa da uomo a uomo: ai primi di luglio, resta lontano dalle Saline."', next: 'k_avviso' },
          { text: '"Solo conoscerti. Pesco anche io, da... lontano."', next: 'k_pesca' },
        ],
      },
      k_pesca: {
        speaker: 'kyriakos',
        text: '(sbuffa, quasi un sorriso) Tu non peschi niente, con quelle mani. Mani da scrivano. (torna alla rete) Ma almeno non menti sulle tue mani. È già qualcosa.',
        end: true,
      },
      k_avviso: {
        speaker: 'kyriakos',
        text: '(si alza in piedi, e per la prima volta ti guarda DAVVERO) E adesso un uomo del castello mi dice DOVE pescare?! La [[thalassa]] è di tutti! Da prima di Venezia, da prima dei Lusignano! Vattene. VAT-TE-NE.',
        effects: [{ type: 'flag', key: 'kyriakos_avvisato' }, { type: 'word', id: 'thalassa' }],
        next: 'k_avviso2',
      },
      k_avviso2: {
        text: '(ma mentre ti giri, la sua voce cambia — solo per un secondo, solo un filo) "...perché proprio le Saline, veneto? Perché proprio ai primi di luglio?"',
        choices: [
          { text: '"Perché quella notte ci saranno navi che non sono mercantili."', next: 'k_fine1' },
          { text: '"Fidati di me come Eleni si fida."', next: 'k_fine2', cond: { flag: 'eleni_greco' } },
        ],
      },
      k_fine1: {
        speaker: 'kyriakos',
        text: '(ti fissa a lungo, poi torna alla rete senza rispondere. Ma le sue mani, sulle maglie, si sono fermate.)',
        effects: [{ type: 'flag', key: 'kyriakos_seme' }],
        end: true,
      },
      k_fine2: {
        speaker: 'kyriakos',
        text: '(sputa in mare) Eleni si fida troppo. Ha preso da sua madre. (pausa) ...Ti terrò a mente, [[xenos]]. Solo perché lei dice che hai il cuore greco. Vai.',
        effects: [{ type: 'flag', key: 'kyriakos_seme' }],
        end: true,
      },
      k_buonmare: {
        speaker: 'kyriakos',
        text: '(grugnisce qualcosa che potrebbe essere un saluto. O un\'imprecazione. Con Kyriakos è sempre difficile dirlo.)',
        end: true,
      },
      k_caldo: {
        speaker: 'kyriakos',
        text: 'Lo [[xenos]]. (ti tende una mano enorme e ruvida) Al villaggio alto sono tutti vivi. TUTTI. Kyriakos non dimentica. Tu hai il cuore greco, veneto. [[Filos]].',
        effects: [{ type: 'word', id: 'filos' }],
        end: true,
      },
    },
  },

  // ── Fra' Calepio e l'almanacco ───────────────────────────────────────────
  calepio: {
    id: 'calepio',
    entries: [
      { node: 'cal_almanacco', cond: { flag: 'lettera_consegnata', notFlag: 'almanacco_fatto' } },
      { node: 'cal_dopo', cond: { flag: 'almanacco_fatto' } },
      { node: 'cal0' },
    ],
    nodes: {
      cal0: {
        speaker: 'calepio',
        text: '(alza lo sguardo dal codice, gli occhi miti e sveglissimi) Benvenuto, figliolo. Una lettera del castellano portata da un uomo che non conosco... con le mani di chi non ha mai remato né zappato. Interessante. Sono fra\' Angelo Calepio. E tu sei "el foresto", vero? La fortezza parla di te da tre giorni.',
        choices: [
          { text: '(Consegno la lettera) "Da parte di sier Querini, padre."', next: 'cal_lettera', cond: { item: 'lettera_querini' } },
        ],
      },
      cal_lettera: {
        speaker: 'calepio',
        text: '(rompe il sigillo, legge, sorride) "Vi mando uno che sa le lettere greche." Ah! Il lettore della missiva intercettata! (ti squadra come un manoscritto raro) Figliolo, sai il greco. Io ho un codice greco che mi tormenta da un mese. Facciamo così: tu aiuti me, io aiuto te. Che ne dici?',
        effects: [{ type: 'unitem', id: 'lettera_querini' }, { type: 'flag', key: 'lettera_consegnata' }, { type: 'sound', id: 'take' }],
        next: 'cal_codice',
      },
      cal_codice: {
        speaker: 'calepio',
        text: '(ti spinge davanti una pergamena) L\'iscrizione in calce, quella in maiuscolo. Il mio greco è da biblioteca, il tuo è...?',
        next: 'cal_codice2',
      },
      cal_codice2: {
        text: '(leggi) "ΤΩΙ ΧΡΟΝΩΙ ΠΑΝΤΑ ΝΙΚΑ"... "Al tempo, ogni cosa si rivela." (Calepio batte le palpebre, poi scrive furiosamente) Perfetto. PERFETTO. Un motto da cronista! Figliolo, hai appena pagato qualsiasi favore. Chiedi.',
        next: 'cal_almanacco',
      },
      cal_almanacco: {
        speaker: 'calepio',
        text: 'Un almanacco? (sorride) Domanda strana per un mercante. Ma io ADORO le domande strane. (sfoglia, sfoglia, si ferma) Eccolo: la prossima luna nuova cade la notte del... DUE LUGLIO. Tra un mese esatto. (alza gli occhi) E adesso mi dirai perché la luna nuova ti toglie il sonno.',
        choices: [
          { text: '"Perché quella notte i turchi saranno alla fonda. Alle Saline di Larnaca."', next: 'cal_verita' },
          { text: '"La lettera del mercante: \'tre fuste alla fonda, luna nuova\'. Non era contrabbando. Era una ricognizione."', next: 'cal_deduzione' },
        ],
      },
      cal_verita: {
        speaker: 'calepio',
        text: '(silenzio lunghissimo. Poi ti fissa, e il sorriso è sparito) Tu non stai deducendo, figliolo. Tu LO SAI. Come si sa che il sole sorgerà. (si fa il segno della croce) Non so cosa sei, Leonardo-da-molto-lontano. Ma se quello che dici è vero... Dio ti ha mandato qui per un motivo.',
        effects: [{ type: 'flag', key: 'calepio_sospetta' }, { type: 'suspicion', delta: 15 }],
        next: 'cal_appunti',
      },
      cal_deduzione: {
        speaker: 'calepio',
        text: '(si batte la fronte con la mano) LUNA NUOVA. La data era già nella lettera! Ricognizione della spiaggia di sbarco, a mare calmo e buio pesto... Figliolo, questa non è una supposizione: è quasi una certezza. Quasi.',
        effects: [{ type: 'flag', key: 'deduzione' }],
        next: 'cal_appunti',
      },
      cal_appunti: {
        speaker: 'calepio',
        text: '(strappa un foglio e scrive in bella calligrafia) Tieni: data, effemeridi, la mia sigla. Con questo, perfino il capitano Bragadin dovrà ascoltarti. (ti consegna il foglio) E figliolo... (voce bassissima) prega per quel capitano. È un uomo giusto. Non dirgli mai quante volte ho detto "prega per lui".',
        effects: [
          { type: 'item', id: 'appunti' },
          { type: 'flag', key: 'almanacco_fatto' },
          { type: 'sound', id: 'take' },
          { type: 'narration', text: '2 luglio 1570. Luna nuova. La data è scritta nero su bianco, con la sigla di un domenicano. Ora serve la seconda prova: quella della taverna.' },
        ],
        end: true,
      },
      cal_dopo: {
        speaker: 'calepio',
        text: 'Figliolo! (alza il dito) Ο χρόνος... il tempo lavora. Tu porta le prove a chi comanda. Io scrivo. Ognuno ha la sua penna da impugnare.',
        end: true,
      },
    },
  },

  // ── L'udienza con Bragadin (i nodi qu_* vivono in querini_act2) ──────────
  bragadin: {
    id: 'bragadin',
    entries: [
      { node: 'b_dopo', cond: { flag: 'udienza_fatta' } },
      { node: 'b0', cond: { flag: 'udienza_fissata' } },
      { node: 'b_attesa' },
    ],
    nodes: {
      b_attesa: {
        speaker: 'bragadin',
        text: '(sta studiando la mappa, una mano sulla tempia. Non alza lo sguardo) Non ho tempo per curiosi, messere. Il mio tempo appartiene a queste mura.',
        end: true,
      },
      b0: {
        speaker: 'bragadin',
        text: '(ti accoglie in piedi, davanti alla carta di Cipro. Voce bassa, educata, stanca) Querini dice che leggi le lettere dei nemici e le effemeridi dei frati. Bene. Allora leggerai anche me: chi ti manda, foresto?',
        choices: [
          { text: '"Nessuno. Ho UNITO le prove: la lettera del mercante, l\'almanacco di fra\' Calepio, le voci della taverna. 2 luglio, le Saline."', next: 'b_prove' },
          { text: '"Lo so e basta, capitano. Fidatevi di me."', next: 'b_fiducia' },
          { text: '"Vengo da molto lontano, capitano. Più lontano di quanto possiate credere."', next: 'b_follia' },
        ],
      },
      b_prove: {
        speaker: 'bragadin',
        text: '(ti studia a lungo, poi annuisce piano) Tre fonti che non si conoscono, una data, un luogo. Se avete torto, ho perso una settimana di provviste. Se avete ragione... (si passa una mano sul viso) avete salvato la costa sud. Querini! Avvisi ai villaggi, pattuglie raddoppiate. Ma NESSUN allarme pubblico: il Senato punisce il panico più dei turchi.',
        effects: [
          { type: 'flag', key: 'udienza_fatta' }, { type: 'flag', key: 'villaggi_avvisati' },
          { type: 'suspicion', delta: -20 }, { type: 'sound', id: 'take' },
        ],
        next: 'b_fine',
      },
      b_fiducia: {
        speaker: 'bragadin',
        text: '(silenzio di ghiaccio) "Fidatevi." Le spie dicono sempre fidatevi, messere. (si avvicina) Mi fido delle CARTE, non dei volti. Querini: avvisi ai villaggi — ma questo qui lo teniamo d\'occhio. La prossima parola sbagliata e vi chiudo in casamatta fino alla fine dei tempi.',
        effects: [
          { type: 'flag', key: 'udienza_fatta' }, { type: 'flag', key: 'villaggi_avvisati' },
          { type: 'suspicion', delta: 35 }, { type: 'sound', id: 'sting' },
        ],
        next: 'b_fine',
      },
      b_follia: {
        speaker: 'bragadin',
        text: '(ti fissa per dieci secondi buoni) ...Il castellano ti crede una spia furba. Io ti credo un pazzo innocuo: è il motivo per cui sei ancora libero. (torna alla mappa) Fatti curare, messere. E non ripetere mai più questa follia a nessuno. MAI PIÙ.',
        effects: [
          { type: 'flag', key: 'udienza_fatta' }, { type: 'flag', key: 'detto_futuro' },
          { type: 'suspicion', delta: 40 }, { type: 'sound', id: 'sting' },
        ],
        next: 'b_fine',
      },
      b_fine: {
        speaker: 'bragadin',
        text: '(mentre esci, la sua voce ti raggiunge — piano, quasi per sé) "Se il 2 luglio il mare resterà vuoto, foresto... ti farò ricco. Ho molta più paura che tu abbia ragione."',
        end: true,
      },
      b_dopo: {
        speaker: 'bragadin',
        text: '(è sempre alla mappa. Sempre) I villaggi sono avvisati, foresto. Ora prega che il mare resti vuoto. Prego anch\'io, se ti consola.',
        end: true,
      },
    },
  },

  // ── Eleni al quartiere greco ─────────────────────────────────────────────
  eleni_casa: {
    id: 'eleni_casa',
    entries: [
      { node: 'ec_invito', cond: { flag: 'udienza_fatta', notFlag: 'invito' } },
      { node: 'ec0' },
    ],
    nodes: {
      ec0: {
        speaker: 'eleni',
        text: 'Psst! [[Xenos]]! Qui sei nel MIO quartiere: qui il castello non conta niente e la santella della Panagia conta tutto. (sorride) Cosa c\'è, professore?',
        choices: [
          { text: '"Ancora una lezione di greco."', next: 'ec_lezione', cond: { flag: 'lezione1', notFlag: 'lezione2' } },
          { text: '"Chi è il papas? Ho sentito nominarlo due volte."', next: 'ec_papas', hideOnFlag: 'ask_papas' },
          { text: '"Stavo solo... facendo un giro."', next: 'ec_giro' },
        ],
      },
      ec_lezione: {
        speaker: 'eleni',
        text: 'Lezione due, allora. [[Psari]]: pesce — il mio mestiere. [[Filos]]: amico — parola che non si regala, si conquista. E [[avrio]]: domani. (ti guarda) Impara bene "avrio", Leonardo. I veneziani vivono di "doman", i turchi di "ancuo"... ma noi greci viviamo di avrio. È la nostra parola più importante.',
        effects: [
          { type: 'word', id: 'psari' }, { type: 'word', id: 'filos' }, { type: 'word', id: 'avrio' },
          { type: 'flag', key: 'lezione2' },
        ],
        next: 'ec0',
      },
      ec_papas: {
        speaker: 'eleni',
        text: 'Il [[papas]]? Il nostro prete. I veneziani hanno il vescovo latino nella cattedrale d\'oro; noi abbiamo il papas nella chiesetta senza tetto d\'oro. Ma quando qualcuno muore, o nasce, o ha paura... è lui che chiamiamo. Sempre.',
        effects: [{ type: 'word', id: 'papas' }, { type: 'flag', key: 'ask_papas' }],
        next: 'ec0',
      },
      ec_giro: {
        speaker: 'eleni',
        text: '(ride) "Un giro." Con quella faccia? Leonardo, tu hai sempre la faccia di chi conta i giorni. (ti dà una pacca sulla spalla) Vieni a trovarmi, però. Senza facce.',
        end: true,
      },
      ec_invito: {
        speaker: 'eleni',
        text: '(ti prende da parte, seria) Ho sentito cosa hai fatto: gli avvisi ai villaggi. Anche il MIO villaggio è avvisato... ma mio zio [[proedros]] non si fida dei bandi veneziani: dice che sono carta per chiuderci la bocca. Vieni con me, domani, presso le Saline. Se glielo dici TU — con la tua faccia da uomo-che-sa — forse ci crede.',
        effects: [{ type: 'word', id: 'proedros' }, { type: 'flag', key: 'invito' }],
        choices: [
          { text: '"Vengo. Contaci."', next: 'ec_inv_si' },
        ],
      },
      ec_inv_si: {
        speaker: 'eleni',
        text: '(sorriso grande) Lo sapevo. Domani all\'alba, alla barca di mio padre. E Leonardo... (voce bassa) grazie. Per mio zio, per il villaggio. Per noi. [[Agapi]]... no, niente. Dimenticalo. A domani, [[xenos]].',
        effects: [{ type: 'word', id: 'agapi' }],
        end: true,
      },
    },
  },

  // ── Il villaggio: convincere il proedros ─────────────────────────────────
  proedros: {
    id: 'proedros',
    entries: [
      { node: 'p_fatto', cond: { flag: 'villaggio_salvato' } },
      { node: 'p0' },
    ],
    nodes: {
      p0: {
        speaker: 'kyriakos',
        text: '(il vecchio capo del villaggio ti fissa da sotto le sopracciglia bianche. Parla piano, in greco, e Eleni traduce solo quando serve) "To vlemma sou den einai veneziano." Il tuo sguardo non è veneziano, dice. "Ma i bandi che porti sì. Perché dovrei credere alla carta di Venezia?"',
        choices: [
          { text: '"Ohi carta. Pragmata. Le fuste sono state VISTE alla fonda, [[proedros]]." (usa il greco)', next: 'p_greco', cond: { flag: 'lezione2' } },
          { text: '"Perché anche il castello si prepara. Le pattuglie sono raddoppiate: verificalo."', next: 'p_logica', cond: { flag: 'villaggi_avvisati' } },
          { text: '"Kyriakos stesso ve lo dice: questa volta è vero."', next: 'k_voce', cond: { flag: 'kyriakos_seme' } },
        ],
      },
      p_greco: {
        speaker: 'kyriakos',
        text: '(il vecchio socchiude gli occhi, poi parla a lungo con Kyriakos. Alla fine annuisce) "Kala. Dici che parli come noi... e avvisi come uno di noi. Il villaggio si sposterà oltre la collina per la prima settimana di luglio. Barche, raccolto, vecchi e bambini. Tutto."',
        effects: [{ type: 'flag', key: 'villaggio_salvato' }, { type: 'sound', id: 'fanfare' }],
        next: 'p_dono',
      },
      p_logica: {
        speaker: 'kyriakos',
        text: '(il proedros manda un ragazzo al promontorio. Torna dopo un\'ora: pattuglie vere, confermate. Il vecchio annuisce) "Bene. Venezia che si prepara non l\'avevo mai vista. Il villaggio si sposta oltre la collina. Che il male, se viene, trovi solo pietre."',
        effects: [{ type: 'flag', key: 'villaggio_salvato' }, { type: 'sound', id: 'fanfare' }],
        next: 'p_dono',
      },
      k_voce: {
        speaker: 'kyriakos',
        text: '(Kyriakos sputa, annuisce, dice una sola frase al proedros: "Αυτός ο ξένος μίλησε όταν όλοι σιωπούσαν." Questo straniero ha parlato quando tutti tacevano. Il vecchio lo guarda, poi te. Poi batte il bastone per terra) "Il villaggio si sposta."',
        effects: [{ type: 'flag', key: 'villaggio_salvato' }, { type: 'sound', id: 'fanfare' }],
        next: 'p_dono',
      },
      p_dono: {
        speaker: 'eleni',
        text: '(mentre risalite sulla barca, Eleni stacca un ramoscello dall\'ulivo più vecchio del villaggio e te lo mette in mano) Tieni. Perché tu possa ricordarti com\'era. Prima. (voce bassa) Com\'ERA, hai capito? Come se già sapessi che... (si interrompe) Niente. Andiamo.',
        effects: [{ type: 'item', id: 'ulivo' }, { type: 'sound', id: 'take' }],
        end: true,
      },
      p_fatto: {
        speaker: 'kyriakos',
        text: '(il proedros ti saluta con la mano sul cuore: il saluto che si fa solo ai [[filos]])',
        end: true,
      },
    },
  },

  // ── Eleni sulle mura, al tramonto ────────────────────────────────────────
  eleni_mura: {
    id: 'eleni_mura',
    entries: [
      { node: 'emu_dopo', cond: { flag: 'eleni_cuore' } },
      { node: 'emu0' },
    ],
    nodes: {
      emu0: {
        speaker: 'eleni',
        text: '(vi siete seduti sulle mura, i piedi nel vuoto, il porto che si spegne sotto di voi. Lei parla senza guardarti) Quando ero piccola, mia madre diceva: il mare restituisce tutto, prima o poi. I corpi, i relitti, la verità. (pausa) Tu credi che restituisca anche i segreti, Leonardo?',
        choices: [
          { text: '"Tutti. È per questo che ho paura."', next: 'emu1' },
          { text: '"Spero di no. Alcuni segreti proteggono chi li porta."', next: 'emu1' },
        ],
      },
      emu1: {
        speaker: 'eleni',
        text: '(si gira, e per una volta non ride) Perché mi guardi sempre così? Come chi sta già salutando. Come se questa sera l\'avessi già vissuta mille volte. (ti prende la mano) Io non so chi sei, [[xenos]]. Ma so che da quando ci sei tu, il mio villaggio è al sicuro e mio padre mi parla di nuovo. Quindi il tuo segreto... puoi tenerlo.',
        next: 'emu2',
      },
      emu2: {
        speaker: 'eleni',
        text: '(voce bassa, in greco) "Ego tha eimai edo." Io sarò qui. Qualunque cosa porti il mare. (ti appoggia la testa sulla spalla un secondo — uno solo) Adesso vai, soldato-dei-miei-stivali. Che se mio padre ci vede, la guerra coi turchi passa in secondo piano.',
        effects: [{ type: 'flag', key: 'eleni_cuore' }, { type: 'word', id: 'agapi' }, { type: 'sound', id: 'memory' }],
        end: true,
      },
      emu_dopo: {
        speaker: 'eleni',
        text: '(è arrivata con un fagotto: pane, olive, formaggio) Razioni da assedio, dice mia madre. Perché "quello strano veneto tiene su le mura da solo". (sorride) Mangia, [[xenos]].',
        end: true,
      },
    },
  },

  // ── FINALE ATTO II: la notte senza luna ──────────────────────────────────
  querini_finale2: {
    id: 'querini_finale2',
    entries: [
      { node: 'qf2_loop', cond: { flag: 'finale2_done' } },
      { node: 'qn0' },
    ],
    nodes: {
      qn0: {
        speaker: 'querini',
        text: '(non ti saluta nemmeno. Indica l\'orizzonte con il mento) Guarda, foresto. Guarda, e dime se ghe sbagio. (la sua voce è ferma, la mano no) Trexento vele, le conta el guardiamarina. Trexento. Tute ferme a le Saline. Ancuo xe el 2 de luglio. Notte sensa luna.',
        next: 'qn1',
      },
      qn1: {
        text: 'Due luglio 1570. Luna nuova. Le Saline di Larnaca. Esattamente come sapevo. Esattamente come ho detto. E non cambia niente: la storia non si ferma — si può solo spingere qualcuno fuori dal suo cammino.',
        next: 'qn2',
      },
      qn2: {
        speaker: 'querini',
        text: 'Come lo savevi, foresto? (alza una mano) No. No me risponder. Ancuo no. (ti guarda a lungo, e per la prima volta vedi che ha paura — non di morire: di comandare) Da doman, Famagosta xe in guera. E mi... mi son contento de gaver ti, da sta parte de le mura.',
        effects: [{ type: 'flag', key: 'finale2_visto' }],
        next: 'qn_eleni',
      },
      qn_eleni: {
        text: '(passi sulle scale. Eleni: il fazzoletto bianco si vede anche al buio)',
        choices: [
          { text: '(resta con lei)', next: 'qne_viva', cond: { flag: 'villaggio_salvato' } },
          { text: '(resta con lei)', next: 'qne_mare', cond: { notFlag: 'villaggio_salvato' } },
          { text: '(lasciala ai suoi pensieri)', next: 'qn_calepio' },
        ],
      },
      qne_viva: {
        speaker: 'eleni',
        text: '(ha gli occhi asciutti e duri) Al villaggio alto sono tutti vivi. TUTTI. Mio padre ha guidato le barche nella notte, lui che non si fidava di nessuno... (ride, o forse piange) Sai cosa ha detto? "Forse UN veneto buono esiste." Non dirglielo che te l\'ho detto. Mai.',
        next: 'qn_calepio',
      },
      qne_mare: {
        speaker: 'eleni',
        text: '(non ti guarda. Guarda l\'orizzonte, verso sud) Mio padre è in mare. Stanotte. VERSO LARNACA. (singhiozza una volta, poi si morde il pugno) Perché non hai insistito, Leonardo?! ...Scusa. Scusa. Non è colpa tua. Non è colpa di nessuno. È colpa della guerra.',
        next: 'qn_calepio',
      },
      qn_calepio: {
        speaker: 'calepio',
        text: '(è seduto sul parapetto, il quaderno sulle ginocchia, e scrive alla luce di una lanterna) Ho scritto tutto, figliolo. Ogni parola, ogni data. Un giorno qualcuno leggerà queste carte e saprà che tu c\'eri, e che tu sapevi. (chiude il quaderno) ΤΩΙ ΧΡΟΝΩΙ ΠΑΝΤΑ ΝΙΚΑ — al tempo, ogni cosa si rivela. Vai a dormire. Domani il mondo cambia.',
        next: 'qn_fine',
      },
      qn_fine: {
        text: 'Nicosia ha settanta giorni di vita. Famagosta, undici mesi. Bragadin, poco più di un anno. Lo so. Ho saputo tutto il tempo. Ma stanotte, su queste mura, con queste persone... so anche un\'altra cosa: non voglio più tornare a casa. Non prima di aver provato a salvarli.',
        effects: [{ type: 'flag', key: 'finale2_done' }, { type: 'sound', id: 'sting' }],
        next: 'qn_actend',
      },
      qn_actend: {
        speaker: 'querini',
        text: '(all\'alba, la costa sud è una linea di fumo) Và a riposar, foresto. Desso xe guera.',
        effects: [{ type: 'actend' }],
        end: true,
      },
      qf2_loop: {
        speaker: 'querini',
        text: 'Nicosia se prepara, Famagosta se prepara. Ti: và a dormir, che la storia la se scrive anca de note.',
        end: true,
      },
    },
  },
}
