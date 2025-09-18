const express = require('express');
const router = express.Router();
const { uploadFile, uploadMultipleFiles } = require('../controllers/fileController');
const { upload } = require('../services/fileService');
const { protect } = require('../middlewares/authMiddleware');
const { uploadInput } = require('../services/fileService');

router.post('/upload', protect, uploadInput.single('file'), uploadFile);
router.post('/upload-multiple', protect, uploadInput.array('files', 5), uploadMultipleFiles);

module.exports = router;