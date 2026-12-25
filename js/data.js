/*
 * Data rekaan Toko Abiputra.
 * Semua nama produk, harga, dan akun di sini fiktif, khusus untuk latihan testing.
 */
window.TOKO_DATA = {
  passwordLatihan: 'abiputra123',

  akun: [
    { username: 'pembeli', password: 'abiputra123', tipe: 'normal', nama: 'Pembeli' },
    { username: 'pembeli_terkunci', password: 'abiputra123', tipe: 'terkunci', nama: 'Pembeli Terkunci' },
    { username: 'pembeli_lambat', password: 'abiputra123', tipe: 'lambat', nama: 'Pembeli Lambat' },
    { username: 'pembeli_bug', password: 'abiputra123', tipe: 'eksperimen', nama: 'Pembeli Bug' }
  ],

  // Ongkos kirim per kota tujuan.
  kota: [
    { kode: 'jakarta', nama: 'Jakarta', ongkir: 10000 },
    { kode: 'bandung', nama: 'Bandung', ongkir: 15000 },
    { kode: 'yogyakarta', nama: 'Yogyakarta', ongkir: 18000 },
    { kode: 'surabaya', nama: 'Surabaya', ongkir: 20000 },
    { kode: 'medan', nama: 'Medan', ongkir: 25000 },
    { kode: 'makassar', nama: 'Makassar', ongkir: 30000 }
  ],

  // Kode diskon latihan. Diskon dihitung dari subtotal (sebelum ongkir).
  diskon: [
    { kode: 'HEMAT10', persen: 10, minimalBelanja: 100000, maksimalPotongan: 50000 }
  ],

  metodePembayaran: [
    { kode: 'transfer', nama: 'Transfer bank' },
    { kode: 'cod', nama: 'Bayar di tempat (COD)' }
  ],

  produk: [
    {
      id: 1,
      nama: 'Kaos Polos Abiputra',
      harga: 75000,
      stok: 24,
      gambar: 'img/produk-1.svg',
      ringkas: 'Kaos katun lembut warna hijau tua, nyaman dipakai seharian.',
      detail: 'Kaos lengan pendek dari katun combed 30s. Jahitan rapi, adem, dan tidak mudah melar. Tersedia satu ukuran (L) yang pas untuk kebanyakan orang.'
    },
    {
      id: 2,
      nama: 'Tumbler Bambu 500 ml',
      harga: 85000,
      stok: 12,
      gambar: 'img/produk-2.svg',
      ringkas: 'Botol minum dengan tutup bambu, tahan panas dan dingin.',
      detail: 'Tumbler baja tahan karat berdinding ganda dengan tutup bambu. Menjaga minuman tetap hangat sampai 8 jam atau dingin sampai 12 jam.'
    },
    {
      id: 3,
      nama: 'Tas Kanvas Serbaguna',
      harga: 65000,
      stok: 0,
      gambar: 'img/produk-3.svg',
      ringkas: 'Tas jinjing kanvas tebal untuk belanja, kuliah, atau kerja.',
      detail: 'Tas kanvas tebal dengan tali panjang yang nyaman di bahu. Muat laptop 14 inci dan punya satu kantong kecil di bagian dalam.'
    },
    {
      id: 4,
      nama: 'Buku Catatan Kraft',
      harga: 25000,
      stok: 40,
      gambar: 'img/produk-4.svg',
      ringkas: 'Buku catatan A5 bersampul kraft, 80 lembar bergaris.',
      detail: 'Buku catatan ukuran A5 dengan sampul kertas kraft dan jilid spiral. Isi 80 lembar kertas bergaris 70 gsm, enak untuk mencatat test case.'
    },
    {
      id: 5,
      nama: 'Topi Lapangan',
      harga: 55000,
      stok: 8,
      gambar: 'img/produk-5.svg',
      ringkas: 'Topi katun dengan tali pengatur, cocok untuk kegiatan luar.',
      detail: 'Topi katun twill dengan pinggiran depan yang kokoh. Tali belakang bisa diatur sehingga pas di berbagai ukuran kepala.'
    },
    {
      id: 6,
      nama: 'Kaus Kaki Garis (isi 2)',
      harga: 15000,
      stok: 0,
      gambar: 'img/produk-6.svg',
      ringkas: 'Dua pasang kaus kaki bermotif garis, bahan lembut.',
      detail: 'Satu paket berisi dua pasang kaus kaki semata kaki bermotif garis. Bahan campuran katun yang lembut dan menyerap keringat.'
    },
    {
      id: 7,
      nama: 'Pulpen Kayu',
      harga: 10000,
      stok: 75,
      gambar: 'img/produk-7.svg',
      ringkas: 'Pulpen bergagang kayu dengan tinta hitam yang lancar.',
      detail: 'Pulpen putar dengan gagang kayu. Tinta hitam 0,7 mm, isi ulang bisa diganti dengan refill standar.'
    },
    {
      id: 8,
      nama: 'Payung Lipat Mini',
      harga: 120000,
      stok: 5,
      gambar: 'img/produk-8.svg',
      ringkas: 'Payung lipat ringan yang muat di tas, tahan angin.',
      detail: 'Payung lipat tiga dengan rangka fiberglass yang lentur dan tahan angin. Beratnya hanya 250 gram dan dilengkapi sarung.'
    }
  ]
};
