const db = require('../config/db');

// Get all organizations pending verification
exports.getPendingOrgs = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied.' });

  try {
    const result = await db.query('SELECT organization_id, organization_name, email, is_verified FROM organizations WHERE is_verified = FALSE ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Approve an organization
exports.approveOrg = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied.' });
  const { id } = req.params;

  try {
    await db.query('UPDATE organizations SET is_verified = TRUE WHERE organization_id = $1', [id]);
    res.json({ message: 'Organization verified successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin route to delete any scholarship (fake or expired)
exports.adminDeleteScholarship = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access denied.' });
  const { id } = req.params;

  try {
    await db.query('DELETE FROM scholarships WHERE scholarship_id = $1', [id]);
    res.json({ message: 'Scholarship removed by admin.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};