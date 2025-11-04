# 🚀 GymVerse Deployment Guide

## Prerequisites
- GitHub account
- MongoDB Atlas account (free)
- Render/Railway account (for backend)
- Vercel/Netlify account (for frontend)

---

## 📋 Deployment Steps

### Step 1: Set Up MongoDB Atlas (Database)

1. **Sign up** at https://www.mongodb.com/cloud/atlas/register
2. **Create a FREE M0 Cluster**:
   - Choose AWS or Google Cloud
   - Select a region closest to you
   - Cluster Name: `gymverse-cluster`
3. **Create Database User**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `gymverse_admin`
   - Password: Generate a strong password (SAVE THIS!)
   - User Privileges: "Read and write to any database"
4. **Whitelist IP Addresses**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Confirm
5. **Get Connection String**:
   - Go back to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `gymverse`
   - Example: `mongodb+srv://gymverse_admin:YOUR_PASSWORD@gymverse-cluster.xxxxx.mongodb.net/gymverse?retryWrites=true&w=majority`

---

### Step 2: Deploy Backend to Render

1. **Push Code to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Sign up** at https://render.com

3. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select the repo with your project

4. **Configure Service**:
   - **Name**: `gymverse-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

5. **Add Environment Variables**:
   Click "Advanced" → "Add Environment Variable":
   ```
   MONGODB_URI = your_mongodb_atlas_connection_string
   JWT_SECRET = generate_a_random_string_here
   JWT_EXPIRE = 7d
   NODE_ENV = production
   CLIENT_URL = https://your-frontend-url.vercel.app (add this after frontend deploy)
   PORT = 5000
   ```

6. **Deploy**:
   - Click "Create Web Service"
   - Wait 3-5 minutes for deployment
   - Copy the URL (e.g., `https://gymverse-backend.onrender.com`)

7. **Test Backend**:
   - Visit: `https://your-backend-url.onrender.com/api/health`
   - Should see: `{"status":"OK","message":"GymVerse API is running"}`

---

### Step 3: Deploy Frontend to Vercel

1. **Update API URL**:
   - Open `.env.production` in the root folder
   - Update `VITE_API_URL` with your Render backend URL:
     ```
     VITE_API_URL=https://your-backend-url.onrender.com/api
     ```

2. **Commit Changes**:
   ```bash
   git add .
   git commit -m "Update API URL for production"
   git push
   ```

3. **Sign up** at https://vercel.com

4. **Import Project**:
   - Click "Add New" → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect it's a Vite project

5. **Configure Build**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

6. **Add Environment Variables**:
   ```
   VITE_API_URL = https://your-backend-url.onrender.com/api
   ```

7. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes
   - Copy the URL (e.g., `https://gymverse.vercel.app`)

8. **Update Backend CORS**:
   - Go back to Render dashboard
   - Update `CLIENT_URL` environment variable with your Vercel URL
   - Restart the backend service

---

### Step 4: Test Your Deployment 🎉

1. **Visit Your Live App**: `https://your-app.vercel.app`

2. **Test Login**:
   - Create a new account (Sign Up)
   - Should redirect to dashboard
   - Check browser console for errors

3. **Test Features**:
   - Log a workout → Check if XP increases
   - Book a class → Verify it saves
   - Check Profile → Should show badges
   - Try Demo Mode → Should work offline

4. **Verify Database**:
   - Go to MongoDB Atlas
   - Browse Collections → Should see users, workouts, bookings

---

## 🔧 Alternative: Deploy Backend to Railway

If Render doesn't work, use Railway:

1. **Sign up** at https://railway.app
2. **New Project** → "Deploy from GitHub repo"
3. **Select** your repository
4. **Add Variables**:
   - Same environment variables as Render
5. **Set Root Directory**: `/backend`
6. **Deploy** automatically

---

## 📱 Alternative: Deploy Frontend to Netlify

If Vercel doesn't work, use Netlify:

1. **Sign up** at https://netlify.com
2. **Import** from GitHub
3. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Environment Variables**:
   - Add `VITE_API_URL`
5. **Deploy**

---

## 🐛 Troubleshooting

### Backend Issues:
- **MongoDB Connection Failed**: Double-check connection string and IP whitelist
- **CORS Error**: Make sure `CLIENT_URL` matches your frontend URL
- **Service Won't Start**: Check Render logs for errors

### Frontend Issues:
- **API Calls Failing**: Verify `VITE_API_URL` is correct
- **Build Failed**: Run `npm run build` locally first to check for errors
- **404 on Routes**: Make sure `vercel.json` or `netlify.toml` is present

### General:
- **Use Demo Mode**: If backend issues persist, users can still use "TRY DEMO ACCOUNT"
- **Check Browser Console**: Most errors will show here
- **Check Network Tab**: See if API calls are reaching the backend

---

## 🎯 Post-Deployment Checklist

- [ ] Backend health check returns OK
- [ ] Frontend loads without errors
- [ ] Can create an account
- [ ] Can login with credentials
- [ ] Dashboard shows stats
- [ ] Can log workouts
- [ ] Can book classes
- [ ] Gamification (XP, badges) works
- [ ] Demo mode still works
- [ ] Mobile responsive

---

## 🔐 Security Notes

1. **Never commit `.env` files** with real credentials
2. **Use strong JWT_SECRET** (random 32+ character string)
3. **Enable HTTPS** (Render and Vercel do this automatically)
4. **Rotate credentials** periodically
5. **Monitor MongoDB Atlas** for unusual activity

---

## 📊 Free Tier Limits

- **MongoDB Atlas**: 512MB storage, unlimited connections
- **Render**: 750 hours/month, sleeps after 15min inactivity
- **Vercel**: 100GB bandwidth/month, unlimited sites
- **Netlify**: 100GB bandwidth/month, 300 build minutes/month

**Note**: Free tier backend may sleep after inactivity. First request may take 30 seconds to wake up.

---

## 🚀 Your Deployment URLs

Once deployed, update this section:

- **Frontend**: https://your-app.vercel.app
- **Backend**: https://your-backend.onrender.com
- **Backend Health**: https://your-backend.onrender.com/api/health

---

## 🆘 Need Help?

1. Check the troubleshooting section above
2. Look at browser console for errors
3. Check backend logs in Render dashboard
4. Verify environment variables are set correctly

**Good luck with your deployment! 🎉**
