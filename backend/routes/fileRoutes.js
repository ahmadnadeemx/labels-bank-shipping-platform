const express = require('express');
const router = express.Router();
const { uploadFile, uploadMultipleFiles } = require('../controllers/fileController');
const { upload } = require('../services/fileService');
const { protect } = require('../middlewares/authMiddleware');

// Single file upload
router.post('/upload', protect, upload.single('file'), uploadFile);

// Multiple files upload
router.post('/upload-multiple', protect, upload.array('files', 5), uploadMultipleFiles);

module.exports = router;