// app.js (Backend)
const express = require('express'); // Impor express terlebih dahulu
const cors = require('cors');
const app = express();

// Mengaktifkan CORS hanya untuk frontend di localhost:3000
const corsOptions = {
  origin: 'http://localhost:3000',  // Mengizinkan hanya frontend di localhost:3000
  methods: ['GET', 'POST'],  // Mengizinkan metode GET dan POST
};

app.use(cors(corsOptions));  // Menambahkan middleware CORS dengan pengaturan khusus

// Rute lainnya
app.get('/api/receipts', (req, res) => {
    res.json({ message: 'Receipts fetched successfully' });
});

// Menjalankan server di port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
