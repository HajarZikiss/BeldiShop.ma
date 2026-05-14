import Booking from '../models/Booking.js';
import Room from '../models/Room.js';

export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({ include: Room });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    const { roomId, guestName, startDate, endDate } = req.body;
    
    // Simple validation
    if (!roomId || !guestName || !startDate || !endDate) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newBooking = await Booking.create({
      roomId,
      guestName,
      startDate,
      endDate
    });
    
    res.status(201).json(newBooking);
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
};
