(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;

  // Checkout hanya bisa dibuka kalau keranjang ada isinya.
  if (Toko.getCart().length === 0) {
    location.replace('keranjang.html?alasan=keranjang-kosong');
    return;
  }

  Toko.initHeader();

  var form = document.getElementById('checkout-form');
  var kotakError = document.getElementById('checkout-error');
  var pilihanKota = document.getElementById('checkout-city');

  var formDiskon = document.getElementById('discount-form');
  var inputDiskon = document.getElementById('discount-code');
  var tombolPakai = document.getElementById('discount-apply');
  var tombolBatal = document.getElementById('discount-remove');
  var pesanDiskon = document.getElementById('discount-message');
  var errorDiskon = document.getElementById('discount-error');

  var diskonAktif = null; // { kode, potongan }
  var selesai = false;    // true setelah pesanan dibuat

  /* ---------- Ringkasan ---------- */

  function hitung() {
    var subtotal = Toko.cartTotal();
    var potongan = diskonAktif ? diskonAktif.potongan : 0;
    var kota = Toko.findCity(pilihanKota.value);
    var ongkir = kota ? kota.ongkir : 0;
    return {
      subtotal: subtotal,
      potongan: potongan,
      kota: kota,
      ongkir: ongkir,
      total: subtotal - potongan + ongkir
    };
  }

  function tampilkanBarang() {
    var daftar = document.getElementById('summary-items');
    daftar.innerHTML = '';
    Toko.getCart().forEach(function (item) {
      var p = Toko.findProduct(item.id);
      var li = document.createElement('li');
      li.className = 'summary-item';
      li.id = 'summary-item-' + p.id;
      li.setAttribute('data-testid', 'summary-item-' + p.id);
      li.innerHTML =
        '<span>' + p.nama + ' <span class="muted">× ' + item.qty + '</span></span>' +
        '<span>' + Toko.formatRupiah(p.harga * item.qty) + '</span>';
      daftar.appendChild(li);
    });
  }

  function tampilkanTotal() {
    var h = hitung();
    document.getElementById('summary-subtotal').textContent = Toko.formatRupiah(h.subtotal);
    document.getElementById('summary-discount-row').hidden = h.potongan === 0;
    document.getElementById('summary-discount').textContent = '-' + Toko.formatRupiah(h.potongan);
    document.getElementById('summary-shipping').textContent = h.kota ? Toko.formatRupiah(h.ongkir) : 'Pilih kota dulu';
    document.getElementById('summary-total').textContent = Toko.formatRupiah(h.total);
  }

  /* ---------- Kode diskon ---------- */

  function aturTampilanDiskon() {
    var aktif = !!diskonAktif;
    inputDiskon.disabled = aktif;
    tombolPakai.hidden = aktif;
    tombolBatal.hidden = !aktif;
  }

  formDiskon.addEventListener('submit', function (e) {
    e.preventDefault();
    pesanDiskon.hidden = true;
    errorDiskon.hidden = true;

    var hasil = Toko.checkDiscountCode(inputDiskon.value, Toko.cartTotal());
    if (hasil.berhasil) {
      diskonAktif = { kode: hasil.kode, potongan: hasil.potongan };
      inputDiskon.value = hasil.kode;
      pesanDiskon.textContent = hasil.pesan;
      pesanDiskon.hidden = false;
    } else {
      diskonAktif = null;
      errorDiskon.textContent = hasil.pesan;
      errorDiskon.hidden = false;
    }
    aturTampilanDiskon();
    tampilkanTotal();
  });

  tombolBatal.addEventListener('click', function () {
    diskonAktif = null;
    inputDiskon.value = '';
    pesanDiskon.hidden = true;
    errorDiskon.hidden = true;
    aturTampilanDiskon();
    tampilkanTotal();
    inputDiskon.focus();
  });

  /* ---------- Validasi form ---------- */

  var aturan = [
    {
      id: 'checkout-name',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Nama penerima wajib diisi.';
        if (v.length < 3) return 'Nama penerima minimal 3 karakter.';
        return '';
      }
    },
    {
      id: 'checkout-phone',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Nomor HP wajib diisi.';
        if (!/^\d+$/.test(v)) return 'Nomor HP hanya boleh berisi angka.';
        if (v.indexOf('08') !== 0) return 'Nomor HP harus diawali 08.';
        if (v.length < 10 || v.length > 13) return 'Nomor HP harus 10 sampai 13 digit.';
        return '';
      }
    },
    {
      id: 'checkout-address',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Alamat wajib diisi.';
        if (v.length < 10) return 'Alamat minimal 10 karakter.';
        return '';
      }
    },
    {
      id: 'checkout-city',
      cek: function (v) {
        return Toko.findCity(v) ? '' : 'Kota wajib dipilih.';
      }
    },
    {
      id: 'checkout-postal',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Kode pos wajib diisi.';
        if (!/^\d{5}$/.test(v)) return 'Kode pos harus 5 angka.';
        return '';
      }
    }
  ];

  function tandai(idField, idError, pesan) {
    var field = document.getElementById(idField);
    var error = document.getElementById(idError);
    error.textContent = pesan;
    error.hidden = pesan === '';
    if (field) {
      if (pesan) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', idError);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
    }
  }

  function metodeTerpilih() {
    var pilihan = form.querySelector('input[name="pembayaran"]:checked');
    return pilihan ? pilihan.value : '';
  }

  function validasi() {
    var pertamaSalah = null;

    aturan.forEach(function (a) {
      var field = document.getElementById(a.id);
      var pesan = a.cek(field.value);
      tandai(a.id, a.id + '-error', pesan);
      if (pesan && !pertamaSalah) pertamaSalah = field;
    });

    var pesanBayar = Toko.findPaymentMethod(metodeTerpilih()) ? '' : 'Pilih metode pembayaran.';
    tandai(null, 'payment-error', pesanBayar);
    document.getElementById('payment-options').classList.toggle('is-invalid', pesanBayar !== '');
    if (pesanBayar && !pertamaSalah) pertamaSalah = document.getElementById('payment-transfer');

    return pertamaSalah;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var pertamaSalah = validasi();
    if (pertamaSalah) {
      kotakError.textContent = 'Ada data yang belum benar. Periksa lagi isian yang ditandai merah.';
      kotakError.hidden = false;
      pertamaSalah.focus();
      return;
    }
    kotakError.hidden = true;

    var h = hitung();
    var metode = Toko.findPaymentMethod(metodeTerpilih());
    var pesanan = {
      nomor: Toko.createOrderNumber(),
      nama: document.getElementById('checkout-name').value.trim(),
      telepon: document.getElementById('checkout-phone').value.trim(),
      alamat: document.getElementById('checkout-address').value.trim(),
      kota: h.kota.nama,
      kodePos: document.getElementById('checkout-postal').value.trim(),
      pembayaran: metode.nama,
      barang: Toko.getCart().map(function (item) {
        var p = Toko.findProduct(item.id);
        return { id: p.id, nama: p.nama, harga: p.harga, qty: item.qty };
      }),
      subtotal: h.subtotal,
      kodeDiskon: diskonAktif ? diskonAktif.kode : null,
      diskon: h.potongan,
      ongkir: h.ongkir,
      total: h.total,
      waktu: new Date().toISOString()
    };

    selesai = true;
    Toko.saveLastOrder(pesanan);
    Toko.clearCart();
    location.href = 'pesanan-berhasil.html';
  });

  // Error sebuah field hilang begitu field itu diubah; dicek ulang saat tombol diklik.
  aturan.forEach(function (a) {
    var field = document.getElementById(a.id);
    var hapusError = function () { tandai(a.id, a.id + '-error', ''); };
    field.addEventListener('input', hapusError);
    field.addEventListener('change', hapusError);
  });
  Array.prototype.forEach.call(form.querySelectorAll('input[name="pembayaran"]'), function (radio) {
    radio.addEventListener('change', function () {
      tandai(null, 'payment-error', '');
      document.getElementById('payment-options').classList.remove('is-invalid');
    });
  });

  pilihanKota.addEventListener('change', tampilkanTotal);

  // Keranjang dikosongkan lewat tombol Reset: tidak ada lagi yang bisa di-checkout.
  Toko.onCartChange(function () {
    if (!selesai && Toko.getCart().length === 0) location.replace('keranjang.html');
  });

  tampilkanBarang();
  tampilkanTotal();
})();
