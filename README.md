# Faculty Leave Management System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) for managing faculty leave applications and approvals in educational institutions.

## 📋 Project Overview

This system digitizes the leave management process, allowing faculty members to apply for leaves online and enabling HODs (Heads of Department) to review and approve/reject leave requests efficiently. The application features real-time status tracking, automated email notifications, and role-based access control.

## 🎯 Features

### For Faculty Members:
- ✅ User registration and secure login (JWT authentication)
- ✅ Apply for different types of leaves (Casual, Sick, Earned, Maternity, Emergency)
- ✅ View leave balance for each leave type
- ✅ Track leave request status (Pending/Approved/Rejected)
- ✅ View leave history with filters
- ✅ Receive email notifications on status updates

### For HOD/Admin:
- ✅ View all pending leave requests
- ✅ Approve or reject leave applications
- ✅ Add remarks/comments when reviewing
- ✅ View department-wise leave statistics
- ✅ Manage faculty leave balances

## 🛠️ Technology Stack

**Frontend:**
- React.js 18.x
- React Router DOM (routing)
- Axios (API calls)
- CSS3 (styling)

**Backend:**
- Node.js
- Express.js (REST API)
- MongoDB (database)
- Mongoose (ODM)
- JWT (authentication)
- Nodemailer (email notifications)
- bcrypt.js (password hashing)

## 📁 Project Structure

```
faculty-leave-system/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── email.js
│   ├── models/
│   │   ├── User.js
│   │   └── LeaveRequest.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leaveRoutes.js
│   │   └── userRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── leaveController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── errorMiddleware.js
│   ├── utils/
│   │   └── emailTemplates.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── faculty/
│   │   │   └── admin/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── FacultyDashboard.jsx
│   │   │   ├── ApplyLeave.jsx
│   │   │   ├── LeaveStatus.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   └── leaveService.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── axiosConfig.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18.x or higher)
- MongoDB (v6.x or higher) - Local installation or MongoDB Atlas account
- npm or yarn package manager
- Git

### Step 1: Clone the Repository
```bash
git clone <your-repository-url>
cd faculty-leave-system
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and configure environment variables
# See backend/.env.example for required variables

# Start MongoDB (if using local MongoDB)
mongod

# Run the backend server
npm run dev
# Server will run on http://localhost:5000
```

**Backend Environment Variables (.env):**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/faculty_leave_management
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=24h
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

### Step 3: Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start the React development server
npm start
# App will open on http://localhost:3000
```

## 📧 Email Configuration

To enable email notifications, you need to configure Gmail (or any SMTP service):

### For Gmail:
1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password:
   - Go to Security → App passwords
   - Select "Mail" and your device
   - Copy the generated 16-character password
4. Use this password in `EMAIL_PASS` in your `.env` file

## 👤 Default Users

After setting up the database, you can register users through the application. Here's how to create test accounts:

### Create Faculty Account:
1. Go to http://localhost:3000/register
2. Fill in the form with role = "faculty"
3. Login and test faculty features

### Create HOD Account:
1. Go to http://localhost:3000/register
2. Fill in the form with role = "hod"
3. Login and test admin/HOD features

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Leave Management
- `POST /api/leaves` - Apply for leave (faculty)
- `GET /api/leaves` - Get faculty's own leaves
- `GET /api/leaves/:id` - Get single leave details
- `GET /api/leaves/admin/all` - Get all leaves (HOD only)
- `PATCH /api/leaves/:id/review` - Approve/reject leave (HOD only)

### User Management
- `GET /api/users/faculty` - Get all faculty (HOD only)
- `GET /api/users/faculty/:id` - Get faculty by ID (HOD only)

## 🧪 Testing the Application

### Manual Testing Steps:

1. **User Registration & Login**
   - Register as faculty and HOD
   - Test login with correct/incorrect credentials
   - Verify JWT token storage

2. **Faculty Workflow**
   - Apply for leave with different types
   - View leave balance
   - Check leave status
   - Verify email notification

3. **HOD Workflow**
   - Login as HOD
   - View pending leave requests
   - Approve some requests
   - Reject some requests with remarks
   - Verify faculty receives email

4. **Error Handling**
   - Test with invalid dates
   - Test with insufficient leave balance
   - Test unauthorized access to HOD routes

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Error
**Solution:** Make sure MongoDB is running. Start it with `mongod` command or check your MongoDB Atlas connection string.

### Issue 2: Email Not Sending
**Solution:** 
- Verify Gmail App Password is correct
- Check if 2-Step Verification is enabled
- Ensure EMAIL_USER and EMAIL_PASS are set in .env

### Issue 3: CORS Error
**Solution:** Ensure backend's CLIENT_URL in .env matches your frontend URL (http://localhost:3000)

### Issue 4: JWT Token Expired
**Solution:** This is normal after 24 hours. Just login again.

## 📦 Deployment

### Backend Deployment (Render/Heroku/Railway):
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify):
1. Build the app: `npm run build`
2. Connect GitHub repository
3. Set build settings (build command: `npm run build`, publish directory: `build`)
4. Deploy

### Database (MongoDB Atlas):
1. Create free cluster at mongodb.com/cloud/atlas
2. Create database user
3. Get connection string
4. Update MONGO_URI in backend .env

## 👥 Team Members

- K. SanjayReddy (24B11IT057)
- Ch. BV S S Durga prasad (24B11IT019)
- B. Jyothi Anand (24B111IT014)
- G. Jaya Sai Avinash (24B11IT035)

## 📝 License

This project is created for educational purposes as part of an academic project.

## 🙏 Acknowledgments

- MERN Stack Documentation
- MongoDB University
- React Documentation
- Express.js Documentation

## 📞 Support

For issues or questions, please create an issue in the GitHub repository or contact the team members.

---

**Happy Coding! 🚀**
