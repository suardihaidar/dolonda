import { SiteContent } from './types';

export const id: SiteContent = {
  meta: {
    title: 'Dolonda | Website dan aplikasi oleh Ardi',
    description:
      'Dolonda adalah praktik independen Muhammad Suardi (Ardi), software engineer dan konsultan di Indonesia.',
  },
  lang: {
    groupLabel: 'Pilih bahasa',
    en: 'EN',
    id: 'ID',
  },
  nav: {
    homeAria: 'Dolonda: Beranda',
    mainAria: 'Navigasi Utama',
    items: [
      { label: 'Beranda', href: '#home' },
      { label: 'Karya', href: '#work' },
      { label: 'Layanan', href: '#services' },
      { label: 'Tentang', href: '#about' },
      { label: 'Kontak', href: '#contact' },
    ],
  },
  hero: {
    aria: 'Perkenalan & Ringkasan',
    mastheadName: 'Ardi',
    mastheadLocation: 'Indonesia · GMT+8',
    mastheadRole: 'Konsultan & Pengembang Software',
    headline: 'Saya membangun dan memperbaiki website, web app, dan aplikasi mobile.',
    bio: 'Pengalaman lebih dari tujuh tahun di bidang software engineering. Saya merekomendasikan yang sesuai dengan masalah dan anggaran Anda: situs statis, WordPress, React, React Native, atau software desktop khusus.',
    workCta: 'Lihat Karya Pilihan',
    talkCta: 'Konsultasi Gratis →',
    status: ['Tersedia sekarang', 'Remote · Seluruh dunia', 'Website · Web & aplikasi mobile · Perbaikan frontend'],
  },
  work: {
    aria: 'Karya Pilihan',
    label: '01 / Karya',
    title: 'Karya Pilihan',
    intro: 'Karya klien, produk perusahaan yang dianonimkan, dan studi konsep untuk antarmuka desktop dan web.',
    footnote: (year) =>
      `Studi konsep adalah eksplorasi mandiri terhadap tata letak dan arsitektur frontend, bukan proyek klien. (Ardi, ${year})`,
    engineeringLabel: 'Pendekatan Teknis',
    roleLabel: 'Peran',
    viewGallery: 'Lihat galeri',
    viewLive: 'Kunjungi website',
    openGalleryAria: (title) => `Buka galeri ${title}`,
    galleryAria: (title) => `Galeri ${title}`,
    closeAria: 'Tutup galeri',
    previousAria: 'Tangkapan layar sebelumnya',
    nextAria: 'Tangkapan layar berikutnya',
    slidesAria: 'Slide galeri',
    showAria: (label) => `Tampilkan ${label}`,
    loadingImage: 'Memuat gambar',
  },
  projects: {
    'lorongsatu21-pos': {
      title: 'Lorongsatu 21 POS',
      category: 'Point of Sale Ritel',
      badgeLabel: 'Proyek Klien',
      description:
        'Kasir bisa memproses penjualan tanpa koneksi internet, dan selisih uang tunai terlihat jelas saat shift berakhir. Dibuat untuk toko ritel yang menjual pakaian, alat tulis, dan layanan fotokopi, antarmukanya memakai target klik besar, checkout berbasis keyboard, dan berjalan offline karena kasir bukan pengguna teknis. Sudah diserahkan ke toko untuk demo dan user acceptance testing.',
      role: 'Arsitektur & Pengembangan Full-Stack',
      architectureNote:
        'Renderer UI tidak punya akses langsung ke database. Semua baca-tulis SQLite berjalan di dalam proses utama Electron dan diekspos ke React lewat context bridge bertipe di dua belas namespace IPC. Harga dan total disimpan sebagai sen bilangan bulat untuk mencegah selisih pembulatan. Saat tutup shift, kasir memakai blind count, yaitu memasukkan uang fisik sebelum melihat total yang seharusnya.',
      gallery: [
        {
          label: 'Kasir / Checkout',
          caption: 'Grid produk, badge stok, dan filter kategori untuk pencarian cepat lewat keyboard.',
        },
        {
          label: 'Pembayaran Tunai',
          caption: 'Pembayaran tunai dengan tombol nominal cepat dan hitung kembalian langsung.',
        },
        {
          label: 'Pembayaran Berhasil',
          caption: 'Pratinjau struk dan langkah cetak. Penjualan sudah tersimpan secara lokal.',
        },
        {
          label: 'Gerbang Shift',
          caption: 'Kasir tetap terkunci sampai shift pembukaan dicatat.',
        },
        {
          label: 'Manajemen Produk',
          caption: 'Tabel inventaris dengan peringatan stok menipis, impor CSV, dan edit langsung.',
        },
        {
          label: 'Laporan & Analitik',
          caption: 'Penjualan harian, pengeluaran, dan estimasi laba dibaca dari database lokal.',
        },
        {
          label: 'Pengaturan & Struk',
          caption: 'Profil toko dan footer struk dengan pratinjau langsung hasil cetak.',
        },
      ],
    },
    'internal-access-portal': {
      title: 'Portal Akses Internal & Chargeback',
      category: 'Pekerjaan Perusahaan (Anonim)',
      badgeLabel: 'Pekerjaan Perusahaan',
      period: '2023 – 2025',
      description:
        'Aplikasi web untuk klien pendidikan tinggi di Singapura tempat staf mengajukan akses ke kode biaya, pemilik dan admin menyetujui atau menolak permintaan, dan pengguna mengajukan chargeback dengan total GST yang benar. Dibangun dari commit pertama dalam sekitar 10 minggu sebagai satu-satunya developer front-end.',
      role: 'Pengembangan Front-End',
      architectureNote:
        'Pemeriksaan peran dan hak akses berasal dari data API, bukan peran yang ditulis keras. Kode biaya yang kedaluwarsa tidak bisa diminta, penolakan wajib disertai catatan, dan GST dijumlahkan per tarif per struk. Komponen modal, tabel yang bisa diurutkan, dan status yang dapat digunakan ulang menangani keadaan memuat, error, dan kosong, serta pemindaian SonarCloud dan Trivy berjalan di CI.',
      note: 'Pekerjaan klien rahasia, dijelaskan tanpa tangkapan layar atau kode.',
      gallery: [],
    },
    'multi-brand-ordering-portal': {
      title: 'Portal Admin Pesanan & Loyalitas Multi-Brand',
      category: 'Produk Perusahaan (Anonim)',
      badgeLabel: 'Pekerjaan Perusahaan',
      period: '2023 – 2025',
      description:
        'Dashboard admin tempat merek mengatur pesanan online, pengiriman, loyalitas, dan pembayaran melalui halaman pengaturan. Saya mengembangkan dan memelihara fitur front-end di dalamnya selama dua tahun sebagai bagian dari tim remote.',
      role: 'Pengembangan Front-End',
      architectureNote:
        'Biaya pengiriman diatur melalui variabel (surplus item dan lokasi, tabel kode pos, kriteria penyedia) yang bisa diurutkan ulang oleh staf dengan drag and drop. Kampanye loyalitas "auto drive" diatur berdasarkan kriteria seperti ulang tahun dan field tanggal khusus, dan voucher mendukung tipe, mode diskon, kedaluwarsa nomor seri, dan validasi penukaran. Perbaikan keamanan front-end dari laporan VAPT mencakup pembaruan dependensi, form login POST, dan SRI dengan HTTPS untuk skrip CDN.',
      note: 'Produk perusahaan, dijelaskan tanpa tangkapan layar atau kode. Fitur berbeda per merek.',
      gallery: [],
    },
    'bali-villa': {
      title: 'Website Bali Villa',
      category: 'Pengalaman Web Hospitality',
      badgeLabel: 'Studi Konsep',
      description:
        'Konsep website untuk villa tebing fiktif di Uluwatu, Bali, dibangun dengan Astro dan React. Tata letak editorial gelap dengan ring animasi dan prototipe pertanyaan yang tidak mengirim data.',
      role: 'Desain & Pengembangan Frontend',
      architectureNote:
        'Halaman statis Astro dengan island React untuk hero dan galeri; tata letak membesar dari satu kolom di ponsel ke susunan editorial di atas 1024px.',
      gallery: [
        {
          label: 'Hero & Navigasi',
          caption: 'Hero editorial dengan ring progres animasi, lima adegan konsep, dan satu aksi Reserve kontekstual.',
        },
        {
          label: 'Akomodasi',
          caption: 'Ruang konsep dengan citra, detail spasial, dan keterangan fiktif yang jelas. Tidak ada tarif atau ketersediaan.',
        },
        {
          label: 'Alur Pertanyaan',
          caption: 'Prototipe pertanyaan tanpa pengiriman: validasi lokal, tanpa transmisi, dan status “tidak ada yang dikirim” yang eksplisit.',
        },
      ],
    },
  },
  services: {
    aria: 'Layanan dan Penawaran Utama',
    label: '02 / Layanan',
    title: 'Yang Bisa Saya Bantu',
    note: 'Kolaborasi langsung dengan Ardi · Tarif klien Indonesia · Tanpa subkontrak',
    footerQuestion: 'Punya file Figma, situs WordPress, atau bug frontend?',
    footerLink: 'Konsultasikan sekarang, GRATIS →',
    items: [
      {
        number: '01',
        title: 'Website & Landing Page',
        price: 'Mulai Rp 750.000',
        description:
          'Situs bisnis dan landing page cepat yang dibuat agar biaya operasional tetap rendah. Halaman statis bisa di-deploy gratis di Cloudflare Pages; WordPress jika Anda perlu mengedit konten sendiri. Pekerjaan WordPress bersifat build-and-handover: hosting, pembaruan plugin, dan backup tetap ada pada Anda atau penyedia host. Tanpa React kecuali situs memang membutuhkannya.',
        deliverables: ['Landing page', 'Pembuatan WordPress', 'Situs statis Cloudflare', 'Dasar SEO'],
      },
      {
        number: '02',
        title: 'React, React Native & Figma-to-Code',
        price: 'Mulai Rp 1.500.000',
        description:
          'Desain Figma diubah menjadi kode frontend yang rapi, penambahan fitur di aplikasi React atau aplikasi mobile React Native, dan aplikasi full-stack atau desktop offline khusus saat software siap pakai tidak cukup. Proyek yang lebih besar ditentukan ruang lingkupnya per proyek.',
        deliverables: ['Figma-to-code', 'Web app React', 'Mobile React Native', 'Pengembangan full-stack'],
      },
      {
        number: '03',
        title: 'Perbaiki Frontend Saya',
        price: 'Mulai Rp 500.000',
        description:
          'Sprint perbaikan bug yang terfokus untuk website dan web app yang sudah ada. Tata letak mobile yang rusak, CSS yang tumpang tindih, dan bug interaksi diselesaikan agar antarmuka Anda berjalan dengan andal.',
        deliverables: ['Perbaikan responsif', 'Pembersihan CSS', 'Validasi form', 'Penyempurnaan UX'],
      },
      {
        number: '04',
        title: 'Pekerjaan React & React Native Berkelanjutan',
        price: 'Per jam atau retainer bulanan',
        description:
          'Untuk pekerjaan produk yang lebih panjang, pengembangan React dan React Native berkelanjutan dengan tarif per jam atau retainer bulanan saat Anda butuh pengiriman yang stabil, bukan sekadar membangun sekali jadi.',
        deliverables: ['Pengembangan fitur berkelanjutan', 'Review kode & pemeliharaan', 'Perbaikan performa', 'Kolaborasi tim'],
      },
    ],
  },
  about: {
    aria: 'Tentang Ardi & Dolonda',
    label: '03 / Tentang',
    quote:
      '"Kode yang bersih tidak terlihat. Yang tersisa adalah seberapa mudah, responsif, dan terpercaya rasanya antarmuka itu."',
    quoteFooter: 'Ardi, Pendiri Dolonda',
    backgroundLabel: 'Latar Belakang',
    facts: [
      { label: 'Pengalaman', value: '7+ tahun di software engineering' },
      { label: 'Fokus', value: 'Website · React · React Native · WordPress' },
      { label: 'Lokasi', value: 'Indonesia · GMT+8 · Remote seluruh dunia' },
      { label: 'Bahasa', value: 'Inggris & Indonesia' },
    ],
    paragraphs: [
      'Saya Muhammad Suardi (Ardi), software engineer yang bekerja independen dari Indonesia dengan nama Dolonda. Selama lebih dari tujuh tahun di software engineering, saya membangun aplikasi web, sistem frontend, dan sistem point-of-sale desktop offline yang telah diserahkan ke sebuah toko ritel untuk pengujian penerimaan pengguna. Sebelum bekerja independen, saya menghabiskan dua tahun di tim produk berbasis di Singapura secara remote, membangun dashboard admin, fitur loyalitas, dan pembayaran, setelah sebelumnya berkarya di Binar Academy dan Refactory.id.',
      'Sebagian besar usaha kecil tidak perlu stack custom yang mahal sejak hari pertama. Kalau halaman statis yang di-host gratis di Cloudflare Pages atau situs WordPress sederhana sudah menyelesaikan masalahnya, saya sarankan itu dulu. Kalau proyek membutuhkan React, React Native, atau penyimpanan SQLite lokal, saya menulis TypeScript yang ketat agar kodenya mudah dimiliki dan dirawat setelahnya.',
      'Anda bekerja langsung dengan saya dari awal hingga peluncuran, tanpa dialihkan ke pihak lain dan tanpa subkontrak.',
    ],
  },
  tech: {
    aria: 'Teknologi dan Kemampuan Teknis',
    label: '04 / Stack',
    title: 'Alat & Stack',
    intro: 'Alat dan stack yang dipilih sesuai kebutuhan proyek.',
    footnote: 'Standar web yang bersih dan TypeScript ketat, bukan kumpulan komponen yang berat.',
    pillars: [
      {
        id: 'web',
        label: 'Web, CMS & Styling',
        items: ['WordPress', 'HTML & CSS statis', 'Tailwind CSS'],
      },
      {
        id: 'app',
        label: 'Aplikasi, State & Build',
        items: ['TypeScript', 'JavaScript ESNext', 'React', 'React Native', 'Zustand', 'Vite'],
      },
      {
        id: 'platform',
        label: 'Desktop, Penyimpanan & Hosting',
        items: ['Electron', 'SQLite', 'Cloudflare Pages'],
      },
    ],
  },
  contact: {
    aria: 'Kontak dan Pertanyaan',
    label: '05 / Kontak',
    availability: 'Tersedia sekarang · Remote seluruh dunia',
    title: 'Butuh bantuan dengan website atau aplikasi?',
    body: 'Ceritakan apa yang ingin Anda bangun atau perbaiki, dan saya akan menyarankan ruang lingkup serta perkiraan waktu yang praktis lewat email atau WhatsApp.',
    copied: 'Tersalin ke clipboard',
    copyAria: 'Klik untuk menyalin alamat email',
    copiedAria: 'Alamat email tersalin',
    whatsappLabel: 'Chat WhatsApp',
    whatsappText: 'Halo Ardi, saya ingin membahas proyek dengan Dolonda',
    cvLabel: 'Unduh CV',
    location: 'Indonesia · GMT+8',
  },
  footer: {
    homeAria: 'Dolonda: Kembali ke Atas',
    navAria: 'Navigasi Footer',
    backToTop: 'Kembali ke Atas',
    backToTopAria: 'Kembali ke atas',
    tagline: 'Website & aplikasi yang sesuai kebutuhan anda, oleh Ardi.',
    connect: 'Connect:',
    builtWith: 'Dibangun dengan React, TypeScript & Tailwind CSS',
    copyright: '© 2026 Dolonda. Seluruh hak cipta dilindungi.',
  },
  menu: {
    dialogAria: 'Menu Navigasi Mobile',
    navAria: 'Tautan Navigasi Mobile',
    talkCta: 'Konsultasi Gratis',
    tagline: 'Konsultan & Pengembang Software · Ardi',
    openAria: 'Buka menu navigasi',
    closeAria: 'Tutup menu navigasi',
  },
};
