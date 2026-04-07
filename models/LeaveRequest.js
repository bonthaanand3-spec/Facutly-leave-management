const mongoose = require('mongoose');

/**
 * LeaveRequest Schema - Represents leave applications submitted by faculty
 * Tracks leave type, dates, status, and approval workflow
 */
const leaveRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    leaveType: {
      type: String,
      enum: ['casual', 'sick', 'earned', 'maternity', 'emergency'],
      required: [true, 'Leave type is required'],
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    totalDays: {
      type: Number,
      required: [true, 'Total days is required'],
    },
    reason: {
      type: String,
      required: [true, 'Reason is required'],
      minlength: [10, 'Reason must be at least 10 characters'],
      maxlength: [500, 'Reason cannot exceed 500 characters'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewedDate: {
      type: Date,
    },
    hodRemarks: {
      type: String,
      maxlength: [300, 'Remarks cannot exceed 300 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for optimized queries
leaveRequestSchema.index({ userId: 1 });
leaveRequestSchema.index({ status: 1 });
leaveRequestSchema.index({ userId: 1, status: 1 }); // Compound index

/**
 * Pre-save validation to ensure end date is after start date
 */
leaveRequestSchema.pre('save', function (next) {
  if (this.endDate < this.startDate) {
    return next(new Error('End date must be after start date'));
  }
  next();
});

module.exports = mongoose.model('LeaveRequest', leaveRequestSchema);
