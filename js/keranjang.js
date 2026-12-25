(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;
  Toko.initHeader();

  var MAKS = Toko.JUMLAH_MAKS;
  var tbody = document.getElementById('cart-items');
  var kosong = document.getElementById('cart-empty');
  var konten = document.getElementById('cart-content');
  var kotakPesan = document.getElementById('cart-message');
  var timerPesan = null;

  function tampilkanPesan(teks) {
    kotakPesan.textContent = teks;
    kotakPesan.hidden = false;
    clearTimeout(timerPesan);
    timerPesan = setTimeout(function () { kotakPesan.hidden = true; }, 4000);
  }

  function buatBaris(item) {
    var p = Toko.findProduct(item.id);
    var id = p.id;
    var baris = document.createElement('tr');
    baris.id = 'cart-item-' + id;
    baris.setAttribute('data-testid', 'cart-item-' + id);
    baris.setAttribute('data-product-id', id);
    baris.innerHTML =
      '<td>' +
        '<div class="cart-product">' +
          '<img src="' + p.gambar + '" alt="">' +
          '<div>' +
            '<a href="produk.html?id=' + id + '" id="cart-item-name-' + id + '" data-testid="cart-item-name-' + id + '">' + p.nama + '</a>' +
            (Toko.isOutOfStock(id)
              ? '<span class="stock-label" id="cart-item-stock-' + id + '" data-testid="cart-item-stock-' + id + '">Stok habis</span>'
              : '') +
          '</div>' +
        '</div>' +
      '</td>' +
      '<td id="cart-item-price-' + id + '" data-testid="cart-item-price-' + id + '">' + Toko.formatRupiah(p.harga) + '</td>' +
      '<td>' +
        '<div class="qty-control">' +
          '<button type="button" class="btn btn-qty" data-aksi="kurang" id="qty-minus-' + id + '" data-testid="qty-minus-' + id + '" aria-label="Kurangi jumlah ' + p.nama + '"' + (item.qty <= 1 ? ' disabled' : '') + '>−</button>' +
          '<input type="number" min="1" max="' + MAKS + '" value="' + item.qty + '" id="qty-input-' + id + '" data-testid="qty-input-' + id + '" aria-label="Jumlah ' + p.nama + '">' +
          '<button type="button" class="btn btn-qty" data-aksi="tambah" id="qty-plus-' + id + '" data-testid="qty-plus-' + id + '" aria-label="Tambah jumlah ' + p.nama + '"' + (item.qty >= MAKS ? ' disabled' : '') + '>+</button>' +
        '</div>' +
      '</td>' +
      '<td class="cart-subtotal" id="cart-item-subtotal-' + id + '" data-testid="cart-item-subtotal-' + id + '">' + Toko.formatRupiah(p.harga * item.qty) + '</td>' +
      '<td><button type="button" class="btn btn-link-danger" data-aksi="hapus" id="remove-item-' + id + '" data-testid="remove-item-' + id + '" aria-label="Hapus ' + p.nama + '">Hapus</button></td>';
    return baris;
  }

  function tampilkan() {
    var isi = Toko.getCart();
    tbody.innerHTML = '';

    if (isi.length === 0) {
      kosong.hidden = false;
      konten.hidden = true;
      return;
    }

    kosong.hidden = true;
    konten.hidden = false;
    isi.forEach(function (item) { tbody.appendChild(buatBaris(item)); });
    document.getElementById('cart-count').textContent = Toko.cartCount() + ' barang';
    document.getElementById('cart-total').textContent = Toko.formatRupiah(Toko.cartTotal());

    var adaHabis = Toko.cartHasOutOfStock();
    document.getElementById('checkout-button').disabled = adaHabis;
    document.getElementById('checkout-blocked').hidden = !adaHabis;
  }

  function jumlahSaatIni(id) {
    var item = Toko.getCart().filter(function (i) { return i.id === id; })[0];
    return item ? item.qty : 1;
  }

  tbody.addEventListener('click', function (e) {
    var tombol = e.target.closest('button[data-aksi]');
    if (!tombol) return;
    var id = Number(tombol.closest('tr').getAttribute('data-product-id'));
    var aksi = tombol.getAttribute('data-aksi');
    var qty = jumlahSaatIni(id);

    if (aksi === 'hapus') {
      var nama = Toko.findProduct(id).nama;
      Toko.removeFromCart(id);
      tampilkanPesan(nama + ' dihapus dari keranjang.');
    } else if (aksi === 'kurang' && qty > 1) {
      Toko.setQty(id, qty - 1);
    } else if (aksi === 'tambah' && qty < MAKS) {
      Toko.setQty(id, qty + 1);
    }
  });

  tbody.addEventListener('change', function (e) {
    var input = e.target;
    if (input.tagName !== 'INPUT') return;
    var id = Number(input.closest('tr').getAttribute('data-product-id'));
    var nilai = input.value.trim();
    var qty = Number(nilai);

    // Di luar 1-10 ditolak, jumlah kembali ke nilai sebelumnya.
    if (!/^\d+$/.test(nilai) || qty < 1 || qty > MAKS) {
      tampilkanPesan('Jumlah 1 sampai ' + MAKS);
      input.value = jumlahSaatIni(id);
      return;
    }
    Toko.setQty(id, qty);
  });

  document.getElementById('checkout-button').addEventListener('click', function () {
    location.href = 'checkout.html';
  });

  var alasan = new URLSearchParams(location.search).get('alasan');
  if (alasan === 'keranjang-kosong') {
    tampilkanPesan('Keranjangmu kosong, belum bisa checkout.');
  } else if (alasan === 'stok-habis') {
    tampilkanPesan('Ada produk yang stoknya habis, belum bisa checkout.');
  }

  Toko.onCartChange(tampilkan);
  tampilkan();
})();
