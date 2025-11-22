// controllers/receiptController.js

const getAllReceipts = (req, res) => {
    // Logika untuk mengambil semua receipts dari database
    res.status(200).json({ message: 'Receipts fetched successfully' });
};

// Mengekspor fungsi
module.exports = {
    getAllReceipts
};
