/**
 * Email Templates for Leave Notifications
 * Provides formatted HTML and text versions
 */

/**
 * Leave Application Confirmation Email
 */
const leaveApplicationEmail = (facultyName, leaveDetails) => {
  const { leaveType, startDate, endDate, totalDays, reason } = leaveDetails;

  return {
    subject: `Leave Application Submitted - ${leaveType.toUpperCase()}`,
    text: `Dear ${facultyName},

Your leave application has been successfully submitted.

Leave Details:
- Leave Type: ${leaveType.toUpperCase()}
- Start Date: ${new Date(startDate).toLocaleDateString()}
- End Date: ${new Date(endDate).toLocaleDateString()}
- Total Days: ${totalDays}
- Reason: ${reason}
- Status: Pending

Your request is currently under review by your HOD. You will receive an email notification once it has been reviewed.

Best regards,
Faculty Leave Management System`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">Leave Application Submitted</h2>
        <p>Dear <strong>${facultyName}</strong>,</p>
        <p>Your leave application has been successfully submitted.</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1f2937;">Leave Details</h3>
          <table style="width: 100%;">
            <tr>
              <td style="padding: 8px 0;"><strong>Leave Type:</strong></td>
              <td style="padding: 8px 0;">${leaveType.toUpperCase()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Start Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(startDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>End Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(endDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Total Days:</strong></td>
              <td style="padding: 8px 0;">${totalDays}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Reason:</strong></td>
              <td style="padding: 8px 0;">${reason}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Status:</strong></td>
              <td style="padding: 8px 0; color: #f59e0b; font-weight: bold;">PENDING</td>
            </tr>
          </table>
        </div>
        
        <p>Your request is currently under review by your HOD. You will receive an email notification once it has been reviewed.</p>
        
        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
          Best regards,<br>
          Faculty Leave Management System
        </p>
      </div>
    `,
  };
};

/**
 * Leave Approval Email
 */
const leaveApprovalEmail = (facultyName, leaveDetails) => {
  const { leaveType, startDate, endDate, totalDays, hodRemarks } = leaveDetails;

  return {
    subject: `Leave Request Approved - ${leaveType.toUpperCase()}`,
    text: `Dear ${facultyName},

Good news! Your leave request has been approved.

Leave Details:
- Leave Type: ${leaveType.toUpperCase()}
- Start Date: ${new Date(startDate).toLocaleDateString()}
- End Date: ${new Date(endDate).toLocaleDateString()}
- Total Days: ${totalDays}
- Status: APPROVED
- HOD Remarks: ${hodRemarks || 'No remarks'}

Enjoy your leave!

Best regards,
Faculty Leave Management System`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #10b981;">Leave Request Approved ✓</h2>
        <p>Dear <strong>${facultyName}</strong>,</p>
        <p>Good news! Your leave request has been approved.</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1f2937;">Leave Details</h3>
          <table style="width: 100%;">
            <tr>
              <td style="padding: 8px 0;"><strong>Leave Type:</strong></td>
              <td style="padding: 8px 0;">${leaveType.toUpperCase()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Start Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(startDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>End Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(endDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Total Days:</strong></td>
              <td style="padding: 8px 0;">${totalDays}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Status:</strong></td>
              <td style="padding: 8px 0; color: #10b981; font-weight: bold;">APPROVED</td>
            </tr>
            ${
              hodRemarks
                ? `<tr>
              <td style="padding: 8px 0;"><strong>HOD Remarks:</strong></td>
              <td style="padding: 8px 0;">${hodRemarks}</td>
            </tr>`
                : ''
            }
          </table>
        </div>
        
        <p style="color: #10b981; font-weight: bold;">Enjoy your leave!</p>
        
        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
          Best regards,<br>
          Faculty Leave Management System
        </p>
      </div>
    `,
  };
};

/**
 * Leave Rejection Email
 */
const leaveRejectionEmail = (facultyName, leaveDetails) => {
  const { leaveType, startDate, endDate, totalDays, hodRemarks } = leaveDetails;

  return {
    subject: `Leave Request Rejected - ${leaveType.toUpperCase()}`,
    text: `Dear ${facultyName},

Your leave request has been reviewed and unfortunately cannot be approved at this time.

Leave Details:
- Leave Type: ${leaveType.toUpperCase()}
- Start Date: ${new Date(startDate).toLocaleDateString()}
- End Date: ${new Date(endDate).toLocaleDateString()}
- Total Days: ${totalDays}
- Status: REJECTED
- HOD Remarks: ${hodRemarks || 'No remarks provided'}

If you have any questions, please contact your HOD.

Best regards,
Faculty Leave Management System`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ef4444;">Leave Request Rejected</h2>
        <p>Dear <strong>${facultyName}</strong>,</p>
        <p>Your leave request has been reviewed and unfortunately cannot be approved at this time.</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1f2937;">Leave Details</h3>
          <table style="width: 100%;">
            <tr>
              <td style="padding: 8px 0;"><strong>Leave Type:</strong></td>
              <td style="padding: 8px 0;">${leaveType.toUpperCase()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Start Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(startDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>End Date:</strong></td>
              <td style="padding: 8px 0;">${new Date(endDate).toLocaleDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Total Days:</strong></td>
              <td style="padding: 8px 0;">${totalDays}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0;"><strong>Status:</strong></td>
              <td style="padding: 8px 0; color: #ef4444; font-weight: bold;">REJECTED</td>
            </tr>
            ${
              hodRemarks
                ? `<tr>
              <td style="padding: 8px 0;"><strong>HOD Remarks:</strong></td>
              <td style="padding: 8px 0;">${hodRemarks}</td>
            </tr>`
                : ''
            }
          </table>
        </div>
        
        <p>If you have any questions, please contact your HOD.</p>
        
        <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
          Best regards,<br>
          Faculty Leave Management System
        </p>
      </div>
    `,
  };
};

module.exports = {
  leaveApplicationEmail,
  leaveApprovalEmail,
  leaveRejectionEmail,
};
