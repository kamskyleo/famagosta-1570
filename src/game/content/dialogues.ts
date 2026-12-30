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
      { node: 'zg_after', cond: { flag: 'interrogation_done' } },
    ],
    nodes: {
      zg_after: {
        speaker: 'zorzi',
        text: 'Ti xe ancora qua? El magazen xe in fondo al coridor, a destra. Móviti, che qua no se sta con le man in man.',
        end: true,
      },
    },
  },

  piero_guard: {
    id: 'piero_guard',
    entries: [{ node: 'pg0' }],
    nodes: {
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
        effects: [{ type: 'suspicion', delta: -20 }],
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
}
