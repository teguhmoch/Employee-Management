## Tentang Aplikasi

Employee Management adalah aplikasi Angular untuk mencari, menambah, melihat, mengedit, dan menghapus data karyawan. Aplikasi menggunakan 100 data karyawan contoh dan satu akun demo. Login dan perubahan data disimpan di `sessionStorage` pada tab browser. Aplikasi dapat dijalankan tanpa konfigurasi backend, database, atau file `.env`.

## Environment

| Komponen | Versi yang digunakan |
|---|---|
| Node.js | 24.19.0 |
| npm | 11.17.0 |
| Angular, Angular CLI, dan Angular Material | 22.3.0 |
| TypeScript | 6.0.3 |
| Tailwind CSS | 4.3.5 |

## Cara Menjalankan Aplikasi

1. Buka terminal di folder utama proyek yang berisi `package.json` dan `package-lock.json`. Periksa versi Node.js dan npm.

   ```bash
   node --version
   npm --version
   ```

2. Instal dependensi sesuai versi di `package-lock.json`.

   ```bash
   npm ci
   ```

3. Jalankan server pengembangan menggunakan Angular CLI lokal proyek.

   ```bash
   npm start
   ```

4. Buka [halaman login](http://localhost:4200/login) dan masuk menggunakan akun demo.

   | Username | Password |
   |---|---|
   | `admin` | `DemoAdmin123!` |

5. Setelah login berhasil, aplikasi akan membuka halaman **Daftar Karyawan** di `/employee`. Untuk menghentikan server, tekan `Ctrl+C` di terminal.
