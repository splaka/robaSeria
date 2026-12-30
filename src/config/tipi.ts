import type { NomeIcona } from './icone';

/** Tipi dei soggetti. La chiave si usa nei file .md, il nome compare sul sito. */
export const TIPI = {
    cemento: { nome: 'Cemento', colore: '#ff8a2a', icona: 'mattoni' },
    trap: { nome: 'Trap', colore: '#ff4df0', icona: 'note' },
    nebbia: { nome: 'Nebbia', colore: '#2ffbff', icona: 'nuvola' },

    // Illegalità di quartiere
    contrabbando: { nome: 'Contrabbando', colore: '#3ddc6e', icona: 'foglia' },
    marmitta: { nome: 'Marmitta', colore: '#5aa9ff', icona: 'fulmine' },
    scasso: { nome: 'Scasso', colore: '#c0c8d0', icona: 'lucchetto' },
    rissa: { nome: 'Rissa', colore: '#ff4040', icona: 'tirapugni' },
    murales: { nome: 'Murales', colore: '#ff7ac8', icona: 'bomboletta' },

    // Bassa reggiana
    zanzara: { nome: 'Zanzara', colore: '#b8e04a', icona: 'zanzara' },
    suino: { nome: 'Suino', colore: '#ffa3b1', icona: 'maiale' },

    // Generali
    brace: { nome: 'Brace', colore: '#ff9d1e', icona: 'fiamma' },
    divano: { nome: 'Divano', colore: '#4fd6a5', icona: 'divano' },
    notturno: { nome: 'Notturno', colore: '#a99bff', icona: 'luna' },
    sfiga: { nome: 'Sfiga', colore: '#c77dff', icona: 'teschio' },
} satisfies Record<string, { nome: string; colore: string; icona: NomeIcona }>;

export type NomeTipo = keyof typeof TIPI;
