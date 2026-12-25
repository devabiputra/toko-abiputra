(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;

  var pesanan = Toko.getLastOrder();
  if (!pesanan) {
    location.replace('katalog.html');
    return;
  }

  Toko.initHeader();

  document.getElementById('order-number').textContent = pesanan.nomor;
  document.getElementById('order-name').textContent = pesanan.nama;
  document.getElementById('order-address').textContent =
    pesanan.alamat + ', ' + pesanan.kota + ' ' + pesanan.kodePos;
  document.getElementById('order-payment').textContent = pesanan.pembayaran;
  document.getElementById('order-total').textContent = Toko.formatRupiah(pesanan.total);
  document.getElementById('order-success').hidden = false;
})();
