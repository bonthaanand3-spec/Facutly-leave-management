import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMyLeaves } from '../services/leaveService';
import { getCurrentUser } from '../services/authService';
import Loader from '../components/common/Loader';
import './FacultyDashboard.css';

const FacultyDashboard = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [leaves, setLeaves] = useState([]);
  const [currentUser, setCurrentUser] = useState(user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchData = async () => {
    try {
      // Fetch fresh user data with updated leave balance
      const userResponse = await getCurrentUser();
      setCurrentUser(userResponse.data);
      
      // Update auth context with fresh data
      const token = localStorage.getItem('token');
      if (token) {
        login(userResponse.data, token);
      }

      // Fetch recent leaves
      const leavesResponse = await getMyLeaves({ limit: 5 });
      setLeaves(leavesResponse.data.leaves);
    } catch (error) {
      console.error('Error fetching data:', error);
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
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {currentUser?.name}! 👋</h1>
          <p>Manage your leave requests and view your balance</p>
        </div>
        <button 
          onClick={fetchData} 
          className="refresh-btn"
          title="Refresh data"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="dashboard-cards">
        <div className="balance-card">
          <h3>📊 Leave Balance</h3>
          <div className="balance-grid">
            <div className="balance-item">
              <span className="balance-label">Casual</span>
              <span className="balance-value">{currentUser?.leaveBalance?.casual || 0}</span>
            </div>
            <div className="balance-item">
              <span className="balance-label">Sick</span>
              <span className="balance-value">{currentUser?.leaveBalance?.sick || 0}</span>
            </div>
            <div className="balance-item">
              <span className="balance-label">Earned</span>
              <span className="balance-value">{currentUser?.leaveBalance?.earned || 0}</span>
            </div>
            <div className="balance-item">
              <span className="balance-label">Maternity</span>
              <span className="balance-value">{currentUser?.leaveBalance?.maternity || 0}</span>
            </div>
          </div>
        </div>

        <div className="quick-actions-card">
          <h3>⚡ Quick Actions</h3>
          <button
            className="action-btn primary"
            onClick={() => navigate('/apply-leave')}
          >
            ➕ Apply for Leave
          </button>
          <button
            className="action-btn secondary"
            onClick={() => navigate('/leave-status')}
          >
            📋 View All Requests
          </button>
        </div>
      </div>

      <div className="recent-leaves">
        <h3>📝 Recent Leave Requests</h3>
        {leaves.length === 0 ? (
          <p className="no-data">No leave requests found</p>
        ) : (
          <div className="leaves-table">
            <table>
              <thead>
                <tr>
                  <th>Leave Type</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Days</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map((leave) => (
                  <tr key={leave._id}>
                    <td className="capitalize">{leave.leaveType}</td>
                    <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                    <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                    <td>{leave.totalDays}</td>
                    <td>
                      <span className={`status-badge ${leave.status}`}>
                        {getStatusBadge(leave.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
