const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/authMiddleware');
const { getPendingOrgs, approveOrg, adminDeleteScholarship } = require('../controllers/adminController');

router.get('/pending-orgs', verifyToken, getPendingOrgs);
router.put('/approve-org/:id', verifyToken, approveOrg);
router.delete('/scholarship/:id', verifyToken, adminDeleteScholarship);

module.exports = router;