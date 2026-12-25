(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;
  Toko.initHeader();

  function $(id) {
    return document.getElementById(id);
  }

  // ---------- 1. Alert, confirm, prompt ----------

  var hasilDialog = $('dialog-result');

  $('alert-button').addEventListener('click', function () {
    window.alert('Halo! Ini alert dari Toko Abiputra.');
    hasilDialog.textContent = 'Kamu sudah menutup alert.';
  });

  $('confirm-button').addEventListener('click', function () {
    var ok = window.confirm('Yakin ingin mengosongkan daftar keinginan?');
    hasilDialog.textContent = ok ? 'Kamu memilih OK.' : 'Kamu memilih Batal.';
  });

  $('prompt-button').addEventListener('click', function () {
    var nama = window.prompt('Siapa nama panggilanmu?');
    if (nama === null) {
      hasilDialog.textContent = 'Kamu membatalkan prompt.';
    } else if (nama.trim() === '') {
      hasilDialog.textContent = 'Kamu tidak mengisi apa pun.';
    } else {
      hasilDialog.textContent = 'Halo, ' + nama.trim() + '!';
    }
  });

  // ---------- 2. Dropdown ----------

  var pilihJasa = $('shipping-select');
  pilihJasa.addEventListener('change', function () {
    var opsi = pilihJasa.options[pilihJasa.selectedIndex];
    $('shipping-result').textContent = pilihJasa.value
      ? 'Jasa pengiriman dipilih: ' + opsi.text
      : 'Belum ada jasa pengiriman dipilih.';
  });

  var pilihWarna = $('color-select');
  pilihWarna.addEventListener('change', function () {
    var dipilih = [];
    for (var i = 0; i < pilihWarna.options.length; i++) {
      if (pilihWarna.options[i].selected) dipilih.push(pilihWarna.options[i].text);
    }
    $('color-result').textContent = dipilih.length
      ? 'Warna dipilih: ' + dipilih.join(', ')
      : 'Belum ada warna dipilih.';
  });

  // ---------- 3. Checkbox dan radio ----------

  function tampilkanNotifikasi() {
    var aktif = [];
    var kotak = document.querySelectorAll('input[name="notifikasi"]');
    for (var i = 0; i < kotak.length; i++) {
      if (kotak[i].checked) aktif.push(kotak[i].value);
    }
    $('notification-result').textContent = aktif.length
      ? 'Notifikasi aktif: ' + aktif.join(', ')
      : 'Tidak ada notifikasi yang aktif.';
  }

  function tampilkanUkuran() {
    var terpilih = document.querySelector('input[name="ukuran"]:checked');
    $('size-result').textContent = terpilih
      ? 'Ukuran dipilih: ' + terpilih.value
      : 'Belum ada ukuran dipilih.';
  }

  $('notification-options').addEventListener('change', tampilkanNotifikasi);
  $('size-options').addEventListener('change', tampilkanUkuran);
  tampilkanNotifikasi();
  tampilkanUkuran();

  // ---------- 4. Elemen yang muncul terlambat ----------

  var JEDA_MUAT = 5000;
  var JEDA_TOMBOL = 3000;

  var tombolMuat = $('load-data-button');
  tombolMuat.addEventListener('click', function () {
    tombolMuat.disabled = true;
    $('delayed-message').hidden = true;
    $('loading-indicator').hidden = false;
    setTimeout(function () {
      $('loading-indicator').hidden = true;
      $('delayed-message').hidden = false;
      tombolMuat.disabled = false;
    }, JEDA_MUAT);
  });

  var pemicu = $('enable-button-trigger');
  var tombolTerlambat = $('delayed-button');
  var hasilTombol = $('delayed-button-result');

  pemicu.addEventListener('click', function () {
    pemicu.disabled = true;
    tombolTerlambat.disabled = true;
    hasilTombol.textContent = 'Tunggu sebentar, tombol sedang disiapkan...';
    setTimeout(function () {
      tombolTerlambat.disabled = false;
      pemicu.disabled = false;
      hasilTombol.textContent = 'Tombol "Klik saya" sudah aktif.';
    }, JEDA_TOMBOL);
  });

  tombolTerlambat.addEventListener('click', function () {
    hasilTombol.textContent = 'Berhasil! Tombol "Klik saya" sudah diklik.';
  });

  // ---------- 6. Jendela baru ----------

  $('new-window-button').addEventListener('click', function () {
    window.open('latihan-tab-baru.html', 'jendela-latihan', 'width=900,height=700');
  });

  // ---------- 7. Tabel data ----------

  var filter = $('table-filter');
  var barisKosong = $('table-empty');
  var semuaBaris = document.querySelectorAll('#product-table tbody tr:not(.table-empty)');

  filter.addEventListener('input', function () {
    var kata = filter.value.trim().toLowerCase();
    var tampil = 0;
    for (var i = 0; i < semuaBaris.length; i++) {
      var sel = semuaBaris[i].cells;
      var teks = (sel[1].textContent + ' ' + sel[2].textContent).toLowerCase();
      var cocok = teks.indexOf(kata) !== -1;
      semuaBaris[i].hidden = !cocok;
      if (cocok) tampil++;
    }
    barisKosong.hidden = tampil > 0;
    $('table-count').textContent = 'Menampilkan ' + tampil + ' dari ' + semuaBaris.length + ' produk';
  });

  // ---------- 8. Elemen tanpa id ----------

  var stiker = document.querySelectorAll('.btn-sticker');
  for (var s = 0; s < stiker.length; s++) {
    stiker[s].addEventListener('click', function (e) {
      for (var j = 0; j < stiker.length; j++) {
        stiker[j].classList.remove('is-selected');
        stiker[j].setAttribute('aria-pressed', 'false');
      }
      var tombol = e.currentTarget;
      tombol.classList.add('is-selected');
      tombol.setAttribute('aria-pressed', 'true');
      $('sticker-result').textContent = 'Stiker dipilih: ' + tombol.getAttribute('data-warna');
    });
    stiker[s].setAttribute('aria-pressed', 'false');
  }
})();
