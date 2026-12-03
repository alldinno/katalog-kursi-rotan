/**
 * js/ui.js
 * Membangun antarmuka website Heksa Rotan secara dinamis menggunakan JavaScript
 * berdasarkan struktur HEKSA_DATA dan HEKSA_HELPERS.
 */

function applyBaseStyles() {
    const tema = HEKSA_DATA.tema;

    document.documentElement.style.margin = '0';
    document.documentElement.style.padding = '0';
    document.documentElement.style.scrollBehavior = 'smooth';

    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.backgroundColor = tema.latarUtama;
    document.body.style.color = tema.teksUtama;
    document.body.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    document.body.style.overflowX = 'hidden';
    document.body.style.lineHeight = '1.6';
}

function renderLayout() {
    const app = document.getElementById('app');
    if (!app) return;

    const tema = HEKSA_DATA.tema;
    const { brand, hero, tentang, lokasi, kontak } = HEKSA_DATA;
    const waUrlUtama = HEKSA_HELPERS.buatLinkWhatsApp();

    app.innerHTML = '';

    // 1. Header Navigasi & Tombol Chat WhatsApp Utama
    const header = document.createElement('header');
    header.style.cssText = `
        position: sticky;
        top: 0;
        z-index: 40;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        padding: 14px 20px;
        background: rgba(38, 24, 17, 0.94);
        backdrop-filter: blur(8px);
        border-bottom: 1px solid ${tema.garisBatas};
    `;

    const brandArea = document.createElement('div');
    brandArea.style.cssText = 'display:flex;align-items:center;gap:10px;';
    if (brand.gambarLogo) {
        const logoImg = document.createElement('img');
        logoImg.src = brand.gambarLogo;
        logoImg.alt = brand.nama;
        logoImg.style.cssText = 'width:36px;height:36px;object-fit:contain;border-radius:8px;';
        brandArea.appendChild(logoImg);
    }
    const brandText = document.createElement('div');
    brandText.innerHTML = `
        <div style="font-size:19px;font-weight:800;letter-spacing:0.3px;color:${tema.teksUtama};">${brand.nama}</div>
        <div style="font-size:11.5px;color:${tema.teksSekunder};">${brand.tagline}</div>
    `;
    brandArea.appendChild(brandText);

    const navArea = document.createElement('nav');
    navArea.style.cssText = 'display:flex;align-items:center;gap:14px;flex-wrap:wrap;';
    navArea.innerHTML = `
        <a href="#tentang-section" style="color:${tema.aksenTerang};text-decoration:none;font-size:13px;font-weight:600;">Tentang</a>
        <a href="#katalog-section" style="color:${tema.aksenTerang};text-decoration:none;font-size:13px;font-weight:600;">Katalog</a>
        <a href="#viewer-3d-section" style="color:${tema.aksenTerang};text-decoration:none;font-size:13px;font-weight:600;">Model 3D</a>
        <a href="#kontak-section" style="color:${tema.aksenTerang};text-decoration:none;font-size:13px;font-weight:600;">Kontak & Lokasi</a>
        <a href="${waUrlUtama}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 15px;border-radius:999px;font-size:13px;font-weight:700;">${kontak.whatsapp.teksTombolChat}</a>
    `;

    header.appendChild(brandArea);
    header.appendChild(navArea);

    // 2. Hero & Deskripsi Singkat Heksa Rotan
    const heroSection = document.createElement('section');
    heroSection.style.cssText = 'max-width:1080px;margin:0 auto;padding:26px 20px 14px;';

    const sorotanHtml = hero.sorotanAngka.map((item) => `
        <div style="background:${tema.latarKartu};border:1px solid ${tema.garisBatas};border-radius:14px;padding:14px 16px;">
            <div style="font-size:18px;font-weight:800;color:${tema.aksenHangat};">${item.nilai}</div>
            <div style="font-size:12px;color:${tema.teksSekunder};margin-top:3px;">${item.label}</div>
        </div>
    `).join('');

    heroSection.innerHTML = `
        <div style="background:linear-gradient(150deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03));border:1px solid ${tema.garisBatas};border-radius:20px;padding:24px 22px;">
            <div style="display:inline-block;font-size:11.5px;font-weight:700;padding:5px 12px;border-radius:999px;background:rgba(230,184,138,0.16);color:${tema.aksenHangat};margin-bottom:12px;">${hero.labelAtas}</div>
            <h1 style="margin:0 0 12px;font-size:clamp(22px, 3.8vw, 30px);line-height:1.28;color:${tema.teksUtama};">${hero.judulUtama}</h1>
            <p style="margin:0 0 20px;font-size:14.5px;line-height:1.7;color:${tema.teksSekunder};max-width:860px;">${hero.deskripsiSingkat}</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px;">
                <a href="${waUrlUtama}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#111111;text-decoration:none;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:700;">${hero.tombolUtama.teks}</a>
                <a href="${hero.tombolSekunder.tujuan}" style="background:${tema.aksenTerang};color:${tema.latarUtama};text-decoration:none;padding:11px 18px;border-radius:12px;font-size:13.5px;font-weight:700;">${hero.tombolSekunder.teks}</a>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;">
                ${sorotanHtml}
            </div>
        </div>
    `;

    // 3. Tentang Heksa Rotan & Keunggulan
    const tentangSection = document.createElement('section');
    tentangSection.id = 'tentang-section';
    tentangSection.style.cssText = 'max-width:1080px;margin:0 auto;padding:18px 20px;';

    const paragrafTambahanHtml = tentang.paragrafTambahan.map((teks) => `
        <p style="margin:10px 0 0;font-size:14px;line-height:1.7;color:${tema.teksSekunder};">${teks}</p>
    `).join('');

    const keunggulanHtml = tentang.keunggulan.map((unggul) => `
        <div style="background:${tema.latarKartu};border:1px solid ${tema.garisBatas};border-radius:14px;padding:16px;">
            <div style="font-size:11.5px;font-weight:800;color:${tema.aksenHangat};margin-bottom:4px;">KEUNGGULAN ${unggul.kode}</div>
            <div style="font-size:15.5px;font-weight:700;color:${tema.teksUtama};margin-bottom:6px;">${unggul.judul}</div>
            <div style="font-size:13px;line-height:1.6;color:${tema.teksSekunder};">${unggul.deskripsi}</div>
        </div>
    `).join('');

    tentangSection.innerHTML = `
        <div style="background:${tema.latarSekunder};border:1px solid ${tema.garisBatas};border-radius:18px;padding:22px;">
            <h2 style="margin:0 0 10px;font-size:20px;color:${tema.teksUtama};">${tentang.judul}</h2>
            <p style="margin:0;font-size:14.5px;line-height:1.72;color:${tema.aksenTerang};">${tentang.ringkasan}</p>
            ${paragrafTambahanHtml}
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:18px;">
                ${keunggulanHtml}
            </div>
        </div>
    `;

    // 4. Katalog Produk (Filter Kategori + Kartu Produk Tanpa Tombol WhatsApp per Item)
    const katalogSection = document.createElement('section');
    katalogSection.id = 'katalog-section';
    katalogSection.style.cssText = 'max-width:1080px;margin:0 auto;padding:20px 20px;';
    katalogSection.innerHTML = `
        <h2 style="margin:0 0 6px;font-size:20px;color:${tema.teksUtama};">Katalog Produk Heksa Rotan</h2>
        <p style="margin:0 0 14px;font-size:13.5px;color:${tema.teksSekunder};">Pilih kategori untuk melihat model anyaman, bahan baku rotan, lembaran rotan, maupun kursi anyaman.</p>
        <div id="filter-bar" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;"></div>
        <div id="kategori-deskripsi" style="font-size:13px;color:${tema.aksenHangat};margin-bottom:16px;min-height:20px;"></div>
        <div id="katalog-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:14px;"></div>
    `;

    // 5. Wadah Viewer 3D / VR (diisi oleh js/viewer3d.js)
    const viewerSection = document.createElement('section');
    viewerSection.id = 'viewer-3d-section';
    viewerSection.style.cssText = 'max-width:1080px;margin:0 auto;padding:18px 20px 26px;';
    viewerSection.innerHTML = `
        <h2 style="margin:0 0 6px;font-size:20px;color:${tema.teksUtama};">${HEKSA_DATA.viewer3D.judul}</h2>
        <p style="margin:0 0 14px;font-size:13.5px;color:${tema.teksSekunder};">${HEKSA_DATA.viewer3D.panduan}</p>
        <div id="viewer-3d-mount"></div>
    `;

    // 6. Footer: Lokasi, WhatsApp, Instagram & Facebook
    const kontakSection = document.createElement('footer');
    kontakSection.id = 'kontak-section';
    kontakSection.style.cssText = `
        background: ${tema.latarSekunder};
        border-top: 1px solid ${tema.garisBatas};
        padding: 28px 20px 36px;
    `;

    const sosmedLinks = [];
    sosmedLinks.push(`
        <a href="${waUrlUtama}" target="_blank" rel="noopener noreferrer" style="background:#25D366;color:#111111;text-decoration:none;padding:9px 15px;border-radius:10px;font-size:13px;font-weight:700;">
            ${kontak.whatsapp.teksTombolChat} (${kontak.whatsapp.labelTampil})
        </a>
    `);
    if (kontak.instagram && kontak.instagram.aktif) {
        sosmedLinks.push(`
            <a href="${kontak.instagram.url}" target="_blank" rel="noopener noreferrer" style="background:${tema.latarKartu};border:1px solid ${tema.garisBatas};color:${tema.aksenTerang};text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:600;">
                ${kontak.instagram.label} • ${kontak.instagram.username}
            </a>
        `);
    }
    if (kontak.facebook && kontak.facebook.aktif) {
        sosmedLinks.push(`
            <a href="${kontak.facebook.url}" target="_blank" rel="noopener noreferrer" style="background:${tema.latarKartu};border:1px solid ${tema.garisBatas};color:${tema.aksenTerang};text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:600;">
                ${kontak.facebook.label} • ${kontak.facebook.namaHalaman}
            </a>
        `);
    }

    const embedMapHtml = lokasi.embedMapsUrl
        ? `<div style="margin-top:12px;border-radius:12px;overflow:hidden;border:1px solid ${tema.garisBatas};">
               <iframe src="${lokasi.embedMapsUrl}" width="100%" height="180" style="border:0;display:block;" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
           </div>`
        : '';

    kontakSection.innerHTML = `
        <div style="max-width:1080px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:start;">
            <div>
                <div style="font-size:18px;font-weight:800;color:${tema.teksUtama};margin-bottom:6px;">${brand.nama}</div>
                <p style="margin:0 0 10px;font-size:13.5px;color:${tema.teksSekunder};">${brand.tagline}</p>
                <div style="font-size:12.5px;color:${tema.aksenHangat};">${lokasi.jamBuka}</div>
            </div>
            <div>
                <h3 style="margin:0 0 8px;font-size:15.5px;color:${tema.teksUtama};">${lokasi.judul}</h3>
                <div style="font-size:13.5px;font-weight:700;color:${tema.aksenTerang};margin-bottom:4px;">${lokasi.namaTempat}</div>
                <p style="margin:0 0 6px;font-size:13px;color:${tema.teksSekunder};">${lokasi.alamatLengkap}</p>
                <p style="margin:0 0 12px;font-size:12.5px;color:${tema.teksSekunder};">${lokasi.catatanAkses}</p>
                <a href="${lokasi.googleMapsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:${tema.latarKartu};border:1px solid ${tema.garisBatas};color:${tema.aksenTerang};text-decoration:none;padding:8px 14px;border-radius:10px;font-size:12.5px;font-weight:600;">Buka di Google Maps</a>
                ${embedMapHtml}
            </div>
            <div>
                <h3 style="margin:0 0 10px;font-size:15.5px;color:${tema.teksUtama};">${kontak.judul}</h3>
                <div style="display:flex;flex-direction:column;gap:9px;align-items:flex-start;">
                    ${sosmedLinks.join('')}
                </div>
            </div>
        </div>
    `;

    app.appendChild(header);
    app.appendChild(heroSection);
    app.appendChild(tentangSection);
    app.appendChild(katalogSection);
    app.appendChild(viewerSection);
    app.appendChild(kontakSection);

    renderKatalog('semua');
}

function renderKatalog(kategoriAktif) {
    const tema = HEKSA_DATA.tema;
    const filterBar = document.getElementById('filter-bar');
    const deskripsiKategoriEl = document.getElementById('kategori-deskripsi');
    const grid = document.getElementById('katalog-grid');

    if (!filterBar || !grid) return;

    const kategoriObj = HEKSA_DATA.kategoriProduk.find((k) => k.id === kategoriAktif) || HEKSA_DATA.kategoriProduk[0];
    const namaKategoriMap = {};
    HEKSA_DATA.kategoriProduk.forEach((k) => {
        namaKategoriMap[k.id] = k.nama;
    });

    // Tombol filter kategori (tanpa tombol Chat WhatsApp)
    filterBar.innerHTML = '';
    HEKSA_DATA.kategoriProduk.forEach((kat) => {
        const isActive = kat.id === kategoriObj.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = kat.nama;
        btn.style.cssText = `
            border: 1px solid ${isActive ? tema.aksenTerang : tema.garisBatas};
            border-radius: 999px;
            padding: 8px 15px;
            font-size: 12.5px;
            font-weight: 700;
            cursor: pointer;
            background: ${isActive ? tema.aksenTerang : tema.latarKartu};
            color: ${isActive ? tema.latarUtama : tema.teksUtama};
        `;
        btn.addEventListener('click', () => renderKatalog(kat.id));
        filterBar.appendChild(btn);
    });

    if (deskripsiKategoriEl) {
        deskripsiKategoriEl.textContent = kategoriObj.deskripsi;
    }

    // Kartu item katalog (tanpa tombol Chat via WhatsApp pada setiap item)
    grid.innerHTML = '';
    const items = HEKSA_HELPERS.ambilItemBerdasarkanKategori(kategoriObj.id);

    items.forEach((item) => {
        const card = document.createElement('article');
        card.style.cssText = `
            background: ${tema.latarKartu};
            border: 1px solid ${tema.garisBatas};
            border-radius: 16px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 12px;
        `;

        const gambarHtml = item.gambar
            ? `<div style="margin-bottom:10px;border-radius:12px;overflow:hidden;aspect-ratio:4/3;background:rgba(0,0,0,0.2);">
                   <img src="${item.gambar}" alt="${item.nama}" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">
               </div>`
            : '';

        const badge3DHtml = item.terhubungModel3D
            ? `<span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(230,184,138,0.18);color:${tema.aksenHangat};">3D Tersedia</span>`
            : '';

        const topMetaHtml = `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <span style="font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.12);color:${tema.aksenTerang};">${namaKategoriMap[item.kategori] || item.kategori}</span>
                <span style="font-size:11px;color:${tema.teksSekunder};">${item.kodeProduk || ''}</span>
            </div>
        `;

        const bodyHtml = `
            <div>
                ${gambarHtml}
                ${topMetaHtml}
                <h3 style="margin:0 0 5px;font-size:16px;font-weight:700;color:${tema.teksUtama};">${item.nama}</h3>
                <div style="font-size:12px;color:${tema.aksenHangat};margin-bottom:8px;">${item.spesifikasi}</div>
                <p style="margin:0;font-size:13px;line-height:1.58;color:${tema.teksSekunder};">${item.deskripsi}</p>
            </div>
        `;

        card.innerHTML = bodyHtml;

        if (item.terhubungModel3D) {
            const footerCard = document.createElement('div');
            footerCard.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;';

            const link3D = document.createElement('a');
            link3D.href = '#viewer-3d-section';
            link3D.textContent = 'Lihat di Model 3D';
            link3D.style.cssText = `
                background: rgba(230,184,138,0.18);
                border: 1px solid rgba(230,184,138,0.35);
                color: ${tema.aksenHangat};
                text-decoration: none;
                padding: 7px 12px;
                border-radius: 10px;
                font-size: 12px;
                font-weight: 700;
            `;
            link3D.addEventListener('click', () => {
                if (typeof window.heksaPilihModelBySrc === 'function') {
                    window.heksaPilihModelBySrc(item.terhubungModel3D);
                }
            });

            footerCard.appendChild(link3D);
            if (badge3DHtml) {
                const badgeWrap = document.createElement('span');
                badgeWrap.innerHTML = badge3DHtml;
                footerCard.appendChild(badgeWrap.firstElementChild);
            }
            card.appendChild(footerCard);
        }

        grid.appendChild(card);
    });
}