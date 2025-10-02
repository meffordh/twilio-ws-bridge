# Twilio WebSocket Bridge for Replit

This microservice bridges Twilio Media Streams to your Replit app, solving the HTTP/2 WebSocket upgrade limitation.

## Problem It Solves

Replit uses HTTP/2 infrastructure, but Twilio Media Streams require HTTP/1.1 for WebSocket upgrades (RFC 6455). This bridge accepts Twilio's WebSocket connections and proxies them to your Replit app.

## Architecture

```
Twilio (HTTP/1.1) → Render Bridge (HTTP/1.1) → Replit App (receives proxied connection)
```

## Deploy to Render (5 Minutes)

### Step 1: Deploy to Render

1. Go to [Render.com](https://render.com) and sign up (free account)
2. Click **"New +"** → **"Web Service"**
3. Choose **"Deploy from GitHub"** or **"Deploy from Git repository"**
4. Connect this repository or upload these files
5. Render will auto-detect the `render.yaml` configuration

### Step 2: Configure Environment Variable

In Render dashboard, set:
```
REPLIT_APP_URL=https://callcampai.replit.app
```

### Step 3: Get Your Render URL

After deployment completes, copy your Render URL (e.g., `https://twilio-ws-bridge.onrender.com`)

### Step 4: Configure Replit

In your Replit project, add this secret:
```
TUNNEL_URL=twilio-ws-bridge.onrender.com
```

(Don't include `https://` - just the domain)

### Step 5: Test!

Start a campaign and make a call. The flow should now work:
1. Twilio connects to Render bridge (HTTP/1.1) ✅
2. Bridge proxies to Replit app ✅
3. AI conversation begins ✅

## Health Check

Visit `https://your-app.onrender.com/health` to verify the service is running.

## Cost

Render's free tier is perfect for this use case:
- 750 hours/month free
- Auto-scales to zero when inactive
- Wakes up automatically on first request

## Troubleshooting

**Bridge connects but Replit doesn't receive data:**
- Verify REPLIT_APP_URL is correct in Render
- Check Replit app is running
- Verify TUNNEL_URL is set in Replit secrets

**Render service sleeping:**
- Free tier services sleep after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- Upgrade to paid tier ($7/month) for always-on service

## Local Development

```bash
npm install
REPLIT_APP_URL=https://callcampai.replit.app npm start
```

Visit http://localhost:3000 to test.
