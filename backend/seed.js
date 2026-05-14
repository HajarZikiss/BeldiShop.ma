import sequelize from './config/database.js';
import Room from './models/Room.js';
import Booking from './models/Booking.js';

const seedRooms = [
  {
    name: 'Suite Royale',
    description: 'Une suite luxueuse avec vue panoramique sur la médina, décorée dans un style marocain authentique avec des touches modernes.',
    price: 2500.00,
    capacity: 2,
    image_url: '/images/suite-royale.jpg',
    is_available: true,
  },
  {
    name: 'Chambre Deluxe',
    description: 'Chambre spacieuse avec balcon privé, salle de bain en marbre et mobilier artisanal.',
    price: 1500.00,
    capacity: 2,
    image_url: '/images/chambre-deluxe.jpg',
    is_available: true,
  },
  {
    name: 'Riad Familial',
    description: 'Un espace familial chaleureux avec deux chambres communicantes, patio intérieur et fontaine traditionnelle.',
    price: 3200.00,
    capacity: 4,
    image_url: '/images/riad-familial.jpg',
    is_available: true,
  },
  {
    name: 'Chambre Standard',
    description: 'Chambre confortable et élégante, parfaite pour un séjour paisible avec toutes les commodités essentielles.',
    price: 800.00,
    capacity: 2,
    image_url: '/images/chambre-standard.jpg',
    is_available: true,
  },
  {
    name: 'Suite Présidentielle',
    description: 'La suite la plus exclusive avec salon privé, terrasse sur le toit, jacuzzi et service de majordome.',
    price: 5000.00,
    capacity: 3,
    image_url: '/images/suite-presidentielle.jpg',
    is_available: true,
  },
  {
    name: 'Chambre Jardin',
    description: 'Chambre donnant directement sur le jardin andalou, avec accès privé à la piscine.',
    price: 1800.00,
    capacity: 2,
    image_url: '/images/chambre-jardin.jpg',
    is_available: false,
  },
];

async function seed() {
  try {
    // Force sync to recreate tables
    await sequelize.sync({ force: true });
    console.log('✓ Database synced (tables recreated)');

    // Seed rooms
    await Room.bulkCreate(seedRooms);
    console.log(`✓ ${seedRooms.length} rooms seeded successfully`);

    // Verify
    const count = await Room.count();
    console.log(`✓ Total rooms in database: ${count}`);

    console.log('\n🎉 Seed complete! You can now start the server with: npm start');
  } catch (error) {
    console.error('✗ Seed failed:', error.message);
  } finally {
    await sequelize.close();
  }
}

seed();
