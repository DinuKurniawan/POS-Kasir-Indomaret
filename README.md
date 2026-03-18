# POS Kasir Indomaret

Starter project website POS dalam **satu directory** dengan:

- `React + TypeScript + Vite` untuk UI
- `Node.js + Express` untuk logic / API
- `npm` scripts tunggal untuk development dan production

## Struktur

- `src/` berisi frontend React + TypeScript
- `server/` berisi backend Node.js + Express
- `vite.config.ts` mengarahkan request `/api` ke server Node saat development

## Menjalankan project

```bash
npm install
npm run dev
```

Perintah di atas akan menjalankan:

- Frontend Vite di `http://localhost:5173`
- Backend Node.js di `http://localhost:3001`

## Build production

```bash
npm run build
npm start
```

`npm start` akan menjalankan backend dan otomatis menyajikan file frontend hasil build dari folder `dist/`.

## Endpoint awal

- `GET /api/health`
- `GET /api/dashboard`

Endpoint ini masih menggunakan data mock agar project siap dikembangkan ke modul produk, transaksi, stok, pembayaran, dan laporan.
