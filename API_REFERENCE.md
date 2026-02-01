# SkillHub - Complete API Reference

## Base URL
```
Production: https://skillhub-api.herokuapp.com
Development: http://localhost:5000
```

## Authentication Header
All protected endpoints require:
```
Authorization: Bearer <jwt_token>
```

---

## 📋 Authentication Endpoints

### 1. Register User
```
POST /api/auth/register
Content-Type: application/json

Request:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@email.com",
  "password": "securepassword123",
  "role": "applicant",  // "applicant" | "company" | "admin"
  "companyName": "Tech Corp"  // required if role = "company"
}

Success Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@email.com",
    "role": "applicant",
    "isActive": true,
    "createdAt": "2024-02-01T09:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Error Response (400):
{
  "success": false,
  "message": "Email already registered"
}
```

### 2. Login User
```
POST /api/auth/login
Content-Type: application/json

Request:
{
  "email": "john@email.com",
  "password": "securepassword123"
}

Success Response (200):
{
  "success": true,
  "message": "Login successful",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@email.com",
    "role": "applicant",
    "isActive": true
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

Error Response (401):
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 3. Get User Profile
```
GET /api/auth/profile
Authorization: Bearer <token>

Success Response (200):
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@email.com",
    "phone": "+1234567890",
    "role": "applicant",
    "resume": {
      "filename": "resume-123456.pdf",
      "path": "/uploads/resume-123456.pdf",
      "uploadedAt": "2024-02-01T10:00:00Z"
    },
    "skills": ["React", "Node.js"],
    "experience": "3 years",
    "isActive": true
  }
}

Error Response (401):
{
  "success": false,
  "message": "Invalid token"
}
```

### 4. Update User Profile
```
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

Request:
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "skills": ["React", "Node.js", "MongoDB"],
  "experience": "4 years"
}

Success Response (200):
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

## 🏢 Company Endpoints

### 1. Create Job Posting
```
POST /api/company/jobs
Authorization: Bearer <company_token>
Content-Type: application/json

Request:
{
  "jobTitle": "Senior React Developer",
  "jobDescription": "We're looking for an experienced React developer...",
  "jobType": "Full-time",  // "Full-time" | "Part-time" | "Internship" | "Contract"
  "assignmentType": "MCQ",  // "MCQ" | "Coding" | "CaseStudy" | "Mixed"
  "maxSubmissions": 100,
  "location": "New York, NY",
  "requiredSkills": ["React", "JavaScript", "Node.js"],
  "experience": "3+ years",
  "salaryRange": {
    "min": 100000,
    "max": 150000
  }
}

Success Response (201):
{
  "success": true,
  "message": "Job posted successfully",
  "job": {
    "_id": "507f1f77bcf86cd799439012",
    "roleId": "550e8400-e29b-41d4-a716-446655440000",
    "companyId": "507f1f77bcf86cd799439013",
    "jobTitle": "Senior React Developer",
    "jobDescription": "We're looking...",
    "currentSubmissions": 0,
    "maxSubmissions": 100,
    "isActive": true,
    "createdAt": "2024-02-01T09:00:00Z"
  }
}
```

### 2. Get Company's Jobs
```
GET /api/company/jobs
Authorization: Bearer <company_token>

Success Response (200):
{
  "success": true,
  "jobs": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "roleId": "550e8400-e29b-41d4-a716-446655440000",
      "jobTitle": "Senior React Developer",
      "jobType": "Full-time",
      "location": "New York, NY",
      "currentSubmissions": 25,
      "maxSubmissions": 100,
      "isActive": true
    },
    { ... }
  ]
}
```

### 3. Get Job Applications
```
GET /api/company/jobs/:jobId/applications
Authorization: Bearer <company_token>

Success Response (200):
{
  "success": true,
  "applications": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "jobId": { ... },
      "applicantId": {
        "_id": "507f1f77bcf86cd799439015",
        "firstName": "Jane",
        "lastName": "Smith",
        "email": "jane@email.com"
      },
      "status": "evaluated",
      "score": 85,
      "rank": 5,
      "isShortlisted": true,
      "appliedAt": "2024-02-01T10:00:00Z"
    },
    { ... }
  ]
}
```

### 4. Get Application Count
```
GET /api/company/jobs/:jobId/application-count
Authorization: Bearer <company_token>

Success Response (200):
{
  "success": true,
  "applicationCount": 45,
  "maxSubmissions": 100,
  "currentSubmissions": 45
}
```

### 5. Get Shortlisted Candidates (Top 50)
```
GET /api/company/jobs/:jobId/shortlisted
Authorization: Bearer <company_token>

Success Response (200):
{
  "success": true,
  "shortlistedCandidates": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "applicantId": {
        "firstName": "Alice",
        "lastName": "Johnson",
        "email": "alice@email.com"
      },
      "score": 95,
      "rank": 1,
      "submittedAt": "2024-02-01T10:00:00Z"
    },
    {
      "_id": "507f1f77bcf86cd799439016",
      "applicantId": {
        "firstName": "Bob",
        "lastName": "Wilson",
        "email": "bob@email.com"
      },
      "score": 92,
      "rank": 2,
      "submittedAt": "2024-02-01T10:05:00Z"
    }
    // ... up to 50 candidates
  ]
}
```

---

## 👤 Applicant Endpoints

### 1. Upload Resume
```
POST /api/applicant/resume
Authorization: Bearer <applicant_token>
Content-Type: multipart/form-data

Request:
Form data:
- resume: <file> (PDF or DOC, max 5MB)

Success Response (200):
{
  "success": true,
  "message": "Resume uploaded successfully",
  "resume": {
    "filename": "resume-123456.pdf",
    "path": "/uploads/resume-123456.pdf",
    "uploadedAt": "2024-02-01T10:00:00Z"
  }
}

Error Response (400):
{
  "success": false,
  "message": "Only PDF and DOC files are allowed"
}
```

### 2. Get All Jobs (Browse)
```
GET /api/jobs

Success Response (200):
{
  "success": true,
  "jobs": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "roleId": "550e8400-e29b-41d4-a716-446655440000",
      "jobTitle": "Senior React Developer",
      "jobDescription": "We're looking for...",
      "jobType": "Full-time",
      "location": "New York, NY",
      "assignmentType": "MCQ",
      "requiredSkills": ["React", "JavaScript", "Node.js"],
      "currentSubmissions": 45,
      "maxSubmissions": 100,
      "companyId": {
        "_id": "507f1f77bcf86cd799439013",
        "companyName": "Tech Corporation"
      }
    },
    { ... }
  ]
}
```

### 3. Get Job Details
```
GET /api/jobs/:jobId

Success Response (200):
{
  "success": true,
  "job": {
    "_id": "507f1f77bcf86cd799439012",
    "roleId": "550e8400-e29b-41d4-a716-446655440000",
    "jobTitle": "Senior React Developer",
    "jobDescription": "Full job description here...",
    "jobType": "Full-time",
    "location": "New York, NY",
    "assignmentType": "MCQ",
    "requiredSkills": ["React", "JavaScript", "Node.js"],
    "experience": "3+ years",
    "salaryRange": {
      "min": 100000,
      "max": 150000
    },
    "currentSubmissions": 45,
    "maxSubmissions": 100,
    "isActive": true
  }
}
```

### 4. Apply for Job
```
POST /api/applicant/jobs/:jobId/apply
Authorization: Bearer <applicant_token>

Success Response (201):
{
  "success": true,
  "message": "Applied successfully",
  "application": {
    "_id": "507f1f77bcf86cd799439014",
    "jobId": "507f1f77bcf86cd799439012",
    "applicantId": "507f1f77bcf86cd799439015",
    "status": "applied",
    "appliedAt": "2024-02-01T11:00:00Z",
    "resume": {
      "filename": "resume-123456.pdf",
      "path": "/uploads/resume-123456.pdf"
    }
  }
}

Error Response (400):
{
  "success": false,
  "message": "Resume not uploaded. Please upload resume first."
}

Error Response (409):
{
  "success": false,
  "message": "Already applied to this job"
}
```

### 5. Get My Applications
```
GET /api/applicant/applications
Authorization: Bearer <applicant_token>

Success Response (200):
{
  "success": true,
  "applications": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "jobId": {
        "_id": "507f1f77bcf86cd799439012",
        "jobTitle": "Senior React Developer",
        "companyName": "Tech Corp"
      },
      "status": "evaluated",
      "score": 85,
      "rank": 12,
      "isShortlisted": true,
      "appliedAt": "2024-02-01T11:00:00Z"
    },
    { ... }
  ]
}
```

### 6. Get Application Details
```
GET /api/applicant/applications/:applicationId
Authorization: Bearer <applicant_token>

Success Response (200):
{
  "success": true,
  "application": {
    "_id": "507f1f77bcf86cd799439014",
    "jobId": { ... },
    "applicantId": { ... },
    "submissionId": {
      "score": 85,
      "evaluation": {
        "totalMarks": 100,
        "marksObtained": 85,
        "percentage": 85,
        "questionEvaluations": [...]
      }
    },
    "status": "evaluated",
    "score": 85,
    "rank": 12,
    "isShortlisted": true
  }
}
```

### 7. Get Applicant Dashboard
```
GET /api/applicant/dashboard
Authorization: Bearer <applicant_token>

Success Response (200):
{
  "success": true,
  "dashboard": {
    "totalApplications": 5,
    "evaluatedApplications": 3,
    "shortlistedApplications": 2,
    "averageScore": "82.33",
    "recentApplications": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "jobId": "507f1f77bcf86cd799439012",
        "status": "evaluated",
        "score": 85
      },
      { ... }
    ]
  }
}
```

---

## 📝 Assessment Endpoints

### 1. Create Assignment
```
POST /api/assessment/create
Authorization: Bearer <company_token>
Content-Type: application/json

Request:
{
  "jobId": "507f1f77bcf86cd799439012",
  "title": "React Assessment",
  "description": "Test your React and JavaScript knowledge",
  "duration": 45,  // in minutes
  "questions": [
    {
      "questionId": "q1",
      "question": "What is JSX?",
      "type": "MCQ",
      "options": [
        "JavaScript XML",
        "Java Server Extension",
        "JavaScript Extra",
        "JSON Extra"
      ],
      "correctAnswer": "JavaScript XML",
      "marks": 1,
      "difficulty": "easy"
    },
    {
      "questionId": "q2",
      "question": "Write a function to reverse a string",
      "type": "Coding",
      "marks": 5,
      "difficulty": "medium",
      "codeTemplate": "function reverseString(s) {\n  // Your code here\n}",
      "testCases": [
        {
          "input": "hello",
          "expectedOutput": "olleh"
        },
        {
          "input": "world",
          "expectedOutput": "dlrow"
        }
      ]
    }
  ]
}

Success Response (201):
{
  "success": true,
  "message": "Assignment created successfully",
  "assignment": {
    "_id": "507f1f77bcf86cd799439017",
    "jobId": "507f1f77bcf86cd799439012",
    "title": "React Assessment",
    "duration": 45,
    "totalMarks": 6,  // auto-calculated: 1 + 5
    "questions": [...]
  }
}
```

### 2. Get Assignment
```
GET /api/assessment/:assignmentId

Success Response (200):
{
  "success": true,
  "assignment": {
    "_id": "507f1f77bcf86cd799439017",
    "title": "React Assessment",
    "description": "Test your React and JavaScript knowledge",
    "duration": 45,
    "totalMarks": 6,
    "questions": [
      {
        "questionId": "q1",
        "question": "What is JSX?",
        "type": "MCQ",
        "options": [...],
        "marks": 1
      },
      { ... }
    ]
  }
}
```

### 3. Submit Assignment
```
POST /api/assessment/submit
Authorization: Bearer <applicant_token>
Content-Type: application/json

Request:
{
  "applicationId": "507f1f77bcf86cd799439014",
  "assignmentId": "507f1f77bcf86cd799439017",
  "answers": [
    {
      "questionId": "q1",
      "answer": "JavaScript XML"
    },
    {
      "questionId": "q2",
      "answer": "function reverseString(s) {\n  return s.split('').reverse().join('');\n}"
    }
  ]
}

Success Response (201):
{
  "success": true,
  "message": "Assignment submitted successfully",
  "submission": {
    "_id": "507f1f77bcf86cd799439018",
    "status": "evaluated",
    "score": 85,
    "evaluation": {
      "totalMarks": 100,
      "marksObtained": 85,
      "percentage": 85,
      "questionEvaluations": [
        {
          "questionId": "q1",
          "marksObtained": 1,
          "feedback": "Correct"
        },
        {
          "questionId": "q2",
          "marksObtained": 4.8,
          "feedback": "Correct with minor optimizations"
        }
      ]
    }
  },
  "evaluation": {
    "totalMarks": 100,
    "marksObtained": 85,
    "percentage": 85
  }
}

Error Response (400):
{
  "success": false,
  "message": "Missing required fields"
}
```

### 4. Get Submission
```
GET /api/assessment/submission/:submissionId
Authorization: Bearer <applicant_token>

Success Response (200):
{
  "success": true,
  "submission": {
    "_id": "507f1f77bcf86cd799439018",
    "status": "evaluated",
    "score": 85,
    "submittedAt": "2024-02-01T12:00:00Z",
    "evaluation": {
      "totalMarks": 100,
      "marksObtained": 85,
      "percentage": 85,
      "questionEvaluations": [...]
    }
  }
}
```

---

## 🔐 Admin Endpoints

### 1. Get All Companies
```
GET /api/admin/companies
Authorization: Bearer <admin_token>

Success Response (200):
{
  "success": true,
  "companies": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "firstName": "John",
      "lastName": "CEO",
      "email": "ceo@techcorp.com",
      "companyName": "Tech Corporation",
      "verificationStatus": "verified",
      "jobCount": 5,
      "createdAt": "2024-02-01T09:00:00Z"
    },
    { ... }
  ]
}
```

### 2. Get Pending Verifications
```
GET /api/admin/companies/pending
Authorization: Bearer <admin_token>

Success Response (200):
{
  "success": true,
  "pendingCompanies": [
    {
      "_id": "507f1f77bcf86cd799439019",
      "firstName": "Jane",
      "lastName": "Founder",
      "email": "jane@startup.com",
      "companyName": "Startup Inc",
      "verificationStatus": "pending",
      "createdAt": "2024-02-01T10:00:00Z"
    }
  ]
}
```

### 3. Verify Company
```
PUT /api/admin/companies/:userId/verify
Authorization: Bearer <admin_token>
Content-Type: application/json

Request:
{
  "status": "verified"  // "verified" or "rejected"
}

Success Response (200):
{
  "success": true,
  "message": "Company verified successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439019",
    "companyName": "Startup Inc",
    "verificationStatus": "verified"
  }
}
```

### 4. Get Platform Analytics
```
GET /api/admin/analytics
Authorization: Bearer <admin_token>

Success Response (200):
{
  "success": true,
  "analytics": {
    "totalUsers": 1250,
    "totalApplicants": 1000,
    "totalCompanies": 200,
    "verifiedCompanies": 150,
    "totalJobs": 450,
    "totalApplications": 5000,
    "shortlistedApplications": 750,
    "completionRate": "15%",
    "jobsPerCompany": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "count": 5
      }
    ],
    "applicationsPerJob": [
      {
        "_id": "507f1f77bcf86cd799439012",
        "count": 125
      }
    ]
  }
}
```

### 5. Deactivate Job
```
PUT /api/admin/jobs/:jobId/deactivate
Authorization: Bearer <admin_token>

Success Response (200):
{
  "success": true,
  "message": "Job deactivated successfully",
  "job": {
    "_id": "507f1f77bcf86cd799439012",
    "jobTitle": "Senior React Developer",
    "isActive": false
  }
}
```

---

## 🔔 Real-Time Events (Socket.IO)

### Client Events (Send)
```javascript
// Join job updates room
socket.emit('joinJob', jobId)

// Leave job updates room
socket.emit('leaveJob', jobId)

// Notify about submission
socket.emit('notifySubmission', {
  jobId,
  applicationId,
  score
})
```

### Server Events (Receive)
```javascript
// Application count updated
socket.on('applicationCountUpdate', {
  jobId,
  currentSubmissions,
  maxSubmissions
})

// New submission received
socket.on('submissionUpdate', {
  applicationId,
  status,
  score
})

// New submission notification
socket.on('submissionNotification', {
  applicantId,
  jobId,
  applicationId,
  score
})
```

---

## 📊 Error Status Codes

```
200 OK - Request successful
201 Created - Resource created
400 Bad Request - Invalid input
401 Unauthorized - No/invalid token
403 Forbidden - No permission
404 Not Found - Resource not found
409 Conflict - Duplicate/constraint violation
500 Internal Server Error - Server error
```

---

## 🔗 Example Complete Workflow

### Step 1: Register as Company
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "CEO",
    "email": "john@techcorp.com",
    "password": "secure123",
    "role": "company",
    "companyName": "Tech Corporation"
  }'
```

### Step 2: Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@techcorp.com",
    "password": "secure123"
  }'
# Save the token from response
```

### Step 3: Post Job
```bash
curl -X POST http://localhost:5000/api/company/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "jobTitle": "React Developer",
    "jobDescription": "Exciting opportunity",
    "jobType": "Full-time",
    "assignmentType": "MCQ",
    "maxSubmissions": 50,
    "location": "New York"
  }'
# Save the jobId from response
```

### Step 4: View Applications
```bash
curl -X GET "http://localhost:5000/api/company/jobs/<JOB_ID>/applications" \
  -H "Authorization: Bearer <TOKEN>"
```

---

**This is the complete API reference. Happy building! 🚀**
