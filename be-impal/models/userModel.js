// models/userModel.js
const connection = require('../config/db'); // Mengimpor koneksi dari database.js

// Fungsi untuk mencari pengguna berdasarkan email
const findUserByEmail = (email, callback) => {
    const query = 'SELECT * FROM users WHERE email = ?';  // Query SQL
    connection.query(query, [email], (err, results) => {
        if (err) {
            callback(err, null);  // Mengembalikan error jika terjadi
        } else {
            callback(null, results[0]);  // Mengembalikan hasil query
        }
    });
};

module.exports = { findUserByEmail };  // Mengekspor fungsi agar bisa digunakan di controller
