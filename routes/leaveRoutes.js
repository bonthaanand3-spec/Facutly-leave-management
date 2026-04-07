const express = require('express');
const {
  applyLeave,
  getMyLeaves,
  getLeaveById,
  getAllLeaves,
  reviewLeave,
} = require('../controllers/leaveController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeHOD } = require('../middleware/roleMiddleware');

const router = express.Router();

/**
 * Leave Management Routes
 */

// Faculty Routes
// @route   POST /api/leaves
// @desc    Apply for leave
// @access  Private
router.post('/', protect, applyLeave);

// @route   GET /api/leaves
// @desc    Get all leaves for logged-in faculty
// @access  Private
router.get('/', protect, getMyLeaves);

// @route   GET /api/leaves/:id
// @desc    Get single leave details
// @access  Private
router.get('/:id', protect, getLeaveById);

// HOD Routes
// @route   GET /api/leaves/admin/all
// @desc    Get all leave requests (HOD only)
// @access  Private/HOD
router.get('/admin/all', protect, authorizeHOD, getAllLeaves);

// @route   PATCH /api/leaves/:id/review
// @desc    Approve or reject leave (HOD only)
// @access  Private/HOD
router.patch('/:id/review', protect, authorizeHOD, reviewLeave);

module.exports = router;
