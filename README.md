# Sito Sei di Brescello Se

Sitaccio di merda del brescello fatto per il meme.

![Foto cartellone brescello](https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/I-RE-Brescello1.JPG/1280px-I-RE-Brescello1.JPG)

## Sviluppo

Il sito è fatto con [Astro](https://astro.build) e serve Node 22.23.4 o più recente.

```sh
npm install      # solo la prima volta
npm run dev      # anteprima su http://localhost:4321, si aggiorna mentre modifichi
npm run build    # controlla gli errori e crea il sito finale in dist/
npm run preview  # mostra il sito finale creato da build
```

Un push su `main` pubblica il sito da solo.

## Dove modificare cosa

| Cosa | Dove |
| --- | --- |
| Aggiungere un soggetto o uno spot | un nuovo file in `src/content/soggetti/` o `src/content/spot/` |
| Statistiche, tipi e icone a pixel | `src/config/stats.ts`, `tipi.ts` e `icone.ts` |
| Voci del menu, nome del sito, Analytics | `src/config/sito.ts` |
| Pagine | `src/pages/` |
| Head, header e footer comuni | `src/layouts/Base.astro` |
| Componenti, ognuno con i suoi stili | `src/components/` |
| Colori e testi di base | `src/styles/global.css` |
| Foto (si ottimizzano da sole) | `src/assets/img/` |
| File da pubblicare così come sono | `public/` |

### Nuova scheda

Il nome del file diventa l'indirizzo: `mario-rossi.md` si apre con `/soggetti.html#mario-rossi`.

```md
---
nome: Mario Rossi
foto: ../../assets/img/mario.jpg
alt: "Mario seduto al bar con un cappello rosso"
didascalia: Mario al bar.
ordine: 4
---

Primo paragrafo.

Secondo paragrafo.
```

`didascalia` e `ordine` sono facoltativi. Con `inquadratura: 50% 40%` si sceglie quale parte
della foto si vede nella card.

Un soggetto può avere anche classe, tipo, allineamento, abilità speciali e statistiche, tutti
facoltativi. Gli allineamenti possibili sono in `src/config/allineamenti.ts`. Le statistiche vanno scritte tutte, con voti interi da 0 a 10:

```yaml
classe: Barbaro di Cantiere
tipo: cemento
allineamento: caotico-neutrale
abilita:
  - nome: "Fumo e vado"
    effetto: "Schiva qualsiasi domanda scomoda."
  - nome: "Ehhh"
    effetto: "Verso gutturale: confonde chi ascolta."
stats:
  forza: 9
  swag: 6
  cervello: 3
  fortuna: 4
  resistenza: 8
  carisma: 7
```

### Nuova pagina

Crea `src/pages/eventi.astro` e aggiungi la voce in `src/config/sito.ts`:

```astro
---
import Blocco from '@/components/Blocco.astro';
import Base from '@/layouts/Base.astro';
import foto from '@/assets/img/festa.jpg';
---

<Base titolo="Eventi" barra="Eventi di Br">
    <Blocco foto={foto} alt="La festa in piazza" titolo="Festa">
        <p>Testo accanto alla foto.</p>
    </Blocco>
</Base>
```
