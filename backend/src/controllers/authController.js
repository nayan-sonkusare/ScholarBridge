const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Student Registration
exports.registerStudent = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const userCheck = await db.query('SELECT * FROM students WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await db.query(
      'INSERT INTO students (username, email, password) VALUES ($1, $2, $3) RETURNING student_id, username, email',
      [username, email, hashedPassword]
    );

    res.status(201).json({ message: 'Student registered successfully', user: newUser.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Student Login
exports.loginStudent = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.query('SELECT * FROM students WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, result.rows[0].password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

    const token = jwt.sign(
      { id: result.rows[0].student_id, role: 'student' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, role: 'student', username: result.rows[0].username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Organization Registration
exports.registerOrg = async (req, res) => {
  const { organization_name, email, password, certificate_url } = req.body;
  try {
    const orgCheck = await db.query('SELECT * FROM organizations WHERE email = $1', [email]);
    if (orgCheck.rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newOrg = await db.query(
      'INSERT INTO organizations (organization_name, email, password, certificate_url) VALUES ($1, $2, $3, $4) RETURNING organization_id, organization_name',
      [organization_name, email, hashedPassword, certificate_url || null]
    );

    res.status(201).json({ message: 'Organization registration pending approval.', org: newOrg.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Organization Login
exports.loginOrg = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.query('SELECT * FROM organizations WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(400).json({ message: 'Invalid credentials.' });

    const isMatch = await bcrypt.compare(password, result.rows[0].password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials.' });

    if (!result.rows[0].is_verified) {
      return res.status(403).json({ message: 'Your organization account is pending Admin approval.' });
    }

    const token = jwt.sign(
      { id: result.rows[0].organization_id, role: 'organization' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, role: 'organization', name: result.rows[0].organization_name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin Login (Hardcoded Credentials for Platform Control)
exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@scholarbridge.com' && password === 'AdminPass123') {
    const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1d' });
    return res.json({ token, role: 'admin' });
  }
  res.status(400).json({ message: 'Invalid admin credentials.' });
};