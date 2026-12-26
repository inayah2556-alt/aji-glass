/* =========================================================
   KONFIGURASI HARGA PER M2 (CONTOH - SILAKAN GANTI SESUAI HARGA TOKO)
   Rumus di halaman Estimasi Harga: (lebar x panjang / 10.000) x hargaPerM2
   ========================================================= */
const HARGA_KACA_PER_M2 = {
  // Catatan: Angka di bawah ini HANYA CONTOH untuk simulasi kalkulator
  "Kaca Bening": {
    "3 mm": 95000,
    "4 mm": 115000,
    "5 mm": 135000,
    "6 mm": 165000,
    "8 mm": 220000,
    "10 mm": 275000,
    "12 mm": 340000
  },
  "Kaca Cermin": {
    "2 mm": 110000,
    "3 mm": 130000,
    "4 mm": 150000,
    "5 mm": 175000,
    "6 mm": 205000
  },
  "Kaca Cermin Bronzer": {
    "3 mm": 185000,
    "5 mm": 240000,
    "6 mm": 270000,
    "8 mm": 325000,
    "10 mm": 380000
  },
  "Kaca Riben": {
    "3 mm": 120000,
    "5 mm": 150000,
    "6 mm": 180000,
    "8 mm": 235000,
    "10 mm": 290000
  },
  "Kaca Riben Biru": {
    "3 mm": 120000,
    "5 mm": 150000,
    "6 mm": 180000,
    "8 mm": 235000,
    "10 mm": 290000
  },
  "Kaca Riben Coklat": {
    "3 mm": 120000,
    "5 mm": 150000,
    "6 mm": 180000,
    "8 mm": 235000,
    "10 mm": 290000
  },
  "Kaca One Way": {
    "5 mm": 260000,
    "6 mm": 295000,
    "8 mm": 350000,
    "10 mm": 410000,
    "12 mm": 475000
  },
  "Kaca Es": {
    "3 mm": 125000,
    "5 mm": 155000,
    "6 mm": 185000,
    "8 mm": 240000,
    "10 mm": 295000
  },
  "Kaca Moru": {
    "5 mm": 210000,
    "6 mm": 240000,
    "8 mm": 295000,
    "10 mm": 350000,
    "12 mm": 410000
  },
  "Kaca Flora": {
    "3 mm": 135000,
    "5 mm": 165000,
    "6 mm": 195000,
    "8 mm": 250000,
    "10 mm": 305000
  },
  "Standing Mirror": {
    "3 mm": 220000,
    "5 mm": 285000,
    "6 mm": 325000,
    "8 mm": 395000,
    "10 mm": 465000
  },
  "Aquarium Kaca": {
    "5 mm": 230000,
    "6 mm": 275000,
    "8 mm": 340000,
    "10 mm": 415000,
    "12 mm": 495000
  },
  "Kaca Graffier Motif Custom": {
    "5 mm": 350000,
    "6 mm": 395000,
    "8 mm": 465000,
    "10 mm": 540000,
    "12 mm": 620000
  },
  "Kaca Tempel Bevel": {
    "5 mm": 275000,
    "6 mm": 315000,
    "8 mm": 380000,
    "10 mm": 450000,
    "12 mm": 525000
  },
  "Pigura Cermin Tempel": {
    "5 mm": 295000,
    "6 mm": 335000,
    "8 mm": 405000,
    "10 mm": 475000,
    "12 mm": 550000
  }
};

// Contoh tarif pemasangan per m2 (silakan sesuaikan dengan kebijakan toko)
const TARIF_PASANG_PER_M2 = 35000;

/* =========================================================
   KONFIGURASI KONTAK AJI GLASS (SILAKAN SESUAIKAN)
   ========================================================= */
const KONTAK_CONFIG = {
  NOMOR_WA: "628157650471",
  NOMOR_TELEPON: "08157650471",
  ALAMAT_LENGKAP: "Selatan Balai Desa Pekalongan, Kauman, Kec. Batealit, Kab. Jepara, Jawa Tengah",
  LINK_GOOGLE_MAPS: "https://www.google.com/maps/search/?api=1&query=Balai+Desa+Pekalongan+Batealit+Jepara",
  JAM_OPERASIONAL: [
    "Senin - Jumat: 08.00 - 16.30 WIB",
    "Sabtu: 08.00 - 15.00 WIB",
    "Minggu: Tutup / Janji Temu"
  ]
};

/* =========================================================
   DATA PRODUK AJI GLASS (MUDAH DIEDIT)
   ========================================================= */
const DATA_PRODUK = [
  {
    id: "kaca-bening",
    foto: "gambar/produk/kaca-bening.jpg",
    nama: "Kaca Bening",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca bening",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "12 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Digunakan untuk jendela rumah, pintu kaca, daun meja, etalase toko, dan kebutuhan furnitur kayu Jepara.",
    warnaPlaceholder: "#BAE6FD"
  },
  {
    id: "kaca-cermin",
    foto: "gambar/produk/kaca-cermin.jpg",
    nama: "Kaca Cermin",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca cermin",
    ketebalan: ["2 mm", "3 mm", "4 mm", "5 mm", "6 mm"],
    merek: ["Asahimas", "Mulia", "Guardian"],
    kegunaan: "Cocok untuk cermin dinding kamar mandi, ruang rias, lemari pakaian, dan dekorasi interior ruangan.",
    warnaPlaceholder: "#E2E8F0"
  },
  {
    id: "kaca-cermin-bronzer",
    foto: "gambar/produk/kaca-cermin-bronzer.jpg",
    nama: "Kaca Cermin Bronzer",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca cermin bronzer",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Guardian", "Mulia"],
    kegunaan: "Cermin bernuansa coklat hangat untuk panel dinding mewah, lobi, plafon dekoratif, dan furnitur modern.",
    warnaPlaceholder: "#D6C7B2"
  },
  {
    id: "kaca-riben",
    foto: "gambar/produk/kaca-riben.jpg",
    nama: "Kaca Riben",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca riben",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Kaca gelap peredam panas matahari yang ideal untuk jendela fasad bangunan, pintu, dan partisi ruangan.",
    warnaPlaceholder: "#94A3B8"
  },
  {
    id: "kaca-riben-biru",
    foto: "gambar/produk/kaca-riben-biru.jpg",
    nama: "Kaca Riben Biru",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca riben biru",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Kaca riben bernuansa biru yang meredam panas dan silau, cocok untuk jendela fasad, pintu, dan partisi dengan kesan modern.",
    warnaPlaceholder: "#3B82F6"
  },
  {
    id: "kaca-riben-coklat",
    foto: "gambar/produk/kaca-riben-coklat.jpg",
    nama: "Kaca Riben Coklat",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca riben coklat",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Kaca riben bernuansa coklat hangat yang meredam panas dan silau, cocok untuk jendela, pintu, dan partisi bergaya klasik maupun modern.",
    warnaPlaceholder: "#92400E"
  },
  {
    id: "kaca-one-way",
    foto: "gambar/produk/kaca-one-way.jpg",
    nama: "Kaca One Way",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca one way",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Asahimas", "Mulia", "Saint-Gobain"],
    kegunaan: "Memberikan privasi satu arah (tampak seperti cermin dari sisi luar) untuk kaca gedung, kantor, dan rumah.",
    warnaPlaceholder: "#7DD3FC"
  },
  {
    id: "kaca-es",
    foto: "gambar/produk/kaca-es.jpg",
    nama: "Kaca Es",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca es",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Kaca bertekstur buram yang meneruskan cahaya namun menjaga privasi, cocok untuk kamar mandi dan sekat kantor.",
    warnaPlaceholder: "#E0F2FE"
  },
  {
    id: "kaca-moru",
    foto: "gambar/produk/kaca-moru.jpg",
    nama: "Kaca Moru",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca moru",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Asahimas", "Mulia", "Custom Import"],
    kegunaan: "Kaca motif garis vertikal estetik yang populer untuk pintu kabinet dapur, partisi ruang tamu, dan pintu geser.",
    warnaPlaceholder: "#A5F3FC"
  },
  {
    id: "kaca-flora",
    foto: "gambar/produk/kaca-flora.jpg",
    nama: "Kaca Flora",
    tipe: "kaca-lembaran",
    kategoriSidebar: "kaca flora",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Asahimas", "Mulia", "Tossa"],
    kegunaan: "Kaca motif tekstur bunga klasik untuk jendela rumah tradisional, lemari hias, dan pintu ruang keluarga.",
    warnaPlaceholder: "#CFFAFE"
  },
  {
    id: "standing-mirror",
    foto: "gambar/produk/standing-mirror.jpg",
    fotoPosisi: "center 30%",
    nama: "Standing Mirror",
    tipe: "produk-jadi",
    kategoriSidebar: "standing mirror",
    ketebalan: ["3 mm", "5 mm", "6 mm", "8 mm", "10 mm"],
    merek: ["Aji Glass Custom", "Asahimas", "Mulia"],
    kegunaan: "Cermin berdiri full-body dengan bingkai pilihan (kayu/aluminium) untuk kamar tidur, butik, dan ruang ganti.",
    warnaPlaceholder: "#93C5FD"
  },
  {
    id: "aquarium",
    foto: "gambar/produk/aquarium.jpg",
    fotoPosisi: "center 75%",
    nama: "Aquarium Kaca",
    tipe: "produk-jadi",
    kategoriSidebar: "aquarium",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Aji Glass Custom", "Asahimas", "Mulia"],
    kegunaan: "Aquarium kaca lembaran presisi dengan lem silikon kuat, dapat dipesan sesuai ukuran untuk ikan hias maupun aquascape.",
    warnaPlaceholder: "#60A5FA"
  },
  {
    id: "kaca-graffier",
    foto: "gambar/produk/kaca-graffier.jpg",
    nama: "Kaca Graffier Motif Custom",
    tipe: "produk-jadi",
    kategoriSidebar: "kaca graffier",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Aji Glass Art", "Asahimas", "Mulia"],
    kegunaan: "Kaca ukir dan warna motif dekoratif custom untuk pintu utama, jendela masjid, dan kaca hias rumah.",
    warnaPlaceholder: "#38BDF8"
  },
  {
    id: "kaca-tempel",
    foto: "gambar/produk/kaca-tempel.jpg",
    fotoLain: ["gambar/produk/kaca-tempel-bevel.jpg"],
    nama: "Kaca Tempel Bevel",
    tipe: "produk-jadi",
    kategoriSidebar: "kaca tempel",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Aji Glass Custom", "Asahimas", "Guardian"],
    kegunaan: "Susunan cermin bevel potongan presisi yang ditempel langsung pada dinding untuk memberi kesan ruangan luas dan mewah.",
    warnaPlaceholder: "#7DD3FC"
  },
  {
    id: "pigura-cermin-tempel",
    foto: "gambar/produk/pigura-cermin-tempel.jpg",
    nama: "Pigura Cermin Tempel",
    tipe: "produk-jadi",
    kategoriSidebar: "pigura cermin tempel",
    ketebalan: ["5 mm", "6 mm", "8 mm", "10 mm", "12 mm"],
    merek: ["Aji Glass Custom", "Asahimas", "Mulia"],
    kegunaan: "Cermin dinding dengan bingkai ukiran potongan cermin bevel artistik untuk ruang tamu, ruang makan, dan hotel.",
    warnaPlaceholder: "#0284C7"
  }
];

function buatPlaceholderSVG(produk) {
  return `
    <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="20" width="122" height="142" rx="8" fill="#09183E" stroke="#56B4FF" stroke-width="2.5" opacity="0.85"/>
      <rect x="46" y="36" width="122" height="142" rx="8" fill="${produk.warnaPlaceholder}" stroke="#FFFFFF" stroke-width="2.5" opacity="0.9"/>
      <line x1="64" y1="54" x2="116" y2="106" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
      <line x1="80" y1="54" x2="106" y2="80" stroke="#007BFF" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <text x="107" y="162" text-anchor="middle" font-size="11" font-weight="bold" fill="#040A1E">${produk.nama}</text>
    </svg>
  `;
}

// =========================================================
// PANDUAN KETEBALAN & KEGUNAAN (membantu pembeli memahami produk)
// Teks ini saran umum. Silakan sesuaikan dengan kebiasaan dan stok Aji Glass.
// =========================================================
const CATATAN_RISIKO = "Untuk pintu tanpa bingkai, pagar, tangga, atau area yang sering terbentur, kaca biasa tidak disarankan. Konsultasikan dulu dengan Aji Glass.";

// Panduan umum untuk kaca lembaran (bening, riben, es, moru, flora, one way, dll.)
const PANDUAN_LEMBARAN = {
  "3 mm":  { teks: "Tipis dan ringan. Cocok untuk bukaan kecil yang tidak menahan beban. Kurang disarankan untuk ukuran besar atau bagian yang sering tersentuh.",
             cocok: ["Pigura foto & lukisan", "Kaca lemari kecil", "Jendela kecil", "Dekorasi & kerajinan"] },
  "5 mm":  { teks: "Ketebalan paling umum untuk kebutuhan rumah tangga. Cukup kuat untuk ukuran sedang dan harganya relatif terjangkau.",
             cocok: ["Jendela & pintu rumah", "Kaca lemari & etalase", "Rak ringan", "Meja kecil"] },
  "6 mm":  { teks: "Lebih kokoh dan lebih tahan getaran dibanding 5 mm. Pilihan yang pas untuk ukuran yang lebih lebar.",
             cocok: ["Jendela lebar", "Daun pintu kaca berbingkai", "Etalase toko", "Rak & meja kaca"] },
  "8 mm":  { teks: "Tebal dan kokoh, cocok untuk ukuran besar atau bagian yang menahan beban.",
             cocok: ["Meja kaca", "Rak yang menahan beban", "Partisi ruangan", "Etalase besar"] },
  "10 mm": { teks: "Sangat tebal dan kokoh. Biasa dipilih untuk permukaan yang luas atau yang menahan beban cukup berat.",
             cocok: ["Meja kaca besar", "Partisi besar", "Etalase besar", "Pintu kaca"], catatan: CATATAN_RISIKO },
  "12 mm": { teks: "Ketebalan paling tinggi untuk kebutuhan umum. Biasa dipakai pada bukaan besar yang butuh kekuatan lebih.",
             cocok: ["Pintu kaca tanpa bingkai", "Partisi besar", "Etalase besar", "Dinding kaca"], catatan: CATATAN_RISIKO }
};

// Panduan khusus cermin
const PANDUAN_CERMIN = {
  "2 mm":  { teks: "Tipis dan ringan. Cocok untuk cermin kecil yang ditempel pada papan atau bidang rata.",
             cocok: ["Cermin hias kecil", "Cermin meja rias", "Pigura & kerajinan"] },
  "3 mm":  { teks: "Untuk cermin ukuran kecil sampai sedang yang dipasang pada bidang yang rata.",
             cocok: ["Cermin dinding kamar", "Cermin kamar mandi", "Pintu lemari"] },
  "4 mm":  { teks: "Pilihan seimbang untuk cermin ukuran sedang. Pantulan lebih rata dibanding yang lebih tipis.",
             cocok: ["Cermin rias", "Cermin lemari pakaian", "Cermin dinding sedang"] },
  "5 mm":  { teks: "Untuk cermin ukuran besar yang perlu lebih rata dan tidak mudah bergelombang pantulannya.",
             cocok: ["Cermin dinding besar", "Standing mirror", "Cermin seluruh badan"] },
  "6 mm":  { teks: "Kokoh untuk cermin berukuran besar atau panel cermin yang luas.",
             cocok: ["Panel cermin dinding", "Cermin salon & studio", "Cermin besar tanpa bingkai"] },
  "8 mm":  { teks: "Tebal dan kokoh untuk panel cermin besar yang memerlukan permukaan sangat rata.",
             cocok: ["Panel cermin dekoratif", "Dinding cermin ruang tamu", "Cermin studio"] },
  "10 mm": { teks: "Sangat tebal untuk panel cermin besar dan pemasangan permanen.",
             cocok: ["Dinding cermin besar", "Panel dekoratif lobi", "Cermin studio"] }
};

// Panduan khusus per produk jadi
const PANDUAN_PRODUK = {
  "standing-mirror": {
    "3 mm":  { teks: "Ringan, cocok untuk standing mirror berukuran kecil sampai sedang.", cocok: ["Cermin rias berdiri", "Cermin meja"] },
    "5 mm":  { teks: "Paling umum untuk standing mirror seukuran badan. Cukup kokoh dan pantulannya rata.", cocok: ["Kamar tidur", "Ruang ganti"] },
    "6 mm":  { teks: "Lebih kokoh untuk ukuran besar atau bingkai yang tebal.", cocok: ["Butik & salon", "Ruang ganti besar"] },
    "8 mm":  { teks: "Untuk ukuran sangat besar yang memerlukan kestabilan lebih.", cocok: ["Studio & gym", "Butik"] },
    "10 mm": { teks: "Pilihan paling tebal untuk cermin berdiri ukuran besar.", cocok: ["Studio", "Ruang display"] }
  },
  "aquarium": {
    "5 mm":  { teks: "Untuk aquarium kecil. Ketebalan pasti bergantung pada panjang dan tinggi aquarium, jadi sebutkan ukuran yang diinginkan.", cocok: ["Aquarium kecil", "Aquascape mini"] },
    "6 mm":  { teks: "Umum dipakai untuk aquarium kecil sampai sedang.", cocok: ["Aquarium meja", "Ikan hias kecil"] },
    "8 mm":  { teks: "Untuk aquarium sedang yang menampung air lebih banyak.", cocok: ["Aquarium ruang tamu", "Aquascape"] },
    "10 mm": { teks: "Untuk aquarium besar. Tekanan air di bagian bawah lebih tinggi sehingga memerlukan kaca lebih tebal.", cocok: ["Aquarium besar", "Display toko"] },
    "12 mm": { teks: "Untuk aquarium berukuran besar dan tinggi.", cocok: ["Aquarium besar & tinggi", "Display ikan"] }
  },
  "kaca-tempel": {
    "5 mm":  { teks: "Umum untuk cermin bevel tempel dinding. Ringan dan mudah dipasang.", cocok: ["Dinding ruang tamu", "Dinding ruang makan"] },
    "6 mm":  { teks: "Lebih rata dan kokoh untuk potongan yang lebih besar.", cocok: ["Dinding lobi", "Panel besar"] },
    "8 mm":  { teks: "Tebal dan berat. Pastikan dinding mampu menahan beban dan konsultasikan cara pemasangannya.", cocok: ["Panel dekoratif besar"] },
    "10 mm": { teks: "Sangat tebal dan berat. Sebaiknya dikonsultasikan dulu dengan Aji Glass.", cocok: ["Panel khusus"], catatan: CATATAN_RISIKO },
    "12 mm": { teks: "Sangat tebal dan berat. Sebaiknya dikonsultasikan dulu dengan Aji Glass.", cocok: ["Panel khusus"], catatan: CATATAN_RISIKO }
  },
  "pigura-cermin-tempel": {
    "5 mm":  { teks: "Umum untuk cermin berpigura sebagai hiasan dinding.", cocok: ["Ruang tamu", "Kamar tidur", "Koridor"] },
    "6 mm":  { teks: "Lebih kokoh untuk cermin pigura yang lebih besar.", cocok: ["Ruang tamu", "Lobi"] },
    "8 mm":  { teks: "Tebal dan berat. Pastikan dinding dan penggantungnya kuat.", cocok: ["Cermin pigura besar"] },
    "10 mm": { teks: "Sangat tebal dan berat. Konsultasikan cara pemasangannya.", cocok: ["Cermin pigura besar"], catatan: CATATAN_RISIKO },
    "12 mm": { teks: "Sangat tebal dan berat. Konsultasikan cara pemasangannya.", cocok: ["Cermin pigura besar"], catatan: CATATAN_RISIKO }
  }
};

// "Biasanya dipakai untuk" (ditampilkan di bawah teks kegunaan)
const COCOK_UNTUK = {
  "kaca-bening": ["Jendela rumah", "Pintu kaca", "Meja kaca", "Etalase toko", "Rak & lemari kaca"],
  "kaca-cermin": ["Cermin dinding", "Kamar mandi", "Meja rias", "Lemari pakaian"],
  "kaca-cermin-bronzer": ["Panel dinding", "Lobi & ruang tamu", "Dekorasi kafe", "Latar TV"],
  "kaca-riben": ["Jendela & pintu rumah", "Kantor & ruko", "Partisi", "Kaca depan toko"],
  "kaca-riben-biru": ["Jendela & pintu", "Fasad ruko & kantor", "Partisi modern"],
  "kaca-riben-coklat": ["Jendela & pintu", "Kantor & ruko", "Partisi", "Interior hangat"],
  "kaca-one-way": ["Ruang kantor", "Ruang konsultasi", "Jendela pengawasan"],
  "kaca-es": ["Jendela kamar mandi", "Pintu & partisi", "Lemari", "Ruang yang butuh privasi"],
  "kaca-moru": ["Pintu & partisi dekoratif", "Lemari & kitchen set", "Meja & rak", "Interior modern"],
  "kaca-flora": ["Pintu & jendela dekoratif", "Lemari & vitrin", "Partisi bermotif", "Kamar mandi"],
  "standing-mirror": ["Kamar tidur", "Ruang ganti", "Butik & salon", "Dekorasi ruangan"],
  "aquarium": ["Hiasan rumah & kantor", "Ikan hias", "Aquascape", "Display toko"],
  "kaca-graffier": ["Pintu & jendela", "Partisi ruangan", "Lemari & kitchen set", "Motif custom"],
  "kaca-tempel": ["Dinding ruang tamu", "Dinding lobi", "Ruang makan", "Ruang rias & fitting"],
  "pigura-cermin-tempel": ["Dinding ruang tamu", "Koridor & lorong", "Kamar tidur", "Hiasan dinding"]
};

function ambilPanduanKetebalan(produk, tebal) {
  const khusus = PANDUAN_PRODUK[produk.id];
  if (khusus && khusus[tebal]) return khusus[tebal];
  if (produk.id === "kaca-cermin" || produk.id === "kaca-cermin-bronzer") return PANDUAN_CERMIN[tebal] || null;
  return PANDUAN_LEMBARAN[tebal] || null;
}

function buatGambarProduk(produk) {
  if (produk.foto) {
    const posisi = produk.fotoPosisi ? ` style="object-position: ${produk.fotoPosisi};"` : "";
    return `<img src="${produk.foto}" alt="${produk.nama}" loading="lazy"${posisi} />`;
  }
  return buatPlaceholderSVG(produk);
}

function formatRupiah(angka) {
  return "Rp " + Math.round(angka).toLocaleString("id-ID");
}

document.addEventListener("DOMContentLoaded", () => {
  // Toggle Menu Hamburger di HP
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  // Toggle Kotak Pencarian Produk
  const searchToggle = document.getElementById("searchToggle");
  const searchBox = document.getElementById("searchBox");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  if (searchToggle && searchBox) {
    searchToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      searchBox.classList.toggle("show");
      if (searchBox.classList.contains("show")) {
        searchInput.focus();
        tampilkanHasilPencarian("");
      }
    });

    document.addEventListener("click", (e) => {
      if (!searchBox.contains(e.target) && e.target !== searchToggle) {
        searchBox.classList.remove("show");
      }
    });

    searchInput.addEventListener("input", (e) => {
      tampilkanHasilPencarian(e.target.value);
    });
  }

  function tampilkanHasilPencarian(kataKunci) {
    const query = kataKunci.toLowerCase().trim();
    const hasil = DATA_PRODUK.filter((item) =>
      item.nama.toLowerCase().includes(query)
    );

    if (hasil.length === 0) {
      searchResults.innerHTML = `<div class="search-result-item" style="color:#85CEEB;">Produk tidak ditemukan</div>`;
      return;
    }

    searchResults.innerHTML = hasil
      .map(
        (item) =>
          `<a href="detail-produk.html?id=${item.id}" class="search-result-item">${item.nama}</a>`
      )
      .join("");
  }

  // =========================================================
  // HALAMAN 1 - BERANDA (5 KARTU PRODUK)
  // =========================================================
  const homeProductGrid = document.getElementById("homeProductGrid");
  const homePrevBtn = document.getElementById("homePrevBtn");
  const homeNextBtn = document.getElementById("homeNextBtn");

  if (homeProductGrid) {
    let startIndex = 0;
    const jumlahTampil = 5;

    function renderHomeProducts() {
      const sliceProduk = [];
      for (let i = 0; i < jumlahTampil; i++) {
        const index = (startIndex + i) % DATA_PRODUK.length;
        sliceProduk.push(DATA_PRODUK[index]);
      }

      homeProductGrid.innerHTML = sliceProduk
        .map(
          (produk) => `
          <a href="detail-produk.html?id=${produk.id}" class="product-card">
            <div class="card-image ${produk.foto ? "has-photo" : ""}">
              ${buatGambarProduk(produk)}
            </div>
            <div class="card-info">
              <h3>${produk.nama}</h3>
            </div>
          </a>
        `
        )
        .join("");
    }

    homePrevBtn.addEventListener("click", () => {
      startIndex = (startIndex - 1 + DATA_PRODUK.length) % DATA_PRODUK.length;
      renderHomeProducts();
    });

    homeNextBtn.addEventListener("click", () => {
      startIndex = (startIndex + 1) % DATA_PRODUK.length;
      renderHomeProducts();
    });

    renderHomeProducts();
  }

  // =========================================================
  // HALAMAN 2 - PRODUK (SIDEBAR + 2 KATALOG)
  // =========================================================
  const categorySidebarList = document.getElementById("categorySidebarList");
  const gridProdukJadi = document.getElementById("gridProdukJadi");
  const gridKacaLembaran = document.getElementById("gridKacaLembaran");

  if (categorySidebarList && gridProdukJadi && gridKacaLembaran) {
    const daftarKategori = [
      "semua produk",
      ...DATA_PRODUK.map((item) => item.kategoriSidebar)
    ];

    let kategoriAktif = "semua produk";
    let offsetJadi = 0;
    let offsetLembaran = 0;

    function renderSidebar() {
      categorySidebarList.innerHTML = daftarKategori
        .map(
          (kat) => `
          <li class="category-item ${kat === kategoriAktif ? "active" : ""}" data-kategori="${kat}">
            ${kat}
          </li>
        `
        )
        .join("");

      categorySidebarList.querySelectorAll(".category-item").forEach((el) => {
        el.addEventListener("click", () => {
          kategoriAktif = el.getAttribute("data-kategori");
          offsetJadi = 0;
          offsetLembaran = 0;
          renderSidebar();
          renderKatalog();
        });
      });
    }

    function hitungSlotKatalog(totalItem) {
      if (totalItem === 0) return 0;
      let maks = 4;
      if (window.innerWidth <= 460) maks = 1;
      else if (window.innerWidth <= 680) maks = 2;
      else if (window.innerWidth <= 1100) maks = 3;
      return Math.min(maks, totalItem);
    }

    function renderSliderBagian(containerEl, listProduk, offset) {
      const blockParent = containerEl.closest(".catalog-block");
      if (listProduk.length === 0) {
        if (blockParent) blockParent.style.display = "none";
        return;
      }

      if (blockParent) blockParent.style.display = "block";
      const jumlahSlot = hitungSlotKatalog(listProduk.length);
      const itemTampil = [];

      for (let i = 0; i < jumlahSlot; i++) {
        const idx = (offset + i) % listProduk.length;
        itemTampil.push(listProduk[idx]);
      }

      containerEl.innerHTML = itemTampil
        .map(
          (produk) => `
          <a href="detail-produk.html?id=${produk.id}" class="product-card">
            <div class="card-image ${produk.foto ? "has-photo" : ""}">
              ${buatGambarProduk(produk)}
            </div>
            <div class="card-info">
              <h3>${produk.nama}</h3>
            </div>
          </a>
        `
        )
        .join("");
    }

    function getFilteredByType(tipe) {
      return DATA_PRODUK.filter((item) => {
        const cocokTipe = item.tipe === tipe;
        if (kategoriAktif === "semua produk") return cocokTipe;
        return cocokTipe && item.kategoriSidebar === kategoriAktif;
      });
    }

    function renderKatalog() {
      const listJadi = getFilteredByType("produk-jadi");
      const listLembaran = getFilteredByType("kaca-lembaran");
      renderSliderBagian(gridProdukJadi, listJadi, offsetJadi);
      renderSliderBagian(gridKacaLembaran, listLembaran, offsetLembaran);
    }

    document.getElementById("jadiPrevBtn").addEventListener("click", () => {
      const listJadi = getFilteredByType("produk-jadi");
      if (listJadi.length > 0) {
        offsetJadi = (offsetJadi - 1 + listJadi.length) % listJadi.length;
        renderKatalog();
      }
    });

    document.getElementById("jadiNextBtn").addEventListener("click", () => {
      const listJadi = getFilteredByType("produk-jadi");
      if (listJadi.length > 0) {
        offsetJadi = (offsetJadi + 1) % listJadi.length;
        renderKatalog();
      }
    });

    document.getElementById("lembaranPrevBtn").addEventListener("click", () => {
      const listLembaran = getFilteredByType("kaca-lembaran");
      if (listLembaran.length > 0) {
        offsetLembaran = (offsetLembaran - 1 + listLembaran.length) % listLembaran.length;
        renderKatalog();
      }
    });

    document.getElementById("lembaranNextBtn").addEventListener("click", () => {
      const listLembaran = getFilteredByType("kaca-lembaran");
      if (listLembaran.length > 0) {
        offsetLembaran = (offsetLembaran + 1) % listLembaran.length;
        renderKatalog();
      }
    });

    window.addEventListener("resize", renderKatalog);
    renderSidebar();
    renderKatalog();
  }

  // =========================================================
  // HALAMAN 3 - DETAIL PRODUK
  // =========================================================
  const detailCategorySidebar = document.getElementById("detailCategorySidebar");
  const detailProductTitle = document.getElementById("detailProductTitle");

  if (detailCategorySidebar && detailProductTitle) {
    const params = new URLSearchParams(window.location.search);
    const produkIdParam = params.get("id");
    const produkAktif =
      DATA_PRODUK.find((item) => item.id === produkIdParam) || DATA_PRODUK[0];

    document.title = `${produkAktif.nama} - Detail Produk Aji Glass`;
    detailProductTitle.textContent = produkAktif.nama.toLowerCase();

    const detailProductType = document.getElementById("detailProductType");
    if (detailProductType) {
      detailProductType.textContent =
        produkAktif.tipe === "produk-jadi" ? "Produk Kaca Jadi" : "Kaca Lembaran";
    }

    const detailProductImage = document.getElementById("detailProductImage");
    if (detailProductImage) {
      detailProductImage.classList.toggle("has-photo", Boolean(produkAktif.foto));
      detailProductImage.innerHTML = buatGambarProduk(produkAktif);

      // Jika produk punya lebih dari satu foto, tampilkan titik-titik untuk berganti foto
      const semuaFoto = [produkAktif.foto, ...(produkAktif.fotoLain || [])].filter(Boolean);
      if (semuaFoto.length > 1) {
        const gambarEl = detailProductImage.querySelector("img");
        const dots = document.createElement("div");
        dots.className = "photo-dots";
        semuaFoto.forEach((src, i) => {
          const tombol = document.createElement("button");
          tombol.type = "button";
          tombol.setAttribute("aria-label", "Foto " + (i + 1));
          if (i === 0) tombol.classList.add("active");
          tombol.addEventListener("click", () => {
            gambarEl.src = src;
            gambarEl.style.objectPosition = i === 0 && produkAktif.fotoPosisi ? produkAktif.fotoPosisi : "";
            dots.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
            tombol.classList.add("active");
          });
          dots.appendChild(tombol);
        });
        detailProductImage.appendChild(dots);
      }
    }

    const detailThicknessList = document.getElementById("detailThicknessList");
    const detailThicknessInfo = document.getElementById("detailThicknessInfo");
    if (detailThicknessList) {
      const limaKetebalan = produkAktif.ketebalan.slice(0, 5);
      detailThicknessList.innerHTML = limaKetebalan
        .map((tebal) => `<button type="button" class="thickness-pill" data-tebal="${tebal}" aria-pressed="false">${tebal}</button>`)
        .join("");

      const tampilkanHint = () => {
        if (!detailThicknessInfo) return;
        detailThicknessInfo.innerHTML = '<p class="thickness-hint">Klik salah satu ketebalan untuk melihat biasanya dipakai untuk apa.</p>';
      };
      tampilkanHint();

      detailThicknessList.querySelectorAll(".thickness-pill").forEach((tombol) => {
        tombol.addEventListener("click", () => {
          const sudahAktif = tombol.classList.contains("active");
          detailThicknessList.querySelectorAll(".thickness-pill").forEach((t) => {
            t.classList.remove("active");
            t.setAttribute("aria-pressed", "false");
          });
          if (sudahAktif) { tampilkanHint(); return; }   // klik lagi untuk membatalkan pilihan

          tombol.classList.add("active");
          tombol.setAttribute("aria-pressed", "true");
          const tebal = tombol.dataset.tebal;
          const panduan = ambilPanduanKetebalan(produkAktif, tebal);
          if (!detailThicknessInfo) return;
          if (!panduan) {
            detailThicknessInfo.innerHTML = `<div class="thickness-info-card"><h4>${produkAktif.nama} ${tebal}</h4><p>Hubungi Aji Glass untuk informasi penggunaan ketebalan ini.</p></div>`;
            return;
          }
          const chips = (panduan.cocok || []).map((c) => `<li>${c}</li>`).join("");
          const catatan = panduan.catatan ? `<p class="thickness-note">${panduan.catatan}</p>` : "";
          detailThicknessInfo.innerHTML = `
            <div class="thickness-info-card">
              <h4>${produkAktif.nama} ${tebal}</h4>
              <p>${panduan.teks}</p>
              <p class="thickness-label">Biasa dipakai untuk:</p>
              <ul class="usage-chips">${chips}</ul>
              ${catatan}
            </div>`;
        });
      });
    }

    const detailBrandList = document.getElementById("detailBrandList");
    if (detailBrandList) {
      const tigaMerek = produkAktif.merek.slice(0, 3);
      detailBrandList.innerHTML = tigaMerek
        .map((merek) => `<span class="brand-btn-hover">${merek}</span>`)
        .join("");
    }

    const detailUsageText = document.getElementById("detailUsageText");
    if (detailUsageText) {
      detailUsageText.textContent = produkAktif.kegunaan;
    }

    const detailUsageChips = document.getElementById("detailUsageChips");
    if (detailUsageChips) {
      const daftar = COCOK_UNTUK[produkAktif.id] || [];
      detailUsageChips.innerHTML = daftar.map((c) => `<li>${c}</li>`).join("");
    }

    detailCategorySidebar.innerHTML = DATA_PRODUK.map((item) => {
      const isCurrent = item.id === produkAktif.id;
      return `
        <li>
          <a href="detail-produk.html?id=${item.id}" class="category-item ${isCurrent ? "active" : ""}" style="display:block;">
            ${item.kategoriSidebar}
          </a>
        </li>
      `;
    }).join("");
  }

  // =========================================================
  // HALAMAN 4 - ESTIMASI HARGA
  // =========================================================
  const estimatorForm = document.getElementById("estimatorForm");
  const selectJenisKaca = document.getElementById("selectJenisKaca");
  const selectKetebalan = document.getElementById("selectKetebalan");

  if (estimatorForm && selectJenisKaca && selectKetebalan) {
    const daftarJenis = Object.keys(HARGA_KACA_PER_M2);
    selectJenisKaca.innerHTML = daftarJenis
      .map((jenis) => `<option value="${jenis}">${jenis}</option>`)
      .join("");

    function isiOpsiKetebalan() {
      const jenisDipilih = selectJenisKaca.value;
      const daftarTebal = Object.keys(HARGA_KACA_PER_M2[jenisDipilih] || {});
      selectKetebalan.innerHTML = daftarTebal
        .map((tebal) => `<option value="${tebal}">${tebal}</option>`)
        .join("");
    }

    selectJenisKaca.addEventListener("change", isiOpsiKetebalan);
    isiOpsiKetebalan();

    estimatorForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const lebar = parseFloat(document.getElementById("inputLebar").value);
      const panjang = parseFloat(document.getElementById("inputPanjang").value);
      const jenis = selectJenisKaca.value;
      const tebal = selectKetebalan.value;
      const pakaiPasang = document.getElementById("checkboxPemasangan").checked;

      if (isNaN(lebar) || isNaN(panjang) || lebar <= 0 || panjang <= 0) {
        return;
      }

      // Rumus: (lebar x panjang / 10.000) x hargaPerM2
      const luasM2 = (lebar * panjang) / 10000;
      const hargaPerM2 = (HARGA_KACA_PER_M2[jenis] && HARGA_KACA_PER_M2[jenis][tebal]) || 0;
      const biayaKaca = luasM2 * hargaPerM2;
      const biayaPasang = pakaiPasang ? luasM2 * TARIF_PASANG_PER_M2 : 0;
      const totalEstimasi = biayaKaca + biayaPasang;

      document.getElementById("resultEmptyNote").style.display = "none";
      document.getElementById("resultBreakdown").style.display = "flex";

      document.getElementById("resJenisTebal").textContent = `${jenis} (${tebal})`;
      document.getElementById("resUkuranCm").textContent = `${lebar} cm x ${panjang} cm`;
      document.getElementById("resLuasM2").textContent = `${luasM2.toFixed(2)} m²`;
      document.getElementById("resHargaM2").textContent = formatRupiah(hargaPerM2);
      document.getElementById("resPemasangan").textContent = pakaiPasang
        ? `Ya (${formatRupiah(biayaPasang)})`
        : "Tidak";
      document.getElementById("resTotalHarga").textContent = formatRupiah(totalEstimasi);

      const pesanWA = [
        "Halo Aji Glass, saya ingin menanyakan estimasi harga berikut:",
        `- Jenis Kaca: ${jenis}`,
        `- Ketebalan: ${tebal}`,
        `- Ukuran: ${lebar} cm x ${panjang} cm (${luasM2.toFixed(2)} m²)`,
        `- Opsi Pemasangan: ${pakaiPasang ? "Ya" : "Tidak"}`,
        `- Perkiraan Estimasi: ${formatRupiah(totalEstimasi)}`
      ].join("\n");

      const btnWaEstimasi = document.getElementById("btnWaEstimasi");
      btnWaEstimasi.href = `https://wa.me/${KONTAK_CONFIG.NOMOR_WA}?text=${encodeURIComponent(pesanWA)}`;
    });
  }
});