const HEKSA_DATA = {
    brand: 'Heksa Rotan',
    tagline: 'Kerajinan & Furnitur Rotan Asli Jepara',
    deskripsi:
        'Heksa Rotan menghadirkan berbagai model anyaman rotan, bahan baku rotan pilihan, lembaran rotan, serta kursi rotan anyaman berkualitas dengan tampilan 3D interaktif.',
    bgColor: '#3B281E',
    lokasi: {
        alamat: 'Desa Krapyak, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah',
        mapsUrl: 'https://maps.google.com/?q=Krapyak+Tahunan+Jepara'
    },
    kontak: {
        whatsapp: '6287747628426',
        pesanAwal: 'Halo Heksa Rotan, saya ingin bertanya tentang katalog dan produk rotan.',
        instagram: 'https://www.instagram.com/heksarotan.jepara',
        facebook: 'https://www.facebook.com/heksarotan'
    },
    models3D: [
        {
            label: 'Kursi 1',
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
            nama: 'Anyaman Rotan Motif Klasik',
            kategori: 'anyaman',
            catatan: 'Pola anyaman rapi, kuat, dan presisi untuk berbagai kebutuhan.'
        },
        {
            nama: 'Bahan Baku Rotan Pilihan',
            kategori: 'bahan-baku',
            catatan: 'Material rotan tersortir untuk produksi kerajinan dan furnitur.'
        },
        {
            nama: 'Lembaran Rotan Anyaman',
            kategori: 'lembaran',
            catatan: 'Cocok untuk kursi, sandaran, pintu kabinet, maupun panel dekorasi.'
        },
        {
            nama: 'Kursi Rotan Anyaman 1',
            kategori: 'kursi',
            catatan: 'Model kursi rotan anyaman siap lihat dalam tampilan 3D.'
        },
        {
            nama: 'Kursi Rotan Anyaman 2',
            kategori: 'kursi',
            catatan: 'Desain ergonomis dengan sentuhan anyaman khas.'
        }
    ]
};

function getWaUrl(detailTambahan = '') {
    const teks = encodeURIComponent(`${HEKSA_DATA.kontak.pesanAwal} ${detailTambahan}`.trim());
    return `https://wa.me/${HEKSA_DATA.kontak.whatsapp}?text=${teks}`;
}