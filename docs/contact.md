# Menyimpan pesan Contact ke Google Sheets

Form mengirim POST ke /api/contact. Server menambahkan satu baris ke Sheet1!A:E. Pesan lama di Supabase tetap di sana.

## 1. Siapkan spreadsheet

1. Masuk ke akun Google Drive tujuan dan buka [spreadsheet baru](https://sheets.new). Beri nama misalnya Pesan Portfolio.
2. Klik dua kali nama tab di bagian bawah dan ubah menjadi `Sheet1` (tanpa spasi). Nama file bebas.
3. Salin baris berikut dan tempel langsung ke A1. Pastikan judul mengisi A1 sampai E1.

```text
Timestamp (WIB)	Name	Email	Subject	Message
```

4. Salin bagian ID dari https://docs.google.com/spreadsheets/d/ID/edit. Abaikan gid. Gunakan file khusus pesan dan biarkan akses umum Restricted.

## 2. Siapkan akses server

1. Di [Google Cloud](https://console.cloud.google.com/projectcreate), buat atau pilih proyek. Pastikan proyek yang sama aktif pada langkah berikutnya.
2. Buka [Google Sheets API](https://console.cloud.google.com/apis/library/sheets.googleapis.com) dan klik Enable jika belum aktif.
3. Buka [IAM & Admin → Service Accounts](https://console.cloud.google.com/iam-admin/serviceaccounts). Klik Create service account, beri nama contact-form, lalu Create and continue. Lewati peran proyek dan akses pengguna opsional, lalu Done.
4. Klik email akun tersebut → Keys → Add key → Create new key → JSON → Create. Simpan unduhan di lokasi pribadi di luar folder proyek. Jangan unggah ke Git atau kirim lewat chat.
5. Di spreadsheet, klik Share. Masukkan alamat dari client_email di JSON, pilih Editor dan simpan. Akun ini bisa mengedit seluruh file. Jangan aktifkan akses publik.

## 3. Hubungkan ke Nuxt

Edit tiga baris yang sudah ada di .env di root proyek. Untuk instalasi baru tanpa .env, salin .env.example menjadi .env dahulu.

```dotenv
GOOGLE_SERVICE_ACCOUNT_EMAIL=salin_client_email
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nISI_KUNCI\n-----END PRIVATE KEY-----\n"
GOOGLE_SPREADSHEET_ID=salin_ID
```

Gunakan nilai private_key lengkap dari JSON, termasuk tanda kutip dan urutan literal `\n`, tanpa koma akhir. Jangan gunakan private_key_id. Simpan hanya di server.

## 4. Uji lokal

Jalankan `npm ci` jika dependensi belum terpasang, lalu `npm run dev`. Mulai ulang setelah mengubah .env. Buka /contact di alamat yang muncul di terminal. Kirim data uji dengan subjek Test. Periksa bahwa satu baris baru muncul dengan subjek di D dan pesan di E. Pesan baru menggunakan waktu Jakarta (WIB, UTC+7) dengan format YYYY-MM-DD HH:mm:ss. Timestamp lama dalam UTC tidak dikonversi.

## 5. Publikasikan di Vercel

Buka proyek → Settings → Environment Variables. Tambahkan tiga nama variabel yang sama untuk Production sebelum build. Masukkan nilai tanpa tanda kutip luar, pertahankan `\n` pada kunci. Tandai kunci sebagai Sensitive bila tersedia. Deploy kode terbaru atau redeploy setelah perubahan. Gunakan Nuxt dengan `npm run build` karena ekspor statis tidak menjalankan /api/contact. Ulangi tes di domain publik.

## Jika gagal

Periksa POST /api/contact di DevTools → Network dan log server.

- 400 — periksa nama, format email, dan isi pesan.
- 429 — tunggu 15 menit. Batas tiga percobaan per IP berlaku per proses server.
- 503 — cek tiga variabel dan mulai ulang atau deploy ulang.
- 502 — cek log server. Jika Google mengembalikan 403, cek akses Editor dan API aktif. Untuk 404 cek ID file, untuk 400 cek nama tab. Jika autentikasi gagal cek pasangan client_email dan private_key dari file JSON yang sama.
