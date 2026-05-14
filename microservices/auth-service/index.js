import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import amqplib from 'amqplib';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 4001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/beldi_auth';
const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
const EXCHANGE_NAME = 'beldi_events';

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'auth-service' });
});

app.use('/api/auth', authRoutes);

async function connectRabbitMQ(retries = 10) {
  for (let i = 0; i < retries; i++) {
    try {
      const connection = await amqplib.connect(RABBITMQ_URL);
      const channel = await connection.createChannel();
      await channel.assertExchange(EXCHANGE_NAME, 'fanout', { durable: true });
      console.log('[Auth] Connected to RabbitMQ');

      app.locals.publishEvent = (eventType, data) => {
        const message = JSON.stringify({ eventType, data, timestamp: new Date().toISOString() });
        channel.publish(EXCHANGE_NAME, '', Buffer.from(message));
        console.log(`[Auth] Published event: ${eventType}`);
      };

      return;
    } catch (err) {
      console.log(`[Auth] RabbitMQ connection attempt ${i + 1}/${retries} failed. Retrying in 3s...`);
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  console.error('[Auth] Could not connect to RabbitMQ after all retries');
}

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('[Auth] Connected to MongoDB');
  } catch (err) {
    console.error('[Auth] MongoDB connection failed:', err.message);
    process.exit(1);
  }

  await connectRabbitMQ();

  app.listen(PORT, () => {
    console.log(`[Auth Service] running on port ${PORT}`);
  });
}

start();
