import type { ItemDef } from '../types'

export const ITEMS: Record<string, ItemDef> = {
  telefono: {
    id: 'telefono', name: 'Telefono', icon: '📱',
    desc: 'Acceso, ma nessun segnale. L\'ultima foto è delle mura. Mostrarlo a qualcuno, qui, sarebbe una pessima idea.',
  },
  penna: {
    id: 'penna', name: 'Penna a sfera', icon: '🖊️',
    desc: 'Scrive senza calamaio né inchiostro. Nel 1570 è una piccola meraviglia: vale più di quanto pensi.',
  },
  opuscolo: {
    id: 'opuscolo', name: 'Opuscolo della gita', icon: '📖',
    desc: '"Cipro: guida del visitatore." Dentro c\'è la pianta del castello. Carta stampata così fine qui non l\'hanno mai vista.',
  },
  lanterna: {
    id: 'lanterna', name: 'Lanterna a olio', icon: '🏮',
    desc: 'Ottone caldo e fiamma viva. La luce, qui, è una cosa preziosa.',
  },
  chiave: {
    id: 'chiave', name: 'Chiave di ferro', icon: '🗝️',
    desc: 'Trovata nell\'angolo buio del magazzino. Piccola, robusta: apre qualcosa di piccolo e robusto.',
  },
  corda: {
    id: 'corda', name: 'Corda', icon: '🪢',
    desc: 'Una gomena di canapa, ancora buona. I nodi non tradiscono mai.',
  },
  secchio_pieno: {
    id: 'secchio_pieno', name: 'Secchio d\'acqua', icon: '🪣',
    desc: 'Acqua fresca di pozzo. Pesa, ma al sole del cortile vale più del vino.',
  },
  contrassegno: {
    id: 'contrassegno', name: 'Contrassegno del castellano', icon: '🦁',
    desc: 'Un dischetto di legno col leone di San Marco inciso. Con questo, le scale delle mura si aprono — e ora anche il portone della città.',
    passive: true,
  },
  lettera_querini: {
    id: 'lettera_querini', name: 'Lettera per fra\' Calepio', icon: '✉️',
    desc: 'Sigillata col ceralacca del castellano. Indirizzata a fra\' Angelo Calepio, domenicano di San Nicola.',
  },
  appunti: {
    id: 'appunti', name: 'Appunti dell\'almanacco', icon: '🌑',
    desc: 'La mano di fra\' Calepio: "Luna nuova: notte del 2 luglio 1570". Una data che vale più di mille soldati.',
  },
  testimonianza: {
    id: 'testimonianza', name: 'Voci della taverna', icon: '👂',
    desc: 'Sentito coi tuoi orecchi al Barilotto: "la nave verrà alle Saline, notte senza luna". Luogo e data, da bocche nemiche.',
  },
  ulivo: {
    id: 'ulivo', name: 'Ramoscello d\'ulivo', icon: '🌿',
    desc: 'Dal villaggio di Eleni, presso le Saline. Profuma di vento e di sale. "Perché tu possa ricordarti com\'era."',
    passive: true,
  },
}
