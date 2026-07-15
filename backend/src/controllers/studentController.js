const db = require('../config/db');

exports.searchScholarships = async (req, res) => {
  const {
    state, degree, course, min_cgpa, annual_family_income, category, gender, minority, disability
  } = req.body;

  try {
    // 1. Fetch all scholarships that haven't expired yet
    const today = new Date().toISOString().split('T')[0];
    const result = await db.query(
      'SELECT * FROM scholarships WHERE deadline >= $1 ORDER BY deadline ASC', 
      [today]
    );
    
    const allScholarships = result.rows;
    const matchedScholarships = [];

    // 2. Loop through and run the matching algorithm
    for (let scholarship of allScholarships) {
      let matchPoints = 0;
      let totalCriteria = 0;
      let isEligible = true;

      // Rule A: Income Cap Check (Strict Fail if student makes too much)
      if (scholarship.income_limit && parseFloat(annual_family_income) > parseFloat(scholarship.income_limit)) {
        isEligible = false;
      }

      // Rule B: CGPA Check (Strict Fail if student's GPA is lower than required)
      if (scholarship.min_cgpa && parseFloat(min_cgpa) < parseFloat(scholarship.min_cgpa)) {
        isEligible = false;
      }

      if (!isEligible) continue; // Skip to next scholarship if hard constraints fail

      // Calculate Match percentage based on flexible matching factors
      // 1. State Check
      totalCriteria++;
      if (scholarship.eligible_state.toLowerCase() === 'all india' || scholarship.eligible_state.toLowerCase() === state.toLowerCase()) {
        matchPoints++;
      }

      // 2. Degree/Course Check
      totalCriteria++;
      if (!scholarship.degree || scholarship.degree.toLowerCase() === degree.toLowerCase()) {
        matchPoints++;
      }

      // 3. Category Check
      totalCriteria++;
      if (scholarship.category.toLowerCase() === 'all' || scholarship.category.toLowerCase() === category.toLowerCase()) {
        matchPoints++;
      }

      // 4. Gender Check
      totalCriteria++;
      if (scholarship.gender.toLowerCase() === 'all' || scholarship.gender.toLowerCase() === gender.toLowerCase()) {
        matchPoints++;
      }

      const matchPercentage = Math.round((matchPoints / totalCriteria) * 100);
      
      matchedScholarships.push({
        ...scholarship,
        match_percentage: matchPercentage
      });
    }

    // Sort by highest match percentage first
    matchedScholarships.sort((a, b) => b.match_percentage - a.match_percentage);
    res.json(matchedScholarships);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Favorites management
exports.addFavorite = async (req, res) => {
  const studentId = req.user.id;
  const { scholarship_id } = req.body;
  try {
    await db.query(
      'INSERT INTO favorites (student_id, scholarship_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
      [studentId, scholarship_id]
    );
    res.status(201).json({ message: 'Added to favorites.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFavorites = async (req, res) => {
  const studentId = req.user.id;
  try {
    const result = await db.query(
      `SELECT f.favorite_id, s.* FROM favorites f 
       JOIN scholarships s ON f.scholarship_id = s.scholarship_id 
       WHERE f.student_id = $1`, 
      [studentId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};