// authController.js
const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel'); // Pastikan model ini ada dan diimpor dengan benar

// Fungsi login
const loginUser = (req, res) => {
    const { email, password } = req.body;

    userModel.findUserByEmail(email, (err, user) => {
        if (err || !user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Verifikasi password yang di-hash dengan bcrypt
        if (bcrypt.compareSync(password, user.password)) {
            return res.status(200).json({ message: 'Login successful', userID: user.UserID });
        } else {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
    });
};

// Fungsi register (jika ada)
const registerUser = (req, res) => {
    // Logic untuk registrasi pengguna baru
};

module.exports = { loginUser, registerUser };  // Pastikan diekspor dengan benar
