# MovieMind - Deployment Guide

Complete guide for deploying MovieMind to production.

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
└────────────────────┬────────────────────────────────────┘
                     │ HTTPS
┌────────────────────▼────────────────────────────────────┐
│         Frontend (React + Vite on CDN)                  │
│  Vercel / Netlify / AWS S3 + CloudFront                │
└────────────────────┬────────────────────────────────────┘
                     │ API Requests
┌────────────────────▼────────────────────────────────────┐
│         Backend (Node.js + Express)                     │
│  Heroku / Railway / AWS EC2 / DigitalOcean             │
│  → MongoDB Atlas (Cloud Database)                       │
└────────────────────┬────────────────────────────────────┘
                     │ ML Requests
┌────────────────────▼────────────────────────────────────┐
│      AI Service (Python Flask)                          │
│  Heroku / Railway / AWS Lambda                          │
└─────────────────────────────────────────────────────────┘
```

## 1. Frontend Deployment

### Option A: Vercel (Recommended)

**Advantages:**
- Zero-config deployment
- Automatic HTTPS
- Preview deployments
- Fast CDN globally
- Free tier available

**Steps:**

1. **Build production files:**
```bash
cd frontend
npm run build
```

2. **Connect to Vercel:**
- Go to https://vercel.com
- Click "New Project"
- Import from Git
- Select MovieMind repository

3. **Configure environment:**
- Add environment variables in Vercel dashboard:
  - `VITE_API_URL` = your-backend-url
  - `VITE_TMDB_API_KEY` = your-tmdb-key

4. **Deploy:**
- Push to main branch
- Automatic deployment triggered

### Option B: Netlify

1. Build project:
```bash
npm run build
```

2. Connect repository to Netlify

3. Set build settings:
- Build command: `npm run build`
- Publish directory: `dist`

4. Add environment variables and deploy

### Option C: AWS S3 + CloudFront

1. Build and upload to S3
2. Configure CloudFront distribution
3. Setup SSL certificate with ACM

---

## 2. Backend Deployment

### Option A: Railway (Recommended - Simplest)

**Steps:**

1. **Initialize git repository:**
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
```

2. **Create Railway account:**
- Go to https://railway.app
- Click "Start a new project"
- Select "Deploy from GitHub"

3. **Configure environment:**
- Add environment variables:
  - `MONGODB_URI` = your-mongodb-url
  - `JWT_SECRET` = strong-secret-key
  - `TMDB_API_KEY` = your-tmdb-key
  - `AI_SERVICE_URL` = your-ai-service-url
  - `NODE_ENV` = production
  - `PORT` = 5000

4. **Deploy:**
```bash
git push
```
Railway auto-deploys on push

### Option B: Heroku

1. **Install Heroku CLI:**
```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows: Download installer
# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Login and create app:**
```bash
heroku login
heroku create moviemind-backend
```

3. **Add Procfile** in backend root:
```
web: node src/server.js
```

4. **Push to Heroku:**
```bash
git push heroku main
```

5. **Set environment variables:**
```bash
heroku config:set MONGODB_URI=your-mongodb-uri
heroku config:set JWT_SECRET=your-secret
heroku config:set TMDB_API_KEY=your-key
heroku config:set NODE_ENV=production
```

### Option C: AWS EC2

1. **Launch EC2 instance:**
- Choose Ubuntu 22.04 LTS
- t2.micro (free tier eligible)
- Security group: Allow port 5000

2. **SSH into instance:**
```bash
ssh -i your-key.pem ec2-user@your-ec2-ip
```

3. **Install Node.js:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Clone and setup:**
```bash
git clone your-repo
cd MovieMind/backend
npm install
```

5. **Create .env file:**
```bash
nano .env
# Add environment variables
```

6. **Install PM2 process manager:**
```bash
sudo npm install -g pm2
pm2 start src/server.js --name moviemind-backend
pm2 startup
pm2 save
```

7. **Setup Nginx reverse proxy:**
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://localhost:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

Restart nginx:
```bash
sudo systemctl restart nginx
```

---

## 3. AI Service Deployment

### Option A: Railway

1. **Create Procfile** in ai-service root:
```
web: gunicorn app:app
```

2. **Update requirements.txt:**
```
gunicorn==21.2.0
# ... other packages
```

3. **Create railway.json:**
```json
{
  "build": {
    "builder": "nixpacks",
    "buildpacks": ["python"]
  },
  "deploy": {
    "restartPolicyType": "always"
  }
}
```

4. **Push to Railway**

### Option B: Heroku

1. **Create Procfile:**
```
web: gunicorn app:app
```

2. **Push to Heroku:**
```bash
heroku create moviemind-ai
git push heroku main
```

3. **Set environment variables:**
```bash
heroku config:set FLASK_ENV=production
heroku config:set AI_SERVICE_PORT=5000
```

### Option C: AWS Lambda + API Gateway

1. **Install serverless:**
```bash
npm install -g serverless
serverless plugin install -n serverless-python-requirements
```

2. **Create serverless.yml:**
```yaml
service: moviemind-ai

provider:
  name: aws
  runtime: python3.9
  region: us-east-1

functions:
  api:
    handler: app.app
    events:
      - http:
          path: /{proxy+}
          method: ANY
          cors: true
```

3. **Deploy:**
```bash
serverless deploy
```

---

## 4. Database Setup

### MongoDB Atlas (Cloud)

1. **Create account:** https://www.mongodb.com/cloud/atlas

2. **Create cluster:**
- Free tier (512MB)
- Choose region closest to users
- Set username and password

3. **Get connection string:**
```
mongodb+srv://username:password@cluster.mongodb.net/moviemind?retryWrites=true&w=majority
```

4. **Setup IP whitelist:**
- Go to Network Access
- Add IP addresses for server (0.0.0.0/0 for development only)

### Self-hosted MongoDB

1. **Install MongoDB:**
```bash
sudo apt-get install mongodb
```

2. **Configure backup:**
```bash
mongodump --out /backups/$(date +%Y%m%d)
```

3. **Setup replication:**
Edit `/etc/mongod.conf`:
```yaml
replication:
  replSetName: "rs0"
```

---

## 5. Domain & SSL

### Get Domain

1. Register domain on:
   - GoDaddy
   - Namecheap
   - Route53

### SSL Certificate

**Free options:**
- Let's Encrypt (via Certbot)
- Cloudflare (free SSL)
- AWS Certificate Manager

**Certbot setup (Linux):**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

### DNS Setup

Point your domain to:
- **Frontend:** Vercel nameservers or CDN CNAME
- **Backend:** EC2 elastic IP or load balancer
- **AI Service:** Heroku/Railway domain

---

## 6. Monitoring & Logging

### Log Aggregation (ELK Stack)

```bash
# Backend logging
npm install winston
```

Backend code:
```javascript
const logger = require('winston').createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})
```

### Sentry Error Tracking

1. Create Sentry account: https://sentry.io
2. Install in projects:

**Backend:**
```bash
npm install @sentry/node
```

```javascript
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "your-dsn-url" });
app.use(Sentry.Handlers.errorHandler());
```

### Uptime Monitoring

- **UptimeRobot** - Free monitoring
- **Pingdom** - Paid option
- **CloudWatch** - AWS native

---

## 7. Performance Optimization

### Backend Caching

Install Redis:
```bash
npm install redis
```

### CDN Configuration

For frontend static assets:
- Enable gzip compression
- Set cache headers
- Use image optimization

### Database Indexes

```javascript
// Create indexes in MongoDB
db.movies.createIndex({ title: "text", genres: 1 })
db.ratings.createIndex({ userId: 1, movieId: 1 })
```

---

## 8. Backup Strategy

### Automated Backups

**MongoDB Atlas:**
- Automatic daily backups (free tier)
- Retain last 7 days
- Configure backup window

**Database backup script:**
```bash
#!/bin/bash
BACKUP_DIR="/backups/mongodb"
DATE=$(date +%Y%m%d_%H%M%S)

mongodump --out $BACKUP_DIR/$DATE
tar -czf $BACKUP_DIR/${DATE}.tar.gz $BACKUP_DIR/$DATE
rm -rf $BACKUP_DIR/$DATE

# Upload to S3
aws s3 cp $BACKUP_DIR/${DATE}.tar.gz s3://moviemind-backups/
```

Schedule with cron:
```bash
0 2 * * * /bin/bash /scripts/backup.sh
```

---

## 9. Environment Variables (Production)

### Backend
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/moviemind
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
TMDB_API_KEY=your-tmdb-api-key
AI_SERVICE_URL=https://your-ai-service.com
FRONTEND_URL=https://your-frontend.com
SENTRY_DSN=https://key@sentry.io/123456
```

### Frontend
```
VITE_API_URL=https://your-backend.com/api
VITE_AI_SERVICE_URL=https://your-ai-service.com
VITE_TMDB_API_KEY=your-tmdb-api-key
```

### AI Service
```
AI_SERVICE_PORT=5000
FLASK_ENV=production
BACKEND_API_URL=https://your-backend.com/api
```

---

## 10. Deployment Checklist

- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] SSL certificate installed
- [ ] DNS records configured
- [ ] CORS settings updated
- [ ] Error logging enabled
- [ ] Monitoring setup
- [ ] Rate limiting configured
- [ ] CDN configured
- [ ] Performance optimized
- [ ] Security headers enabled
- [ ] Load testing completed
- [ ] Backup/disaster recovery tested

---

## Scaling Considerations

### Horizontal Scaling
```
Load Balancer
    ├── Backend Instance 1
    ├── Backend Instance 2
    └── Backend Instance 3
```

Use:
- AWS Auto Scaling
- Kubernetes
- Docker Swarm

### Vertical Scaling
- Upgrade server resources (CPU, RAM)
- Upgrade database tier

### Database Sharding
- Shard by userId for massive scale
- MongoDB sharding support

---

## Troubleshooting

### Backend won't start
```bash
# Check logs
heroku logs --tail

# Check port in use
netstat -ano | findstr :5000
```

### Database connection issues
- Verify connection string
- Check IP whitelist
- Verify username/password
- Test connection locally first

### AI service timing out
- Increase timeout settings
- Check memory usage
- Optimize model loading

---

**Deployment Guide Complete! Your application is ready for production! 🚀**
