function applyBaseStyles() {
    document.documentElement.style.margin = '0';
    document.documentElement.style.padding = '0';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.backgroundColor = HEKSA_DATA.bgColor;
    document.body.style.color = '#ffffff';
    document.body.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
    document.body.style.overflowX = 'hidden';
}

function renderLayout() {
    const app = document.getElementById('app');
    app.innerHTML = '';

    // Header & Tombol Chat WhatsApp
    const header = document.createElement('header');
    header.style.cssText = 'position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:14px 20px;background:rgba(42,27,19,0.92);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,0.12);';

    const brandBox = document.createElement('div');
    brandBox.innerHTML = `
        <div style="font-size:20px;font-weight:700;letter-spacing:0.2px;">${HEKSA_DATA.brand}</div>
        <div style="font-size:12px;color:#e6d5c3;">${HEKSA_DATA.tagline}</div>
    `;

    const navChat = document.createElement('div');
    navChat.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';
    navChat.innerHTML = `
        <a href="#katalog-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Katalog</a>
        <a href="#viewer-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Model 3D</a>
        <a href="#kontak-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Kontak & Lokasi</a>
        <a href="${getWaUrl()}" target="_blank" rel="noopener" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 15px;border-radius:999px;font-size:13px;font-weight:700;">Chat WhatsApp</a>
    `;

    header.appendChild(brandBox);
    header.appendChild(navChat);

    // Deskripsi Singkat Heksa Rotan
    const hero = document.createElement('section');
    hero.style.cssText = 'max-width:1040px;margin:0 auto;padding:24px 20px 10px;';
    hero.innerHTML = `
        <div style="background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:18px 20px;">
            <h1 style="margin:0 0 8px;font-size:22px;">Tentang ${HEKSA_DATA.brand}</h1>
            <p style="margin:0;line-height:1.65;font-size:14.5px;color:#f3e9de;">${HEKSA_DATA.deskripsi}</p>
        </div>
    `;

    // Bagian Katalog (Anyaman, Bahan Baku, Lembaran, Kursi)
    const katalogSection = document.createElement('section');
    katalogSection.id = 'katalog-section';
    katalogSection.style.cssText = 'max-width:1040px;margin:0 auto;padding:18px 20px;';
    katalogSection.innerHTML = `
        <h2 style="margin:0 0 12px;font-size:18px;">Katalog Anyaman, Bahan Baku, Lembaran & Kursi</h2>
        <div id="filter-bar" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;"></div>
        <div id="katalog-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;"></div>
    `;

    // Bagian 3D Viewer
    const viewerSection = document.createElement('section');
    viewerSection.id = 'viewer-section';
    viewerSection.style.cssText = 'max-width:1040px;margin:0 auto;padding:14px 20px 24px;';
    viewerSection.innerHTML = `
        <h2 style="margin:0 0 6px;font-size:18px;">Tampilan 3D & VR Kursi Rotan</h2>
        <p style="margin:0 0 14px;font-size:13px;color:#e6d5c3;">Usap layar untuk memutar, cubit/scroll untuk memperbesar, dan pilih model kursi di bawah.</p>
        <div id="viewer-container"></div>
    `;

    // Bagian Lokasi & Kontak (WhatsApp, Instagram, Facebook)
    const kontakSection = document.createElement('footer');
    kontakSection.id = 'kontak-section';
    kontakSection.style.cssText = 'background:rgba(24,15,10,0.65);border-top:1px solid rgba(255,255,255,0.12);padding:24px 20px;margin-top:12px;';
    kontakSection.innerHTML = `
        <div style="max-width:1040px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;align-items:start;">
            <div>
                <h3 style="margin:0 0 8px;font-size:16px;">Lokasi ${HEKSA_DATA.brand}</h3>
                <p style="margin:0 0 10px;font-size:13.5px;line-height:1.55;color:#f3e9de;">${HEKSA_DATA.lokasi.alamat}</p>
                <a href="${HEKSA_DATA.lokasi.mapsUrl}" target="_blank" rel="noopener" style="display:inline-block;background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:600;">Lihat di Google Maps</a>
            </div>
            <div>
                <h3 style="margin:0 0 8px;font-size:16px;">Kontak & Media Sosial</h3>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <a href="${getWaUrl()}" target="_blank" rel="noopener" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:700;">WhatsApp</a>
                    <a href="${HEKSA_DATA.kontak.instagram}" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:600;">Instagram</a>
                    <a href="${HEKSA_DATA.kontak.facebook}" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:600;">Facebook</a>
                </div>
            </div>
        </div>
    `;

    app.appendChild(header);
    app.appendChild(hero);
    app.appendChild(katalogSection);
    app.appendChild(viewerSection);
    app.appendChild(kontakSection);

    renderKatalogItems('semua');
}

function renderKatalogItems(activeCategory) {
    const categories = [
        { id: 'semua', label: 'Semua' },
        { id: 'anyaman', label: 'Model Anyaman' },
        { id: 'bahan-baku', label: 'Bahan Baku' },
        { id: 'lembaran', label: 'Lembaran' },
        { id: 'kursi', label: 'Kursi Anyaman' }
    ];

    const labelMap = {
        anyaman: 'Model Anyaman',
        'bahan-baku': 'Bahan Baku',
        lembaran: 'Lembaran',
        kursi: 'Kursi Anyaman'
    };

    const filterBar = document.getElementById('filter-bar');
    filterBar.innerHTML = '';

    categories.forEach((cat) => {
        const btn = document.createElement('button');
        const isActive = activeCategory === cat.id;
        btn.type = 'button';
        btn.textContent = cat.label;
        btn.style.cssText = `border:none;border-radius:999px;padding:8px 14px;font-size:12.5px;font-weight:600;cursor:pointer;background:${isActive ? '#ffffff' : 'rgba(255,255,255,0.14)'};color:${isActive ? '#3B281E' : '#ffffff'};`;
        btn.addEventListener('click', () => renderKatalogItems(cat.id));
        filterBar.appendChild(btn);
    });

    const grid = document.getElementById('katalog-grid');
    grid.innerHTML = '';

    const filtered = activeCategory === 'semua'
        ? HEKSA_DATA.katalog
        : HEKSA_DATA.katalog.filter((item) => item.kategori === activeCategory);

    filtered.forEach((item) => {
        const card = document.createElement('div');
        card.style.cssText = 'background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;';
        card.innerHTML = `
            <div>
                <div style="display:inline-block;font-size:11px;font-weight:700;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,0.15);color:#f5ebe0;margin-bottom:8px;">${labelMap[item.kategori] || item.kategori}</div>
                <div style="font-size:16px;font-weight:700;margin-bottom:6px;">${item.nama}</div>
                <div style="font-size:13px;line-height:1.5;color:#e6d5c3;">${item.catatan}</div>
            </div>
            <a href="${getWaUrl(`Produk: ${item.nama}`)}" target="_blank" rel="noopener" style="align-self:flex-start;background:#ffffff;color:#3B281E;text-decoration:none;padding:8px 13px;border-radius:10px;font-size:12.5px;font-weight:700;">Chat via WhatsApp</a>
        `;
        grid.appendChild(card);
    });
}