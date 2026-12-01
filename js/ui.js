function applyBaseStyles() {
    document.documentElement.style.margin = '0';
    document.documentElement.style.padding = '0';
    document.documentElement.style.scrollBehavior = 'smooth';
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

    // 1. Header Navigasi & Tombol Chat WhatsApp
    const header = document.createElement('header');
    header.style.cssText = 'position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:14px 20px;background:rgba(36,22,15,0.94);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,255,255,0.12);';

    header.innerHTML = `
        <div>
            <div style="font-size:20px;font-weight:800;letter-spacing:0.2px;">${HEKSA_DATA.brand}</div>
            <div style="font-size:11.5px;color:#e6d5c3;">${HEKSA_DATA.tagline}</div>
        </div>
        <nav style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <a href="#tentang-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Tentang</a>
            <a href="#katalog-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Katalog</a>
            <a href="#viewer-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Model 3D</a>
            <a href="#kontak-section" style="color:#f5ebe0;text-decoration:none;font-size:13px;font-weight:600;">Kontak</a>
            <a href="${getWaUrl()}" target="_blank" rel="noopener" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 15px;border-radius:999px;font-size:13px;font-weight:700;">Chat WhatsApp</a>
        </nav>
    `;

    // 2. Hero Section
    const hero = document.createElement('section');
    hero.style.cssText = 'max-width:1060px;margin:0 auto;padding:28px 20px 16px;';
    const highlightsHtml = HEKSA_DATA.hero.highlights.map((h) => `
        <div style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:12px 14px;">
            <div style="font-size:18px;font-weight:800;color:#ffd8a8;">${h.angka}</div>
            <div style="font-size:12px;color:#e6d5c3;margin-top:2px;">${h.label}</div>
        </div>
    `).join('');

    hero.innerHTML = `
        <div style="background:linear-gradient(145deg, rgba(255,255,255,0.09), rgba(255,255,255,0.04));border:1px solid rgba(255,255,255,0.14);border-radius:20px;padding:24px 22px;">
            <div style="display:inline-block;font-size:11.5px;font-weight:700;padding:5px 12px;border-radius:999px;background:rgba(255,216,168,0.16);color:#ffd8a8;margin-bottom:12px;">${HEKSA_DATA.hero.badge}</div>
            <h1 style="margin:0 0 12px;font-size:clamp(22px, 4vw, 30px);line-height:1.28;">${HEKSA_DATA.hero.judul}</h1>
            <p style="margin:0 0 18px;font-size:14.5px;line-height:1.7;color:#f3e9de;max-width:820px;">${HEKSA_DATA.hero.subjudul}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
                <a href="${getWaUrl()}" target="_blank" rel="noopener" style="background:#25D366;color:#111111;text-decoration:none;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:700;">Konsultasi & Pesan via WhatsApp</a>
                <a href="#viewer-section" style="background:#ffffff;color:#3B281E;text-decoration:none;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:700;">Lihat Kursi 3D Interaktif</a>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
                ${highlightsHtml}
            </div>
        </div>
    `;

    // 3. Tentang Heksa Rotan & Keunggulan
    const tentangSection = document.createElement('section');
    tentangSection.id = 'tentang-section';
    tentangSection.style.cssText = 'max-width:1060px;margin:0 auto;padding:18px 20px;';
    const paragrafHtml = HEKSA_DATA.tentang.paragraf.map((p) => `
        <p style="margin:0 0 12px;font-size:14.5px;line-height:1.72;color:#f3e9de;">${p}</p>
    `).join('');
    const keunggulanHtml = HEKSA_DATA.tentang.keunggulan.map((k) => `
        <div style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:15px;">
            <div style="font-size:15px;font-weight:700;color:#ffd8a8;margin-bottom:6px;">${k.judul}</div>
            <div style="font-size:13px;line-height:1.58;color:#e6d5c3;">${k.deskripsi}</div>
        </div>
    `).join('');

    tentangSection.innerHTML = `
        <h2 style="margin:0 0 12px;font-size:20px;">${HEKSA_DATA.tentang.judul}</h2>
        ${paragrafHtml}
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:16px;">
            ${keunggulanHtml}
        </div>
    `;

    // 4. Pembahasan 4 Lini Produk Utama
    const liniSection = document.createElement('section');
    liniSection.style.cssText = 'max-width:1060px;margin:0 auto;padding:16px 20px;';
    const liniHtml = HEKSA_DATA.kategoriDetail.map((kat) => `
        <div style="background:rgba(24,15,10,0.45);border:1px solid rgba(255,255,255,0.11);border-radius:14px;padding:16px;">
            <div style="font-size:16px;font-weight:700;margin-bottom:6px;">${kat.nama}</div>
            <p style="margin:0 0 8px;font-size:13.5px;line-height:1.6;color:#f3e9de;">${kat.ringkasan}</p>
            <div style="font-size:12.5px;color:#ffd8a8;"><strong>Aplikasi:</strong> ${kat.kegunaan}</div>
        </div>
    `).join('');

    liniSection.innerHTML = `
        <h2 style="margin:0 0 12px;font-size:20px;">Lini Produk & Material Rotan</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
            ${liniHtml}
        </div>
    `;

    // 5. Katalog Produk Interaktif (Filter Kategori)
    const katalogSection = document.createElement('section');
    katalogSection.id = 'katalog-section';
    katalogSection.style.cssText = 'max-width:1060px;margin:0 auto;padding:20px 20px;';
    katalogSection.innerHTML = `
        <h2 style="margin:0 0 6px;font-size:20px;">Katalog Produk Heksa Rotan</h2>
        <p style="margin:0 0 14px;font-size:13.5px;color:#e6d5c3;">Pilih kategori di bawah untuk meninjau model anyaman, bahan baku, lembaran rotan, maupun kursi anyaman.</p>
        <div id="filter-bar" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;"></div>
        <div id="katalog-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;"></div>
    `;

    // 6. Tampilan 3D & VR Kursi Rotan
    const viewerSection = document.createElement('section');
    viewerSection.id = 'viewer-section';
    viewerSection.style.cssText = 'max-width:1060px;margin:0 auto;padding:18px 20px;';
    viewerSection.innerHTML = `
        <h2 style="margin:0 0 6px;font-size:20px;">Showcase 3D & VR Kursi Anyaman</h2>
        <p style="margin:0 0 14px;font-size:13.5px;color:#e6d5c3;">Usap layar untuk memutar 360°, cubit atau scroll untuk memperbesar detail anyaman, dan pilih tombol kursi untuk berganti model.</p>
        <div id="viewer-container"></div>
    `;

    // 7. Alur Pemesanan & Tanya Jawab (FAQ)
    const panduanSection = document.createElement('section');
    panduanSection.style.cssText = 'max-width:1060px;margin:0 auto;padding:18px 20px 28px;';
    const langkahHtml = HEKSA_DATA.caraPesan.map((step) => `
        <div style="background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.11);border-radius:14px;padding:16px;">
            <div style="font-size:12px;font-weight:800;color:#ffd8a8;margin-bottom:4px;">LANGKAH ${step.langkah}</div>
            <div style="font-size:15px;font-weight:700;margin-bottom:6px;">${step.judul}</div>
            <div style="font-size:13px;line-height:1.58;color:#e6d5c3;">${step.deskripsi}</div>
        </div>
    `).join('');

    const faqHtml = HEKSA_DATA.faq.map((item) => `
        <div style="background:rgba(24,15,10,0.45);border:1px solid rgba(255,255,255,0.1);border-radius:12px;padding:14px 16px;">
            <div style="font-size:14.5px;font-weight:700;color:#ffd8a8;margin-bottom:6px;">${item.tanya}</div>
            <div style="font-size:13.5px;line-height:1.6;color:#f3e9de;">${item.jawab}</div>
        </div>
    `).join('');

    panduanSection.innerHTML = `
        <h2 style="margin:0 0 12px;font-size:20px;">Cara Pemesanan</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:24px;">
            ${langkahHtml}
        </div>
        <h2 style="margin:0 0 12px;font-size:20px;">Pertanyaan yang Sering Diajukan</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
            ${faqHtml}
        </div>
    `;

    // 8. Footer: Lokasi, WhatsApp, Instagram, Facebook
    const kontakSection = document.createElement('footer');
    kontakSection.id = 'kontak-section';
    kontakSection.style.cssText = 'background:rgba(20,12,8,0.82);border-top:1px solid rgba(255,255,255,0.14);padding:28px 20px;';
    kontakSection.innerHTML = `
        <div style="max-width:1060px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;">
            <div>
                <div style="font-size:18px;font-weight:800;margin-bottom:6px;">${HEKSA_DATA.brand}</div>
                <p style="margin:0 0 10px;font-size:13.5px;line-height:1.6;color:#e6d5c3;">Sentra kerajinan anyaman rotan, bahan baku rotan, lembaran rotan, dan kursi rotan anyaman dari Jepara.</p>
                <div style="font-size:12.5px;color:#ffd8a8;">Jam Operasional: ${HEKSA_DATA.lokasi.jamOperasional}</div>
            </div>
            <div>
                <h3 style="margin:0 0 8px;font-size:15.5px;">Lokasi Workshop</h3>
                <p style="margin:0 0 12px;font-size:13.5px;line-height:1.6;color:#f3e9de;">${HEKSA_DATA.lokasi.alamat}</p>
                <a href="${HEKSA_DATA.lokasi.mapsUrl}" target="_blank" rel="noopener" style="display:inline-block;background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:9px 14px;border-radius:10px;font-size:12.5px;font-weight:600;">Buka Lokasi di Google Maps</a>
            </div>
            <div>
                <h3 style="margin:0 0 8px;font-size:15.5px;">Hubungi & Ikuti Kami</h3>
                <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
                    <a href="${getWaUrl()}" target="_blank" rel="noopener" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 15px;border-radius:10px;font-size:13px;font-weight:700;">WhatsApp (${HEKSA_DATA.kontak.nomorTampil})</a>
                    <a href="${HEKSA_DATA.kontak.instagram}" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:8px 14px;border-radius:10px;font-size:13px;font-weight:600;">Instagram: ${HEKSA_DATA.kontak.instagramHandle}</a>
                    <a href="${HEKSA_DATA.kontak.facebook}" target="_blank" rel="noopener" style="background:rgba(255,255,255,0.14);color:#ffffff;text-decoration:none;padding:8px 14px;border-radius:10px;font-size:13px;font-weight:600;">Facebook: ${HEKSA_DATA.kontak.facebookName}</a>
                </div>
            </div>
        </div>
    `;

    app.appendChild(header);
    app.appendChild(hero);
    app.appendChild(tentangSection);
    app.appendChild(liniSection);
    app.appendChild(katalogSection);
    app.appendChild(viewerSection);
    app.appendChild(panduanSection);
    app.appendChild(kontakSection);

    renderKatalogItems('semua');
}

function renderKatalogItems(activeCategory) {
    const categories = [
        { id: 'semua', label: 'Semua Produk' },
        { id: 'anyaman', label: 'Model Anyaman' },
        { id: 'bahan-baku', label: 'Bahan Baku' },
        { id: 'lembaran', label: 'Lembaran' },
        { id: 'kursi', label: 'Kursi Anyaman' }
    ];

    const labelMap = {
        anyaman: 'Model Anyaman',
        'bahan-baku': 'Bahan Baku',
        lembaran: 'Lembaran Rotan',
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

        const actionButtons = document.createElement('div');
        actionButtons.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

        const waBtn = document.createElement('a');
        waBtn.href = getWaUrl(`Saya tertarik dengan produk: ${item.nama}`);
        waBtn.target = '_blank';
        waBtn.rel = 'noopener';
        waBtn.textContent = 'Tanya via WhatsApp';
        waBtn.style.cssText = 'background:#ffffff;color:#3B281E;text-decoration:none;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;';
        actionButtons.appendChild(waBtn);

        if (typeof item.modelIndex === 'number') {
            const view3dBtn = document.createElement('a');
            view3dBtn.href = '#viewer-section';
            view3dBtn.textContent = 'Lihat 3D';
            view3dBtn.style.cssText = 'background:rgba(255,216,168,0.2);color:#ffd8a8;text-decoration:none;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;';
            view3dBtn.addEventListener('click', () => {
                if (typeof window.selectHeksa3DModel === 'function') {
                    window.selectHeksa3DModel(item.modelIndex);
                }
            });
            actionButtons.appendChild(view3dBtn);
        }

        card.innerHTML = `
            <div>
                <div style="display:inline-block;font-size:11px;font-weight:700;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,0.15);color:#f5ebe0;margin-bottom:8px;">${labelMap[item.kategori] || item.kategori}</div>
                <div style="font-size:16px;font-weight:700;margin-bottom:4px;">${item.nama}</div>
                <div style="font-size:12px;color:#ffd8a8;margin-bottom:8px;">${item.spesifikasi}</div>
                <div style="font-size:13px;line-height:1.55;color:#e6d5c3;">${item.catatan}</div>
            </div>
        `;
        card.appendChild(actionButtons);
        grid.appendChild(card);
    });
}