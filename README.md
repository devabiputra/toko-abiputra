# Toko Abiputra

Toko online **rekaan** untuk latihan manual testing dan QA automation (Selenium). Dibuat untuk channel YouTube dan kursus **Ruang QA**.

Ini bukan toko sungguhan. Tidak ada pembayaran, server, atau data asli. Semua nama produk dan akun fiktif.

## Cara membuka

**Versi online:** https://devabiputra.github.io/toko-abiputra/

Atau unduh repo ini, lalu buka `index.html` di browser (Chrome, Firefox, atau Edge versi terbaru). Tidak perlu instal apa pun.

Bisa juga lewat server lokal sederhana, misalnya ekstensi *Live Server* di VS Code.

## Akun latihan

Password semua akun: `abiputra123`

| Username | Keterangan |
| --- | --- |
| `pembeli` | Akun normal |
| `pembeli_terkunci` | Akun terkunci, login ditolak |
| `pembeli_lambat` | Login berhasil, tapi butuh beberapa detik (latihan *explicit wait*) |
| `pembeli_bug` | Ada beberapa bug tersembunyi. Coba temukan sendiri! |

Centang **Ingatkan saya** agar tetap login walau browser ditutup, dan username terisi otomatis di login berikutnya. Tanpa centang, sesi hanya berlaku di tab itu dan hilang saat tab atau browser ditutup.

## Halaman

| Halaman | File |
| --- | --- |
| Login | `index.html` |
| Katalog produk | `katalog.html` |
| Detail produk | `produk.html?id=1` sampai `produk.html?id=8` |
| Keranjang | `keranjang.html` |
| Checkout | `checkout.html` |
| Pesanan berhasil | `pesanan-berhasil.html` |
| Daftar member | `daftar-member.html` |
| Halaman latihan | `latihan.html` |

## Halaman latihan

`latihan.html` berisi elemen untuk latihan Selenium. Perlu login dulu.

| Bagian | Isi |
| --- | --- |
| 1. Dialog | Tombol `alert-button`, `confirm-button`, `prompt-button`. Hasilnya tampil di `dialog-result`. |
| 2. Dropdown | `shipping-select` (satu pilihan, ada opsi nonaktif) dan `color-select` (banyak pilihan). |
| 3. Checkbox dan radio | Checkbox `notif-*` dan radio `size-*`. Ada yang tercentang dari awal dan ada yang nonaktif. |
| 4. Elemen terlambat | `delayed-message` muncul 5 detik setelah `load-data-button` diklik. `delayed-button` aktif 3 detik setelah `enable-button-trigger` diklik. |
| 5. Iframe | `practice-iframe` berisi form kupon (`coupon-input`, `coupon-button`, `coupon-result`). |
| 6. Tab baru | `new-tab-link` membuka tab baru, `new-window-button` membuka jendela baru. Keduanya ke `latihan-tab-baru.html`. |
| 7. Tabel data | `product-table` dengan pencarian `table-filter`. Baris dan selnya tidak punya id. |
| 8. Elemen tanpa id | Tombol stiker dengan class `btn-sticker` dan atribut `data-warna`. Hasilnya di `sticker-result`. |

## Aturan daftar member

- Nama lengkap 3–50 karakter, email dengan format yang wajar, nomor HP sama seperti di checkout.
- Umur berupa bilangan bulat **17 sampai 60** tahun.
- Pilih minimal satu minat produk.
- Password minimal 8 karakter dan berisi huruf serta angka. Konfirmasi harus sama.
- Syarat dan ketentuan wajib dicentang.

## Aturan keranjang

- Jumlah per produk **1 sampai 10**. Isian di luar rentang itu (termasuk bukan angka) ditolak dengan pesan *"Jumlah 1 sampai 10"*, lalu jumlah kembali ke nilai sebelumnya.
- Produk dengan stok habis bertanda **Stok habis** di katalog, detail produk, dan keranjang. Selama produk itu ada di keranjang, tombol **Checkout** nonaktif.

## Aturan checkout

- Ongkos kirim tergantung kota tujuan (Jakarta Rp10.000 sampai Makassar Rp30.000).
- Kode diskon latihan `HEMAT10`: potongan 10% dari subtotal, **maksimal Rp50.000**, berlaku untuk subtotal minimal Rp100.000. Hanya satu kode per transaksi. Ongkir tidak ikut didiskon.
- Semua field pengiriman wajib diisi. Nomor HP diawali `08` dan berisi 10–13 angka, kode pos 5 angka.

## Tips untuk automation

- Elemen penting punya `id` yang stabil, dan `data-testid` selalu bernilai sama dengan `id`-nya.
- Elemen per produk memakai nomor produk, jadi tidak berubah walau urutan katalog diganti. Contoh: `product-card-3`, `product-price-3`, `add-to-cart-3`, `cart-item-3`, `qty-input-3`.
- Tombol tambah di katalog berubah menjadi `remove-from-cart-<nomor>` setelah produk masuk keranjang.
- Pesan error dan sukses tampil di elemen dengan id tetap, misalnya `login-error`, `app-message`, `cart-message`.
- Beberapa elemen sengaja **tidak** punya id (misalnya tabel akun di halaman login dan deskripsi singkat produk) untuk latihan CSS selector dan XPath.
- Data login dan keranjang disimpan di `localStorage`. Tombol **Reset** di header mengosongkan keranjang, tombol **Keluar** untuk logout.
