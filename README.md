<<<<<<< HEAD
"# skillhub-frontend" 
=======
# SkillHub - Skill-Based Job & Internship Assessment Platform

A production-ready MERN stack application for transparent, skill-based job hiring.

## Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Real-Time Features](#real-time-features)
- [Deployment](#deployment)

## Overview

SkillHub solves the problem of fake recruiters, unclear job descriptions, and resume-based shortlisting by providing:
- Verified company listings with mandatory unique Role IDs
- Automated skill-based assessments for applicants
- Real-time application tracking
- Intelligent candidate ranking based on performance and submission speed
- Transparent platform monitoring by admins

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Real-time**: Socket.IO
- **File Upload**: Multer

### Frontend
- **Library**: React.js
- **Router**: React Router v6
- **State Management**: Context API
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client

## Features

### ✅ Implemented Core Features

#### 1. User Roles & Authentication
- Three roles: Applicant, Company, Admin
- JWT-based authentication with role-based access control
- Secure password hashing using bcrypt
- Protected routes (frontend & backend)

#### 2. Company Features
- ✓ Register company with verification status
- ✓ Post jobs with unique Role IDs
- ✓ Create skill assessments (MCQ, Coding, Case Study)
- ✓ Set max submission limits
- ✓ View real-time application count (60/100)
- ✓ View all applicants with scores
- ✓ Auto-shortlist top 50 candidates

#### 3. Applicant Features
- ✓ Register and manage profile
- ✓ Upload resume (PDF/DOC)
- ✓ One-click apply with live submission counter
- ✓ View assignments after application
- ✓ Submit assessments and get instant feedback
- ✓ Track application status
- ✓ View rank among applicants
- ✓ Dashboard with statistics

#### 4. Assessment Engine
- ✓ Auto-scoring for MCQ questions
- ✓ Test case-based coding evaluation
- ✓ Essay questions for manual review
- ✓ Ranking algorithm (score → speed)
- ✓ Top 50 shortlist generation

#### 5. Real-Time Features
- ✓ Socket.IO integration for live updates
- ✓ Real-time application count updates
- ✓ Instant notification on submission
- ✓ Live candidate score updates

#### 6. Admin Panel
- ✓ Verify/reject companies
- ✓ View platform analytics
- ✓ Monitor job listings
- ✓ Deactivate suspicious jobs

## Project Structure

```
myfullstackproject/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User schema (Applicant, Company, Admin)
│   │   ├── Job.js                # Job posting schema
│   │   ├── Application.js        # Job application schema
│   │   ├── Assignment.js         # Assessment/Assignment schema
│   │   └── Submission.js         # Submission & scoring schema
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── companyController.js  # Company operations
│   │   ├── applicantController.js # Applicant operations
│   │   ├── assessmentController.js # Assessment & scoring
│   │   └── adminController.js    # Admin operations
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── company.js            # Company routes
│   │   ├── applicant.js          # Applicant routes
│   │   ├── assessment.js         # Assessment routes
│   │   ├── admin.js              # Admin routes
│   │   └── jobs.js               # Public job routes
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   └── upload.js             # File upload handling
│   ├── utils/
│   │   └── helpers.js            # Utility functions
│   ├── uploads/                  # Resume storage
│   ├── server.js                 # Main server file
│   ├── .env.example              # Environment variables template
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/           # Reusable React components
│   │   ├── context/
│   │   │   └── AuthContext.js    # Authentication context
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── ApplicantDashboard.js
│   │   │   └── CompanyDashboard.js
│   │   ├── services/
│   │   │   ├── api.js            # Axios instance
│   │   │   └── index.js          # API endpoints
│   │   ├── utils/
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── App.js                # Main app component
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Global styles
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env**
   ```env
   MONGODB_URI=mongodb://localhost:27017/skill-assessment
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start MongoDB** (if local)
   ```bash
   mongod
   ```

6. **Run backend**
   ```bash
   # Development with auto-reload
   npm run dev
   
   # Production
   npm start
   ```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

Frontend runs on `http://localhost:3000`

## API Documentation

### Authentication Endpoints

```
POST /api/auth/register
Body: {
  firstName, lastName, email, password, role, companyName?
}
Response: { user, token }

POST /api/auth/login
Body: { email, password }
Response: { user, token }

GET /api/auth/profile
Headers: { Authorization: Bearer <token> }
Response: { user }

PUT /api/auth/profile
Headers: { Authorization: Bearer <token> }
Body: { firstName, lastName, phone, skills, experience }
Response: { user }
```

### Job Endpoints (Public)

```
GET /api/jobs
Response: { jobs[] }

GET /api/jobs/:jobId
Response: { job }
```

### Company Endpoints (Protected - Company Role)

```
POST /api/company/jobs
Body: {
  jobTitle, jobDescription, requiredSkills[], assignmentType, 
  maxSubmissions, applicationDeadline?, salaryRange?, location, 
  jobType, experience?
}
Response: { job }

GET /api/company/jobs
Response: { jobs[] }

GET /api/company/jobs/:jobId/applications
Response: { applications[] }

GET /api/company/jobs/:jobId/application-count
Response: { applicationCount, maxSubmissions, currentSubmissions }

GET /api/company/jobs/:jobId/shortlisted
Response: { shortlistedCandidates[] } (Top 50)
```

### Applicant Endpoints (Protected - Applicant Role)

```
POST /api/applicant/resume
Headers: { multipart/form-data }
Body: { resume: file }
Response: { resume }

GET /api/applicant/jobs/:jobId/apply
Response: { application }

GET /api/applicant/applications
Response: { applications[] }

GET /api/applicant/applications/:applicationId
Response: { application }

GET /api/applicant/dashboard
Response: {
  totalApplications, evaluatedApplications, 
  shortlistedApplications, averageScore, recentApplications
}
```

### Assessment Endpoints

```
POST /api/assessment/create
Body: {
  jobId, title, description, questions[], duration
}
Response: { assignment }

GET /api/assessment/:assignmentId
Response: { assignment }

POST /api/assessment/submit
Body: {
  applicationId, assignmentId, answers[]
}
Response: { submission, evaluation }

GET /api/assessment/submission/:submissionId
Response: { submission }
```

### Admin Endpoints (Protected - Admin Role)

```
GET /api/admin/companies
Response: { companies[] }

GET /api/admin/companies/pending
Response: { pendingCompanies[] }

PUT /api/admin/companies/:userId/verify
Body: { status: 'verified' | 'rejected' }
Response: { user }

GET /api/admin/analytics
Response: {
  totalUsers, totalApplicants, totalCompanies, verifiedCompanies,
  totalJobs, totalApplications, shortlistedApplications,
  completionRate, jobsPerCompany[], applicationsPerJob[]
}

PUT /api/admin/jobs/:jobId/deactivate
Response: { job }
```

## Database Schema

### User Schema
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: 'applicant' | 'company' | 'admin',
  
  // Applicant fields
  resume: { filename, path, uploadedAt },
  skills: [String],
  experience: String,
  
  // Company fields
  companyName: String,
  companySize: String,
  industry: String,
  website: String,
  verificationStatus: 'pending' | 'verified' | 'rejected',
  
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Job Schema
```javascript
{
  roleId: String (unique UUID),
  companyId: ObjectId (ref: User),
  jobTitle: String,
  jobDescription: String,
  requiredSkills: [String],
  assignmentType: 'MCQ' | 'Coding' | 'CaseStudy' | 'Mixed',
  maxSubmissions: Number,
  currentSubmissions: Number,
  applicationDeadline: Date,
  salaryRange: { min, max },
  location: String,
  jobType: 'Full-time' | 'Part-time' | 'Internship' | 'Contract',
  experience: String,
  assignmentTemplate: ObjectId (ref: Assignment),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Application Schema
```javascript
{
  jobId: ObjectId (ref: Job),
  applicantId: ObjectId (ref: User),
  resume: { filename, path },
  status: 'applied' | 'assigned' | 'submitted' | 'evaluated' | 'shortlisted' | 'rejected',
  appliedAt: Date,
  assignmentId: ObjectId (ref: Assignment),
  submissionId: ObjectId (ref: Submission),
  score: Number,
  rank: Number,
  isShortlisted: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Assignment Schema
```javascript
{
  jobId: ObjectId (ref: Job),
  companyId: ObjectId (ref: User),
  title: String,
  description: String,
  questions: [{
    questionId: String,
    question: String,
    type: 'MCQ' | 'Coding' | 'Essay',
    options: [String],
    correctAnswer: String,
    marks: Number,
    difficulty: 'easy' | 'medium' | 'hard',
    codeTemplate: String,
    testCases: [{ input, expectedOutput }]
  }],
  totalMarks: Number (auto-calculated),
  duration: Number (minutes),
  createdAt: Date,
  updatedAt: Date
}
```

### Submission Schema
```javascript
{
  applicationId: ObjectId (ref: Application),
  jobId: ObjectId (ref: Job),
  assignmentId: ObjectId (ref: Assignment),
  applicantId: ObjectId (ref: User),
  answers: [{
    questionId: String,
    answer: String,
    submittedAt: Date
  }],
  submittedAt: Date,
  status: 'draft' | 'submitted' | 'evaluated',
  score: Number,
  evaluation: {
    totalMarks: Number,
    marksObtained: Number,
    percentage: Number,
    questionEvaluations: [{
      questionId: String,
      marksObtained: Number,
      feedback: String
    }]
  },
  evaluatedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Real-Time Features

### Socket.IO Events

**Client → Server:**
```javascript
socket.emit('joinJob', jobId)        // Join job updates room
socket.emit('leaveJob', jobId)       // Leave job updates room
socket.emit('notifySubmission', {    // Notify about new submission
  jobId, applicationId, score
})
```

**Server → Client:**
```javascript
socket.on('applicationCountUpdate', {  // Live application count
  jobId, currentSubmissions, maxSubmissions
})

socket.on('submissionUpdate', {        // Submission received
  applicationId, status, score
})

socket.on('submissionNotification', {  // New submission alert
  applicantId, jobId, applicationId
})
```

## Sample Workflows

### Workflow 1: Company Posts Job

1. Company registers with verification status = 'pending'
2. Admin verifies company → status = 'verified'
3. Verified company posts job (unique roleId auto-generated)
4. Sets assignmentType, maxSubmissions, creates assessment
5. Job becomes visible to applicants
6. Real-time updates on submission counter

### Workflow 2: Applicant Applies

1. Applicant uploads resume
2. Browses jobs (sees live submission count)
3. Clicks "Apply Now" (one-click)
4. Application created with status = 'applied'
5. Applicant receives assignment within 24 hours
6. Assignment status updates in real-time

### Workflow 3: Assessment & Ranking

1. Applicant submits assignment
2. Auto-evaluation for MCQ/Coding answers
3. Score calculated and stored
4. Applicant's rank computed
5. If rank ≤ 50: isShortlisted = true
6. Rank recalculated as new submissions come in

## Scoring & Ranking Algorithm

```javascript
// Calculate Score (as percentage)
const scorePercentage = (marksObtained / totalMarks) * 100

// Sort applicants
Sort by:
  1. Score (descending) - Higher score first
  2. Submission Time (ascending) - Earlier submission wins

// Shortlist
Top 50 applicants = shortlisted = true
Rank = position in sorted list
```

## Production Deployment

### Backend Deployment (Heroku/AWS/DigitalOcean)

1. **Prepare backend**
   ```bash
   # Update .env for production
   NODE_ENV=production
   JWT_SECRET=<strong-random-key>
   MONGODB_URI=<production-mongodb-uri>
   ```

2. **Deploy using Heroku**
   ```bash
   heroku login
   heroku create skill-hub-api
   git push heroku main
   ```

### Frontend Deployment (Vercel/Netlify)

1. **Build frontend**
   ```bash
   npm run build
   ```

2. **Deploy using Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Update API URL in services/api.js**
   ```javascript
   const API_BASE_URL = 'https://skill-hub-api.herokuapp.com/api'
   ```

## Security Best Practices

✅ Implemented:
- JWT token-based authentication
- Password hashing with bcryptjs
- Protected routes with role-based access
- CORS enabled for trusted domains
- File upload validation (PDF/DOC only)
- Input validation on backend

To Implement:
- Rate limiting on API endpoints
- HTTPS/TLS encryption
- Content Security Policy headers
- Database encryption at rest
- API key for external integrations

## Performance Optimization

Implemented:
- Database indexing on frequently queried fields
- Compound index on jobId + applicantId
- Pagination support (can be added)
- Socket.IO rooms for targeted updates
- Multer streaming for file uploads

To Implement:
- Redis caching for job listings
- CDN for static assets
- Database connection pooling
- API response compression (gzip)
- Frontend code splitting

## Testing

Run tests:
```bash
# Backend tests (to be added)
cd backend
npm test

# Frontend tests (to be added)
cd frontend
npm test
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
Solution: Ensure MongoDB is running
```bash
mongod
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
Solution: Change PORT in .env or kill process
```bash
lsof -ti:5000 | xargs kill -9
```

### CORS Error
Solution: Ensure FRONTEND_URL in backend .env matches frontend URL
```env
FRONTEND_URL=http://localhost:3000
```

## Future Enhancements

- [ ] Video interview assessment
- [ ] AI-powered candidate matching
- [ ] Batch recruitment campaigns
- [ ] Referral program
- [ ] Interview scheduling system
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Payment integration for premium features
- [ ] Email notifications
- [ ] SMS notifications

## License

MIT

## Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Built with ❤️ for transparent, skill-based hiring**
>>>>>>> a942edb6740ef5c6b29c3514018bf296a706fcd7
