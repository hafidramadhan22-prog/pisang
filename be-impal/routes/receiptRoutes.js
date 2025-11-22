const express = require('express');
const router = express.Router();
const receiptController = require('../controllers/receiptController'); // Pastikan impor dengan benar

// Rute GET untuk mengambil semua receipts
router.get('/receipts', receiptController.getAllReceipts); // Pastikan fungsi getAllReceipts ada di controller

module.exports = router;
