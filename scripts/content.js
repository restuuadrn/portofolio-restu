/* Konten kartu. Gunakan nama berkas yang sama dengan id proyek atau sertifikat.
   Detail demo interaktif ada di demos.js. */
const projects = [
  {
    id: 'wallet',
    title: 'Web3 Wallet Dashboard',
    wordmark: 'Web3 Wallet',
    imageAlt: 'Dashboard MetaMask dengan saldo ETH, gas, formulir pengiriman, dan token ERC-20.',
    caption: 'Tampilan dashboard dengan data contoh.',
    size: [1363, 936],
    repo: 'web3_dshbrd',
    type: 'Aplikasi web',
    date: 'Agustus 2026',
    stack: ['JavaScript', 'ethers.js', 'MetaMask'],
    summary: 'Pantau saldo ETH, token ERC‑20, dan harga gas dari akun MetaMask dalam satu tampilan.',
    detail: 'Saya memakai ethers.js untuk membaca saldo dan jaringan aktif dari MetaMask. Saat akun berubah, dashboard memperbarui saldo lewat event accountsChanged. Daftar token ERC‑20 hanya muncul di jaringan utama Ethereum.'
  },
  {
    id: 'vault',
    title: 'Personal Vault',
    wordmark: 'Personal Vault',
    imageAlt: 'Fungsi withdraw dalam file PersonalVault.sol yang memeriksa waktu dan saldo sebelum penarikan.',
    caption: 'Fungsi withdraw() di PersonalVault.sol, baris 65–85.',
    size: [1363, 936],
    repo: 'Projectfinal_Mancer',
    type: 'Smart contract',
    date: 'Juli 2026',
    stack: ['Solidity', 'Ethereum', 'Sepolia'],
    summary: 'Smart contract yang mengunci ETH sampai waktu yang ditetapkan pemiliknya.',
    detail: 'Saya menulis kontrak Solidity untuk jaringan uji Sepolia. Pemilik bisa menyetor ETH dan memperpanjang masa kunci. Kontrak menolak penarikan terlalu awal dan mencatat setoran, perubahan waktu, serta penarikan melalui event.'
  },
  {
    id: 'seleksa',
    title: 'Seleksa',
    wordmark: 'Seleksa',
    imageAlt: 'Dasbor Seleksa dengan jumlah kandidat, grafik per jurusan, dan distribusi nilai simulasi.',
    caption: 'Pratinjau dasbor tim dengan 142 kandidat fiktif dari data contoh Seleksa.',
    size: [1363, 936],
    type: 'Backend · Proyek tim',
    date: 'Desember 2026',
    stack: ['TypeScript', 'Cloudflare D1', 'Drizzle'],
    summary: 'Sistem seleksi beasiswa dan siswa berprestasi yang menandai nilai seri di batas kuota.',
    detail: 'Di tim Seleksa, saya mengembangkan API, mengatur hak akses, dan merancang penyimpanan data. Saya menerapkan metode Profile Matching untuk membandingkan nilai siswa dengan kriteria tiap program. Jika ada nilai seri di batas kuota, sistem meminta panitia meninjau kandidat yang bersangkutan.'
  }
];

const certificates = [
  {
    id: 'short-course',
    title: 'Full Stack dApps, AI & Blockchain',
    event: 'Short course',
    date: '12–16 Januari 2026',
    issuer: 'Teknik Informatika, Universitas Pamulang',
    pages: 2
  },
  {
    id: 'digital-talents',
    title: 'Etika AI & Berpikir Kritis',
    event: 'Seminar nasional',
    date: '11 Juni 2026',
    issuer: 'Teknik Informatika, Universitas Pamulang',
    fullTitle: 'Empowering 21st Century Digital Talents'
  },
  {
    id: 'web-development',
    title: 'Masa Depan Web Development',
    event: 'Seminar',
    date: '5 Juni 2025',
    issuer: 'Teknik Informatika, Universitas Pamulang'
  },
  {
    id: 'beyond-technical-skills',
    title: 'Beyond Technical Skills',
    event: 'Seminar',
    date: '18 Desember 2025',
    issuer: 'Teknik Informatika, Universitas Pamulang',
    fullTitle: 'Leadership, Creativity, and Digital Personal Branding in the Era of Artificial Intelligence'
  },
  {
    id: 'artificial-intelligence',
    title: 'AI sebagai Solusi untuk Indonesia',
    event: 'Seminar',
    date: '5 Desember 2024',
    issuer: 'Teknik Informatika, Universitas Pamulang',
    fullTitle: 'Artificial Intelligence as Smart Solution for Indonesia’s Future'
  },
  {
    id: 'literasi-keuangan',
    title: 'Literasi Keuangan di Era Digital',
    event: 'Kuliah umum',
    date: '23 September 2026',
    issuer: 'Kementerian Keuangan dan Universitas Pamulang',
    fullTitle: 'Cerdas dan Bijak Mengelola Keuangan di Era Digital',
    format: 'webp'
  }
];

// Kelompok informasi di bagian Tentang Saya.
const profileSections = [
  {
    label: 'Perjalanan',
    items: [
      { icon: 'school', title: 'Universitas Pamulang', body: 'S1 Teknik Informatika · Sedang ditempuh' },
      { icon: 'work', title: 'Staf administrasi di STIEBI', body: 'Data akademik dan pengarsipan · 3 bulan' },
      { icon: 'school', title: 'SMK Harnasto Institut', body: 'Otomatisasi dan Tata Kelola Perkantoran · Lulus 2023' }
    ]
  },
  {
    label: 'Teknologi',
    items: [
      { icon: 'code', title: 'Frontend', body: 'HTML, CSS, JavaScript, React' },
      { icon: 'blocks', title: 'Web3', body: 'Solidity, ethers.js, MetaMask, Ethereum' },
      { icon: 'db', title: 'Backend dan basis data', body: 'TypeScript, Node.js, PHP, MySQL, Cloudflare D1, Drizzle' }
    ]
  }
];
