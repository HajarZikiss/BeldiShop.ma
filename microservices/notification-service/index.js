import express from 'express';
import cors from 'cors';
import amqplib from 'amqplib';

const app = express();
const PORT = process.env.PORT || 4002;
const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
const EXCHANGE_NAME = 'beldi_events';
const QUEUE_NAME = 'notification_queue';

app.use(cors());
app.use(express.json());

const notifications = [];

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'notification-service' });
});

app.get('/api/notifications', (req, res) => {
  res.json({
    count: notifications.length,
    notifications: notifications.slice().reverse(),
  });
});

app.get('/api/notifications/stats', (req, res) => {
  res.json({
    total: notifications.length,
    types: notifications.reduce((acc, n) => {
      acc[n.type] = (acc[n.type] || 0) + 1;
      return acc;
    }, {}),
  });
});

function handleEvent(event) {
  switch (event.eventType) {
    case 'UserRegistered': {
      const { name, email, userId } = event.data;
      notifications.push({
        id: notifications.length + 1,
        type: 'welcome',
        userId,
        title: 'Bienvenue sur BeldiShop!',
        message: `Bonjour ${name}, votre compte (${email}) a été créé avec succès. Découvrez notre collection artisanale!`,
        read: false,
        createdAt: new Date().toISOString(),
      });
      console.log(`[Notification] Welcome notification created for ${name} (${email})`);
      break;
    }
    default:
      console.log(`[Notification] Unknown event type: ${event.eventType}`);
  }
}

async function connectRabbitMQ(retries = 10) {
  for (let i = 0; i < retries; i++) {
    try {
      const connection = await amqplib.connect(RABBITMQ_URL);
      const channel = await connection.createChannel();
      await channel.assertExchange(EXCHANGE_NAME, 'fanout', { durable: true });
      const q = await channel.assertQueue(QUEUE_NAME, { durable: true });
      await channel.bindQueue(q.queue, EXCHANGE_NAME, '');

      channel.consume(q.queue, (msg) => {
        if (msg) {
          try {
            const event = JSON.parse(msg.content.toString());
            console.log(`[Notification] Received event: ${event.eventType}`);
            handleEvent(event);
            channel.ack(msg);
          } catch (err) {
            console.error('[Notification] Failed to process message:', err.message);
            channel.nack(msg, false, false);
          }
        }
      });

      console.log('[Notification] Connected to RabbitMQ, consuming from queue:', QUEUE_NAME);
      return;
    } catch (err) {
      console.log(`[Notification] RabbitMQ attempt ${i + 1}/${retries} failed. Retrying in 3s...`);
      await new Promise(r => setTimeout(r, 3000));
    }
  }
  console.error('[Notification] Could not connect to RabbitMQ after all retries');
}

async function start() {
  await connectRabbitMQ();

  app.listen(PORT, () => {
    console.log(`[Notification Service] running on port ${PORT}`);
  });
}

start();
