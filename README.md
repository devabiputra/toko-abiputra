# Toko Abiputra

Toko online **rekaan** untuk latihan manual testing dan QA automation (Selenium). Dibuat untuk channel YouTube dan kursus **Ruang QA**.

Ini bukan toko sungguhan. Tidak ada pembayaran, server, atau data asli. Semua nama produk dan akun fiktif.

## Cara membuka

Cukup buka `index.html` di browser (Chrome, Firefox, atau Edge versi terbaru). Tidak perlu instal apa pun.

Bisa juga lewat server lokal sederhana, misalnya ekstensi *Live Server* di VS Code.

## Akun latihan

Password semua akun: `abiputra123`

| Username | Keterangan |
| --- | --- |
| `pembeli` | Akun normal |
| `pembeli_terkunci` | Akun terkunci, login ditolak |
| `pembeli_lambat` | Login berhasil, tapi butuh beberapa detik (latihan *explicit wait*) |
| `pembeli_bug` | Ada beberapa bug tersembunyi. Coba temukan sendiri! |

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

Halaman latihan (alert, iframe, dll.) menyusul.

## Aturan daftar member

- Nama lengkap 3–50 karakter, email dengan format yang wajar, nomor HP sama seperti di checkout.
- Umur berupa bilangan bulat **17 sampai 60** tahun.
- Pilih minimal satu minat produk.
- Password minimal 8 karakter dan berisi huruf serta angka. Konfirmasi harus sama.
- Syarat dan ketentuan wajib dicentang.

## Aturan checkout

- Ongkos kirim tergantung kota tujuan (Jakarta Rp10.000 sampai Makassar Rp30.000).
- Kode diskon latihan `HEMAT10`: potongan 10% dari subtotal, berlaku untuk subtotal minimal Rp100.000. Ongkir tidak ikut didiskon.
- Semua field pengiriman wajib diisi. Nomor HP diawali `08` dan berisi 10–13 angka, kode pos 5 angka.

## Tips untuk automation

- Elemen penting punya `id` yang stabil, dan `data-testid` selalu bernilai sama dengan `id`-nya.
- Elemen per produk memakai nomor produk, jadi tidak berubah walau urutan katalog diganti. Contoh: `product-card-3`, `product-price-3`, `add-to-cart-3`, `cart-item-3`, `qty-input-3`.
- Tombol tambah di katalog berubah menjadi `remove-from-cart-<nomor>` setelah produk masuk keranjang.
- Pesan error dan sukses tampil di elemen dengan id tetap, misalnya `login-error`, `app-message`, `cart-message`.
- Beberapa elemen sengaja **tidak** punya id (misalnya tabel akun di halaman login dan deskripsi singkat produk) untuk latihan CSS selector dan XPath.
- Data login dan keranjang disimpan di `localStorage`. Tombol **Reset** di header mengosongkan keranjang, tombol **Keluar** untuk logout.
