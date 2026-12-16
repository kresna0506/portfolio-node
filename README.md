# Portofolio Arya Kresna (Node.js)

## Menjalankan di komputer
1. Pasang Node.js versi 18 atau lebih baru.
2. Buka terminal di folder ini, lalu jalankan:
   npm install
   npm start
3. Buka http://localhost:3000

## Struktur
- server.js            Server Express (web + API)
- data/projects.json   Data 8 proyek (diambil oleh /api/projects)
- public/index.html    Tampilan web
- public/              Taruh juga foto-profil.jpeg dan CV-Arya-Kresna.pdf di sini

## Endpoint
- GET /api/projects                         Semua proyek
- GET /api/projects?category=Web%20%26%20IoT  Filter kategori
- GET /healthz                              Cek status server

## Deploy
Server Node.js tidak bisa berjalan di GitHub Pages. Gunakan layanan seperti Render, Railway, atau Fly.io:
build command `npm install`, start command `npm start`.
