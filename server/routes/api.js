const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/authMiddleware');

// GET all cars (Public)
router.get('/cars', async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new car (Protected - Admin only ideally, but keeping as is for now or adding protect)
// Let's add protect middleware here if the user wanted "admin" features
const { admin: adminAuth } = require('../middleware/authMiddleware');
router.post('/cars', protect, adminAuth, async (req, res) => {
    const car = new Car({
        make: req.body.make,
        model: req.body.model,
        year: req.body.year,
        pricePerDay: req.body.pricePerDay,
        imageUrl: req.body.imageUrl,
        description: req.body.description,
        type: req.body.type
    });

    try {
        const newCar = await car.save();
        res.status(201).json(newCar);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST book a car (Protected)
router.post('/bookings', protect, async (req, res) => {
    const { carId, days } = req.body;

    if (!days || days <= 0) {
        return res.status(400).json({ message: 'Valid rental days are compulsory.' });
    }

    try {
        const car = await Car.findById(carId);
        if (!car) return res.status(404).json({ message: 'Car not found' });

        const totalCost = car.pricePerDay * days;

        const booking = new Booking({
            user: req.user.id,
            car: carId,
            days,
            totalCost,
            status: 'confirmed'
        });

        await booking.save();

        res.json({
            message: `booking successful for ${days} days!`,
            car: `${car.make} ${car.model}`,
            totalCost: totalCost,
            currency: 'INR',
            bookingId: booking._id
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get My Bookings
router.get('/my-bookings', protect, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id }).populate('car');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
