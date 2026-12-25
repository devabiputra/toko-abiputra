(function () {
  'use strict';

  var Toko = window.Toko;
  if (!Toko.requireLogin()) return;
  Toko.initHeader();

  var UMUR_MIN = 17;
  var UMUR_MAKS = 60;

  var form = document.getElementById('register-form');
  var kotakError = document.getElementById('register-error');
  var panelSukses = document.getElementById('register-success');

  function cekUmur(nilai) {
    var v = nilai.trim();
    if (v === '') return 'Umur wajib diisi.';
    if (!/^\d+$/.test(v)) return 'Umur harus berupa angka bulat.';
    var umur = Number(v);
    var batasBawah = Toko.isExperiment() ? UMUR_MIN + 1 : UMUR_MIN;
    if (umur < batasBawah) return 'Umur minimal ' + UMUR_MIN + ' tahun.';
    if (umur > UMUR_MAKS) return 'Umur maksimal ' + UMUR_MAKS + ' tahun.';
    return '';
  }

  var aturan = [
    {
      id: 'member-name',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Nama lengkap wajib diisi.';
        if (v.length < 3) return 'Nama lengkap minimal 3 karakter.';
        if (v.length > 50) return 'Nama lengkap maksimal 50 karakter.';
        return '';
      }
    },
    {
      id: 'member-email',
      cek: function (v) {
        v = v.trim();
        if (v === '') return 'Email wajib diisi.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Format email tidak valid.';
        return '';
      }
    },
    { id: 'member-phone', cek: Toko.validatePhone },
    { id: 'member-age', cek: cekUmur },
    {
      id: 'member-password',
      cek: function (v) {
        if (v === '') return 'Password wajib diisi.';
        if (v.length < 8) return 'Password minimal 8 karakter.';
        if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Password harus berisi huruf dan angka.';
        return '';
      }
    },
    {
      id: 'member-password-confirm',
      cek: function (v) {
        if (v === '') return 'Konfirmasi password wajib diisi.';
        if (v !== document.getElementById('member-password').value) return 'Konfirmasi password tidak sama.';
        return '';
      }
    }
  ];

  function tandai(idField, idError, pesan) {
    var error = document.getElementById(idError);
    error.textContent = pesan;
    error.hidden = pesan === '';
    var field = idField ? document.getElementById(idField) : null;
    if (!field) return;
    if (pesan) {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', idError);
    } else {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    }
  }

  function minatTerpilih() {
    return Array.prototype.map.call(form.querySelectorAll('input[name="minat"]:checked'), function (c) {
      return c.value;
    });
  }

  function tandaiMinat(pesan) {
    tandai(null, 'interest-error', pesan);
    document.getElementById('interest-options').classList.toggle('is-invalid', pesan !== '');
  }

  function validasi() {
    var pertamaSalah = null;

    aturan.forEach(function (a) {
      var field = document.getElementById(a.id);
      var pesan = a.cek(field.value);
      tandai(a.id, a.id + '-error', pesan);
      if (pesan && !pertamaSalah) pertamaSalah = field;
    });

    var pesanMinat = minatTerpilih().length === 0 ? 'Pilih minimal satu minat produk.' : '';
    tandaiMinat(pesanMinat);
    if (pesanMinat && !pertamaSalah) pertamaSalah = document.getElementById('interest-pakaian');

    var setuju = document.getElementById('member-terms');
    var pesanSetuju = setuju.checked ? '' : 'Kamu harus menyetujui syarat dan ketentuan.';
    tandai('member-terms', 'member-terms-error', pesanSetuju);
    if (pesanSetuju && !pertamaSalah) pertamaSalah = setuju;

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

    document.getElementById('member-number').textContent =
      'MBR-' + String(Math.floor(10000 + Math.random() * 90000));
    document.getElementById('member-result-name').textContent = document.getElementById('member-name').value.trim();
    document.getElementById('member-result-email').textContent = document.getElementById('member-email').value.trim();
    document.getElementById('member-result-age').textContent =
      Number(document.getElementById('member-age').value.trim()) + ' tahun';

    form.hidden = true;
    panelSukses.hidden = false;
    document.getElementById('register-success-title').focus();
  });

  document.getElementById('register-again').addEventListener('click', function () {
    form.reset();
    aturan.forEach(function (a) { tandai(a.id, a.id + '-error', ''); });
    tandaiMinat('');
    tandai('member-terms', 'member-terms-error', '');
    kotakError.hidden = true;
    panelSukses.hidden = true;
    form.hidden = false;
    document.getElementById('member-name').focus();
  });

  // Error sebuah field hilang begitu field itu diubah; dicek ulang saat tombol diklik.
  aturan.forEach(function (a) {
    var field = document.getElementById(a.id);
    var hapusError = function () { tandai(a.id, a.id + '-error', ''); };
    field.addEventListener('input', hapusError);
    field.addEventListener('change', hapusError);
  });
  Array.prototype.forEach.call(form.querySelectorAll('input[name="minat"]'), function (c) {
    c.addEventListener('change', function () { tandaiMinat(''); });
  });
  document.getElementById('member-terms').addEventListener('change', function () {
    tandai('member-terms', 'member-terms-error', '');
  });
})();
