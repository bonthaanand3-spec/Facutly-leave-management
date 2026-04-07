const express = require('express');
const {
  getAllFaculty,
  getFacultyById,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeHOD } = require('../middleware/roleMiddleware');

const router = express.Router();

/**
 * User Management Routes (HOD Only)
 */

// @route   GET /api/users/faculty
// @desc    Get all faculty members
// @access  Private/HOD
router.get('/faculty', protect, authorizeHOD, getAllFaculty);

// @route   GET /api/users/faculty/:id
// @desc    Get faculty by ID
// @access  Private/HOD
router.get('/faculty/:id', protect, authorizeHOD, getFacultyById);

module.exports = router;
