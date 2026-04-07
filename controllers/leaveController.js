const LeaveRequest = require('../models/LeaveRequest');
const User = require('../models/User');
const { sendEmail } = require('../config/email');
const {
  leaveApplicationEmail,
  leaveApprovalEmail,
  leaveRejectionEmail,
} = require('../utils/emailTemplates');

/**
 * @desc    Apply for leave (Faculty)
 * @route   POST /api/leaves
 * @access  Private
 */
const applyLeave = async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;
    const userId = req.user._id;

    // Validate required fields
    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required fields',
      });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
      return res.status(400).json({
        success: false,
        error: 'Start date cannot be in the past',
      });
    }

    if (end < start) {
      return res.status(400).json({
        success: false,
        error: 'End date must be after start date',
      });
    }

    // Calculate total days
    const timeDiff = end.getTime() - start.getTime();
    const totalDays = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;

    // Check leave balance
    const user = await User.findById(userId);
    if (user.leaveBalance[leaveType] < totalDays) {
      return res.status(400).json({
        success: false,
        error: `Insufficient ${leaveType} leave balance. Available: ${user.leaveBalance[leaveType]} days`,
      });
    }

    // Create leave request
    const leaveRequest = await LeaveRequest.create({
      userId,
      leaveType,
      startDate: start,
      endDate: end,
      totalDays,
      reason,
      status: 'pending',
    });

    // Send confirmation email
    try {
      const emailContent = leaveApplicationEmail(user.name, {
        leaveType,
        startDate: start,
        endDate: end,
        totalDays,
        reason,
      });

      await sendEmail({
        to: user.email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
      // Continue even if email fails
    }

    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: {
        leaveId: leaveRequest._id,
        leaveType: leaveRequest.leaveType,
        startDate: leaveRequest.startDate,
        endDate: leaveRequest.endDate,
        totalDays: leaveRequest.totalDays,
        status: leaveRequest.status,
        appliedDate: leaveRequest.appliedDate,
      },
    });
  } catch (error) {
    console.error('Apply leave error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error',
    });
  }
};

/**
 * @desc    Get all leaves for logged-in faculty
 * @route   GET /api/leaves
 * @access  Private
 */
const getMyLeaves = async (req, res) => {
  try {
    const userId = req.user._id;
    const { status, page = 1, limit = 10 } = req.query;

    // Build query
    const query = { userId };
    if (status) {
      query.status = status;
    }

    // Pagination
    const skip = (page - 1) * limit;

    const leaves = await LeaveRequest.find(query)
      .sort({ appliedDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('reviewedBy', 'name');

    const totalRecords = await LeaveRequest.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        leaves,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(totalRecords / limit),
          totalRecords,
        },
      },
    });
  } catch (error) {
    console.error('Get my leaves error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

/**
 * @desc    Get single leave details
 * @route   GET /api/leaves/:id
 * @access  Private
 */
const getLeaveById = async (req, res) => {
  try {
    const leave = await LeaveRequest.findById(req.params.id)
      .populate('userId', 'name email employeeId department')
      .populate('reviewedBy', 'name department');

    if (!leave) {
      return res.status(404).json({
        success: false,
        error: 'Leave request not found',
      });
    }

    // Check if user is authorized (faculty can only see their own leaves, HOD can see all)
    if (
      req.user.role !== 'hod' &&
      leave.userId._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this leave request',
      });
    }

    res.status(200).json({
      success: true,
      data: leave,
    });
  } catch (error) {
    console.error('Get leave by ID error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

/**
 * @desc    Get all leave requests (HOD only)
 * @route   GET /api/leaves/admin/all
 * @access  Private/HOD
 */
const getAllLeaves = async (req, res) => {
  try {
    const { department, status, page = 1, limit = 10 } = req.query;

    // Build query
    const query = {};
    if (status) {
      query.status = status;
    }

    // Pagination
    const skip = (page - 1) * limit;

    let leaves = await LeaveRequest.find(query)
      .populate('userId', 'name email employeeId department')
      .populate('reviewedBy', 'name')
      .sort({ appliedDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Filter by department if specified
    if (department) {
      leaves = leaves.filter(
        (leave) => leave.userId.department === department
      );
    }

    const totalRecords = await LeaveRequest.countDocuments(query);

    // Calculate summary statistics
    const pendingCount = await LeaveRequest.countDocuments({
      status: 'pending',
    });
    const approvedThisMonth = await LeaveRequest.countDocuments({
      status: 'approved',
      reviewedDate: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });
    const rejectedThisMonth = await LeaveRequest.countDocuments({
      status: 'rejected',
      reviewedDate: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });

    res.status(200).json({
      success: true,
      data: {
        leaves,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(totalRecords / limit),
          totalRecords,
        },
        summary: {
          pendingCount,
          approvedThisMonth,
          rejectedThisMonth,
        },
      },
    });
  } catch (error) {
    console.error('Get all leaves error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

/**
 * @desc    Approve or reject leave (HOD only)
 * @route   PATCH /api/leaves/:id/review
 * @access  Private/HOD
 */
const reviewLeave = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const leaveId = req.params.id;
    const hodId = req.user._id;

    // Validate status
    if (!status || !['approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Status must be either "approved" or "rejected"',
      });
    }

    // Find leave request
    const leave = await LeaveRequest.findById(leaveId).populate(
      'userId',
      'name email leaveBalance'
    );

    if (!leave) {
      return res.status(404).json({
        success: false,
        error: 'Leave request not found',
      });
    }

    // Check if already reviewed
    if (leave.status !== 'pending') {
      return res.status(400).json({
        success: false,
        error: 'Leave request has already been reviewed',
      });
    }

    // Update leave status
    leave.status = status;
    leave.reviewedBy = hodId;
    leave.reviewedDate = new Date();
    leave.hodRemarks = remarks || '';

    await leave.save();

    // Update leave balance if approved
    if (status === 'approved') {
      const user = await User.findById(leave.userId._id);
      user.leaveBalance[leave.leaveType] -= leave.totalDays;
      await user.save();
    }

    // Send email notification
    try {
      const emailContent =
        status === 'approved'
          ? leaveApprovalEmail(leave.userId.name, {
              leaveType: leave.leaveType,
              startDate: leave.startDate,
              endDate: leave.endDate,
              totalDays: leave.totalDays,
              hodRemarks: remarks,
            })
          : leaveRejectionEmail(leave.userId.name, {
              leaveType: leave.leaveType,
              startDate: leave.startDate,
              endDate: leave.endDate,
              totalDays: leave.totalDays,
              hodRemarks: remarks,
            });

      await sendEmail({
        to: leave.userId.email,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
      // Continue even if email fails
    }

    res.status(200).json({
      success: true,
      message: `Leave request ${status} successfully`,
      data: {
        leaveId: leave._id,
        status: leave.status,
        reviewedDate: leave.reviewedDate,
        hodRemarks: leave.hodRemarks,
      },
    });
  } catch (error) {
    console.error('Review leave error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error',
    });
  }
};

module.exports = {
  applyLeave,
  getMyLeaves,
  getLeaveById,
  getAllLeaves,
  reviewLeave,
};
