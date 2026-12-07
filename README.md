# StudyFlow Backend (`crud_modul10`)

Backend API untuk **StudyFlow** (Personal Academic Task Management System) yang dibangun menggunakan **NestJS**, **Prisma ORM (v7)**, dan **PostgreSQL**.

## Prasyarat

Pastikan perangkat Anda sudah terpasang:
- [Node.js](https://nodejs.org/) (disarankan versi 20 atau lebih baru)
- `npm` (biasanya sudah termasuk bersama Node.js)
- [PostgreSQL](https://www.postgresql.org/) yang sedang berjalan

## Cara Menjalankan Proyek (Setelah Clone)

### 1. Masuk ke direktori proyek
```bash
cd crud_modul10
```

### 2. Install dependencies
```bash
npm install
```

### 3. Konfigurasi Environment Variables (`.env`)
Salin file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
*(Di Windows PowerShell, Anda bisa menggunakan `Copy-Item .env.example .env`)*

Buka file `.env` dan sesuaikan `DATABASE_URL` dengan konfigurasi PostgreSQL Anda:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME?schema=public"
```
Keterangan:
- `USER`: username PostgreSQL Anda (default biasanya `postgres`)
- `PASSWORD`: password akun PostgreSQL Anda
- `HOST`: alamat host database (default lokal: `localhost`)
- `PORT`: port PostgreSQL (default: `5432`)
- `DATABASE_NAME`: nama database yang sudah dibuat di PostgreSQL (misalnya `webpro`)

> **Penting:** Jangan pernah meng-commit atau membagikan file `.env` Anda karena berisi kredensial sensitif.

### 4. Setup Database dengan Prisma
Pastikan DbAdmin4 kalian sudah diaktifkan ya, lalu kita Generate Prisma Client dan jalankan migrasi database:
```bash
npx prisma generate --config prisma7.config.ts
npx prisma migrate dev --config prisma7.config.ts
```

### 5. Jalankan Aplikasi
```bash
# Mode development (auto-reload)
npm run start:dev
```
Secara default, server NestJS akan berjalan di `http://localhost:3001` (atau sesuai variabel `PORT` jika diatur di `.env`), dengan CORS diaktifkan untuk `http://localhost:5173`.

## Script yang Tersedia

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run start:dev` | Menjalankan server dalam mode development (watch) |
| `npm run build` | Mem-build aplikasi ke folder `dist/` |
| `npm run start:prod` | Menjalankan hasil build production |
| `npm run test` | Menjalankan unit test dengan Vitest |
| `npm run test:e2e` | Menjalankan end-to-end test |
| `npm run lint` | Memeriksa kualitas kode dengan oxlint |
| `npm run format` | Merapikan format kode dengan Prettier |

## Endpoint Utama

- `GET /tasks` — Mengambil semua daftar tugas
- `GET /tasks/:id` — Mengambil detail satu tugas berdasarkan ID
- `POST /tasks` — Membuat tugas baru
- `PATCH /tasks/:id` — Memperbarui tugas
- `DELETE /tasks/:id` — Menghapus tugas
