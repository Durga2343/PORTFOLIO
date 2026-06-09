const express = require('express');
const {
  getPortfolio,
  updatePortfolio,
  uploadImage,
  uploadResume,
  getPublicPortfolio
} = require('../controllers/portfolioController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { uploadPdf } = require('../middleware/upload');

const router = express.Router();

// Public route to view a user's portfolio by username
router.get('/public/:username', getPublicPortfolio);

// Protected routes (require valid JWT token)
router.get('/', protect, getPortfolio);
router.put('/', protect, updatePortfolio);
router.post('/upload', protect, upload.single('image'), uploadImage);
router.post('/upload-resume', protect, uploadPdf.single('resume'), uploadResume);

module.exports = router;
