# Deploy SkillHub NOW - Free, No Credit Card Required

**Heroku now requires credit card. Use these FREE alternatives instead!**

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

## PART 2: Deploy Backend to Railway (FREE - No Credit Card!) - 15 minutes

### Why Railway?
- ✅ Free tier available
- ✅ No credit card needed
- ✅ Easy to deploy
- ✅ Node.js friendly

### Step 1: Create Railway Account
1. Go to https://railway.app
2. Click **Sign Up**
3. Click **Login with GitHub** (easiest)
4. Authorize and sign up

### Step 2: Push Code to GitHub
```bash
cd d:\myfullstackproject

git init
git add .
git commit -m "SkillHub MERN Application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/skillhub.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your GitHub username**

### Step 3: Create New Project on Railway
1. Go to https://railway.app/dashboard
2. Click **+ New Project**
3. Click **Deploy from GitHub repo**
4. Select your `skillhub` repository
5. Click **Deploy**

### Step 4: Configure Backend Service
1. Railway auto-detects `package.json` in backend folder
2. Click **Backend** service
3. Go to **Settings** → **Root Directory**: set to `backend`
4. Go to **Environment** and add variables:

```
NODE_ENV=production
JWT_SECRET=SuperSecretKey123!@#$%^&*()(Change-This-Later)
MONGODB_URI=mongodb+srv://skillhub:YOUR_PASSWORD@cluster0.mongodb.net/?retryWrites=true&w=majority
FRONTEND_URL=https://your-frontend-url-here.vercel.app
PORT=5000
```

**Replace:**
- `YOUR_PASSWORD` with your MongoDB password
- `your-frontend-url-here` with your Vercel URL (do this after frontend deploy)

### Step 5: Deploy
- Railway auto-deploys after you push to GitHub
- Wait 2-3 minutes for deployment
- Go to **Railway Dashboard**
- Click your project
- Find **Deployments** tab
- Copy the public URL (looks like: `https://skillhub-production-xxxxx.railway.app`)

✅ **Backend is live!**

**Save your backend URL:** `https://skillhub-production-xxxxx.railway.app`

---

## ALTERNATIVE: Deploy Backend to Render (Also FREE) - 15 minutes

If Railway has issues, use **Render** instead:

### Step 1: Create Render Account
1. Go to https://render.com
2. Click **Sign Up**
3. Click **Sign up with GitHub**

### Step 2: Create Web Service
1. Click **+ New** → **Web Service**
2. Connect your GitHub repository
3. Select branch: `main`
4. Root directory: `backend`

### Step 3: Configure
- Name: `skillhub-api`
- Runtime: `Node`
- Build command: `npm install`
- Start command: `node server.js`

### Step 4: Set Environment Variables
- Go to **Environment**
- Add all variables:
```
NODE_ENV=production
JWT_SECRET=SuperSecretKey123!@#$%^&*()
MONGODB_URI=mongodb+srv://skillhub:YOUR_PASSWORD@cluster0.mongodb.net/?retryWrites=true&w=majority
FRONTEND_URL=https://your-frontend-url.vercel.app
PORT=5000
```

### Step 5: Deploy
- Click **Deploy**
- Wait 3-5 minutes
- Your URL: `https://skillhub-api.onrender.com`

✅ **Backend is live!**

---

## PART 3: Deploy Frontend to Vercel - 10 minutes

### Prerequisites
- GitHub repository (already pushed above)

### Step 1: Create Vercel Account
1. Go to https://vercel.com/signup
2. Click **Continue with GitHub**
3. Authorize and sign up

### Step 2: Deploy Frontend
1. Go to https://vercel.com/new
2. Click **Import Git Repository**
3. Paste: `https://github.com/YOUR_USERNAME/skillhub.git`
4. Click **Import**
5. Select **Root Directory**: `frontend`
6. Click **Deploy**

**Wait for deployment (~3-5 minutes)**

### Step 3: Add Environment Variable
1. Go to your Vercel project
2. Click **Settings** → **Environment Variables**
3. Add new variable:
   - Name: `REACT_APP_API_URL`
   - Value: `https://skillhub-production-xxxxx.railway.app` (or your Render URL)
4. Click **Save**
5. Go to **Deployments** → Click **Redeploy** on latest

**Wait for redeployment (~2 minutes)**

### Step 4: Get Frontend URL
In Vercel dashboard, copy the **Production URL** (looks like):
```
https://skillhub-xyz123.vercel.app
```

✅ **Frontend is live!**

---

## PART 4: Connect Everything - 5 minutes

### Step 1: Update Backend with Frontend URL

**If using Railway:**
1. Go to Railway dashboard
2. Click **Backend** service
3. Click **Environment**
4. Update `FRONTEND_URL` to your Vercel URL
5. Click save (auto-redeploys)

**If using Render:**
1. Go to Render dashboard
2. Click **skillhub-api**
3. Go to **Environment**
4. Update `FRONTEND_URL` to your Vercel URL
5. Click save (auto-redeploys)

### Step 2: Test Connection
Give it 2-3 minutes to redeploy, then:

Open frontend URL and try to login - should work!

✅ **Everything is connected!**

---

## PART 5: Test Your Application - 5 minutes

### Test 1: Check Backend API
Open in browser:
```
https://skillhub-production-xxxxx.railway.app/api/jobs
```

Should return: `[]` (empty array is OK)

### Test 2: Check Frontend
Open browser:
```
https://skillhub-xyz123.vercel.app
```

Should see:
- SkillHub homepage
- Login/Register buttons
- Feature cards

### Test 3: Register Account
1. Click **Register**
2. Choose role: **Company** or **Applicant**
3. Fill form
4. Click **Register**

Should see: Success message + redirect to dashboard

### Test 4: Login
1. Go back to **Login**
2. Enter email and password
3. Click **Login**

Should see: Dashboard with features

✅ **Application is working!**

---

## URLs to Remember

| Service | URL |
|---------|-----|
| **Frontend** | `https://skillhub-xyz123.vercel.app` |
| **Backend** | `https://skillhub-production-xxxxx.railway.app` |
| **Database** | `mongodb+srv://skillhub:...@cluster0.mongodb.net/...` |
| **GitHub** | `https://github.com/YOUR_USERNAME/skillhub` |

---

## Troubleshooting

### Backend Not Starting
**Railway:** Click **Deployment** → **View Logs**
**Render:** Click **Logs** tab

Look for errors, usually:
- Missing MONGODB_URI
- Wrong environment variables
- Typo in MongoDB password

### Frontend Showing "Cannot connect to API"
- Check `REACT_APP_API_URL` in Vercel Settings
- Make sure it's the correct backend URL
- Redeploy frontend after changing

### MongoDB Connection Failed
- Check username/password in MONGODB_URI
- Make sure IP address is whitelisted (Network Access → Allow Anywhere for testing)
- Verify cluster is created and user is added

### 502 Bad Gateway
- Might be rebuilding, wait 2-3 minutes
- Check deployment logs

---

## Free Tier Limits

### Railway
- 5 projects free
- 500 hours/month (plenty for hobby)
- 10 GB bandwidth free

### Render
- 1 web service free
- Auto-spins down if inactive (5 seconds to restart)
- Good for testing/learning

### Vercel
- Unlimited deployments
- Unlimited projects
- Global CDN included

### MongoDB Atlas
- 512 MB storage
- 100,000 read/write operations/month
- Good for small projects

---

## Next Steps

1. ✅ Deploy backend to Railway or Render
2. ✅ Deploy frontend to Vercel
3. ✅ Update environment variables
4. ✅ Test all features
5. ✅ Share URLs with friends/recruiters
6. ✅ Review [ARCHITECTURE.md](ARCHITECTURE.md) for customization

---

## Security Notes for Production

Before sharing with recruiters:

1. **Change JWT_SECRET** to something very strong
2. **Restrict MongoDB IP** (not "Allow Anywhere") - use specific IP
3. **Enable HTTPS** (auto-enabled on Railway/Render/Vercel)
4. **Add input validation** to all forms
5. **Rate limit API** endpoints

---

## Deployed! 🎉

Your application is now **live and accessible worldwide!**

Share your URLs:
- **Frontend:** `https://skillhub-xyz123.vercel.app`
- **GitHub:** `https://github.com/YOUR_USERNAME/skillhub`

**Total Time: ~45 minutes** ⏱️

**No credit card required!** 🎊

Good luck! 🚀
