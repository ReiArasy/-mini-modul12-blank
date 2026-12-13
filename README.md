# Mini Modul 12 — starter praktikan

Proyek NestJS ini dibuat dari nol untuk latihan **testing dan optimasi query**. Starter sudah mempunyai `GET /tasks`, `POST /tasks`, serta Prisma dengan PostgreSQL. Test Modul 12, filter, pagination, dan indeks akan ditulis bersama saat kelas.

**Kerjakan sebelum kelas:** baca [Panduan Persiapan Praktikan (PDF)](PANDUAN_PERSIAPAN_PRAKTIKAN.pdf) atau [versi Markdown](PANDUAN_PERSIAPAN_PRAKTIKAN.md) sampai checklist terakhir. Semua dependency Prisma sudah ada di `package.json`; di folder repo ini cukup jalankan `npm ci`.

```powershell
git clone https://github.com/ReiArasy/-mini-modul12-blank.git
cd .\-mini-modul12-blank
npm ci
```

Siapkan database latihan `mini_modul12`, salin `.env.example` menjadi `.env`, lalu jalankan:

```powershell
npx prisma generate --config prisma.config.ts
npx prisma migrate dev --config prisma.config.ts
npm run build
npm run start:dev
```

Coba `curl.exe http://localhost:3000/tasks`. Database baru menghasilkan `[]`. File `.env` berisi kredensial, jadi jangan di-commit atau dikirim ke orang lain.

Test belum ada dalam starter; test akan dibuat saat praktikum.
