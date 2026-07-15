const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleware');
const { searchScholarships, addFavorite, getFavorites } = require('../controllers/studentController');

router.post('/search', searchScholarships);
router.post('/favorites', verifyToken, addFavorite);
router.get('/favorites', verifyToken, getFavorites);

module.exports = router;