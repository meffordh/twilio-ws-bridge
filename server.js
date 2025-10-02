const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const PORT = process.env.PORT || 3000;
const REPLIT_APP_URL = process.env.REPLIT_APP_URL || 'https://callcampai.replit.app';

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Twilio WebSocket Bridge',
    replitAppUrl: REPLIT_APP_URL,
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

wss.on('connection', (twilioWs, req) => {
  console.log('Twilio WebSocket connected');
  
  const replitWsUrl = REPLIT_APP_URL.replace('https://', 'wss://').replace('http://', 'ws://') + '/twilio-ws';
  console.log(`Connecting to Replit app at: ${replitWsUrl}`);
  
  const replitWs = new WebSocket(replitWsUrl, {
    headers: {
      'Origin': REPLIT_APP_URL,
      'User-Agent': 'Twilio-Media-Stream-Bridge/1.0',
      'Sec-WebSocket-Version': '13',
      'Connection': 'Upgrade',
      'Upgrade': 'websocket'
    }
  });
  
  replitWs.on('open', () => {
    console.log('Connected to Replit app');
  });
  
  replitWs.on('error', (error) => {
    console.error('Replit WebSocket error:', error);
    twilioWs.close();
  });
  
  replitWs.on('close', () => {
    console.log('Replit WebSocket closed');
    twilioWs.close();
  });
  
  twilioWs.on('message', (message) => {
    if (replitWs.readyState === WebSocket.OPEN) {
      replitWs.send(message);
    }
  });
  
  replitWs.on('message', (message) => {
    if (twilioWs.readyState === WebSocket.OPEN) {
      twilioWs.send(message);
    }
  });
  
  twilioWs.on('close', () => {
    console.log('Twilio WebSocket closed');
    replitWs.close();
  });
  
  twilioWs.on('error', (error) => {
    console.error('Twilio WebSocket error:', error);
    replitWs.close();
  });
});

server.listen(PORT, () => {
  console.log(`Twilio WebSocket Bridge running on port ${PORT}`);
  console.log(`Proxying to: ${REPLIT_APP_URL}`);
});
