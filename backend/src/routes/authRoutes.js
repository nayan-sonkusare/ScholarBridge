const express = require('express');
const router = express.Router();
const { 
  registerStudent, loginStudent, 
  registerOrg, loginOrg, 
  loginAdmin 
} = require('../controllers/authController');

// Student Auth Links
router.post('/student/register', registerStudent);
router.post('/student/login', loginStudent);

// Organization Auth Links
router.post('/org/register', registerOrg);
router.post('/org/login', loginOrg);

// Admin Auth Link
router.post('/admin/login', loginAdmin);

module.exports = router;