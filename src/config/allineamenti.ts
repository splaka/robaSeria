/**
 * I nove allineamenti classici, nell'ordine della griglia 3×3: da legale a caotico
 * per colonna, da buono a malvagio per riga. La chiave si usa nei file .md.
 */
export const ALLINEAMENTI = {
    'legale-buono': 'Legale Buono',
    'neutrale-buono': 'Neutrale Buono',
    'caotico-buono': 'Caotico Buono',
    'legale-neutrale': 'Legale Neutrale',
    'neutrale-puro': 'Neutrale Puro',
    'caotico-neutrale': 'Caotico Neutrale',
    'legale-malvagio': 'Legale Malvagio',
    'neutrale-malvagio': 'Neutrale Malvagio',
    'caotico-malvagio': 'Caotico Malvagio',
};

export type NomeAllineamento = keyof typeof ALLINEAMENTI;
