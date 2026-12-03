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
        tagline: 'Kerajinan Anyaman, Material Anyaman, & Lembaran Rotan Jepara',
        logoTeks: 'HEKSA ROTAN',
        gambarLogo: 'image/logo.png',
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
        labelAtas: 'Sentra Rotan Jepara • Katalog & Model Anyaman',
        judulUtama: 'Kerajinan Anyaman, Material Anyaman, & Lembaran Rotan Jepara',
        deskripsiSingkat:
            'Heksa Rotan merupakan usaha mikro, kecil, dan menengah (UMKM) yang bergerak di bidang kerajinan anyaman rotan dan pembuatan furniture berbahan rotan. Usaha ini didirikan pada tahun 2020 yang berlokasi di Desa Krapyak Jepara. Berawal dari Usaha Keluarga lalu, usaha ini terus berkembang dengan menghadirkan berbagai produk kerajinan dan furniture rotan yang mengutamakan [nilai utama usaha, misalnya kualitas, ketelitian, dan keindahan desain]. Hingga saat ini, Heksa Rotan melayani berbagai kebutuhan pelanggan, mulai dari Jasa Anyaman hingga pembuatan furniture berdasarkan permintaan dan desain khusus pelanggan.',
        tombolUtama: {
            teks: 'Chat WhatsApp',
            tujuan: '#kontak-section' // Bisa diarahkan ke link WA atau bagian kontak/chat
        },
        tombolSekunder: {
            teks: 'Jelajahi Model 3D',
            tujuan: '#viewer-3d-section'
        },
    },

    tentang: {
        judul: 'About Us',
        ringkasan:
            'Heksa Rotan hadir sebagai penyedia jasa kerajinan dan furniture anyaman rotan yang menggabungkan keterampilan tradisional dengan kebutuhan desain modern. Kami menghadirkan berbagai produk rotan yang dibuat melalui proses pengerjaan secara manual maupun alami sesuai dengan motif.',
        paragrafTambahan: [
            'Dengan mengutamakan kebutuhan dari konsumen, kami berkomitmen untuk memberikan produk dan layanan terbaik bagi setiap pelanggan.'
        ],
        keunggulan: [
            {
                kode: '01',
                judul: 'Banyak Pilihan, Banyak Kreasi',
                deskripsi: 'Tersedia berbagai pilihan motif dan model anyaman rotan yang dapat disesuaikan dengan kebutuhan kerajinan maupun furniture.'
            },
            {
                kode: '02',
                judul: 'Material',
                deskripsi: 'Beragam Bahan untuk Berbagai Kebutuhan'
            },
            {
                kode: '03',
                judul: 'Keindahan Furniture Anyaman',
                deskripsi: 'Menghadirkan berbagai model kursi dan furniture rotan dengan tampilan khas anyaman yang memberikan nuansa alami pada ruangan.'
            },
            {
                kode: '04',
                judul: 'Kenali Produk Lebih Dekat',
                deskripsi: 'Punya model atau ukuran sendiri? Konsultasikan kebutuhan Anda untuk pembuatan produk rotan sesuai permintaan.'
            }
        ]
    },

    // =========================================================================
    // 3. LOKASI, KONTAK, WHATSAPP & MEDIA SOSIAL
    // =========================================================================
    lokasi: {
        judul: 'Kunjungi Heksa Rotan',
        namaTempat: 'Workshop Heksa Rotan',
        alamatLengkap: 'Desa Krapyak, Kecamatan Tahunan, Kabupaten Jepara, Jawa Tengah',
        catatanAkses: 'Silakan hubungi kami jika membutuhkan petunjuk arah menuju workshop.',
        jamBuka: 'Senin – Sabtu, 08.00 – 17.00 WIB',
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
            nomor: '6287747628426', 
            labelTampil: 'Isi nomor WA tampil, misal: +62 877-4762-8426',
            teksTombolChat: 'Chat WhatsApp',
            pesanBawaan: 'Halo Heksa Rotan, saya ingin menanyakan informasi produk rotan.'
        },
        instagram: {
            aktif: true,
            username: '@heksarotan.jepara',
            label: 'Instagram',
            url: 'https://www.instagram.com/'
        },
        facebook: {
            aktif: true,
            namaHalaman: 'Heksa Rotan',
            label: 'Facebook',
            url: 'https://www.facebook.com/'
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
            deskripsi: ''
        },
        {
            id: 'model-anyaman',
            nama: 'Model Anyaman',
            deskripsi: ''
        },
        {
            id: 'bahan-baku',
            nama: 'Bahan Baku Rotan',
            deskripsi: ''
        },
        {
            id: 'lembaran',
            nama: 'Lembaran Rotan',
            deskripsi: ''
        },
        {
            id: 'kursi-anyaman',
            nama: 'Kursi Anyaman',
            deskripsi: ''
        }
    ],

   
katalogItem: [
    // --- KATEGORI: MODEL ANYAMAN ---
    {
        id: 'anyaman-1',
        kategori: 'model-anyaman',
        nama: 'Anyaman Pola Kotak',
        kodeProduk: 'ANY-01',
        gambar: 'image/bar_square.jpg',
        galeri: [],
        spesifikasi: 'Motif kotak dengan susunan anyaman yang rapi dan teratur.',
        deskripsi: 'Anyaman dengan pola kotak yang memberikan tampilan sederhana namun tetap menarik. Cocok digunakan untuk berbagai kebutuhan kerajinan dan pembuatan furniture rotan.',
        terhubungModel3D: null
    },
    {
        id: 'anyaman-2',
        kategori: 'model-anyaman',
        nama: 'Anyaman Pola Kevin',
        kodeProduk: 'ANY-02',
        gambar: 'image/kevin_square.jpg',
        galeri: [],
        spesifikasi: 'Pola anyaman khas dengan susunan yang teratur.',
        deskripsi: 'Pilihan model anyaman dengan tampilan khas yang dapat menjadi elemen menarik dalam pembuatan berbagai produk rotan. Dapat digunakan untuk kebutuhan furniture maupun kerajinan dekoratif.',
        terhubungModel3D: null
    },

    // --- KATEGORI: BAHAN BAKU ROTAN ---
    {
        id: 'bahan-1',
        kategori: 'bahan-baku',
        nama: 'Rotan Gepeng',
        kodeProduk: 'BB-01',
        gambar: 'image/rope_gepeng.jpg',
        galeri: [],
        spesifikasi: 'Bahan rotan berbentuk pipih untuk kebutuhan anyaman dan kerajinan.',
        deskripsi: 'Rotan gepeng menjadi salah satu pilihan bahan untuk berbagai kebutuhan kerajinan dan furniture. Bentuknya yang pipih memudahkan proses pengolahan serta memberikan karakter tersendiri pada hasil anyaman.',
        terhubungModel3D: null
    },
    {
        id: 'bahan-2',
        kategori: 'bahan-baku',
        nama: 'Bahan Rotan untuk Furniture',
        kodeProduk: 'BB-02',
        gambar: 'image/sketsel.jpg',
        galeri: [],
        spesifikasi: 'Pilihan material rotan untuk kebutuhan pembuatan dan pengembangan furniture.',
        deskripsi: 'Berbagai kebutuhan bahan rotan untuk mendukung proses pembuatan furniture dan kerajinan. Tersedia untuk membantu pengrajin maupun pelaku usaha dalam memenuhi kebutuhan produksi.',
        terhubungModel3D: null
    },

    // --- KATEGORI: LEMBARAN ROTAN ---
    {
        id: 'lembaran-1',
        kategori: 'lembaran',
        nama: 'Lembaran Anyaman Rotan',
        kodeProduk: 'LMB-01',
        gambar: 'image/stool_lom.jpg',
        galeri: [],
        spesifikasi: 'Lembaran anyaman untuk kebutuhan pelapis dan dekorasi furniture.',
        deskripsi: 'Lembaran anyaman rotan yang dapat dimanfaatkan untuk berbagai kebutuhan furniture, mulai dari pelapis dudukan kursi hingga elemen dekoratif. Pilihan menarik untuk menghadirkan sentuhan alami pada produk furniture.',
        terhubungModel3D: null
    },
    {
        id: 'lembaran-2',
        kategori: 'lembaran',
        nama: 'Lembaran Rotan Motif Kotak',
        kodeProduk: 'LMB-02',
        gambar: 'image/bar_square.jpg',
        galeri: [],
        spesifikasi: 'Lembaran dengan pola kotak untuk berbagai kebutuhan furniture dan kerajinan.',
        deskripsi: 'Lembaran rotan dengan motif kotak yang memiliki tampilan sederhana dan serbaguna. Cocok digunakan sebagai material pelengkap furniture, panel dekorasi, maupun berbagai kreasi kerajinan rotan.',
        terhubungModel3D: null
    },

    // --- KATEGORI: KURSI ANYAMAN ---
    {
        id: 'kursi-1',
        kategori: 'kursi-anyaman',
        nama: 'Kursi Rotan Model 01',
        kodeProduk: 'KRS-01',
        gambar: 'image/kevin_square.jpg',
        galeri: [],
        spesifikasi: 'Furniture kursi dengan detail anyaman rotan.',
        deskripsi: 'Kursi rotan dengan tampilan anyaman yang memberikan kesan alami dan hangat. Cocok digunakan sebagai pelengkap interior rumah, ruang santai, maupun area komersial.',
        terhubungModel3D: 'kursi_rotan.glb'
    },
    {
        id: 'kursi-2',
        kategori: 'kursi-anyaman',
        nama: 'Kursi Rotan Model 02',
        kodeProduk: 'KRS-02',
        gambar: 'image/rope_gepeng.jpg',
        galeri: [],
        spesifikasi: 'Kursi dengan elemen anyaman rotan yang memiliki karakter alami.',
        deskripsi: 'Hadir dengan sentuhan kerajinan anyaman rotan yang memberikan karakter tersendiri pada tampilan kursi. Pilihan furniture untuk melengkapi berbagai konsep ruangan dengan nuansa alami.',
        terhubungModel3D: 'kursi_rotan1.glb'
    },
    {
        id: 'kursi-3',
        kategori: 'kursi-anyaman',
        nama: 'Kursi Rotan Model 03',
        kodeProduk: 'KRS-03',
        gambar: 'image/sketsel.jpg',
        galeri: [],
        spesifikasi: 'Furniture kursi dengan desain berbasis kerajinan rotan.',
        deskripsi: 'Perpaduan fungsi furniture dan keindahan kerajinan rotan dalam sebuah produk kursi. Dapat menjadi pilihan untuk melengkapi ruang keluarga, ruang tamu, maupun area bersantai.',
        terhubungModel3D: 'kursi_rotan2.glb'
    },
    {
        id: 'kursi-4',
        kategori: 'kursi-anyaman',
        nama: 'Kursi Rotan Model 04',
        kodeProduk: 'KRS-04',
        gambar: 'image/stool_lom.jpg',
        galeri: [],
        spesifikasi: 'Furniture kursi dengan sentuhan anyaman rotan.',
        deskripsi: 'Kursi rotan yang menghadirkan nuansa kerajinan tradisional dalam tampilan furniture. Cocok untuk berbagai kebutuhan interior dengan karakter desain yang mengutamakan keindahan material alami.',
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