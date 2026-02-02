const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Booking = require('../models/Booking');
const Car = require('../models/Car');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all users
router.get('/users', protect, admin, async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get all bookings
router.get('/bookings', protect, admin, async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'name email').populate('car', 'make model');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete Car
router.delete('/cars/:id', protect, admin, async (req, res) => {
    try {
        await Car.findByIdAndDelete(req.params.id);
        res.json({ message: 'Car removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create Admin (One-time utility or seeded manually)
// In a real app, you wouldn't expose this, but strictly for demo purposes:
router.post('/setup-admin', async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { email: 'admin@example.com' },
            {
                name: 'Admin User',
                role: 'admin',
                // Password won't be re-hashed here if we just update, so ideally we recreate or just set role.
                // But for simplicity let's just ensure the role is admin.
            },
            { new: true }
        );

        if (user) {
            return res.json({ message: 'Admin role updated', user });
        }

        const newUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'adminpassword',
            role: 'admin'
        });
        res.json(newUser);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
