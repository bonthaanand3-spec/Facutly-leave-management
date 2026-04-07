import React, { useState, useEffect } from 'react';
import { getMyLeaves } from '../services/leaveService';
import Loader from '../components/common/Loader';
import './LeaveStatus.css';

const LeaveStatus = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLeaves();
  }, [filter]);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await getMyLeaves(params);
      setLeaves(response.data.leaves);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    } finally {
      setLoading(false);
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
    <div className="leave-status-container">
      <div className="status-header">
        <h2>📋 My Leave Requests</h2>
        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'pending' ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter('pending')}
          >
            Pending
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
        </div>
      </div>

      {leaves.length === 0 ? (
        <div className="no-leaves">
          <p>No leave requests found</p>
        </div>
      ) : (
        <div className="leaves-grid">
          {leaves.map((leave) => (
            <div key={leave._id} className="leave-card">
              <div className="leave-card-header">
                <span className="leave-type capitalize">{leave.leaveType} Leave</span>
                <span className={`status-badge ${leave.status}`}>
                  {getStatusBadge(leave.status)}
                </span>
              </div>
              <div className="leave-card-body">
                <div className="leave-info">
                  <span className="label">📅 Duration:</span>
                  <span className="value">
                    {new Date(leave.startDate).toLocaleDateString()} -{' '}
                    {new Date(leave.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="leave-info">
                  <span className="label">⏱️ Total Days:</span>
                  <span className="value">{leave.totalDays} day(s)</span>
                </div>
                <div className="leave-info">
                  <span className="label">📝 Reason:</span>
                  <span className="value">{leave.reason}</span>
                </div>
                <div className="leave-info">
                  <span className="label">📤 Applied On:</span>
                  <span className="value">
                    {new Date(leave.appliedDate).toLocaleDateString()}
                  </span>
                </div>
                {leave.hodRemarks && (
                  <div className="leave-info">
                    <span className="label">💬 HOD Remarks:</span>
                    <span className="value remarks">{leave.hodRemarks}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaveStatus;
