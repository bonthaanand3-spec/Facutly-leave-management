/**
 * Middleware to authorize HOD role
 * Must be used after protect middleware
 * Checks if authenticated user has 'hod' role
 */
const authorizeHOD = (req, res, next) => {
  // req.user is set by protect middleware
  if (req.user && req.user.role === 'hod') {
    next(); // User is HOD, allow access
  } else {
    return res.status(403).json({
      success: false,
      error: 'Access denied. HOD role required.',
    });
  }
};

module.exports = { authorizeHOD };
