// models/receiptModel.js
const connection = require('../config/db');  // Pastikan path ini benar
const bcrypt = require('bcryptjs');  // Jika kamu menggunakan bcrypt untuk password hashing atau validasi

// Fungsi untuk menambahkan transaksi baru
const createReceipt = (amount, description, callback) => {
    const query = 'INSERT INTO receipts (amount, description) VALUES (?, ?)';
    connection.query(query, [amount, description], (err, results) => {
        if (err) {
            callback(err, null);
        } else {
            callback(null, results);
        }
    });
};

module.exports = { createReceipt };
