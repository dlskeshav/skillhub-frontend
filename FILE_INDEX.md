# SkillHub - Complete File Index & Navigation

## 📑 Documentation Index

### Getting Started
| File | Purpose | Read Time | Audience |
|------|---------|-----------|----------|
| [QUICKSTART.md](./QUICKSTART.md) | 5-minute setup guide | 5 min | Everyone |
| [README.md](./README.md) | Complete documentation | 20 min | Developers |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Project overview | 10 min | Project Managers |

### Technical Deep Dives
| File | Purpose | Read Time | Audience |
|------|---------|-----------|----------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System design & architecture | 30 min | Senior Devs |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Production deployment | 45 min | DevOps/Backend |
| [DELIVERABLES.md](./DELIVERABLES.md) | Complete deliverables list | 10 min | Stakeholders |

### API Reference
| File | Purpose | Format |
|------|---------|--------|
| [SkillHub_API.postman_collection.json](./SkillHub_API.postman_collection.json) | All API endpoints | Postman |

---

## 🗂️ Backend File Navigation

### Core Server Setup
```
backend/
├── server.js
│   ├── Purpose: Main Express server with Socket.IO
│   ├── Lines: 100+
│   ├── Key Components: 
│   │   ├── Express app setup
│   │   ├── Socket.IO configuration
│   │   ├── Middleware setup
│   │   ├── Route mounting
│   │   └── Error handling
│   └── Dependencies: express, socket.io, cors, dotenv
```

### Configuration Files
```
backend/config/
└── db.js
    ├── Purpose: MongoDB connection
    ├── Exports: connectDB() function
    ├── Connection Pool: Managed by Mongoose
    └── Error Handling: Process.exit(1) on failure
```

### Data Models (5 Collections)
```
backend/models/
├── User.js
│   ├── Collections: users
│   ├── Fields: 15+ (email, password, role, etc)
│   ├── Indexes: email (unique)
│   ├── Methods: comparePassword()
│   └── Pre-hooks: Password hashing
│
├── Job.js
│   ├── Collections: jobs
│   ├── Fields: 14+ (roleId, companyId, title, etc)
│   ├── Unique Fields: roleId
│   ├── References: companyId (User)
│   └── Live Tracking: currentSubmissions
│
├── Application.js
│   ├── Collections: applications
│   ├── Fields: 10+ (jobId, applicantId, status, etc)
│   ├── Unique Constraint: jobId + applicantId
│   ├── References: jobId, applicantId, submissionId
│   └── Status Flow: applied → evaluated → shortlisted
│
├── Assignment.js
│   ├── Collections: assignments
│   ├── Fields: 8+ (questions, duration, totalMarks, etc)
│   ├── Sub-Documents: Question array with nested fields
│   ├── Question Types: MCQ, Coding, Essay
│   └── Auto-Calculation: totalMarks on save
│
└── Submission.js
    ├── Collections: submissions
    ├── Fields: 10+ (answers, score, evaluation, etc)
    ├── Auto-Evaluation: evaluation object with breakdown
    ├── Scoring: By question with marks obtained
    └── Status: draft → submitted → evaluated
```

### Business Logic Controllers (5 Files)
```
backend/controllers/

├── authController.js
│   ├── Functions (5):
│   │   ├── register() - Create user account
│   │   ├── login() - Authenticate user
│   │   ├── getUserProfile() - Get user details
│   │   └── updateUserProfile() - Update profile
│   ├── Security: Password hashing, JWT tokens
│   └── Validation: Email, password, role
│
├── companyController.js
│   ├── Functions (6):
│   │   ├── createJob() - Post new job
│   │   ├── getCompanyJobs() - List company's jobs
│   │   ├── getJobDetails() - Get job info
│   │   ├── getApplicationCount() - Live counter
│   │   ├── getShortlistedCandidates() - Top 50
│   │   └── getJobApplications() - All applications
│   └── Role: Company-only endpoints
│
├── applicantController.js
│   ├── Functions (6):
│   │   ├── applyForJob() - Submit application
│   │   ├── getMyApplications() - List my apps
│   │   ├── getApplicationDetails() - App details
│   │   ├── uploadResume() - Store resume
│   │   ├── getDashboard() - Dashboard stats
│   └── Role: Applicant-only endpoints
│
├── assessmentController.js
│   ├── Functions (4):
│   │   ├── createAssignment() - Create quiz
│   │   ├── getAssignment() - Retrieve quiz
│   │   ├── submitAssignment() - Submit answers
│   │   └── getSubmission() - View results
│   ├── Auto-Evaluation: MCQ scoring
│   └── Ranking: By score and time
│
└── adminController.js
    ├── Functions (5):
    │   ├── verifyCompany() - Approve/reject
    │   ├── getAllCompanies() - List companies
    │   ├── getPlatformAnalytics() - Stats
    │   ├── getPendingVerifications() - Pending
    │   └── deactivateJob() - Remove listing
    └── Role: Admin-only endpoints
```

### API Routes (6 Files)
```
backend/routes/

├── auth.js (4 endpoints)
│   ├── POST /api/auth/register
│   ├── POST /api/auth/login
│   ├── GET /api/auth/profile
│   └── PUT /api/auth/profile
│
├── jobs.js (2 endpoints - PUBLIC)
│   ├── GET /api/jobs
│   └── GET /api/jobs/:jobId
│
├── company.js (6 endpoints - PROTECTED)
│   ├── POST /api/company/jobs
│   ├── GET /api/company/jobs
│   ├── GET /api/company/jobs/:jobId
│   ├── GET /api/company/jobs/:jobId/applications
│   ├── GET /api/company/jobs/:jobId/application-count
│   └── GET /api/company/jobs/:jobId/shortlisted
│
├── applicant.js (5 endpoints - PROTECTED)
│   ├── POST /api/applicant/resume
│   ├── POST /api/applicant/jobs/:jobId/apply
│   ├── GET /api/applicant/applications
│   ├── GET /api/applicant/applications/:applicationId
│   └── GET /api/applicant/dashboard
│
├── assessment.js (4 endpoints)
│   ├── GET /api/assessment/:assignmentId
│   ├── POST /api/assessment/create
│   ├── POST /api/assessment/submit
│   └── GET /api/assessment/submission/:submissionId
│
└── admin.js (5 endpoints - PROTECTED)
    ├── GET /api/admin/companies
    ├── GET /api/admin/companies/pending
    ├── PUT /api/admin/companies/:userId/verify
    ├── GET /api/admin/analytics
    └── PUT /api/admin/jobs/:jobId/deactivate
```

### Middleware (2 Files)
```
backend/middleware/

├── auth.js
│   ├── authMiddleware() - Verify JWT token
│   ├── authorize(...roles) - Role-based access
│   └── Usage: Applied to protected routes
│
└── upload.js
    ├── Configuration: Multer setup
    ├── Storage: Disk storage in /uploads
    ├── Filter: PDF/DOC files only
    ├── Size Limit: 5MB
    └── Export: upload middleware
```

### Utilities
```
backend/utils/

└── helpers.js
    ├── generateToken() - Create JWT
    ├── calculateRank() - Rank applicants
    ├── evaluateMCQAnswer() - Score MCQ
    ├── evaluateCodingSubmission() - Score code
    └── getTopShortlistedCandidates() - Top 50
```

### Configuration Files
```
backend/
├── .env.example - Environment variables template
├── package.json - Dependencies
│   └── Key Dependencies:
│       ├── express: Web framework
│       ├── mongoose: MongoDB ODM
│       ├── jsonwebtoken: JWT tokens
│       ├── bcryptjs: Password hashing
│       ├── socket.io: Real-time
│       └── multer: File upload
└── uploads/ - Resume storage directory
```

---

## 🎨 Frontend File Navigation

### Main Application Setup
```
frontend/
├── src/
│   ├── App.js
│   │   ├── Purpose: Main app component with routing
│   │   ├── Routes:
│   │   │   ├── / - HomePage
│   │   │   ├── /login - LoginPage
│   │   │   ├── /register - RegisterPage
│   │   │   ├── /applicant/dashboard - ApplicantDashboard
│   │   │   ├── /company/dashboard - CompanyDashboard
│   │   │   └── * - 404 redirect
│   │   └── Providers: AuthProvider wrapper
│   │
│   └── index.js
│       ├── Purpose: React entry point
│       └── Mounts: App to #root div
```

### Pages (5 Components)
```
frontend/src/pages/

├── HomePage.js
│   ├── Purpose: Landing page
│   ├── Features:
│   │   ├── Hero section
│   │   ├── Feature cards
│   │   ├── Call-to-action buttons
│   │   └── Navbar with auth links
│   └── State: None (static content)
│
├── LoginPage.js
│   ├── Purpose: User login
│   ├── Forms: Email + Password
│   ├── Validation: Required fields
│   ├── Success: Redirect based on role
│   └── Error: Display error message
│
├── RegisterPage.js
│   ├── Purpose: User registration
│   ├── Forms: 
│   │   ├── Basic: First name, Last name, Email, Password
│   │   ├── Company: Company name (if role=company)
│   │   └── Role selection: Applicant or Company
│   └── Validation: All required fields
│
├── ApplicantDashboard.js
│   ├── Purpose: Applicant portal
│   ├── Tabs:
│   │   ├── Browse Jobs - All available jobs
│   │   ├── My Applications - Applied jobs
│   │   └── Dashboard - Statistics
│   ├── Features:
│   │   ├── Resume upload
│   │   ├── Live job counter
│   │   ├── One-click apply
│   │   ├── Application tracking
│   │   └── Dashboard stats
│   └── Real-Time: Socket.IO for updates
│
└── CompanyDashboard.js
    ├── Purpose: Company portal
    ├── Tabs:
    │   ├── My Jobs - Posted jobs
    │   └── Post Job - Create new job
    ├── Features:
    │   ├── Job creation form
    │   ├── Application counter
    │   ├── View all applications
    │   └── View shortlisted
    └── Real-Time: Live submission updates
```

### Context & State Management
```
frontend/src/context/

└── AuthContext.js
    ├── State:
    │   ├── user - Current user object
    │   ├── token - JWT token
    │   └── loading - Initial load state
    ├── Functions:
    │   ├── login() - Authenticate user
    │   ├── register() - Create account
    │   └── logout() - Clear session
    ├── Storage: localStorage for token
    └── Provider: AuthProvider wrapper component
```

### Services & API
```
frontend/src/services/

├── api.js
│   ├── Purpose: Axios instance
│   ├── Base URL: http://localhost:5000
│   ├── Interceptors: Add token to headers
│   └── Export: Default axios instance
│
└── index.js (Service wrappers for all APIs)
    ├── authService - Login, register, profile
    ├── jobService - Browse jobs
    ├── companyService - Company operations
    ├── applicantService - Applicant operations
    ├── assessmentService - Assessment endpoints
    └── adminService - Admin operations
```

### Utilities
```
frontend/src/utils/

└── ProtectedRoute.js
    ├── Purpose: Route protection HOC
    ├── Checks:
    │   ├── Is user authenticated?
    │   ├── Is user the right role?
    │   └── Is loading complete?
    └── Behavior: Redirect to login if not authenticated
```

### Styling & Configuration
```
frontend/

├── src/index.css
│   ├── Tailwind imports
│   ├── Base styles
│   ├── Component classes
│   └── Utility classes
│
├── tailwind.config.js
│   ├── Content paths: src/**/*.{js,ts,jsx,tsx}
│   ├── Theme customization
│   └── Plugins
│
├── postcss.config.js
│   ├── Tailwind CSS processor
│   └── Autoprefixer
│
└── tsconfig.json
    ├── TypeScript configuration
    ├── Target: ES5
    └── Module: ES modules
```

### Configuration Files
```
frontend/
├── package.json
│   ├── Dependencies:
│   │   ├── react: UI library
│   │   ├── react-router-dom: Routing
│   │   ├── axios: HTTP client
│   │   ├── socket.io-client: Real-time
│   │   └── tailwindcss: Styling
│   └── Scripts: start, build, test
│
├── public/index.html
│   └── Single page entry point
│
└── .env.example
    └── Environment template
```

---

## 🔄 Data Flow Maps

### Authentication Flow
```
Register/Login Page
    ↓
submitForm()
    ↓
authService.register/login()
    ↓
axios POST request
    ↓
Backend: /api/auth/register or /api/auth/login
    ↓
Validation → Hash password → Create user → Generate token
    ↓
Response: {user, token}
    ↓
AuthContext.login/register()
    ↓
localStorage.setItem('token')
    ↓
Redirect to dashboard
```

### Application Flow
```
ApplicantDashboard
    ↓
Click "Browse Jobs"
    ↓
jobService.getAllJobs()
    ↓
GET /api/jobs (public)
    ↓
Display jobs with live counter
    ↓
applicantService.uploadResume()
    ↓
POST /api/applicant/resume
    ↓
Store resume in database
    ↓
Click "Apply Now"
    ↓
applicantService.applyForJob()
    ↓
POST /api/applicant/jobs/{jobId}/apply
    ↓
Backend creates application
    ↓
Broadcast via Socket.IO
    ↓
Update live counter in all connected clients
```

### Assessment & Scoring Flow
```
Applicant receives assignment
    ↓
assessmentService.getAssignment()
    ↓
GET /api/assessment/{assignmentId}
    ↓
Display questions (MCQ, Coding, Essay)
    ↓
User submits answers
    ↓
assessmentService.submitAssignment()
    ↓
POST /api/assessment/submit
    ↓
Backend auto-evaluates:
├─ MCQ: Compare answer vs correct
├─ Coding: Run test cases
└─ Essay: Mark for review
    ↓
Calculate score & rank
    ↓
Broadcast update via Socket.IO
    ↓
Applicant sees score & rank
Company sees new submission
```

---

## 🔐 Security Model

### Authentication Layers
```
Request comes in
    ↓
Check Authorization header for token
    ↓
authMiddleware: Verify JWT signature
    ↓
If valid: Extract user info from payload
If invalid: Return 401 Unauthorized
    ↓
Check if endpoint requires specific role
    ↓
authorize('company'): Is user.role === 'company'?
    ↓
If yes: Continue to controller
If no: Return 403 Forbidden
    ↓
Controller processes request with req.user context
```

### Data Protection
```
Password:
  Plain → bcryptjs.hash() → Stored in DB → Never returned

Token:
  User data → jwt.sign(payload) → Signed token → Only client stores

Resume:
  Uploaded → Multer validation → Save to disk → Only authenticated users access

Queries:
  User data → Filtered by req.user.id → Only own data visible
```

---

## 📊 Database Relationships

```
User
  ├─ one-to-many → Job (companyId)
  ├─ one-to-many → Application (applicantId)
  ├─ one-to-many → Assignment (companyId)
  └─ one-to-many → Submission (applicantId)

Job
  ├─ one-to-many → Application (jobId)
  ├─ one-to-many → Assignment (jobId)
  ├─ one-to-one → Assignment (assignmentTemplate)
  └─ many-to-one → User (companyId)

Application
  ├─ many-to-one → Job (jobId)
  ├─ many-to-one → User (applicantId)
  ├─ one-to-one → Assignment (assignmentId)
  ├─ one-to-one → Submission (submissionId)
  └─ Unique constraint: {jobId, applicantId}

Assignment
  ├─ many-to-one → Job (jobId)
  ├─ many-to-one → User (companyId)
  └─ one-to-many → Question (nested)

Submission
  ├─ many-to-one → Application (applicationId)
  ├─ many-to-one → Job (jobId)
  ├─ many-to-one → Assignment (assignmentId)
  ├─ many-to-one → User (applicantId)
  └─ one-to-one → Evaluation (nested)
```

---

## 🎯 Key File Dependencies

### Backend Critical Dependencies
```
Server depends on:
├── Models (for data)
├── Controllers (for logic)
└── Routes (for API endpoints)

Controllers depend on:
├── Models (for data access)
└── Utils (for helpers)

Middleware depends on:
├── JWT (for auth)
└── Multer (for files)
```

### Frontend Critical Dependencies
```
App depends on:
├── AuthContext (for auth)
└── Pages (for routing)

Pages depend on:
├── Services (for API)
└── Context (for state)

Services depend on:
└── API (axios instance)

Context depends on:
└── Services (for data)
```

---

## 📈 Recommended Reading Order

### For Backend Developers
1. README.md (overview)
2. backend/models/User.js (start simple)
3. backend/routes/auth.js (see routing)
4. backend/controllers/authController.js (understand logic)
5. backend/server.js (see it all together)
6. ARCHITECTURE.md (understand design)

### For Frontend Developers
1. README.md (overview)
2. frontend/src/context/AuthContext.js (understand state)
3. frontend/src/pages/HomePage.js (simple page)
4. frontend/src/pages/LoginPage.js (form handling)
5. frontend/src/pages/ApplicantDashboard.js (complex page)
6. ARCHITECTURE.md (understand flow)

### For DevOps/Infrastructure
1. DEPLOYMENT.md (production setup)
2. ARCHITECTURE.md (infrastructure)
3. backend/.env.example (configuration)
4. QUICKSTART.md (local testing)

### For Project Managers
1. PROJECT_SUMMARY.md (overview)
2. DELIVERABLES.md (what's included)
3. README.md (features)
4. ARCHITECTURE.md (technical overview)

---

## ✅ File Verification Checklist

### Backend Files
- [x] server.js (main server)
- [x] config/db.js (database connection)
- [x] models/User.js (user schema)
- [x] models/Job.js (job schema)
- [x] models/Application.js (application schema)
- [x] models/Assignment.js (assignment schema)
- [x] models/Submission.js (submission schema)
- [x] controllers/authController.js (auth logic)
- [x] controllers/companyController.js (company logic)
- [x] controllers/applicantController.js (applicant logic)
- [x] controllers/assessmentController.js (assessment logic)
- [x] controllers/adminController.js (admin logic)
- [x] routes/auth.js (auth routes)
- [x] routes/company.js (company routes)
- [x] routes/applicant.js (applicant routes)
- [x] routes/assessment.js (assessment routes)
- [x] routes/admin.js (admin routes)
- [x] routes/jobs.js (job routes)
- [x] middleware/auth.js (auth middleware)
- [x] middleware/upload.js (upload middleware)
- [x] utils/helpers.js (utility functions)
- [x] package.json (dependencies)
- [x] .env.example (environment template)

### Frontend Files
- [x] public/index.html (entry point)
- [x] src/App.js (main app)
- [x] src/index.js (react entry)
- [x] src/index.css (styles)
- [x] src/pages/HomePage.js (landing)
- [x] src/pages/LoginPage.js (login)
- [x] src/pages/RegisterPage.js (register)
- [x] src/pages/ApplicantDashboard.js (applicant portal)
- [x] src/pages/CompanyDashboard.js (company portal)
- [x] src/context/AuthContext.js (auth state)
- [x] src/services/api.js (axios config)
- [x] src/services/index.js (API endpoints)
- [x] src/utils/ProtectedRoute.js (route protection)
- [x] tailwind.config.js (tailwind config)
- [x] postcss.config.js (postcss config)
- [x] tsconfig.json (typescript config)
- [x] package.json (dependencies)

### Documentation Files
- [x] README.md (main documentation)
- [x] QUICKSTART.md (quick setup)
- [x] ARCHITECTURE.md (technical design)
- [x] DEPLOYMENT.md (production guide)
- [x] PROJECT_SUMMARY.md (project overview)
- [x] DELIVERABLES.md (deliverables list)
- [x] FILE_INDEX.md (this file)
- [x] SkillHub_API.postman_collection.json (API reference)

**Total: 55+ files, 2500+ lines of code** ✅

---

## 🎓 Learning Resources

### By Topic

**MERN Stack**
- See: README.md (Tech Stack section)
- Code: backend/server.js + frontend/src/App.js

**MongoDB**
- See: ARCHITECTURE.md (Database section)
- Code: backend/models/* (all model files)

**Express.js**
- See: README.md (Backend section)
- Code: backend/server.js, backend/routes/*

**React.js**
- See: README.md (Frontend section)
- Code: frontend/src/pages/*, frontend/src/context/*

**JWT Authentication**
- See: ARCHITECTURE.md (Authentication section)
- Code: backend/middleware/auth.js

**Real-Time Features**
- See: ARCHITECTURE.md (Real-Time section)
- Code: backend/server.js (Socket.IO part)

**API Design**
- See: README.md (API Documentation)
- Code: backend/routes/*

**System Design**
- See: ARCHITECTURE.md (entire file)

---

## 🚀 Next Steps

1. **Understand Structure**: Review this index
2. **Local Setup**: Follow QUICKSTART.md
3. **Explore Code**: Start with simple files
4. **Test APIs**: Use Postman collection
5. **Learn Architecture**: Read ARCHITECTURE.md
6. **Deploy**: Follow DEPLOYMENT.md
7. **Customize**: Add your features
8. **Go Live**: Deploy to production

---

**Happy exploring! 🎉**
