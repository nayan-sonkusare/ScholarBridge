const db = require('../config/db');

// Create a new Scholarship
exports.createScholarship = async (req, res) => {
  const { role, id } = req.user; // From authMiddleware
  if (role !== 'organization') {
    return res.status(403).json({ message: 'Only organizations can perform this action.' });
  }

  const {
    scholarship_name, description, amount, eligible_state, eligible_course,
    degree, min_cgpa, income_limit, category, gender, minority,
    disability, documents_required, deadline, official_website, apply_link, video_link
  } = req.body;

  try {
    const result = await db.query(
      `INSERT INTO scholarships 
      (organization_id, scholarship_name, description, amount, eligible_state, eligible_course, degree, min_cgpa, income_limit, category, gender, minority, disability, documents_required, deadline, official_website, apply_link, video_link)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) RETURNING *`,
      [id, scholarship_name, description, amount, eligible_state, eligible_course, degree, min_cgpa, income_limit, category, gender, minority, disability, documents_required, deadline, official_website, apply_link, video_link]
    );

    res.status(201).json({ message: 'Scholarship published successfully!', scholarship: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all scholarships posted by the logged-in organization
exports.getMyScholarships = async (req, res) => {
  const { id, role } = req.user;
  if (role !== 'organization') return res.status(403).json({ message: 'Access denied.' });

  try {
    const result = await db.query('SELECT * FROM scholarships WHERE organization_id = $1 ORDER BY created_at DESC', [id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a scholarship
exports.deleteScholarship = async (req, res) => {
  const { id } = req.params;
  const orgId = req.user.id;

  try {
    const check = await db.query('SELECT * FROM scholarships WHERE scholarship_id = $1 AND organization_id = $2', [id, orgId]);
    if (check.rows.length === 0) {
      return res.status(404).json({ message: 'Scholarship not found or unauthorized.' });
    }

    await db.query('DELETE FROM scholarships WHERE scholarship_id = $1', [id]);
    res.json({ message: 'Scholarship deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};