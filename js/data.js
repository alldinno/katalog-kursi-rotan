const HEKSA_DATA = {
    brand: 'Heksa Rotan',
    tagline: 'Sentra Anyaman, Bahan Baku, Lembaran & Furnitur Rotan Jepara',
    bgColor: '#3B281E',
    hero: {
        badge: 'UMKM Kerajinan Rotan • Desa Krapyak, Jepara',
        judul: 'Kualitas Anyaman & Furnitur Rotan Alami dari Tangan Pengrajin Jepara',
        subjudul:
            'Heksa Rotan menyediakan beragam motif anyaman rotan, bahan baku rotan pilihan, lembaran rotan siap pakai, hingga kursi anyaman berdesain ergonomis yang dapat Anda tinjau langsung dalam tampilan 3D interaktif.',
        highlights: [
            { angka: '4+', label: 'Kategori Produk Utama' },
            { angka: '3D / VR', label: 'Pratinjau Kursi Interaktif' },
            { angka: 'Custom', label: 'Pesanan Motif & Ukuran' }
        ]
    },
    tentang: {
        judul: 'Mengenal Heksa Rotan Lebih Dekat',
        paragraf: [
            'Berlokasi di Desa Krapyak, Kecamatan Tahunan, Kabupaten Jepara, Heksa Rotan bergerak di bidang pengolahan dan kerajinan rotan dari hulu hingga hilir. Kami melayani kebutuhan pengrajin furnitur, desainer interior, pelaku usaha mebel, maupun pembeli perorangan yang mengutamakan kekuatan struktur dan kerapian detail anyaman.',
            'Setiap helai rotan melalui tahap penyortiran ketat untuk memastikan kelenturan, ketahanan serat, dan keseragaman warna alami. Dengan memadukan keterampilan pengrajin lokal Jepara dan katalog digital berbasis 3D, pelanggan dapat memeriksa proporsi serta bentuk kursi rotan dari berbagai sudut sebelum melakukan pemesanan.'
        ],
        keunggulan: [
            {
                judul: 'Bahan Baku Tersortir',
                deskripsi: 'Menggunakan batang dan kulit rotan pilihan yang lentur, kuat, serta minim cacat serat untuk daya tahan jangka panjang.'
            },
            {
                judul: 'Anyaman Rapi & Presisi',
                deskripsi: 'Dikerjakan oleh tenaga pengrajin berpengalaman dengan kerapatan anyaman yang konsisten di setiap lembaran maupun rangka kursi.'
            },
            {
                judul: 'Melayani Ecer & Partai Besar',
                deskripsi: 'Tersedia pasokan bahan baku dan lembaran rotan untuk kebutuhan bengkel mebel maupun pemesanan kursi satuan.'
            },
            {
                judul: 'Visualisasi 3D Sebelum Pesan',
                deskripsi: 'Memudahkan calon pembeli melihat detail siluet dan proporsi kursi secara 360 derajat langsung dari ponsel atau komputer.'
            }
        ]
    },
    kategoriDetail: [
        {
            id: 'anyaman',
            nama: 'Model Anyaman Rotan',
            ringkasan: 'Beragam pola anyaman tradisional hingga modern seperti anyaman mata ayam, rapat, dan kombinasi untuk aplikasi furnitur maupun dekorasi interior.',
            kegunaan: 'Sandaran kursi, daun pintu lemari, partisi ruangan, kap lampu, dan aksen dinding.'
        },
        {
            id: 'bahan-baku',
            nama: 'Bahan Baku Rotan',
            ringkasan: 'Pasokan material rotan mentah dan setengah jadi berupa rotan kupas, pitrit, serta kulit rotan yang siap diolah sesuai kebutuhan produksi.',
            kegunaan: 'Produksi kerajinan tangan, pengikatan rangka mebel, dan bahan utama pembuatan anyaman.'
        },
        {
            id: 'lembaran',
            nama: 'Lembaran Rotan (Woven Rattan Sheets)',
            ringkasan: 'Anyaman rotan dalam bentuk lembaran/gulungan siap pasang yang praktis diaplikasikan pada berbagai bidang kayu maupun logam.',
            kegunaan: 'Panel kabinet, headboard tempat tidur, kursi kafe, dan proyek renovasi furnitur.'
        },
        {
            id: 'kursi',
            nama: 'Kursi Rotan Anyaman',
            ringkasan: 'Produk jadi berupa kursi santai, kursi teras, dan kursi makan berbahan rotan dengan rangka kokoh serta dudukan anyaman yang nyaman.',
            kegunaan: 'Ruang tamu, teras rumah, kafe, restoran, vila, dan ruang kerja bernuansa hangat.'
        }
    ],
    lokasi: {
        alamat: 'Desa Krapyak, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah',
        jamOperasional: 'Senin – Sabtu, 08.00 – 17.00 WIB',
        mapsUrl: 'https://maps.google.com/?q=Krapyak+Tahunan+Jepara'
    },
    kontak: {
        whatsapp: '6281234567890',
        nomorTampil: '+62 812-3456-7890',
        pesanAwal: 'Halo Heksa Rotan, saya ingin berkonsultasi mengenai produk & katalog rotan.',
        instagram: 'https://instagram.com/',
        instagramHandle: '@heksarotan',
        facebook: 'https://facebook.com/',
        facebookName: 'Heksa Rotan Jepara'
    },
    models3D: [
        {
            label: 'Kursi 1',
            namaLengkap: 'Kursi Rotan Model Klasik',
            keterangan: 'Rangka melengkung natural dengan anyaman dudukan dan sandaran menyatu, cocok untuk ruang tamu atau sudut baca.',
            src: 'kursi_rotan.glb',
            scale: 1,
            mobileScaleFactor: 0.85,
            baseY: -0.45,
            offsetX: 0,
            offsetY: 0,
            offsetZ: 0,
            autoCenter: false
        },
        {
            label: 'Kursi 2',
            namaLengkap: 'Kursi Rotan Putih Minimalis',
            keterangan: 'Finishing cerah bernuansa modern-tropis dengan siluet ringan, ideal untuk kafe, teras, maupun ruang makan.',
            src: 'kursi_rotan1.glb',
            scale: 0.45,
            mobileScaleFactor: 0.85,
            baseY: -0.45,
            offsetX: 0,
            offsetY: -0.05,
            offsetZ: 0,
            autoCenter: true
        },
        {
            label: 'Kursi 3',
            namaLengkap: 'Kursi Rotan Anyaman Kontemporer',
            keterangan: 'Proporsi sandaran lebar yang menopang punggung dengan nyaman serta detail anyaman rapat pada bagian badan kursi.',
            src: 'kursi_rotan2.glb',
            scale: 0.55,
            mobileScaleFactor: 0.82,
            baseY: -0.45,
            offsetX: 0,
            offsetY: 0,
            offsetZ: 0,
            autoCenter: false
        },
        {
            label: 'Kursi 4',
            namaLengkap: 'Kursi Rotan Lounge Artistik',
            keterangan: 'Desain kursi santai berkarakter dengan struktur kaki kokoh untuk hunian, resor, maupun area lounge.',
            src: 'kursi_rotan3.glb',
            scale: 0.035,
            mobileScaleFactor: 0.82,
            baseY: -0.45,
            offsetX: 0,
            offsetY: -0.05,
            offsetZ: 0,
            autoCenter: true
        }
    ],
    katalog: [
        {
            nama: 'Anyaman Mata Ayam (Cane Webbing)',
            kategori: 'anyaman',
            spesifikasi: 'Motif heksagonal klasik • Warna natural',
            catatan: 'Pola anyaman paling populer untuk sandaran kursi, pintu kabinet, dan panel furnitur bergaya tropis maupun vintage.'
        },
        {
            nama: 'Anyaman Rapat Pola Silang',
            kategori: 'anyaman',
            spesifikasi: 'Kerapatan tinggi • Permukaan halus',
            catatan: 'Memberikan tampilan tertutup yang kokoh dan elegan, cocok untuk partisi ruangan dan bagian depan laci.'
        },
        {
            nama: 'Bahan Baku Pitrit & Rotan Kupas',
            kategori: 'bahan-baku',
            spesifikasi: 'Diameter bervariasi • Kondisi kering siap olah',
            catatan: 'Bahan dasar utama untuk pengrajin anyaman, keranjang, dan pengisian rangka kerajinan rotan.'
        },
        {
            nama: 'Kulit Rotan (Rattan Peel) Pilihan',
            kategori: 'bahan-baku',
            spesifikasi: 'Lentur & kuat tarik tinggi • Siap ikat/anyam',
            catatan: 'Digunakan untuk pengikatan sambungan rangka kursi agar kuat sekaligus mempercantik tampilan sambungan.'
        },
        {
            nama: 'Lembaran Rotan Natural Siap Pasang',
            kategori: 'lembaran',
            spesifikasi: 'Tersedia ukuran custom per meter / lembaran',
            catatan: 'Praktis dipotong dan dipasang pada alur kayu furnitur; telah melalui proses perapian serabut halus.'
        },
        {
            nama: 'Lembaran Rotan Bleaching / Cerah',
            kategori: 'lembaran',
            spesifikasi: 'Warna krem terang merata • Siap finishing',
            catatan: 'Cocok untuk konsep interior Skandinavia, Japandi, dan furnitur minimalis modern.'
        },
        {
            nama: 'Kursi Rotan Anyaman Klasik (3D)',
            kategori: 'kursi',
            modelIndex: 0,
            spesifikasi: 'Rangka rotan solid • Anyaman tangan penuh',
            catatan: 'Dapat dilihat langsung dalam tampilan 3D 360° untuk memeriksa lekukan sandaran dan struktur kaki.'
        },
        {
            nama: 'Kursi Rotan Putih Minimalis (3D)',
            kategori: 'kursi',
            modelIndex: 1,
            spesifikasi: 'Finishing putih bersih • Ringan & kokoh',
            catatan: 'Tersedia pratinjau model 3D interaktif; cocok dipadukan dengan meja kayu maupun interior cerah.'
        }
    ],
    caraPesan: [
        {
            langkah: '01',
            judul: 'Pilih Kategori atau Model 3D',
            deskripsi: 'Telusuri katalog anyaman, bahan baku, lembaran, atau putar model kursi 3D untuk menentukan spesifikasi yang diinginkan.'
        },
        {
            langkah: '02',
            judul: 'Konsultasi via WhatsApp',
            deskripsi: 'Klik tombol Chat WhatsApp untuk menanyakan ketersediaan stok, ukuran lembaran, pilihan motif, atau penawaran harga grosir/ecer.'
        },
        {
            langkah: '03',
            judul: 'Produksi & Pengiriman',
            deskripsi: 'Pesanan disiapkan dan dikemas secara aman dari workshop kami di Krapyak, Jepara untuk dikirim ke alamat tujuan Anda.'
        }
    ],
    faq: [
        {
            tanya: 'Apakah bisa memesan lembaran rotan sesuai ukuran kebutuhan furnitur?',
            jawab: 'Bisa. Anda dapat menginformasikan panjang dan lebar bidang yang dibutuhkan melalui WhatsApp agar kami bantu hitungkan kebutuhan lembarannya.'
        },
        {
            tanya: 'Apakah Heksa Rotan melayani pembelian bahan baku maupun produk jadi?',
            jawab: 'Ya, kami melayani pembelian bahan baku rotan, lembaran anyaman untuk kebutuhan bengkel/pengrajin mebel, maupun kursi rotan siap pakai.'
        },
        {
            tanya: 'Bagaimana cara melihat detail kursi dalam tampilan 3D?',
            jawab: 'Masuk ke bagian Model 3D & VR, pilih tombol Kursi 1 sampai Kursi 4, lalu geser layar untuk memutar sudut pandang atau cubit layar untuk memperbesar detailnya.'
        }
    ]
};

function getWaUrl(detailTambahan = '') {
    const teks = encodeURIComponent(`${HEKSA_DATA.kontak.pesanAwal} ${detailTambahan}`.trim());
    return `https://wa.me/${HEKSA_DATA.kontak.whatsapp}?text=${teks}`;
}