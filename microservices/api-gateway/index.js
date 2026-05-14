import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT = process.env.PORT || 3001;
const AUTH_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const NOTIF_URL = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4002';

app.use(cors());
app.use(morgan('dev'));

app.use(createProxyMiddleware({
  target: AUTH_URL,
  changeOrigin: true,
  pathFilter: '/api/auth',
}));

app.use(createProxyMiddleware({
  target: NOTIF_URL,
  changeOrigin: true,
  pathFilter: '/api/notifications',
}));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway', timestamp: new Date().toISOString() });
});

app.get('/', (req, res) => {
  res.json({
    service: 'BeldiShop API Gateway',
    routes: {
      auth: '/api/auth (register, login, me)',
      notifications: '/api/notifications',
      health: '/health',
    },
  });
});

app.listen(PORT, () => {
  console.log(`[API Gateway] running on port ${PORT}`);
  console.log(`[API Gateway] Auth  -> ${AUTH_URL}`);
  console.log(`[API Gateway] Notif -> ${NOTIF_URL}`);
});
