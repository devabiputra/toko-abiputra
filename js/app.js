/*
 * Fungsi bersama untuk semua halaman Toko Abiputra:
 * sesi login, keranjang, header, dan format Rupiah.
 */
(function () {
  'use strict';

  var DATA = window.TOKO_DATA;
  var KUNCI_SESI = 'toko_abiputra_sesi';
  var KUNCI_INGAT = 'toko_abiputra_ingat_username';
  var AWALAN_KERANJANG = 'toko_abiputra_keranjang_';
  var JUMLAH_MAKS = 10;

  function bacaJSON(kunci, cadangan, wadah) {
    try {
      var isi = (wadah || localStorage).getItem(kunci);
      return isi ? JSON.parse(isi) : cadangan;
    } catch (e) {
      return cadangan;
    }
  }

  function simpanJSON(kunci, nilai) {
    localStorage.setItem(kunci, JSON.stringify(nilai));
  }

  /* ---------- Format ---------- */

  // 75000 -> "Rp75.000"
  function formatRupiah(angka) {
    var bulat = Math.round(Number(angka) || 0);
    var teks = String(Math.abs(bulat)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (bulat < 0 ? '-' : '') + 'Rp' + teks;
  }

  /* ---------- Data ---------- */

  function cariAkun(username) {
    for (var i = 0; i < DATA.akun.length; i++) {
      if (DATA.akun[i].username === username) return DATA.akun[i];
    }
    return null;
  }

  function cariProduk(id) {
    var angka = Number(id);
    for (var i = 0; i < DATA.produk.length; i++) {
      if (DATA.produk[i].id === angka) return DATA.produk[i];
    }
    return null;
  }

  /* ---------- Sesi ---------- */

  // "Ingatkan saya" dicentang: sesi di localStorage (tetap ada setelah browser ditutup).
  // Tidak dicentang: sesi di sessionStorage (hilang saat tab/browser ditutup).
  function getSession() {
    var sesi = bacaJSON(KUNCI_SESI, null, sessionStorage) || bacaJSON(KUNCI_SESI, null, localStorage);
    if (!sesi || !cariAkun(sesi.username)) return null;
    return sesi;
  }

  function setSession(akun, ingat) {
    clearSession();
    var wadah = ingat ? localStorage : sessionStorage;
    wadah.setItem(KUNCI_SESI, JSON.stringify({ username: akun.username, nama: akun.nama, tipe: akun.tipe }));
    if (ingat) localStorage.setItem(KUNCI_INGAT, akun.username);
    else localStorage.removeItem(KUNCI_INGAT);
  }

  function isExperiment() {
    var sesi = getSession();
    return !!sesi && sesi.tipe === 'eksperimen';
  }

  function clearSession() {
    localStorage.removeItem(KUNCI_SESI);
    sessionStorage.removeItem(KUNCI_SESI);
  }

  function getRememberedUsername() {
    return localStorage.getItem(KUNCI_INGAT) || '';
  }

  // Panggil di awal halaman yang butuh login.
  function requireLogin() {
    var sesi = getSession();
    if (!sesi) {
      location.replace('index.html?alasan=belum-login');
      return null;
    }
    return sesi;
  }

  /* ---------- Keranjang ---------- */

  function kunciKeranjang() {
    var sesi = getSession();
    return AWALAN_KERANJANG + (sesi ? sesi.username : 'tamu');
  }

  // Bentuk data: [{ id: 1, qty: 2 }, ...] sesuai urutan dimasukkan.
  function getCart() {
    var isi = bacaJSON(kunciKeranjang(), []);
    if (!Array.isArray(isi)) return [];
    return isi.filter(function (item) {
      return item && cariProduk(item.id) && item.qty >= 1;
    });
  }

  function saveCart(isi) {
    simpanJSON(kunciKeranjang(), isi);
    document.dispatchEvent(new CustomEvent('toko:keranjang-berubah'));
  }

  function isInCart(id) {
    return getCart().some(function (item) { return item.id === Number(id); });
  }

  function addToCart(id) {
    var isi = getCart();
    if (!isi.some(function (item) { return item.id === Number(id); })) {
      isi.push({ id: Number(id), qty: 1 });
    }
    saveCart(isi);
  }

  function removeFromCart(id) {
    saveCart(getCart().filter(function (item) { return item.id !== Number(id); }));
  }

  function setQty(id, qty) {
    var isi = getCart();
    isi.forEach(function (item) {
      if (item.id === Number(id)) item.qty = qty;
    });
    saveCart(isi);
  }

  function clearCart() {
    saveCart([]);
  }

  function cartCount() {
    return getCart().reduce(function (total, item) { return total + item.qty; }, 0);
  }

  function isOutOfStock(id) {
    var p = cariProduk(id);
    return !!p && p.stok <= 0;
  }

  function cartHasOutOfStock() {
    return getCart().some(function (item) { return isOutOfStock(item.id); });
  }

  function cartTotal() {
    return getCart().reduce(function (total, item) {
      return total + cariProduk(item.id).harga * item.qty;
    }, 0);
  }

  function onCartChange(fungsi) {
    document.addEventListener('toko:keranjang-berubah', fungsi);
  }

  /* ---------- Validasi bersama ---------- */

  // Mengembalikan pesan error, atau '' kalau valid.
  function cekNomorHp(nilai) {
    var v = String(nilai || '').trim();
    if (v === '') return 'Nomor HP wajib diisi.';
    if (!/^\d+$/.test(v)) return 'Nomor HP hanya boleh berisi angka.';
    if (v.indexOf('08') !== 0) return 'Nomor HP harus diawali 08.';
    if (v.length < 10 || v.length > 13) return 'Nomor HP harus 10 sampai 13 digit.';
    return '';
  }

  /* ---------- Checkout ---------- */

  function cariDariDaftar(daftar, kode) {
    for (var i = 0; i < daftar.length; i++) {
      if (daftar[i].kode === kode) return daftar[i];
    }
    return null;
  }

  function cariKota(kode) {
    return cariDariDaftar(DATA.kota, kode);
  }

  function cariMetodePembayaran(kode) {
    return cariDariDaftar(DATA.metodePembayaran, kode);
  }

  // Hasil: { berhasil, kode, potongan, pesan }
  function cekKodeDiskon(kodeMasukan, subtotal) {
    var kode = String(kodeMasukan || '').trim().toUpperCase();
    if (kode === '') {
      return { berhasil: false, pesan: 'Masukkan kode diskon dulu.' };
    }
    var diskon = cariDariDaftar(DATA.diskon, kode);
    if (!diskon) {
      return { berhasil: false, pesan: 'Kode diskon tidak berlaku.' };
    }
    var kurang = isExperiment() ? subtotal <= diskon.minimalBelanja : subtotal < diskon.minimalBelanja;
    if (kurang) {
      return {
        berhasil: false,
        pesan: 'Minimal belanja ' + formatRupiah(diskon.minimalBelanja) + ' untuk memakai kode ini.'
      };
    }
    var potongan = Math.min(Math.floor(subtotal * diskon.persen / 100), diskon.maksimalPotongan);
    return {
      berhasil: true,
      kode: diskon.kode,
      potongan: potongan,
      pesan: 'Kode ' + diskon.kode + ' berhasil dipakai. Kamu hemat ' + formatRupiah(potongan) + '.'
    };
  }

  function kunciPesanan() {
    var sesi = getSession();
    return 'toko_abiputra_pesanan_' + (sesi ? sesi.username : 'tamu');
  }

  function saveLastOrder(pesanan) {
    simpanJSON(kunciPesanan(), pesanan);
  }

  function getLastOrder() {
    return bacaJSON(kunciPesanan(), null);
  }

  function buatNomorPesanan() {
    return 'TA-' + String(Math.floor(100000 + Math.random() * 900000));
  }

  /* ---------- Pesan ---------- */

  var timerPesan = null;

  // Tampilkan pesan di elemen #app-message (ada di setiap halaman setelah login).
  function showAppMessage(teks) {
    var el = document.getElementById('app-message');
    if (!el) return;
    el.textContent = teks;
    el.hidden = false;
    clearTimeout(timerPesan);
    timerPesan = setTimeout(function () { el.hidden = true; }, 4000);
  }

  /* ---------- Header ---------- */

  function updateBadge() {
    var badge = document.getElementById('cart-badge');
    if (!badge) return;
    var jumlah = isExperiment() ? getCart().length : cartCount();
    badge.textContent = String(jumlah);
    badge.hidden = jumlah === 0;
  }

  function initHeader() {
    var sesi = getSession();
    var nama = document.getElementById('user-name');
    if (nama && sesi) nama.textContent = sesi.username;

    updateBadge();
    onCartChange(updateBadge);

    var tombolKeluar = document.getElementById('logout-button');
    if (tombolKeluar) {
      tombolKeluar.addEventListener('click', function () {
        clearSession();
        location.href = 'index.html?alasan=keluar';
      });
    }

    var tombolReset = document.getElementById('reset-button');
    if (tombolReset) {
      tombolReset.addEventListener('click', function () {
        clearCart();
        showAppMessage('Aplikasi sudah direset. Keranjang kembali kosong.');
      });
    }
  }

  window.Toko = {
    data: DATA,
    JUMLAH_MAKS: JUMLAH_MAKS,
    formatRupiah: formatRupiah,
    findAccount: cariAkun,
    findProduct: cariProduk,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    isExperiment: isExperiment,
    getRememberedUsername: getRememberedUsername,
    requireLogin: requireLogin,
    getCart: getCart,
    isInCart: isInCart,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    setQty: setQty,
    clearCart: clearCart,
    cartCount: cartCount,
    cartTotal: cartTotal,
    isOutOfStock: isOutOfStock,
    cartHasOutOfStock: cartHasOutOfStock,
    onCartChange: onCartChange,
    validatePhone: cekNomorHp,
    findCity: cariKota,
    findPaymentMethod: cariMetodePembayaran,
    checkDiscountCode: cekKodeDiskon,
    saveLastOrder: saveLastOrder,
    getLastOrder: getLastOrder,
    createOrderNumber: buatNomorPesanan,
    showAppMessage: showAppMessage,
    initHeader: initHeader
  };
})();
