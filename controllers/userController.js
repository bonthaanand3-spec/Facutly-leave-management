const User = require('../models/User');

/**
 * @desc    Get all faculty members (HOD only)
 * @route   GET /api/users/faculty
 * @access  Private/HOD
 */
const getAllFaculty = async (req, res) => {
  try {
    const { department } = req.query;

    // Build query
    const query = { role: 'faculty' };
    if (department) {
      query.department = department;
    }

    const faculty = await User.find(query).select('-password');

    res.status(200).json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    console.error('Get all faculty error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

/**
 * @desc    Get faculty by ID (HOD only)
 * @route   GET /api/users/faculty/:id
 * @access  Private/HOD
 */
const getFacultyById = async (req, res) => {
  try {
    const faculty = await User.findById(req.params.id).select('-password');

    if (!faculty) {
      return res.status(404).json({
        success: false,
        error: 'Faculty not found',
      });
    }

    if (faculty.role !== 'faculty') {
      return res.status(400).json({
        success: false,
        error: 'User is not a faculty member',
      });
    }

    res.status(200).json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    console.error('Get faculty by ID error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

module.exports = {
  getAllFaculty,
  getFacultyById,
};
