import type { NomeIcona } from './icone';

/**
 * Statistiche del radar nelle schede, in senso orario partendo dall'alto.
 * La chiave si usa nei file .md, il nome compare sul sito. Il numero di voci è libero (minimo 3).
 */
export const STATS = {
    forza: { nome: 'Forza', icona: 'manubrio' },
    swag: { nome: 'Swag', icona: 'occhiali' },
    cervello: { nome: 'Cervello', icona: 'cervello' },
    fortuna: { nome: 'Fortuna', icona: 'quadrifoglio' },
    resistenza: { nome: 'Resistenza', icona: 'scudo' },
    carisma: { nome: 'Carisma', icona: 'stella' },
} satisfies Record<string, { nome: string; icona: NomeIcona }>;

export const STATS_MAX = 10;

export type NomeStat = keyof typeof STATS;
export type Stats = Record<NomeStat, number>;
