// config/db.js
const mysql = require('mysql2');

// Membuat koneksi ke database MySQL
const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost', // Jika environment tidak diatur, gunakan localhost
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'your_password',
    database: process.env.DB_NAME || 'your_database_name'
});

// Test koneksi
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to the database: ', err);
        return;
    }
    console.log('Connected to the MySQL database');
});

// Export koneksi untuk digunakan di file lain
module.exports = connection;
