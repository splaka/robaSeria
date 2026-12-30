// Forma dei contenuti in src/content/. Se in un file manca un campo
// o una foto non esiste, la build si ferma e dice quale.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ALLINEAMENTI, type NomeAllineamento } from './config/allineamenti';
import { STATS, STATS_MAX, type NomeStat } from './config/stats';
import { TIPI, type NomeTipo } from './config/tipi';

/** Un voto intero per ogni voce di src/config/stats.ts. */
const voto = z.number().int().min(0).max(STATS_MAX);
const stats = z.strictObject(
    Object.fromEntries(Object.keys(STATS).map((nome) => [nome, voto])) as Record<NomeStat, typeof voto>,
);

/** Raccolta di schede: un file Markdown per scheda, il nome del file ne diventa l'indirizzo. */
const raccoltaSchede = (cartella: string, { inquadratura }: { inquadratura: string }) =>
    defineCollection({
        loader: glob({ pattern: '**/*.md', base: `./src/content/${cartella}` }),
        schema: ({ image }) =>
            z.object({
                nome: z.string(),
                foto: image(),
                /** Descrizione della foto per chi non la vede. */
                alt: z.string(),
                didascalia: z.string().optional(),
                /** Posizione nella griglia: prima i numeri più bassi. */
                ordine: z.number().default(100),
                /** Parte della foto da tenere visibile nella card, come object-position. */
                inquadratura: z.string().default(inquadratura),
                /** Mostra il radar accanto alla foto. Se c'è, servono tutte le voci. */
                stats: stats.optional(),
                /** Classe del personaggio, testo libero. */
                classe: z.string().optional(),
                /** Uno dei nove di src/config/allineamenti.ts. */
                allineamento: z.enum(Object.keys(ALLINEAMENTI) as [NomeAllineamento, ...NomeAllineamento[]]).optional(),
                /** Uno dei tipi di src/config/tipi.ts. */
                tipo: z.enum(Object.keys(TIPI) as [NomeTipo, ...NomeTipo[]]).optional(),
                /** Abilità speciali: meglio due, con una frase breve. */
                abilita: z.array(z.strictObject({ nome: z.string(), effetto: z.string() })).min(1).optional(),
            }),
    });

export const collections = {
    soggetti: raccoltaSchede('soggetti', { inquadratura: '50% 20%' }),
    spot: raccoltaSchede('spot', { inquadratura: '50% 40%' }),
};
