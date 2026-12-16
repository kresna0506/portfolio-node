const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  next();
});

// Halaman web, foto profil, dan CV (folder public)
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// API data proyek
app.get('/api/projects', (req, res) => {
  fs.readFile(path.join(__dirname, 'data', 'projects.json'), 'utf8', (err, raw) => {
    if (err) return res.status(500).json({ error: 'Data proyek tidak dapat dibaca.' });
    let projects = JSON.parse(raw);
    const { category } = req.query;
    if (category) projects = projects.filter(p => p.c === category);
    res.json(projects);
  });
});

// Cek status server
app.get('/healthz', (req, res) => res.json({ status: 'ok' }));

// Rute lain kembali ke halaman utama
app.use((req, res) => res.status(404).sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Portofolio berjalan di http://localhost:${PORT}`));
