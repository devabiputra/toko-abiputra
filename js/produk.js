(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;
  Toko.initHeader();

  var id = Number(new URLSearchParams(location.search).get('id'));
  var p = Toko.findProduct(id);

  if (!p) {
    document.getElementById('product-not-found').hidden = false;
    return;
  }

  document.title = p.nama + ' · Toko Abiputra';
  var gambar = document.getElementById('product-detail-image');
  gambar.src = p.gambar;
  gambar.alt = p.nama;
  document.getElementById('product-detail-name').textContent = p.nama;
  var hargaTampil = p.harga;
  if (Toko.isExperiment() && p.id === 5) hargaTampil -= 5000;
  document.getElementById('product-detail-price').textContent = Toko.formatRupiah(hargaTampil);
  document.getElementById('product-detail-description').textContent = p.detail;
  var infoStok = document.getElementById('product-detail-stock');
  if (Toko.isOutOfStock(p.id)) {
    infoStok.textContent = 'Stok habis';
    infoStok.className = 'stock-label';
  } else {
    infoStok.textContent = 'Stok: ' + p.stok;
  }
  document.getElementById('product-detail').hidden = false;

  // Id tombol mengikuti pola di katalog: add-to-cart-<id> / remove-from-cart-<id>.
  var tombol = document.getElementById('add-to-cart');

  function aturTombol() {
    var sudahAda = Toko.isInCart(p.id);
    var idBaru = (sudahAda ? 'remove-from-cart-' : 'add-to-cart-') + p.id;
    tombol.id = idBaru;
    tombol.setAttribute('data-testid', idBaru);
    tombol.textContent = sudahAda ? 'Hapus dari keranjang' : 'Tambah ke keranjang';
    tombol.setAttribute('aria-label', tombol.textContent + ': ' + p.nama);
    tombol.className = 'btn ' + (sudahAda ? 'btn-outline' : 'btn-primary');
  }

  tombol.addEventListener('click', function () {
    if (Toko.isInCart(p.id)) {
      Toko.removeFromCart(p.id);
    } else {
      Toko.addToCart(p.id);
    }
  });

  Toko.onCartChange(aturTombol);
  aturTombol();
})();
