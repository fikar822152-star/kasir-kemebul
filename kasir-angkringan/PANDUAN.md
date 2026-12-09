# Panduan Kasir Angkringan

Semua gratis dan bisa dikerjakan dari HP Android (lebih nyaman dari laptop/komputer kalau ada).

Isi folder: `index.html` (aplikasi), `firebase-config.js` (pengaturan sinkron), `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`. Jangan ada yang dihapus.

## A. Pasang aplikasi (hosting gratis dengan GitHub Pages)

1. Daftar di github.com (gratis), lalu buat repository baru bernama `kasir` (pilih **Public**).
2. Di repository: **Add file > Upload files**, unggah semua file dari folder ini, lalu **Commit changes**.
3. Buka **Settings > Pages**. Di "Branch" pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamat aplikasimu: `https://NAMA-GITHUB-KAMU.github.io/kasir/`
5. Buka alamat itu di Chrome HP, lalu menu **⋮ > Instal aplikasi** (atau **Tambahkan ke layar utama**).

Sampai tahap ini aplikasi sudah jalan dalam **mode lokal** (data hanya di HP itu). Untuk sinkron antar HP, lanjut ke B.

## B. Aktifkan sinkron antar HP (Firebase gratis)

1. Buka console.firebase.google.com, login dengan akun Google, klik **Create a project** (Google Analytics boleh dimatikan).
2. **Authentication > Get started > Sign-in method > Email/Password > Enable**.
3. Tab **Users > Add user**: isi satu email dan kata sandi untuk toko (email boleh karangan, mis. `kasir@angkringanku.com`). Akun inilah yang dipakai login di semua HP.
4. **Firestore Database > Create database**. Pilih lokasi `asia-southeast2 (Jakarta)`, mode **Production**.
5. Di Firestore, buka tab **Rules**, hapus isinya, tempel kode ini lalu **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

6. Klik ikon roda gigi **Project settings > General**, gulir ke "Your apps", klik ikon web `</>`, beri nama, lalu **Register app**. Salin isi `firebaseConfig`.
7. Buka file `firebase-config.js`, ganti `null` dengan config itu, mengikuti contoh di dalam file. Unggah ulang file tersebut ke GitHub (Add file > Upload files, nama sama, otomatis menimpa).
8. Tutup lalu buka lagi aplikasi di HP. Akan muncul layar login. Masuk dengan email dan kata sandi dari langkah 3. Lakukan hal yang sama di HP kedua.

Jika login gagal dengan pesan `unauthorized-domain`: di Firebase buka **Authentication > Settings > Authorized domains**, tambahkan `NAMA-GITHUB-KAMU.github.io`.

## C. Cara pakai singkat

- **Kasir**: ketik nama menu lalu Enter untuk menambah (contoh `2 sate usus` = 2 porsi). Atau ketuk kartu menu. Harga per item bisa diketik ulang di keranjang. Menu yang tidak ada bisa ditambah sebagai item manual. Pilih Tunai atau QRIS, kembalian dihitung otomatis.
- **Kas**: catat kas masuk (modal awal, dll.) dan kas keluar (belanja bahan, arang/gas, dll.).
- **Laporan**: pilih periode, lalu **Cetak / Simpan PDF** atau **Unduh CSV** (bisa dibuka di Excel/Google Sheets).
- **Menu**: tambah, ubah, hapus menu. Menu awal hanya contoh, silakan ubah harganya sesuai punyamu.
- Salah input? Transaksi dan catatan kas bisa dihapus lewat tombol ✕.

## D. Catatan penting

- Bisa dipakai saat internet mati. Data tersimpan di HP dan otomatis tersinkron begitu online lagi. Status ada di pojok kanan atas.
- **Pertama kali** membuka aplikasi dengan mode sinkron, HP harus online.
- Jangan bagikan email dan kata sandi toko. Siapa pun yang punya bisa melihat dan mengubah data.
- Unduh CSV secara berkala (mis. tiap minggu) sebagai cadangan.
- Kuota gratis Firebase jauh di atas kebutuhan satu angkringan.
- Kalau setelah memperbarui file tampilan masih lama, tutup aplikasi sepenuhnya lalu buka lagi.
