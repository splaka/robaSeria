import { getCollection, type CollectionEntry } from 'astro:content';

/** Raccolte definite in src/content.config.ts che si possono mostrare come schede. */
export type RaccoltaSchede = 'soggetti' | 'spot';
export type VoceScheda = CollectionEntry<RaccoltaSchede>;

/** Legge le schede di una raccolta, ordinate per "ordine" e poi per nome. */
export async function leggiSchede(raccolta: RaccoltaSchede): Promise<VoceScheda[]> {
    const schede: VoceScheda[] = await getCollection(raccolta);
    return schede.sort((a, b) => a.data.ordine - b.data.ordine || a.data.nome.localeCompare(b.data.nome, 'it'));
}
