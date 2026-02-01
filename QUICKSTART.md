# Quick Start Guide - SkillHub Platform

## 5-Minute Quick Start

### Step 1: Setup Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend starts on `http://localhost:5000`

### Step 2: Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend opens on `http://localhost:3000`

### Step 3: Test the Platform

#### Test Data Flow

**1. Create Admin Account (via direct DB insertion or use created account)**
```bash
POST http://localhost:5000/api/auth/register
{
  "firstName": "Admin",
  "lastName": "User",
  "email": "admin@skillhub.com",
  "password": "admin123",
  "role": "admin"
}
```

**2. Create Company Account**
```bash
POST http://localhost:5000/api/auth/register
{
  "firstName": "John",
  "lastName": "Company",
  "email": "company@techcorp.com",
  "password": "company123",
  "role": "company",
  "companyName": "Tech Corporation"
}
```

**3. Create Applicant Account**
```bash
POST http://localhost:5000/api/auth/register
{
  "firstName": "Jane",
  "lastName": "Applicant",
  "email": "jane@email.com",
  "password": "applicant123",
  "role": "applicant"
}
```

**4. Login as Company**
```bash
POST http://localhost:5000/api/auth/login
{
  "email": "company@techcorp.com",
  "password": "company123"
}
Response:
{
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Save the token for next requests.

**5. Company Posts a Job**
```bash
POST http://localhost:5000/api/company/jobs
Headers: Authorization: Bearer <token>
{
  "jobTitle": "Senior React Developer",
  "jobDescription": "Build scalable web applications",
  "jobType": "Full-time",
  "assignmentType": "MCQ",
  "maxSubmissions": 100,
  "location": "New York",
  "requiredSkills": ["React", "JavaScript", "Node.js"]
}
```

Save the jobId from response.

**6. Login as Applicant & Upload Resume**
```bash
POST http://localhost:5000/api/auth/login
{
  "email": "jane@email.com",
  "password": "applicant123"
}
```

Save the token.

**7. Upload Resume**
```bash
POST http://localhost:5000/api/applicant/resume
Headers: 
  - Authorization: Bearer <applicant_token>
  - Content-Type: multipart/form-data
Body: resume: <file>
```

**8. Browse Jobs & See Live Count**
```bash
GET http://localhost:5000/api/jobs
Response: Shows all jobs with currentSubmissions/maxSubmissions
```

**9. Apply for Job**
```bash
POST http://localhost:5000/api/applicant/jobs/<jobId>/apply
Headers: Authorization: Bearer <applicant_token>
```

**10. Create Assessment**
```bash
POST http://localhost:5000/api/assessment/create
Headers: Authorization: Bearer <company_token>
{
  "jobId": "<jobId>",
  "title": "React Assessment",
  "description": "Test your React knowledge",
  "duration": 45,
  "questions": [
    {
      "questionId": "q1",
      "question": "What is JSX?",
      "type": "MCQ",
      "options": [
        "JavaScript XML",
        "Java Server Extension",
        "JavaScript Extra"
      ],
      "correctAnswer": "JavaScript XML",
      "marks": 1,
      "difficulty": "easy"
    }
  ]
}
```

**11. Get Applications & See Shortlisted**
```bash
GET http://localhost:5000/api/company/jobs/<jobId>/applications
Headers: Authorization: Bearer <company_token>

GET http://localhost:5000/api/company/jobs/<jobId>/shortlisted
Headers: Authorization: Bearer <company_token>
Response: Top 50 candidates sorted by score and time
```

**12. Applicant Submits Assessment**
```bash
POST http://localhost:5000/api/assessment/submit
Headers: Authorization: Bearer <applicant_token>
{
  "applicationId": "<applicationId>",
  "assignmentId": "<assignmentId>",
  "answers": [
    {
      "questionId": "q1",
      "answer": "JavaScript XML"
    }
  ]
}
```

**13. Check Rank & Score**
```bash
GET http://localhost:5000/api/applicant/applications/<applicationId>
Headers: Authorization: Bearer <applicant_token>
Response: Shows score and rank
```

## Database Setup

### MongoDB Local Setup

**Windows:**
```bash
# Download from https://www.mongodb.com/try/download/community
# Or use Chocolatey
choco install mongodb-community

# Start MongoDB
mongod
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### MongoDB Atlas Cloud Setup (Alternative)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free tier cluster
3. Get connection string
4. Update .env:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skill-assessment
   ```

## Testing Endpoints with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@email.com",
    "password": "password123",
    "role": "applicant"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@email.com",
    "password": "password123"
  }'
```

### Get All Jobs
```bash
curl -X GET http://localhost:5000/api/jobs
```

### Post Job (with token)
```bash
curl -X POST http://localhost:5000/api/company/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "jobTitle": "Developer",
    "jobDescription": "Exciting opportunity",
    "jobType": "Full-time",
    "assignmentType": "MCQ",
    "maxSubmissions": 50,
    "location": "Remote"
  }'
```

## Real-Time Features Demo

Open browser console on applicant portal and company portal in separate tabs:

```javascript
// This happens automatically
// Watch the live application count update in real-time
// as new applicants apply for the job
```

## Common Issues & Solutions

### Issue: "Cannot find module 'dotenv'"
**Solution:**
```bash
cd backend
npm install dotenv
```

### Issue: "MongoDB connection refused"
**Solution:** Make sure MongoDB is running
```bash
mongod
```

### Issue: "Token expired"
**Solution:** Login again to get a new token

### Issue: "Resume upload fails"
**Solution:** Ensure file is PDF or DOC format and < 5MB

### Issue: "Cannot apply to job"
**Solution:** Upload resume first via `/api/applicant/resume`

## API Response Examples

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description here"
}
```

### User Model (Response)
```json
{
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
  "isActive": true,
  "createdAt": "2024-02-01T09:00:00Z",
  "updatedAt": "2024-02-01T10:00:00Z"
}
```

### Job Model (Response)
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "roleId": "550e8400-e29b-41d4-a716-446655440000",
  "companyId": "507f1f77bcf86cd799439013",
  "jobTitle": "React Developer",
  "jobDescription": "Build modern web apps",
  "requiredSkills": ["React", "JavaScript"],
  "assignmentType": "MCQ",
  "maxSubmissions": 100,
  "currentSubmissions": 45,
  "location": "NYC",
  "jobType": "Full-time",
  "isActive": true,
  "createdAt": "2024-02-01T09:00:00Z"
}
```

## Performance Tips

- Use pagination for large job lists (to be implemented)
- Cache job listings in frontend
- Use lazy loading for images
- Enable gzip compression on server
- Use CDN for static assets

## Security Reminders

⚠️ **Before Production:**
1. Change JWT_SECRET to a strong random key
2. Enable HTTPS/TLS
3. Add rate limiting to API endpoints
4. Set secure CORS origin
5. Enable database encryption
6. Use environment variables for sensitive data
7. Implement API key authentication
8. Add request validation
9. Enable CSRF protection
10. Implement monitoring & logging

## Next Steps

1. ✅ Clone and run this project locally
2. ✅ Test all endpoints with Postman
3. ✅ Explore the database schemas
4. ✅ Customize assessment questions
5. ✅ Deploy to production
6. ✅ Monitor with analytics dashboard

## Support & Help

- Check logs: `console` output in backend terminal
- Check MongoDB: `mongosh` in terminal
- Check frontend errors: Browser DevTools → Console
- API documentation: See README.md

## Need Help?

1. Check the error message carefully
2. Verify .env configuration
3. Ensure MongoDB is running
4. Check network tab in DevTools
5. Review server logs

---

Happy coding! 🚀
