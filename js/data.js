/**
 * js/data.js
 * Pusat data lengkap website Heksa Rotan.
 * Silakan isi/sesuaikan nilai pada objek HEKSA_DATA sesuai data asli usaha Anda.
 */

const HEKSA_DATA = Object.freeze({
    // =========================================================================
    // 1. IDENTITAS BRAND & TEMA WARNA
    // =========================================================================
    brand: {
        nama: 'Heksa Rotan',
        tagline: 'Kerajinan Anyaman, Bahan Baku, Lembaran & Furnitur Rotan Jepara',
        logoTeks: 'HEKSA ROTAN',
        gambarLogo: '', // Opsional: isi path gambar logo jika ada, misal 'img/logo-heksa.png'
        bahasa: 'id'
    },

    tema: {
        latarUtama: '#3B281E',
        latarSekunder: '#261811',
        latarKartu: 'rgba(255, 255, 255, 0.07)',
        garisBatas: 'rgba(255, 255, 255, 0.14)',
        teksUtama: '#FFFFFF',
        teksSekunder: '#EADFD3',
        aksenHangat: '#E6B88A',
        aksenTerang: '#F7EFE6'
    },

    // =========================================================================
    // 2. PROFIL SINGKAT, HERO & KEUNGGULAN HEKSA ROTAN
    // =========================================================================
    hero: {
        labelAtas: 'Sentra Rotan Jepara • Katalog & Tampilan 3D',
        judulUtama: 'Heksa Rotan — Anyaman, Bahan Baku, Lembaran & Kursi Rotan Berkualitas',
        deskripsiSingkat:
            'Isi di sini deskripsi singkat tentang Heksa Rotan: sejarah singkat, fokus usaha pada model anyaman rotan, bahan baku rotan, lembaran rotan, dan kursi rotan anyaman, serta kemudahan melihat pratinjau model 3D secara langsung.',
        tombolUtama: {
            teks: 'Chat WhatsApp',
            tujuan: '#kontak-section' // Bisa diarahkan ke link WA atau bagian kontak/chat
        },
        tombolSekunder: {
            teks: 'Jelajahi Model 3D',
            tujuan: '#viewer-3d-section'
        },
        sorotanAngka: [
            {
                nilai: '4 Kategori',
                label: 'Anyaman, Bahan Baku, Lembaran & Kursi'
            },
            {
                nilai: '4 Model 3D',
                label: 'Pratinjau Interaktif & VR'
            },
            {
                nilai: 'Jepara',
                label: 'Kualitas Pengrajin Lokal'
            }
        ]
    },

    tentang: {
        judul: 'Tentang Heksa Rotan',
        ringkasan:
            'Tuliskan profil lengkap Heksa Rotan di sini: bagaimana proses pemilihan rotan, keahlian menganyam, standar kualitas produksi, serta komitmen melayani kebutuhan pelanggan maupun mitra usaha.',
        paragrafTambahan: [
            'Paragraf ke-2: Ceritakan keunggulan khas Heksa Rotan, misalnya ketelitian motif anyaman, variasi lembaran rotan, atau ketahanan struktur kursi rotan.',
            'Paragraf ke-3: Jelaskan bagaimana katalog digital dan tampilan 3D membantu pelanggan melihat detail produk sebelum menghubungi tim Heksa Rotan.'
        ],
        keunggulan: [
            {
                kode: '01',
                judul: 'Pilihan Anyaman Beragam',
                deskripsi: 'Isi penjelasan mengenai ragam motif anyaman rotan yang tersedia.'
            },
            {
                kode: '02',
                judul: 'Bahan Baku & Lembaran Terjaga',
                deskripsi: 'Isi penjelasan mengenai kualitas bahan baku rotan serta lembaran rotan siap pakai.'
            },
            {
                kode: '03',
                judul: 'Kursi Anyaman Berkarakter',
                deskripsi: 'Isi penjelasan mengenai desain, kenyamanan, dan ketahanan kursi rotan.'
            },
            {
                kode: '04',
                judul: 'Tampilan 3D Interaktif',
                deskripsi: 'Pengunjung dapat memutar dan memperbesar model kursi 3D langsung di browser.'
            }
        ]
    },

    // =========================================================================
    // 3. LOKASI, KONTAK, WHATSAPP & MEDIA SOSIAL
    // =========================================================================
    lokasi: {
        judul: 'Lokasi Heksa Rotan',
        namaTempat: 'Workshop / Showroom Heksa Rotan',
        alamatLengkap: 'Desa Krapyak, Kecamatan Tahunan, Kabupaten Jepara, Jawa Tengah',
        catatanAkses: 'Isi patokan atau petunjuk arah menuju lokasi jika diperlukan.',
        jamBuka: 'Isi jam operasional, misal: Senin – Sabtu, 08.00 – 17.00 WIB',
        koordinat: {
            lat: '', // Opsional, misal '-6.59...'
            lng: ''  // Opsional, misal '110.66...'
        },
        googleMapsUrl: 'https://maps.google.com/?q=Desa+Krapyak+Tahunan+Jepara',
        embedMapsUrl: '' // Opsional: isi URL embed Google Maps jika ingin menampilkan peta tertanam
    },

    kontak: {
        judul: 'Hubungi & Ikuti Heksa Rotan',
        whatsapp: {
            nomor: '6280000000000', // Isi dengan nomor WA aktif (awali dengan kode negara 62, tanpa + atau spasi)
            labelTampil: 'Isi nomor WA tampil, misal: +62 812-xxxx-xxxx',
            teksTombolChat: 'Chat WhatsApp',
            pesanBawaan: 'Halo Heksa Rotan, saya ingin menanyakan informasi produk rotan.'
        },
        instagram: {
            aktif: true,
            username: '@heksarotan', // Isi username IG Heksa Rotan
            label: 'Instagram',
            url: 'https://www.instagram.com/' // Isi link profil Instagram
        },
        facebook: {
            aktif: true,
            namaHalaman: 'Heksa Rotan', // Isi nama halaman/akun Facebook
            label: 'Facebook',
            url: 'https://www.facebook.com/' // Isi link profil/halaman Facebook
        }
    },

    // =========================================================================
    // 4. KATEGORI & KATALOG PRODUK
    // (Tanpa tombol "Chat via WhatsApp" di setiap kartu/tombol kategori)
    // =========================================================================
    kategoriProduk: [
        {
            id: 'semua',
            nama: 'Semua Produk',
            deskripsi: 'Menampilkan seluruh koleksi model anyaman, bahan baku, lembaran, dan kursi rotan.'
        },
        {
            id: 'model-anyaman',
            nama: 'Model Anyaman',
            deskripsi: 'Isi keterangan umum mengenai berbagai pola/model anyaman rotan Heksa Rotan.'
        },
        {
            id: 'bahan-baku',
            nama: 'Bahan Baku Rotan',
            deskripsi: 'Isi keterangan umum mengenai jenis bahan baku rotan yang tersedia.'
        },
        {
            id: 'lembaran',
            nama: 'Lembaran Rotan',
            deskripsi: 'Isi keterangan umum mengenai produk lembaran rotan (rattan sheets).'
        },
        {
            id: 'kursi-anyaman',
            nama: 'Kursi Anyaman',
            deskripsi: 'Isi keterangan umum mengenai model kursi yang sudah dianyam.'
        }
    ],

    katalogItem: [
        // --- KATEGORI: MODEL ANYAMAN ---
        {
            id: 'anyaman-1',
            kategori: 'model-anyaman',
            nama: 'Isi Nama Model Anyaman 1',
            kodeProduk: 'ANY-01',
            gambar: 'image/bar_square.jpg', // Opsional: isi path foto utama, misal 'img/anyaman-1.jpg'
            galeri: [], // Opsional: isi beberapa foto sekaligus, misal ['img/anyaman-1a.jpg', 'img/anyaman-1b.jpg']
            spesifikasi: 'Isi motif / tingkat kerapatan / warna',
            deskripsi: 'Isi penjelasan detail model anyaman rotan ini.',
            terhubungModel3D: null
        },
        {
            id: 'anyaman-2',
            kategori: 'model-anyaman',
            nama: 'Isi Nama Model Anyaman 2',
            kodeProduk: 'ANY-02',
            gambar: 'image/kevin_square.jpg',
            galeri: [],
            spesifikasi: 'Isi motif / tingkat kerapatan / warna',
            deskripsi: 'Isi penjelasan detail model anyaman rotan ini.',
            terhubungModel3D: null
        },

        // --- KATEGORI: BAHAN BAKU ROTAN ---
        {
            id: 'bahan-1',
            kategori: 'bahan-baku',
            nama: 'Isi Nama Bahan Baku Rotan 1',
            kodeProduk: 'BB-01',
            gambar: 'image/rope_gepeng.jpg', // Opsional: isi path foto bahan baku, misal 'img/bahan-baku-1.jpg'
            galeri: [], // Opsional: isi beberapa foto bahan baku jika ada
            spesifikasi: 'Isi jenis rotan / ukuran diameter / kondisi',
            deskripsi: 'Isi penjelasan detail bahan baku rotan ini.',
            terhubungModel3D: null
        },
        {
            id: 'bahan-2',
            kategori: 'bahan-baku',
            nama: 'Isi Nama Bahan Baku Rotan 2',
            kodeProduk: 'BB-02',
            gambar: 'image/sketsel.jpg',
            galeri: [],
            spesifikasi: 'Isi jenis rotan / ukuran diameter / kondisi',
            deskripsi: 'Isi penjelasan detail bahan baku rotan ini.',
            terhubungModel3D: null
        },

        // --- KATEGORI: LEMBARAN ROTAN ---
        {
            id: 'lembaran-1',
            kategori: 'lembaran',
            nama: 'Isi Nama Lembaran Rotan 1',
            kodeProduk: 'LMB-01',
            gambar: 'image/stool_lom.jpg',
            galeri: [],
            spesifikasi: 'Isi motif / lebar / panjang / finishing',
            deskripsi: 'Isi penjelasan detail lembaran rotan ini.',
            terhubungModel3D: null
        },
        {
            id: 'lembaran-2',
            kategori: 'lembaran',
            nama: 'Isi Nama Lembaran Rotan 2',
            kodeProduk: 'LMB-02',
            gambar: 'image/bar_square.jpg',
            galeri: [],
            spesifikasi: 'Isi motif / lebar / panjang / finishing',
            deskripsi: 'Isi penjelasan detail lembaran rotan ini.',
            terhubungModel3D: null
        },

        // --- KATEGORI: KURSI ANYAMAN ---
        {
            id: 'kursi-1',
            kategori: 'kursi-anyaman',
            nama: 'Isi Nama Kursi Anyaman 1',
            kodeProduk: 'KRS-01',
            gambar: 'image/kevin_square.jpg',
            galeri: [],
            spesifikasi: 'Isi material rangka / anyaman / finishing',
            deskripsi: 'Isi penjelasan detail kursi rotan anyaman 1.',
            terhubungModel3D: 'kursi_rotan.glb'
        },
        {
            id: 'kursi-2',
            kategori: 'kursi-anyaman',
            nama: 'Isi Nama Kursi Anyaman 2',
            kodeProduk: 'KRS-02',
            gambar: 'image/rope_gepeng.jpg',
            galeri: [],
            spesifikasi: 'Isi material rangka / anyaman / finishing',
            deskripsi: 'Isi penjelasan detail kursi rotan anyaman 2.',
            terhubungModel3D: 'kursi_rotan1.glb'
        },
        {
            id: 'kursi-3',
            kategori: 'kursi-anyaman',
            nama: 'Isi Nama Kursi Anyaman 3',
            kodeProduk: 'KRS-03',
            gambar: 'image/sketsel.jpg',
            galeri: [],
            spesifikasi: 'Isi material rangka / anyaman / finishing',
            deskripsi: 'Isi penjelasan detail kursi rotan anyaman 3.',
            terhubungModel3D: 'kursi_rotan2.glb'
        },
        {
            id: 'kursi-4',
            kategori: 'kursi-anyaman',
            nama: 'Isi Nama Kursi Anyaman 4',
            kodeProduk: 'KRS-04',
            gambar: 'image/stool_lom.jpg',
            galeri: [],
            spesifikasi: 'Isi material rangka / anyaman / finishing',
            deskripsi: 'Isi penjelasan detail kursi rotan anyaman 4.',
            terhubungModel3D: 'kursi_rotan3.glb'
        }
    ],

    // =========================================================================
    // 5. KONFIGURASI MODEL 3D & VR (.glb)
    // =========================================================================
    viewer3D: {
        judul: 'Model 3D & VR Kursi Rotan',
        panduan: 'Geser untuk memutar objek, cubit atau scroll untuk zoom, dan pilih model kursi.',
        backgroundColor: '#3B281E',
        kamera: {
            target: '0 0 0',
            posisiDesktop: '0 0.35 1.35',
            posisiMobilePortrait: '0 0.38 1.75',
            minDistance: 0.45,
            maxDistance: 5.5,
            rotateSpeed: 1.6,
            zoomSpeed: 1.25,
            enablePan: false,
            enableDamping: true,
            dampingFactor: 0.12
        },
        pencahayaan: {
            ambient: { color: '#ffffff', intensity: 1.2 },
            directionalUtama: { color: '#ffffff', intensity: 0.9, position: '2 4 3' },
            directionalSekunder: { color: '#ffffff', intensity: 0.6, position: '-2 2 -3' }
        },
        models: [
            {
                id: 'model-1',
                tombolLabel: 'Kursi 1',
                namaTampil: 'Isi Judul Kursi 1',
                catatan: 'Isi deskripsi singkat untuk model Kursi 1.',
                src: 'kursi_rotan.glb',
                scale: 1,
                mobileScaleFactor: 0.85,
                baseY: -0.45,
                offsetX: 0,
                offsetY: 0,
                offsetZ: 0,
                rotation: '0 25 0',
                autoCenter: false
            },
            {
                id: 'model-2',
                tombolLabel: 'Kursi 2',
                namaTampil: 'Isi Judul Kursi 2',
                catatan: 'Isi deskripsi singkat untuk model Kursi 2.',
                src: 'kursi_rotan1.glb',
                scale: 0.45,
                mobileScaleFactor: 0.85,
                baseY: -0.45,
                offsetX: 0,
                offsetY: -0.05,
                offsetZ: 0,
                rotation: '0 25 0',
                autoCenter: true
            },
            {
                id: 'model-3',
                tombolLabel: 'Kursi 3',
                namaTampil: 'Isi Judul Kursi 3',
                catatan: 'Isi deskripsi singkat untuk model Kursi 3.',
                src: 'kursi_rotan2.glb',
                scale: 0.55,
                mobileScaleFactor: 0.82,
                baseY: -0.45,
                offsetX: 0,
                offsetY: 0,
                offsetZ: 0,
                rotation: '0 25 0',
                autoCenter: false
            },
            {
                id: 'model-4',
                tombolLabel: 'Kursi 4',
                namaTampil: 'Isi Judul Kursi 4',
                catatan: 'Isi deskripsi singkat untuk model Kursi 4.',
                src: 'kursi_rotan3.glb',
                scale: 0.035,
                mobileScaleFactor: 0.82,
                baseY: -0.45,
                offsetX: 0,
                offsetY: -0.05,
                offsetZ: 0,
                rotation: '0 25 0',
                autoCenter: true
            }
        ]
    }
});

// =============================================================================
// FUNGSI BANTU (HELPER) UNTUK AKSES DATA DI FILE JS BERIKUTNYA
// =============================================================================
const HEKSA_HELPERS = Object.freeze({
    buatLinkWhatsApp(pesanTambahan = '') {
        const nomorBersih = String(HEKSA_DATA.kontak.whatsapp.nomor || '').replace(/\D/g, '');
        const gabunganPesan = `${HEKSA_DATA.kontak.whatsapp.pesanBawaan} ${pesanTambahan}`.trim();
        return `https://wa.me/${nomorBersih}?text=${encodeURIComponent(gabunganPesan)}`;
    },

    ambilItemBerdasarkanKategori(kategoriId = 'semua') {
        if (!kategoriId || kategoriId === 'semua') {
            return HEKSA_DATA.katalogItem;
        }
        return HEKSA_DATA.katalogItem.filter((item) => item.kategori === kategoriId);
    },

    ambilFotoItem(item) {
        if (!item || typeof item !== 'object') return [];
        const daftarFoto = [];
        if (Array.isArray(item.galeri)) {
            item.galeri.forEach((path) => {
                if (typeof path === 'string' && path.trim() !== '') {
                    daftarFoto.push(path.trim());
                }
            });
        }
        if (typeof item.gambar === 'string' && item.gambar.trim() !== '') {
            const pathUtama = item.gambar.trim();
            if (!daftarFoto.includes(pathUtama)) {
                daftarFoto.unshift(pathUtama);
            }
        }
        return daftarFoto;
    },

    cariModel3DBerdasarkanSrc(srcFile) {
        return HEKSA_DATA.viewer3D.models.find((m) => m.src === srcFile) || HEKSA_DATA.viewer3D.models[0];
    }
});