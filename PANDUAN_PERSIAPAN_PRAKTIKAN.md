# Persiapan Praktikum Modul 12 — NestJS, Prisma, PostgreSQL

**Dikerjakan SEBELUM praktikum** · Perkiraan 25–40 menit jika PostgreSQL sudah terpasang. Besok kita langsung menulis **testing dan optimasi query**. Repo ini adalah proyek baru; tidak memakai database atau folder proyek praktikum sebelumnya.

## 1. Cek kebutuhan

| Kebutuhan | Cara cek / keterangan |
|---|---|
| Node.js | `node --version`. Gunakan 20.19+, 22.12+, atau 24+. Node 24 disarankan untuk setup baru. |
| npm | `npm --version`. Sudah termasuk bersama Node.js. |
| Git | `git --version`. Diperlukan untuk clone repo. |
| VS Code | Buka aplikasi; terminal terintegrasi dipakai untuk semua perintah. |
| PostgreSQL | Server lokal harus berjalan; ingat username, password, dan port (biasanya 5432). |
| pgAdmin **atau** DBeaver | Pilih satu saja untuk membuat dan memeriksa database. |
| Internet | Dibutuhkan saat `git clone`, `npm ci`, dan mungkin unduhan driver DBeaver pertama kali. |

Buka **PowerShell** dan jalankan:

```powershell
node --version
npm --version
git --version
```

**Hasil yang diharapkan:** masing-masing menampilkan nomor versi. Jika `node` menunjukkan 18 atau 20 di bawah 20.19, perbarui Node.js sebelum lanjut. Instalasi Prisma/Nest pada proyek lain tidak menggantikan langkah `npm ci` di repo ini: dependency dipasang per proyek.

**Kalau tool belum ada (Windows):** unduh Node.js dari `https://nodejs.org/en/download` (pilih LTS yang memenuhi versi di atas), Git dari `https://git-scm.com/download/win`, VS Code dari `https://code.visualstudio.com/download`, dan PostgreSQL dari `https://www.postgresql.org/download/windows/`. Saat memasang PostgreSQL, catat password user `postgres` serta port yang dipilih; pgAdmin biasanya dapat dipilih pada installer. DBeaver adalah alternatif di `https://dbeaver.io/download/`. Setelah instalasi, tutup dan buka ulang terminal. Jika PostgreSQL tidak menyala, buka **Services** Windows (`services.msc`), cari layanan PostgreSQL, lalu **Start**.

## 2. Clone dan buka di VS Code

Pilih lokasi kerja, lalu ketik di PowerShell:

```powershell
git clone https://github.com/ReiArasy/-mini-modul12-blank.git
cd .\-mini-modul12-blank
npm ci
code .
```

**Hasil:** muncul folder `-mini-modul12-blank`, `npm ci` selesai tanpa error, VS Code membuka folder tersebut. Di VS Code pilih **File → Open Folder** jika `code .` tidak dikenali. Bila muncul pertanyaan **Trust the authors**, pilih trust untuk repo praktikum ini. Buka terminal terintegrasi melalui **Terminal → New Terminal**; pastikan lokasinya folder yang berisi `package.json`.

Di panel Explorer VS Code, Anda seharusnya melihat `src`, `package.json`, `prisma.config.ts`, dan `.env.example`. Folder `node_modules` muncul setelah `npm ci` dan **tidak** perlu diunggah ke GitHub.

VS Code sudah memiliki dukungan TypeScript. Ekstensi **Prisma** boleh dipasang untuk pewarnaan `schema.prisma`, tetapi tidak wajib agar proyek berjalan.

**Tidak perlu mengetik `npm install @prisma/client ...` lagi.** Semua dependency sudah tercatat di `package.json` starter dan dipasang oleh `npm ci`, termasuk Prisma Client, adapter PostgreSQL, validator, dan test runner. Walau pernah memasangnya di proyek lain, tetap jalankan `npm ci` pada folder ini.

## 3. Buat database latihan (pilih pgAdmin atau DBeaver)

Nama database yang dipakai panduan: **`mini_modul12`**. Gunakan database baru agar tidak mencampur data praktikum lain. PostgreSQL harus sudah terpasang dan berjalan.

### Pilihan A — pgAdmin 4

1. Buka pgAdmin. Di panel kiri perluas **Servers** dan sambungkan ke PostgreSQL lokal. Masukkan password PostgreSQL jika diminta.
2. Jika belum ada server: klik kanan **Servers → Register → Server**. Pada **General**, beri nama misalnya `PostgreSQL lokal`. Pada **Connection**, isi host `localhost`, port `5432`, username (sering `postgres`), dan password Anda; lalu **Save**.
3. Perluas server → klik kanan **Databases → Create → Database**.
4. Pada tab **General**, isi **Database** = `mini_modul12`. Owner dapat dibiarkan pada user yang mempunyai izin membuat database (sering `postgres`). Klik **Save**.
5. Klik kanan **Databases → Refresh**. **Hasil:** `mini_modul12` muncul dalam daftar.

### Pilihan B — DBeaver

1. Buka DBeaver → buat **New Database Connection** → pilih **PostgreSQL**. Isi host `localhost`, port `5432`, **Database** awal `postgres`, username dan password PostgreSQL Anda. Klik **Test Connection**, lalu **Finish**. Jika diminta mengunduh driver, izinkan dan tunggu selesai.
2. Pada koneksi PostgreSQL tersebut buka **SQL Editor → New SQL Editor**. Pastikan **Auto-commit** aktif.
3. Ketik `CREATE DATABASE mini_modul12;`, lalu tekan **Ctrl+Enter**. **Hasil:** perintah berhasil tanpa error.
4. Untuk mengecek, jalankan `SELECT datname FROM pg_database WHERE datname = 'mini_modul12';`. **Hasil:** satu baris bernama `mini_modul12`.

Jika database sudah ada karena Anda mengulang setup, **jangan jalankan `CREATE DATABASE` lagi**. Cukup pastikan database itu memang database latihan untuk proyek ini.

## 4. Isi `.env`, generate Prisma, jalankan migrasi

Di terminal VS Code pada folder repo:

```powershell
Copy-Item .env.example .env
```

Buka `.env` di VS Code. Contoh isinya:

```env
DATABASE_URL="postgresql://postgres:PASSWORD_ANDA@localhost:5432/mini_modul12?schema=public"
```

Ganti `postgres` jika username Anda berbeda, dan `PASSWORD_ANDA` dengan password PostgreSQL. Jangan mengunggah atau mengirim file `.env`. Jika password berisi `@`, `#`, `:`, atau karakter khusus lain, karakter itu perlu di-encode dalam URL; jika bingung, tanyakan asisten sebelum kelas.

Jalankan:

```powershell
npx prisma generate --config prisma.config.ts
npx prisma migrate dev --config prisma.config.ts
npm run build
```

**Hasil:** Prisma menampilkan `Generated Prisma Client`; migrasi `init` diterapkan; `npm run build` selesai tanpa error. Di pgAdmin/DBeaver, database `mini_modul12` sekarang memiliki tabel `Task`. Folder `src/generated/prisma` dibuat otomatis dan tidak perlu diunggah ke GitHub.

## 5. Tes aplikasi sebelum kelas

Di terminal VS Code pertama:

```powershell
npm run start:dev
```

**Hasil:** log Nest menampilkan `Nest application successfully started`. Buka terminal kedua di VS Code, lalu:

```powershell
curl.exe http://localhost:3000/tasks
```

**Hasil:** `[]` jika database masih kosong. Coba simpan satu task:

```powershell
Invoke-RestMethod 'http://localhost:3000/tasks' -Method Post `
  -ContentType 'application/json' -Body '{"title":"Cek setup"}'
curl.exe http://localhost:3000/tasks
```

**Hasil:** POST mengembalikan task dengan `id`, `title`, `done: false`, dan `createdAt`. GET berikutnya memuat task itu. Nilai `id` dan waktu berbeda di tiap laptop. Hentikan server dengan **Ctrl+C**. Satu task “Cek setup” boleh tetap ada; tidak mengganggu testing besok.

**Jangan jalankan `npm test` dulu:** starter memang belum berisi test Modul 12. Kita menulis test itu bersama di kelas.

## 6. Kalau ada error

| Gejala | Yang perlu dicek |
|---|---|
| `git` / `node` / `npm` tidak dikenali | Instal tool terkait, tutup lalu buka lagi terminal VS Code. |
| Versi Node terlalu lama | Gunakan Node 20.19+, 22.12+, atau 24+. |
| `npm ci` gagal | Pastikan terminal ada di folder repo yang berisi `package-lock.json`, cek internet, lalu ulangi. |
| `code .` tidak dikenali | Buka VS Code secara manual → **File → Open Folder** → pilih folder repo. |
| DBeaver gagal **Test Connection** | PostgreSQL berjalan? Host `localhost`, port 5432, username/password benar? |
| `permission denied to create database` | Gunakan user PostgreSQL yang punya izin CREATE DATABASE, atau minta bantuan asisten. |
| `database ... already exists` | Database sudah dibuat. Lanjut ke `.env`; jangan buat ulang. |
| Prisma `P1000` / authentication failed | Username/password pada `.env` tidak sama dengan login PostgreSQL. |
| Prisma `P1001` / cannot reach server | PostgreSQL belum berjalan, host/port salah, atau koneksi diblokir. |
| Prisma `P1003` / database does not exist | Buat `mini_modul12` di langkah 3; cek ejaan nama di `.env`. |
| Prisma `P3014` / gagal membuat shadow database | User PostgreSQL tidak punya izin `CREATEDB`; gunakan user latihan yang punya izin atau minta asisten membantu. |
| `Cannot find module ... generated/prisma` | Jalankan ulang `npx prisma generate --config prisma.config.ts`. |
| Port 3000 dipakai | Hentikan server lama; jika perlu, jalankan `$env:PORT='3001'; npm run start:dev` lalu akses port 3001. |
| `GET /tasks` memberi 500 | Lihat error di terminal server; paling sering koneksi/migrasi database belum benar. |
| `GET /tasks` memberi 404 | Pastikan URL tepat `http://localhost:3000/tasks` dan server yang berjalan berasal dari repo ini. |

Jika masih gagal, kirim **screenshot error terminal** kepada asisten sebelum kelas. Jangan ikut mengirim isi `.env` atau password.

## 7. Checklist sebelum praktikum

- [ ] `node --version`, `npm --version`, dan `git --version` tampil.
- [ ] Repo baru sudah di-clone dan terbuka di VS Code.
- [ ] `npm ci` selesai; tidak perlu install Prisma manual lagi.
- [ ] PostgreSQL berjalan dan database `mini_modul12` ada.
- [ ] `.env` berisi URL database yang benar dan tidak diunggah.
- [ ] Prisma generate, migrasi, dan `npm run build` berhasil.
- [ ] `npm run start:dev` berjalan; GET `/tasks` dan POST task berhasil.

**Kalau semua kotak tercentang, laptop Anda siap untuk langsung menulis test saat praktikum.**
