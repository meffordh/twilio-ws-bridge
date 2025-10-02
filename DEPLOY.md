# Quick Deploy Guide

## Option 1: Deploy via Render Dashboard (Recommended - 5 Minutes)

1. **Create Render Account**
   - Go to https://render.com/register
   - Sign up with GitHub (easiest) or email

2. **Create New Web Service**
   - Click **"New +"** button in dashboard
   - Select **"Web Service"**

3. **Connect Repository**
   
   **If using GitHub:**
   - Select "Build and deploy from a Git repository"
   - Connect your GitHub account
   - Select this repository
   - Render will auto-detect the `render.yaml`
   
   **If uploading manually:**
   - Zip the `twilio-ws-bridge` folder
   - Select "Deploy from zip file"
   - Upload the zip
   
4. **Configure Service**
   - **Name:** twilio-ws-bridge (or your choice)
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free

5. **Set Environment Variable**
   - Add environment variable:
     ```
     REPLIT_APP_URL=https://callcampai.replit.app
     ```

6. **Deploy**
   - Click "Create Web Service"
   - Wait 2-3 minutes for build and deployment

7. **Get Your URL**
   - Copy the URL (e.g., `https://twilio-ws-bridge.onrender.com`)
   - Remove `https://` and just keep the domain

8. **Configure Replit**
   - Go to your Replit project
   - Open Secrets (Tools → Secrets)
   - Add new secret:
     ```
     Key: TUNNEL_URL
     Value: twilio-ws-bridge.onrender.com
     ```
   - Restart your Replit app

9. **Test It!**
   - Start a campaign
   - Make a test call
   - The AI conversation should work! 🎉

---

## Option 2: Deploy via Render CLI

```bash
# Install Render CLI
npm install -g @render/cli

# Login to Render
render login

# Deploy
render blueprint launch
```

---

## Verification Steps

1. **Check Bridge Health**
   - Visit: `https://your-app.onrender.com/health`
   - Should return: `{"status":"healthy"}`

2. **Check Bridge Status**
   - Visit: `https://your-app.onrender.com/`
   - Should show connection info

3. **Test a Call**
   - Start a campaign in your Replit app
   - Make a call
   - Check Render logs for "Twilio WebSocket connected"
   - Check for "Connected to Replit app"

---

## Troubleshooting

**Problem:** Service won't start
- Check logs in Render dashboard
- Verify `REPLIT_APP_URL` is set correctly

**Problem:** WebSocket connection fails
- Ensure TUNNEL_URL is set in Replit (without `https://`)
- Verify Replit app is running
- Check Render logs for connection errors

**Problem:** Free tier service sleeping
- First call after 15min inactivity takes ~30 seconds
- Upgrade to $7/month plan for always-on service
- Or keep free tier - it auto-wakes on first request

---

## Cost Breakdown

**Free Tier (What You Get):**
- 750 hours/month free compute
- 100GB bandwidth/month
- Automatic SSL/TLS
- Auto-scaling to zero when inactive
- Wakes automatically on first request

**Perfect for this use case!** The bridge only runs during active calls.

**If you need always-on:** $7/month removes sleep behavior
