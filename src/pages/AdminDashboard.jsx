import React, { useState, useEffect } from 'react';
import { getAllLeaves, reviewLeave } from '../services/leaveService';
import Loader from '../components/common/Loader';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [reviewingId, setReviewingId] = useState(null);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    fetchLeaves();
  }, [filter]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await getAllLeaves(params);
      setLeaves(response.data.leaves);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (leaveId, status) => {
    try {
      await reviewLeave(leaveId, { status, remarks });
      alert(`Leave ${status} successfully!`);
      setReviewingId(null);
      setRemarks('');
      fetchLeaves();
    } catch (error) {
      alert(error.error || `Failed to ${status} leave`);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: '🟡 Pending',
      approved: '🟢 Approved',
      rejected: '🔴 Rejected',
    };
    return badges[status] || status;
  };

  if (loading) return <Loader />;

  return (
    <div className="admin-dashboard-container">
      <div className="admin-header">
        <h2>🎓 HOD Dashboard</h2>
        <p>Review and manage faculty leave requests</p>
      </div>

      <div className="filter-section">
        <button
          className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('pending')}
        >
          Pending ({leaves.filter((l) => l.status === 'pending').length})
        </button>
        <button
          className={filter === 'approved' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('approved')}
        >
          Approved
        </button>
        <button
          className={filter === 'rejected' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('rejected')}
        >
          Rejected
        </button>
        <button
          className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('all')}
        >
          All
        </button>
      </div>

      {leaves.length === 0 ? (
        <div className="no-requests">
          <p>No leave requests found</p>
        </div>
      ) : (
        <div className="requests-list">
          {leaves.map((leave) => (
            <div key={leave._id} className="request-card">
              <div className="request-header">
                <div className="faculty-info">
                  <h3>{leave.userId?.name}</h3>
                  <p>
                    {leave.userId?.employeeId} • {leave.userId?.department}
                  </p>
                </div>
                <span className={`status-badge ${leave.status}`}>
                  {getStatusBadge(leave.status)}
                </span>
              </div>

              <div className="request-details">
                <div className="detail-item">
                  <span className="label">Leave Type:</span>
                  <span className="value capitalize">{leave.leaveType}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Duration:</span>
                  <span className="value">
                    {new Date(leave.startDate).toLocaleDateString()} to{' '}
                    {new Date(leave.endDate).toLocaleDateString()} ({leave.totalDays} days)
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Reason:</span>
                  <span className="value">{leave.reason}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Applied On:</span>
                  <span className="value">
                    {new Date(leave.appliedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {leave.status === 'pending' && (
                <div className="review-section">
                  {reviewingId === leave._id ? (
                    <>
                      <textarea
                        placeholder="Add remarks (optional)"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        rows="3"
                        className="remarks-input"
                      />
                      <div className="review-actions">
                        <button
                          className="btn-approve"
                          onClick={() => handleReview(leave._id, 'approved')}
                        >
                          ✓ Approve
                        </button>
                        <button
                          className="btn-reject"
                          onClick={() => handleReview(leave._id, 'rejected')}
                        >
                          ✗ Reject
                        </button>
                        <button
                          className="btn-cancel"
                          onClick={() => {
                            setReviewingId(null);
                            setRemarks('');
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      className="btn-review"
                      onClick={() => setReviewingId(leave._id)}
                    >
                      Review Request
                    </button>
                  )}
                </div>
              )}

              {leave.hodRemarks && (
                <div className="hod-remarks">
                  <strong>HOD Remarks:</strong> {leave.hodRemarks}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
