const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleware');
const { createScholarship, getMyScholarships, deleteScholarship } = require('../controllers/scholarshipController');

router.post('/', verifyToken, createScholarship);
router.get('/my', verifyToken, getMyScholarships);
router.delete('/:id', verifyToken, deleteScholarship);

module.exports = router;