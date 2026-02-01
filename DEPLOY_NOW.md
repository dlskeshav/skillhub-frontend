# Deploy SkillHub - SIMPLEST FREE METHOD

**No complicated setup. Just copy-paste and click.**

**Platform: Replit (Backend) + Vercel (Frontend) + MongoDB (Database)**

---

## 🎯 SIMPLEST OPTION

| Service | What | Cost | Setup |
|---------|------|------|--------|
| **Replit** | Backend | FREE | 5 min |
| **Vercel** | Frontend | FREE | 5 min |
| **MongoDB** | Database | FREE | 5 min |

---

## PART 1: Setup MongoDB Atlas (Database) - 5 minutes

### Step 1: Create Free MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click **Sign Up**
3. Enter email and password
4. Verify email

### Step 2: Create Free Database
1. Click **Create a Deployment**
2. Select **M0 Sandbox** (Free tier)
3. Choose Cloud Provider: **AWS**
4. Select Region: **us-east-1** (or closest to you)
5. Click **Create Deployment**

### Step 3: Create Database User
1. Click **Security** → **Database Access**
2. Click **Add New Database User**
3. Username: `skillhub`
4. Password: **Generate Secure Password** (copy this!)
5. Click **Create Database User**

### Step 4: Get Connection String
1. Click **Deployment** → **Databases**
2. Click **Connect**
3. Select **Connect your application**
4. Choose **Node.js** driver
5. **Copy the connection string** - looks like:
```
mongodb+srv://skillhub:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority
```
6. Replace `<password>` with the password you created
7. Keep this safe - you'll need it!

✅ **MongoDB is ready!**

---

## PART 2: Deploy Backend to Replit (5 minutes) - SIMPLEST!

### Why Replit?
- ✅ **ZERO SETUP** - Just copy & paste
- ✅ Click Run
- ✅ Instant public URL
- ✅ Perfect for Node.js

### Step 1: Create Replit Account
1. Go to https://replit.com
2. Click **Sign up**
3. Click **Sign up with Google** (easiest)
4. Verify

### Step 2: Create Node.js Replit
1. Click **Create Repl**
2. Language: Select **Node.js**
3. Name: `skillhub-backend`
4. Click **Create Repl**

### Step 3: Create Folder Structure
In Replit left Files panel, create these folders:
- `models`
- `controllers`
- `routes`
- `middleware`
- `utils`
- `config`

### Step 4: Copy Backend Files

**From your computer** (`d:\myfullstackproject\backend\`), copy these files to Replit:

**Main:**
- `server.js` → root

**Config:**
- `config/db.js` → `/config`

**Models (all to `/models`):**
- `User.js`, `Job.js`, `Application.js`, `Assignment.js`, `Submission.js`

**Controllers (all to `/controllers`):**
- `authController.js`, `companyController.js`, `applicantController.js`, `assessmentController.js`, `adminController.js`

**Routes (all to `/routes`):**
- `auth.js`, `jobs.js`, `company.js`, `applicant.js`, `assessment.js`, `admin.js`

**Middleware (all to `/middleware`):**
- `auth.js`, `upload.js`

**Utils:**
- `helpers.js` → `/utils`

### Step 5: Copy package.json
1. Open your `backend/package.json`
2. Copy entire content
3. In Replit, click `package.json`
4. Replace with copied content

### Step 6: Create .env File
In Replit:
1. Click **+ Add file**
2. Name: `.env`
3. Paste:

```env
MONGODB_URI=mongodb+srv://skillhub:YOUR_PASSWORD@cluster0.mongodb.net/?retryWrites=true&w=majority
JWT_SECRET=SuperSecretKey123!@#$%^&*()
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://skillhub-abc.vercel.app
```

**REPLACE:**
- `YOUR_PASSWORD` = MongoDB password
- `skillhub-abc.vercel.app` = update later with Vercel URL

### Step 7: Install Dependencies
Terminal (bottom of Replit):
```bash
npm install
```

Wait for install (1-2 minutes)

### Step 8: Run Backend
Click big green **Run** button

Should show:
```
Server running on port 5000
Connected to MongoDB
```

### Step 9: Get Public URL
At top of Replit window, you'll see a URL:
```
https://skillhub-backend.replit.dev
```

**Save this URL!** 🎉

✅ **Backend is live!**

---

---

## PART 3: Deploy Frontend to Vercel - 5 minutes

### Step 1: Push Frontend to GitHub

Open terminal:
```bash
cd d:\myfullstackproject\frontend

git init
git add .
git commit -m "Frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/skillhub-frontend.git
git push -u origin main
```

**Replace `YOUR_USERNAME`**

### Step 2: Deploy to Vercel
1. Go to https://vercel.com/new
2. Click **Import Git Repository**
3. Paste: `https://github.com/YOUR_USERNAME/skillhub-frontend.git`
4. Click **Import**
5. Click **Deploy**

Wait 3-5 minutes

### Step 3: Add Environment Variable
1. Click **Continue to Dashboard**
2. Click **Settings** → **Environment Variables**
3. Add:
   - Name: `REACT_APP_API_URL`
   - Value: `https://skillhub-backend.replit.dev`
4. Click **Save**
5. Go to **Deployments** → **Redeploy**

Wait 2 minutes

### Step 4: Get Frontend URL
When done:
```
https://skillhub-xyz.vercel.app
```

✅ **Frontend is live!**

---

## PART 4: Connect & Test (2 minutes)

### Update Replit with Frontend URL
1. Go back to Replit
2. Click `.env`
3. Change: `FRONTEND_URL=https://skillhub-xyz.vercel.app`
4. Save (Ctrl+S)

✅ **Connected!**

### Test Everything
1. Open: `https://skillhub-xyz.vercel.app`
2. Click **Register**
3. Fill form and submit
4. Should work!

✅ **Live and working!**

---

## Your URLs

| Service | URL |
|---------|-----|
| **Frontend** | `https://skillhub-xyz.vercel.app` |
| **Backend** | `https://skillhub-backend.replit.dev` |

---

## Keep Backend Alive (Important!)

Replit sleeps after 1 hour. Use UptimeRobot to keep it awake:

1. Go to https://uptimerobot.com
2. Sign up (free)
3. Click **+ Add Monitor**
4. URL: `https://skillhub-backend.replit.dev/api/jobs`
5. Check every 5 minutes
6. Save

---

## Troubleshooting

### "Cannot connect to backend"
1. Check Replit is running (green **Run** button)
2. Check MongoDB IP: Network Access → **Allow Anywhere**
3. Check `.env` has correct MONGODB_URI

### "MongoDB connection failed"
1. Check password in MONGODB_URI
2. Check database user created
3. Check IP whitelisted

### "Frontend shows blank page"
1. Press F12 (browser console)
2. Check for errors
3. Verify `REACT_APP_API_URL` in Vercel
4. Redeploy frontend

---

## Summary

✅ **20 minutes total**
✅ **$0 cost**
✅ **Super simple**
✅ **Works perfectly**

---

## Done! 🎉

Your app is live and ready to share! 🚀
