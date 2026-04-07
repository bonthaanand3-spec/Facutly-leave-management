import axios from '../utils/axiosConfig';

/**
 * Apply for leave
 */
export const applyLeave = async (leaveData) => {
  try {
    const response = await axios.post('/leaves', leaveData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to apply leave' };
  }
};

/**
 * Get all leaves for logged-in faculty
 */
export const getMyLeaves = async (params = {}) => {
  try {
    const response = await axios.get('/leaves', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to fetch leaves' };
  }
};

/**
 * Get single leave by ID
 */
export const getLeaveById = async (leaveId) => {
  try {
    const response = await axios.get(`/leaves/${leaveId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to fetch leave details' };
  }
};

/**
 * Get all leave requests (HOD only)
 */
export const getAllLeaves = async (params = {}) => {
  try {
    const response = await axios.get('/leaves/admin/all', { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to fetch leave requests' };
  }
};

/**
 * Review leave (HOD only)
 */
export const reviewLeave = async (leaveId, reviewData) => {
  try {
    const response = await axios.patch(`/leaves/${leaveId}/review`, reviewData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Failed to review leave' };
  }
};
