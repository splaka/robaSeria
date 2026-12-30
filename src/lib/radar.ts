// Disegno del radar a pixel. Usato da Radar.astro sia in build sia per l'animazione nel browser.

// Misure in unità del disegno (viewBox)
export const LARGHEZZA = 300;
export const ALTEZZA = 252;
export const RAGGIO = 72;
const PIXEL = 4;
const CENTRO = { x: LARGHEZZA / 2, y: ALTEZZA / 2 };

export interface Punto {
    x: number;
    y: number;
}

/** Direzione di una voce: la prima è in alto, le altre seguono in senso orario. */
export const angolo = (indice: number, voci: number) => (indice / voci) * 2 * Math.PI - Math.PI / 2;

export const punto = (angolo: number, raggio: number): Punto => ({
    x: CENTRO.x + raggio * Math.cos(angolo),
    y: CENTRO.y + raggio * Math.sin(angolo),
});

function dentro(x: number, y: number, poligono: Punto[]) {
    let risultato = false;
    poligono.forEach((a, i) => {
        const b = poligono.at(i - 1)!;
        if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) risultato = !risultato;
    });
    return risultato;
}

/**
 * Poligono con una punta per ogni quota (da 0 al centro a 1 sul bordo), diviso in quadratini:
 * tracciati SVG di quelli sul bordo e di quelli interni.
 */
export function disegna(quote: number[]) {
    const poligono = quote.map((quota, i) => punto(angolo(i, quote.length), RAGGIO * quota));
    let bordo = '';
    let interno = '';
    for (let y = CENTRO.y - RAGGIO - PIXEL; y < CENTRO.y + RAGGIO + PIXEL; y += PIXEL) {
        for (let x = CENTRO.x - RAGGIO - PIXEL; x < CENTRO.x + RAGGIO + PIXEL; x += PIXEL) {
            const pieno = (dx: number, dy: number) =>
                dentro(x + PIXEL / 2 + dx * PIXEL, y + PIXEL / 2 + dy * PIXEL, poligono);
            if (!pieno(0, 0)) continue;
            const quadratino = `M${x} ${y}h${PIXEL}v${PIXEL}h-${PIXEL}z`;
            if (pieno(1, 0) && pieno(-1, 0) && pieno(0, 1) && pieno(0, -1)) interno += quadratino;
            else bordo += quadratino;
        }
    }
    return { bordo, interno };
}
