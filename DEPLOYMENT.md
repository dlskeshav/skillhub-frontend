# Deployment Guide - SkillHub

## Deployment Checklist

- [ ] Backend deployment (Heroku/AWS/DigitalOcean)
- [ ] Frontend deployment (Vercel/Netlify)
- [ ] Database migration (MongoDB Atlas)
- [ ] Environment variables configured
- [ ] SSL/HTTPS enabled
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] Monitoring & logging setup
- [ ] Backup strategy implemented

## Option 1: Deploy on Heroku (Backend)

### Prerequisites
- Heroku account
- Heroku CLI installed
- Git repository initialized

### Steps

**1. Prepare Backend**
```bash
cd backend

# Create Procfile
echo "web: node server.js" > Procfile

# Create app.json
cat > app.json <<EOF
{
  "name": "skillhub-backend",
  "description": "SkillHub API Server",
  "buildpacks": [
    {
      "url": "heroku/nodejs"
    }
  ],
  "env": {
    "NODE_ENV": {
      "value": "production"
    },
    "JWT_SECRET": {
      "description": "Strong JWT secret",
      "value": ""
    },
    "MONGODB_URI": {
      "description": "MongoDB connection string",
      "value": ""
    }
  }
}
EOF
```

**2. Login to Heroku**
```bash
heroku login
```

**3. Create Heroku App**
```bash
heroku create skillhub-api
```

**4. Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_super_secret_key_change_this
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/skill-assessment
heroku config:set FRONTEND_URL=https://your-frontend-url.vercel.app
```

**5. Deploy**
```bash
git push heroku main
```

**6. View Logs**
```bash
heroku logs --tail
```

**7. Open App**
```bash
heroku open
```

Your backend is now live at: `https://skillhub-api.herokuapp.com`

## Option 2: Deploy on AWS EC2 (Backend)

### Prerequisites
- AWS account
- EC2 instance (t2.micro eligible for free tier)
- SSH key pair

### Steps

**1. Launch EC2 Instance**
- AMI: Ubuntu 22.04 LTS
- Instance Type: t2.micro
- Security Groups: Allow SSH (22), HTTP (80), HTTPS (443), Custom TCP (5000)

**2. Connect to Instance**
```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

**3. Install Dependencies**
```bash
# Update system
sudo apt-get update
sudo apt-get upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB tools
sudo apt-get install -y build-essential git

# Install PM2 for process management
sudo npm install -g pm2
```

**4. Clone Repository**
```bash
cd /home/ubuntu
git clone https://github.com/your-username/skillhub.git
cd skillhub/backend
npm install
```

**5. Create .env File**
```bash
cat > .env <<EOF
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/skill-assessment
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-url.com
EOF
```

**6. Start with PM2**
```bash
pm2 start server.js --name "skillhub-api"
pm2 save
pm2 startup
```

**7. Setup Nginx Reverse Proxy**
```bash
sudo apt-get install nginx -y

sudo cat > /etc/nginx/sites-available/skillhub <<EOF
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

sudo ln -s /etc/nginx/sites-available/skillhub /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**8. Enable SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx -y
sudo certbot --nginx -d your-domain.com
```

Your backend is now live at: `https://your-domain.com`

## Option 3: Deploy Frontend on Vercel

### Prerequisites
- Vercel account
- GitHub repository with frontend code

### Steps

**1. Push Frontend to GitHub**
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/skillhub-frontend.git
git push -u origin main
```

**2. Deploy on Vercel**
- Go to https://vercel.com/new
- Import GitHub repository
- Select frontend folder as root directory
- Add environment variable: `REACT_APP_API_URL=https://your-backend-url.com`
- Click Deploy

**3. Configure Custom Domain**
- In Vercel dashboard: Settings → Domains
- Add your custom domain
- Update DNS records

Frontend is now live at: `https://your-frontend-url.com`

## Option 4: Deploy Frontend on Netlify

### Prerequisites
- Netlify account
- GitHub repository

### Steps

**1. Connect Repository**
- Go to https://app.netlify.com
- Click "New site from Git"
- Authorize and select repository

**2. Configure Build**
- Build command: `npm run build`
- Publish directory: `build`
- Add environment variable: `REACT_APP_API_URL=https://your-backend-url.com`

**3. Deploy**
- Click Deploy

Frontend is now live at: `https://your-netlify-domain.netlify.app`

## Database Setup - MongoDB Atlas (Cloud)

### Steps

**1. Create MongoDB Atlas Account**
- Go to https://www.mongodb.com/cloud/atlas
- Sign up for free account

**2. Create Cluster**
- Click "Create a Database"
- Select M0 Sandbox (free)
- Choose region closest to users
- Click "Create Cluster"

**3. Create Database User**
- Go to "Database Access"
- Click "Add New Database User"
- Username: skillhub
- Password: [Generate secure password]
- Click "Create Database User"

**4. Add IP Whitelist**
- Go to "Network Access"
- Click "Add IP Address"
- For testing: "Allow Access from Anywhere" (0.0.0.0/0)
- For production: Add specific IPs only

**5. Get Connection String**
- Click "Connect"
- Select "Connect your application"
- Copy connection string
- Replace <username> and <password>

Connection string:
```
mongodb+srv://skillhub:password@cluster0.mongodb.net/skill-assessment?retryWrites=true&w=majority
```

**6. Update Backend .env**
```env
MONGODB_URI=mongodb+srv://skillhub:password@cluster0.mongodb.net/skill-assessment
```

## Environment Variables Checklist

### Backend (.env)

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname

# Authentication
JWT_SECRET=use-a-very-strong-random-string-here
JWT_EXPIRE=7d

# CORS
FRONTEND_URL=https://your-frontend-url.com

# Email (optional, for future notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=app-password
```

### Frontend (.env.local or .env)

```env
REACT_APP_API_URL=https://your-backend-url.com
REACT_APP_SOCKET_URL=https://your-backend-url.com
```

## Production Security Checklist

### Backend Security

- [ ] Change JWT_SECRET to strong random value
- [ ] Enable HTTPS/TLS
- [ ] Set CORS to specific frontend URL only
- [ ] Enable rate limiting
- [ ] Add request validation
- [ ] Implement error logging
- [ ] Setup database backups
- [ ] Enable database encryption
- [ ] Implement API authentication keys
- [ ] Add security headers (Helmet.js)

**Implement Helmet.js:**
```bash
npm install helmet
```

```javascript
// In server.js
const helmet = require('helmet');
app.use(helmet());
```

### Frontend Security

- [ ] Use HTTPS only
- [ ] Enable Content Security Policy
- [ ] Never store sensitive data in localStorage
- [ ] Validate all inputs
- [ ] Sanitize HTML
- [ ] Keep dependencies updated
- [ ] Enable CORS only for backend

## Performance Optimization

### Backend

**1. Enable Compression**
```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

**2. Add Caching Headers**
```javascript
const cache = (req, res, next) => {
  if (req.method === 'GET') {
    res.set('Cache-Control', 'public, max-age=300'); // 5 minutes
  }
  next();
};

app.use(cache);
```

**3. Database Connection Pooling**
```javascript
// Already handled by Mongoose
```

### Frontend

**1. Build Optimization**
```bash
npm run build
# Check build size
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

**2. Enable Code Splitting**
```javascript
// Use React.lazy() for route-based splitting
const ApplicantDashboard = React.lazy(() => import('./pages/ApplicantDashboard'));
```

**3. Image Optimization**
```javascript
// Lazy load images
<img loading="lazy" src="image.jpg" />
```

## Monitoring & Logging

### Backend Monitoring

**1. Setup Error Tracking (Sentry)**
```bash
npm install @sentry/node
```

```javascript
const Sentry = require("@sentry/node");

Sentry.init({ dsn: "your-sentry-dsn" });

app.use(Sentry.Handlers.errorHandler());
```

**2. Setup Logging (Winston)**
```bash
npm install winston
```

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
```

### Frontend Monitoring

**1. Setup Analytics (Google Analytics)**
```bash
npm install react-ga4
```

```javascript
import ReactGA from "react-ga4";

ReactGA.initialize("G-YOUR-MEASUREMENT-ID");
```

**2. Setup Error Tracking (Sentry)**
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({ dsn: "your-sentry-dsn" });
```

## Database Backup Strategy

### MongoDB Atlas Automated Backups
- Automatic daily snapshots (free tier: 7-day retention)
- Configure in: Backup → Automated Backup Policy

### Manual Backup
```bash
# Export database
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/skill-assessment"

# Import database
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/skill-assessment" ./dump
```

## CI/CD Pipeline (GitHub Actions)

### Create `.github/workflows/deploy.yml`

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          cd backend
          npm install
          npm test
          git push heroku main
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
      
      - name: Deploy Frontend
        run: |
          cd frontend
          npm install
          npm run build
          # Deploy to Vercel/Netlify
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Post-Deployment Testing

### API Tests
```bash
# Test health endpoint
curl https://your-backend-url.com/api/health

# Test login
curl -X POST https://your-backend-url.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@email.com","password":"password123"}'
```

### Frontend Tests
- [ ] Load home page
- [ ] Register new account
- [ ] Login
- [ ] Post job (company)
- [ ] Apply for job (applicant)
- [ ] Submit assessment
- [ ] View results
- [ ] Check real-time updates

## Monitoring Dashboard

### Key Metrics to Monitor

- API response time
- Error rate
- Database query time
- Real-time connections
- Uptime percentage
- Memory usage
- CPU usage

### Tools
- Datadog, New Relic, or AWS CloudWatch

## Troubleshooting Production Issues

### Issue: API Not Responding
```bash
# Check backend logs
heroku logs -t  # Heroku
tail -f /var/log/pm2.log  # EC2

# Restart service
heroku restart  # Heroku
pm2 restart skillhub-api  # EC2
```

### Issue: Database Connection Error
- Check connection string in .env
- Verify IP whitelist in MongoDB Atlas
- Check database user credentials
- Ensure database is running

### Issue: Frontend Not Loading
- Clear browser cache
- Check API URL in .env
- Verify CORS settings
- Check network tab in DevTools

## Rollback Plan

### If deployment fails:

**Heroku:**
```bash
heroku releases
heroku rollback v5
```

**GitHub Actions + Manual:**
```bash
git revert <commit-hash>
git push
```

**Manual Backup:**
```bash
# Keep previous version in separate branch
git checkout -b rollback-v1
git push origin rollback-v1
```

---

**Your SkillHub platform is now production-ready! 🚀**
