(function () {
  'use strict';

  var Toko = window.Toko;
  var JEDA_LAMBAT_MS = 4000;

  // Sudah login? Langsung ke katalog.
  if (Toko.getSession()) {
    location.replace('katalog.html');
    return;
  }

  var form = document.getElementById('login-form');
  var inputUsername = document.getElementById('login-username');
  var inputPassword = document.getElementById('login-password');
  var inputIngat = document.getElementById('login-remember');
  var tombol = document.getElementById('login-button');
  var loading = document.getElementById('login-loading');
  var kotakError = document.getElementById('login-error');
  var kotakPesan = document.getElementById('login-message');

  function tampilkanError(teks) {
    kotakPesan.hidden = true;
    kotakError.textContent = teks;
    kotakError.hidden = false;
  }

  function tampilkanPesan(teks) {
    kotakError.hidden = true;
    kotakPesan.textContent = teks;
    kotakPesan.hidden = false;
  }

  function sembunyikanSemua() {
    kotakError.hidden = true;
    kotakPesan.hidden = true;
  }

  function setSedangMasuk(aktif) {
    loading.hidden = !aktif;
    tombol.disabled = aktif;
    inputUsername.disabled = aktif;
    inputPassword.disabled = aktif;
    inputIngat.disabled = aktif;
  }

  // Username yang diingat langsung terisi.
  var diingat = Toko.getRememberedUsername();
  if (diingat) {
    inputUsername.value = diingat;
    inputIngat.checked = true;
  }

  var alasan = new URLSearchParams(location.search).get('alasan');
  if (alasan === 'belum-login') {
    tampilkanError('Silakan login dulu untuk membuka halaman itu.');
  } else if (alasan === 'keluar') {
    tampilkanPesan('Kamu sudah keluar. Sampai jumpa lagi!');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sembunyikanSemua();

    var username = inputUsername.value.trim();
    var password = inputPassword.value;

    if (username === '') {
      tampilkanError('Username wajib diisi.');
      inputUsername.focus();
      return;
    }
    if (password === '') {
      tampilkanError('Password wajib diisi.');
      inputPassword.focus();
      return;
    }

    var akun = Toko.findAccount(username);
    if (!akun || akun.password !== password) {
      tampilkanError('Username atau password salah.');
      return;
    }
    if (akun.tipe === 'terkunci') {
      tampilkanError('Maaf, akun ini terkunci. Hubungi admin toko.');
      return;
    }

    if (akun.tipe === 'lambat') {
      setSedangMasuk(true);
      setTimeout(function () {
        Toko.setSession(akun, inputIngat.checked);
        location.href = 'katalog.html';
      }, JEDA_LAMBAT_MS);
      return;
    }

    Toko.setSession(akun, inputIngat.checked);
    location.href = 'katalog.html';
  });
})();
