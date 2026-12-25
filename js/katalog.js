(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;
  Toko.initHeader();

  var daftar = document.getElementById('product-list');
  var pilihanUrut = document.getElementById('sort-select');
  var jumlahProduk = document.getElementById('product-count');

  function urutkan(produk, cara) {
    var salinan = produk.slice();
    var teksHarga = Toko.isExperiment();
    salinan.sort(function (a, b) {
      switch (cara) {
        case 'nama-za': return b.nama.localeCompare(a.nama, 'id');
        case 'harga-rendah':
          return teksHarga
            ? Toko.formatRupiah(a.harga).localeCompare(Toko.formatRupiah(b.harga))
            : a.harga - b.harga;
        case 'harga-tinggi': return b.harga - a.harga;
        default: return a.nama.localeCompare(b.nama, 'id');
      }
    });
    return salinan;
  }

  // Tombol yang sama dipakai untuk tambah dan hapus; id dan teksnya ikut berubah.
  function aturTombol(tombol, id) {
    var sudahAda = Toko.isInCart(id);
    var idBaru = (sudahAda ? 'remove-from-cart-' : 'add-to-cart-') + id;
    var nama = Toko.findProduct(id).nama;
    tombol.id = idBaru;
    tombol.setAttribute('data-testid', idBaru);
    tombol.textContent = sudahAda ? 'Hapus' : 'Tambah ke keranjang';
    // Nama aksesibel memuat nama produk, supaya setiap tombol bisa dibedakan.
    tombol.setAttribute('aria-label', (sudahAda ? 'Hapus dari keranjang: ' : 'Tambah ke keranjang: ') + nama);
    tombol.className = 'btn btn-small ' + (sudahAda ? 'btn-outline' : 'btn-primary');
  }

  function buatKartu(p) {
    var kartu = document.createElement('article');
    kartu.className = 'product-card';
    kartu.id = 'product-card-' + p.id;
    kartu.setAttribute('data-testid', 'product-card-' + p.id);
    kartu.setAttribute('data-product-id', p.id);
    kartu.setAttribute('aria-labelledby', 'product-name-' + p.id);
    kartu.innerHTML =
      '<a href="produk.html?id=' + p.id + '" class="product-image-link" id="product-image-link-' + p.id + '" data-testid="product-image-link-' + p.id + '">' +
        '<img src="' + p.gambar + '" alt="' + p.nama + '" id="product-image-' + p.id + '" data-testid="product-image-' + p.id + '">' +
      '</a>' +
      '<div class="product-body">' +
        '<h2 class="product-name"><a href="produk.html?id=' + p.id + '" id="product-name-' + p.id + '" data-testid="product-name-' + p.id + '">' + p.nama + '</a></h2>' +
        '<p class="product-desc">' + p.ringkas + '</p>' +
        '<div class="product-footer">' +
          '<span class="product-price" id="product-price-' + p.id + '" data-testid="product-price-' + p.id + '">' + Toko.formatRupiah(p.harga) + '</span>' +
          (Toko.isOutOfStock(p.id)
            ? '<span class="stock-label" id="stock-label-' + p.id + '" data-testid="stock-label-' + p.id + '">Stok habis</span>'
            : '') +
          '<button type="button" data-product-id="' + p.id + '"></button>' +
        '</div>' +
      '</div>';
    aturTombol(kartu.querySelector('button'), p.id);
    return kartu;
  }

  function tampilkan() {
    var produk = urutkan(Toko.data.produk, pilihanUrut.value);
    daftar.innerHTML = '';
    produk.forEach(function (p) { daftar.appendChild(buatKartu(p)); });
    jumlahProduk.textContent = produk.length + ' produk tersedia';
  }

  function perbaruiSemuaTombol() {
    var semua = daftar.querySelectorAll('button[data-product-id]');
    Array.prototype.forEach.call(semua, function (tombol) {
      aturTombol(tombol, Number(tombol.getAttribute('data-product-id')));
    });
  }

  daftar.addEventListener('click', function (e) {
    var tombol = e.target.closest('button[data-product-id]');
    if (!tombol) return;
    var id = Number(tombol.getAttribute('data-product-id'));
    if (Toko.isInCart(id)) {
      Toko.removeFromCart(id);
    } else {
      Toko.addToCart(id);
    }
  });

  pilihanUrut.addEventListener('change', tampilkan);
  Toko.onCartChange(perbaruiSemuaTombol);

  tampilkan();
})();
