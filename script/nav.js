// Menu di navigazione condiviso da tutte le pagine.
// Per aggiungere una voce basta modificare questo elenco.
(() => {
    const pages = [
        { href: 'index.html', label: 'Home' },
        { href: 'spot.html', label: 'Spot' },
        { href: 'soggetti.html', label: 'Soggetti' },
    ];

    const header = document.querySelector('.siteHeader');
    // I link partono dalla radice del sito, così il menu funziona anche nelle sottocartelle
    const root = new URL('../', document.currentScript.src);
    const pageUrl = (href) => new URL(href, root).href;
    // Stessa pagina anche con URL senza estensione ("/", "/spot")
    const pagePath = (url) => new URL(url).pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
    const current = pagePath(location.href);

    header.insertAdjacentHTML('afterbegin', `
        <button type="button" class="menuBtn" aria-label="Apri il menu" aria-expanded="false" aria-controls="siteNav">
            <span class="menuIcon" aria-hidden="true"></span>
        </button>`);
    header.insertAdjacentHTML('beforeend', `
        <div class="navBackdrop"></div>
        <nav id="siteNav" class="siteNav" aria-label="Principale">
            <ul>${pages.map(({ href, label }) => `
                <li><a href="${pageUrl(href)}"${pagePath(pageUrl(href)) === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}
            </ul>
        </nav>`);

    const button = header.querySelector('.menuBtn');
    const nav = header.querySelector('.siteNav');
    let isOpen = false;

    // Unico punto in cui cambia lo stato del menu
    function setOpen(open, { restoreFocus = true } = {}) {
        if (open === isOpen) return;
        isOpen = open;

        document.documentElement.classList.toggle('menuOpen', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');

        // Con il menu aperto il resto della pagina non è raggiungibile
        for (const el of document.body.children) {
            if (el !== header) el.inert = open;
        }

        if (open) {
            nav.querySelector('a').focus();
        } else if (restoreFocus) {
            button.focus();
        }
    }

    button.addEventListener('click', () => setOpen(!isOpen));
    header.querySelector('.navBackdrop').addEventListener('click', () => setOpen(false));
    nav.addEventListener('click', (e) => {
        if (e.target.closest('a')) setOpen(false, { restoreFocus: false });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    // Passando al layout desktop il pannello non esiste più
    // (stesso breakpoint di css/style.css)
    window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
        if (e.matches) setOpen(false, { restoreFocus: false });
    });
})();
