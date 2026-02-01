# SkillHub Architecture & Design Document

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT TIER                          │
├─────────────────────────────────────────────────────────────┤
│  React.js Frontend                                          │
│  - HomePage, LoginPage, RegisterPage                        │
│  - ApplicantDashboard (Browse Jobs, Apply, Track)          │
│  - CompanyDashboard (Post Jobs, View Applications)         │
│  - AdminPanel (Verification, Analytics)                    │
│  - Real-time Updates via Socket.IO                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTPS/WebSocket
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                     MIDDLEWARE TIER                         │
├─────────────────────────────────────────────────────────────┤
│  Express.js + Socket.IO Server                             │
│  - CORS Enabled                                             │
│  - JWT Authentication                                       │
│  - Role-Based Access Control                                │
│  - Request Validation                                       │
│  - Error Handling                                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ↓              ↓              ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Auth Routes  │ │ Job Routes   │ │ Admin Routes │
├──────────────┤ ├──────────────┤ ├──────────────┤
│ • Register   │ │ • Post Job   │ │ • Verify Co  │
│ • Login      │ │ • Browse     │ │ • Analytics  │
│ • Profile    │ │ • Apply      │ │ • Monitor    │
│ • Logout     │ │ • View Apps  │ │ • Deactivate │
└──────────────┘ └──────────────┘ └──────────────┘
        │              │              │
        └──────────────┼──────────────┘
                       │ Controllers
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                     APPLICATION TIER                        │
├─────────────────────────────────────────────────────────────┤
│  Controllers                                                │
│  - authController: User registration, login, auth logic    │
│  - companyController: Job management                        │
│  - applicantController: Application management              │
│  - assessmentController: Scoring & evaluation               │
│  - adminController: Platform management                     │
│                                                              │
│  Services & Utilities                                       │
│  - Assessment Engine: Auto-evaluation, ranking              │
│  - Helper Functions: Scoring, ranking algorithms            │
│  - Middleware: Auth, Upload, CORS                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                      DATA TIER                              │
├─────────────────────────────────────────────────────────────┤
│  MongoDB Database                                            │
│  Collections:                                                │
│  - users (Applicants, Companies, Admins)                   │
│  - jobs (Job postings)                                      │
│  - applications (Job applications)                          │
│  - assignments (Assessment templates)                       │
│  - submissions (Assessment responses)                       │
│                                                              │
│  Indexes:                                                    │
│  - users: email (unique)                                    │
│  - jobs: companyId, isActive                                │
│  - applications: jobId + applicantId (unique), status       │
│  - submissions: applicationId, status                       │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagrams

### 1. User Registration & Login Flow

```
Start
  │
  ├─→ User enters credentials (email, password, role)
  │
  ├─→ Frontend validates input
  │   └─→ POST /api/auth/register
  │
  ├─→ Backend receives request
  │   ├─→ Validate required fields
  │   ├─→ Check if email exists in DB
  │   ├─→ Hash password with bcryptjs
  │   ├─→ Create new User document
  │   └─→ Generate JWT token
  │
  ├─→ Return user + token to frontend
  │
  ├─→ Frontend stores token in localStorage
  │   └─→ Store user data
  │
  └─→ Redirect to dashboard based on role
        ├─→ applicant → /applicant/dashboard
        ├─→ company → /company/dashboard
        └─→ admin → /admin/dashboard
```

### 2. Company Posts Job Flow

```
Company Dashboard
  │
  ├─→ Click "Post Job"
  │
  ├─→ Fill form (title, description, type, etc.)
  │
  ├─→ Submit
  │   └─→ POST /api/company/jobs
  │
  ├─→ Backend validates
  │   ├─→ Verify company role
  │   ├─→ Generate unique roleId (UUID)
  │   └─→ Create Job document
  │
  ├─→ Job created successfully
  │
  └─→ Company can create Assessment
      └─→ POST /api/assessment/create
          └─→ Assignment linked to Job
```

### 3. Applicant Apply Flow

```
Applicant Portal
  │
  ├─→ Upload Resume
  │   └─→ POST /api/applicant/resume
  │       ├─→ Validate file (PDF/DOC)
  │       ├─→ Save to /uploads directory
  │       └─→ Store path in User.resume
  │
  ├─→ Browse Jobs
  │   └─→ GET /api/jobs
  │       └─→ See all jobs with live submission count
  │           (currentSubmissions/maxSubmissions)
  │
  ├─→ Click "Apply Now"
  │   └─→ POST /api/applicant/jobs/{jobId}/apply
  │
  ├─→ Backend processes
  │   ├─→ Check if already applied (unique constraint)
  │   ├─→ Check if job is full (currentSubmissions >= max)
  │   ├─→ Create Application with status='applied'
  │   ├─→ Increment job.currentSubmissions
  │   └─→ Broadcast via Socket.IO
  │
  ├─→ Application created
  │   └─→ Applicant receives assignment (within 24 hrs)
  │
  └─→ Applicant can submit assignment
      └─→ POST /api/assessment/submit
```

### 4. Assessment & Scoring Flow

```
Applicant Submits Assignment
  │
  ├─→ Submit answers
  │   └─→ POST /api/assessment/submit
  │
  ├─→ Backend validates
  │   ├─→ Verify application ownership
  │   ├─→ Verify assignment exists
  │   └─→ Verify all questions answered
  │
  ├─→ Auto-evaluate answers
  │   ├─→ For MCQ: Compare with correctAnswer
  │   │   ├─→ Correct → marksObtained += marks
  │   │   └─→ Incorrect → marksObtained += 0
  │   │
  │   ├─→ For Coding: Run test cases
  │   │   ├─→ Compare output with expected
  │   │   └─→ Calculate percentage passed
  │   │
  │   └─→ For Essay: Mark as pending (manual review)
  │
  ├─→ Calculate Score
  │   └─→ percentage = (marksObtained / totalMarks) * 100
  │       └─→ Store in Submission.score
  │
  ├─→ Update Application
  │   ├─→ Set Application.score = percentage
  │   ├─→ Set Application.status = 'evaluated'
  │   └─→ Set Application.submittedAt = now()
  │
  ├─→ Calculate Rank
  │   ├─→ Sort all applications for job by:
  │   │   1. Score (descending)
  │   │   2. submittedAt (ascending)
  │   ├─→ Assign rank number
  │   └─→ If rank ≤ 50: isShortlisted = true
  │
  ├─→ Update Company view
  │   └─→ Broadcast via Socket.IO
  │       └─→ Job shortlist updated
  │
  └─→ Return to applicant
      └─→ Show score, rank, feedback
          └─→ Display "Shortlisted! 🎉" if rank ≤ 50
```

### 5. Real-Time Updates Flow

```
Socket.IO Connection
  │
  ├─→ Client connects
  │   └─→ socket.on('connection')
  │
  ├─→ Applicant joins job room
  │   └─→ socket.emit('joinJob', jobId)
  │       └─→ socket.join('job-{jobId}')
  │
  ├─→ Company joins job room
  │   └─→ socket.emit('joinJob', jobId)
  │       └─→ socket.join('job-{jobId}')
  │
  ├─→ New applicant applies
  │   ├─→ Backend: job.currentSubmissions++
  │   └─→ Broadcast: io.to('job-{jobId}').emit('applicationCountUpdate', {...})
  │       └─→ All connected clients receive live count
  │
  ├─→ Applicant submits assessment
  │   ├─→ Backend: Auto-evaluate, calculate score
  │   └─→ Broadcast: io.to('job-{jobId}').emit('submissionUpdate', {...})
  │       └─→ Company sees new submission instantly
  │       └─→ Applicant sees score
  │
  └─→ Client disconnects
      └─→ socket.on('disconnect')
          └─→ Leave rooms
```

## Authentication & Authorization Flow

### JWT Token Flow

```
User Login
  │
  ├─→ POST /api/auth/login
  │   └─→ Verify credentials
  │
  ├─→ Generate JWT
  │   └─→ Payload: { id, email, role }
  │       └─→ Sign with JWT_SECRET
  │       └─→ Expires in 7 days
  │
  ├─→ Send token to frontend
  │
  ├─→ Frontend stores: localStorage.setItem('token', token)
  │
  └─→ For subsequent requests
      ├─→ Frontend: headers.Authorization = `Bearer ${token}`
      │
      ├─→ Backend: authMiddleware
      │   ├─→ Extract token from header
      │   ├─→ Verify with JWT_SECRET
      │   ├─→ Decode payload
      │   └─→ Set req.user = { id, email, role }
      │
      └─→ If token invalid/expired → 401 Unauthorized
```

### Role-Based Access Control

```
Request arrives at endpoint
  │
  ├─→ authMiddleware checks token
  │   └─→ Valid? Continue
  │       Invalid? Return 401
  │
  ├─→ authorize(...roles) middleware
  │   ├─→ Check if req.user.role in allowed roles
  │   ├─→ Yes? Continue to controller
  │   └─→ No? Return 403 Forbidden
  │
  └─→ Controller processes request
      └─→ Access granted to allowed roles only

Example:
  POST /api/company/jobs
    ├─→ authMiddleware (requires token)
    ├─→ authorize('company') (only company role)
    └─→ companyController.createJob()
```

## Ranking & Shortlisting Algorithm

### Score Calculation

```
For each question in assignment:
  1. Check question type
  
  IF MCQ:
    ├─→ Compare answer with correctAnswer
    ├─→ If match: marksObtained += question.marks
    └─→ If no match: marksObtained += 0
  
  ELSE IF Coding:
    ├─→ Run submission against testCases
    ├─→ Count passedTests
    └─→ marksObtained = (passedTests / totalTests) * question.marks
  
  ELSE IF Essay:
    └─→ Mark for manual review (0 initially)

Final Score = (marksObtained / totalMarks) * 100
  └─→ Stored as percentage (0-100)
```

### Ranking Algorithm

```
For each job, after all submissions:

1. Get all applications with scores
   └─→ Filter: score !== null && score !== undefined

2. Sort by two criteria:
   a) Score (descending) - Higher score first
   b) submittedAt (ascending) - Earlier submission wins (tie-breaker)

3. Assign ranks
   └─→ rank = position in sorted array (1, 2, 3, ...)

4. Shortlist top 50
   └─→ IF rank <= 50: isShortlisted = true
   └─→ ELSE: isShortlisted = false

5. Handle ties
   ├─→ Multiple applicants with same score
   └─→ Earlier submission gets better rank
```

### Example Ranking

```
Job: React Developer (100 max submissions)
Total applications: 85

After evaluation:
┌────┬──────────────┬───────┬──────────────┬────────────┐
│ ID │ Applicant    │ Score │ Submitted At │ Rank       │
├────┼──────────────┼───────┼──────────────┼────────────┤
│ 1  │ Alice        │ 95    │ 10:00 AM     │ 1 ✅ Short │
│ 2  │ Bob          │ 95    │ 10:05 AM     │ 2 ✅ Short │
│ 3  │ Charlie      │ 90    │ 09:30 AM     │ 3 ✅ Short │
│ 4  │ Diana        │ 85    │ 11:00 AM     │ 4 ✅ Short │
│ ... │ ...          │ ...   │ ...          │ ...        │
│ 50 │ Zoe          │ 65    │ 02:00 PM     │ 50 ✅ Short│
│ 51 │ Admin        │ 62    │ 03:00 PM     │ 51 ❌      │
│ ... │ ...          │ ...   │ ...          │ ...        │
│ 85 │ Yuki         │ 40    │ 04:00 PM     │ 85 ❌      │
└────┴──────────────┴───────┴──────────────┴────────────┘

Company sees:
- Top 50 shortlisted automatically
- Remaining 35 not shortlisted
- Scores and ranks visible
```

## Database Indexing Strategy

### Current Indexes

```javascript
// User Collection
db.users.createIndex({ email: 1 }, { unique: true })
  └─→ Fast email lookup during login

// Job Collection
db.jobs.createIndex({ companyId: 1, isActive: 1 })
  └─→ Fast company job lookup

// Application Collection
db.applications.createIndex({ jobId: 1, applicantId: 1 }, { unique: true })
  └─→ Prevent duplicate applications

db.applications.createIndex({ jobId: 1, status: 1 })
  └─→ Fast filter by job and status

db.applications.createIndex({ applicantId: 1 })
  └─→ Fast applicant application lookup

// Submission Collection
db.submissions.createIndex({ applicationId: 1 })
  └─→ Fast submission lookup
```

### Future Optimization Indexes

```javascript
// For analytics queries
db.applications.createIndex({ createdAt: 1 })
  └─→ Time-based analytics

// For ranking queries
db.applications.createIndex({ jobId: 1, score: -1, submittedAt: 1 })
  └─→ Fast ranking calculation

// For real-time feeds
db.applications.createIndex({ jobId: 1, status: 1, submittedAt: -1 })
  └─→ Fast recent activity lookup
```

## Security Architecture

### Password Security

```
User registers with password
  │
  ├─→ Backend receives plaintext password
  │
  ├─→ bcryptjs: hash(password, saltRounds=10)
  │   ├─→ Generate random salt
  │   └─→ Hash password with salt
  │
  ├─→ Store ONLY hashed password in DB
  │   └─→ Never store plaintext
  │
  ├─→ User logs in
  │   └─→ bcryptjs: compare(plaintext, hash)
  │   └─→ Returns true/false
  │
  └─→ Never return password in response
      └─→ Use user.toJSON() to exclude
```

### JWT Security

```
Token Generation
  ├─→ Payload: { id, email, role }
  │   └─→ No sensitive data
  │
  ├─→ Sign with JWT_SECRET
  │   └─→ Ensure strong secret in production
  │   └─→ Rotate secret periodically
  │
  └─→ Expiry: 7 days
      └─→ User must re-login after expiry
      └─→ Can implement refresh tokens for UX

Token Usage
  ├─→ Frontend stores in localStorage
  │   ├─→ Vulnerable to XSS
  │   └─→ Alternative: httpOnly cookie
  │
  ├─→ Send in Authorization header
  │   └─→ Authorization: Bearer <token>
  │
  ├─→ Backend verifies signature
  │   └─→ If tampered: Invalid signature error
  │   └─→ If expired: Token expired error
  │
  └─→ Extract payload: req.user
      └─→ Use for authorization checks
```

### File Upload Security

```
Resume Upload
  ├─→ Frontend validates
  │   ├─→ File type: PDF, DOC, DOCX
  │   └─→ File size: < 5MB
  │
  ├─→ Backend validates
  │   ├─→ Check MIME type
  │   ├─→ Check file extension
  │   ├─→ Check file size
  │   └─→ Scan for malware (future)
  │
  ├─→ Save to disk
  │   ├─→ Generate unique filename
  │   ├─→ Store in /uploads directory
  │   └─→ Store path in database
  │
  ├─→ Serve with restrictions
  │   ├─→ Only authenticated users
  │   ├─→ Only own resume
  │   └─→ Serve as attachment (not inline)
  │
  └─→ Regular cleanup
      └─→ Delete old/unused files
```

## Error Handling Strategy

### Error Response Format

```javascript
// Success
{ success: true, message: "...", data: {...} }

// Client Error (4xx)
{ success: false, message: "Descriptive error message" }

// Server Error (5xx)
{ success: false, message: "Internal server error" }
```

### Common Error Codes

```
200 OK - Request successful
201 Created - Resource created
400 Bad Request - Invalid input
401 Unauthorized - No token/invalid token
403 Forbidden - Insufficient permissions
404 Not Found - Resource not found
409 Conflict - Duplicate/constraint violation
500 Internal Server Error - Server error
```

## Performance Considerations

### Current Optimizations

- MongoDB compound indexes
- Socket.IO rooms for targeted broadcasts
- Multer streaming for file uploads
- JWT tokens (no session storage)

### Future Optimizations

- Redis caching for job listings
- Pagination for large result sets
- Database query optimization
- Frontend code splitting
- Image compression for resumes
- API response compression (gzip)
- Rate limiting on endpoints
- Query result caching

## Scalability Architecture

### Horizontal Scaling Strategy

```
Load Balancer
  │
  ├─→ Backend Server 1 (Port 5000)
  ├─→ Backend Server 2 (Port 5001)
  ├─→ Backend Server 3 (Port 5002)
  │
  └─→ Shared MongoDB
  └─→ Redis for sessions/cache
  └─→ Socket.IO adapter (Redis Adapter)
```

### Database Scalability

- Sharding by companyId for multi-tenant scenarios
- Read replicas for analytics queries
- TTL indexes for temporary data cleanup

## Deployment Architecture

### Development

```
localhost:3000 ← Frontend
localhost:5000 ← Backend
localhost:27017 ← MongoDB
```

### Production

```
CDN ← Static Assets
  │
  ├→ Vercel/Netlify ← Frontend
  │
  ├→ AWS/Heroku ← Backend
  │    ├→ Load Balancer
  │    ├→ App Servers
  │    ├→ Redis Cache
  │    └→ MongoDB Atlas
  │
  └→ CloudFlare ← DNS/Security
```

---

This architecture supports the complete workflow from company verification through applicant ranking and shortlisting with real-time updates.
