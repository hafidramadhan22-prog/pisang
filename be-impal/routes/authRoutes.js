// Import express dan router
const express = require('express');
const router = express.Router();

// Mengimpor controller (pastikan pathnya benar)
const authController = require('../controllers/authController');  // Sesuaikan dengan path yang benar

// Definisikan rute POST untuk login dan registrasi
router.post('/login', authController.loginUser);  // Fungsi loginUser dari authController
router.post('/signup', authController.registerUser);  // Fungsi registerUser dari authController (jika ada)

// Ekspor router agar bisa digunakan di app.js
module.exports = router;
