// Forma dei contenuti in src/content/. Se in un file manca un campo
// o una foto non esiste, la build si ferma e dice quale.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
            }),
    });

export const collections = {
    soggetti: raccoltaSchede('soggetti', { inquadratura: '50% 20%' }),
    spot: raccoltaSchede('spot', { inquadratura: '50% 40%' }),
};
