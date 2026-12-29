// Trasforma ogni <article class="scheda"> in una card che apre la scheda completa.
// Per aggiungere una scheda basta un nuovo <article> nella pagina.
// L'indirizzo segue la scheda aperta (es. soggetti.html#kagne-west), quindi si può
// condividere e il tasto Indietro la chiude.
(() => {
    const container = document.querySelector('.schede');
    if (!container) return;

    const cards = document.createElement('ul');
    cards.className = 'cards';
    cards.classList.toggle('cards--larghe', container.classList.contains('schede--larghe'));

    const dialogs = new Map();
    let openedFromPage = false;
    let lastCard = null;

    container.querySelectorAll('.scheda').forEach((article) => {
        const title = article.querySelector('h2');
        title.id = `${article.id}-titolo`;

        // Card
        const link = document.createElement('a');
        link.className = 'card';
        link.href = `#${article.id}`;
        const image = article.querySelector('img').cloneNode();
        image.alt = ''; // il nome è già scritto sotto
        const name = document.createElement('span');
        name.textContent = title.textContent;
        link.append(image, name);
        const item = document.createElement('li');
        item.append(link);
        cards.append(item);

        // Scheda completa
        const dialog = document.createElement('dialog');
        dialog.className = 'schedaDialog';
        dialog.setAttribute('aria-labelledby', title.id);
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = 'schedaChiudi';
        closeButton.setAttribute('aria-label', 'Chiudi la scheda');
        closeButton.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) dialog.close(); // clic sullo sfondo
        });
        dialog.addEventListener('close', () => {
            if (location.hash !== link.hash) return;
            if (openedFromPage) history.back();
            else {
                history.replaceState(null, '', location.pathname + location.search);
                link.focus();
            }
        });
        dialog.append(closeButton, article);
        container.append(dialog);
        dialogs.set(link.hash, dialog);
    });

    container.prepend(cards);

    function syncWithHash() {
        dialogs.forEach((dialog, hash) => {
            if (hash === location.hash) {
                lastCard = cards.querySelector(`[href="${hash}"]`);
                if (!dialog.open) dialog.showModal();
            } else if (dialog.open) {
                dialog.close();
            }
        });
    }

    window.addEventListener('hashchange', () => {
        openedFromPage = true;
        syncWithHash();
        // Chiusa la scheda, il focus torna alla sua card
        if (!dialogs.has(location.hash)) lastCard?.focus();
    });
    syncWithHash();
})();
