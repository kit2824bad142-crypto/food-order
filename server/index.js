require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/car_rental';
mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Seed Route
const Car = require('./models/Car');
app.get('/seed', async (req, res) => {
    try {
        await Car.deleteMany({});

        const seedCars = [
            {
                make: 'Mahindra',
                model: 'Thar',
                year: 2024,
                pricePerDay: 4500,
                imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000',
                type: 'SUV',
                description: 'The ultimate off-road beast.'
            },
            {
                make: 'Tata',
                model: 'Nexon EV',
                year: 2023,
                pricePerDay: 3200,
                imageUrl: 'https://images.unsplash.com/photo-1594235309684-ba8d3487c06e?auto=format&fit=crop&q=80&w=1000',
                type: 'SUV',
                description: 'Electric mobility with style.'
            },
            {
                make: 'Maruti Suzuki',
                model: 'Swift',
                year: 2023,
                pricePerDay: 2000,
                imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000',
                type: 'Hatchback',
                description: 'Perfect for city drives.'
            },
            {
                make: 'Toyota',
                model: 'Fortuner',
                year: 2024,
                pricePerDay: 7500,
                imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=1000',
                type: 'SUV',
                description: 'Power and luxury combined.'
            }
        ];

        await Car.insertMany(seedCars);
        res.send('Database seeded with Indian cars!');
    } catch (err) {
        res.status(500).json(err);
    }
});

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    
    // Auto-seed database if empty
    try {
        const carCount = await Car.countDocuments();
        if (carCount === 0) {
            console.log('No cars found. Seeding database...');
            const seedCars = [
                {
                    make: 'Mahindra',
                    model: 'Thar',
                    year: 2024,
                    pricePerDay: 4500,
                    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000',
                    type: 'SUV',
                    description: 'The ultimate off-road beast.'
                },
                {
                    make: 'Tata',
                    model: 'Nexon EV',
                    year: 2023,
                    pricePerDay: 3200,
                    imageUrl: 'https://images.unsplash.com/photo-1594235309684-ba8d3487c06e?auto=format&fit=crop&q=80&w=1000',
                    type: 'SUV',
                    description: 'Electric mobility with style.'
                },
                {
                    make: 'Maruti Suzuki',
                    model: 'Swift',
                    year: 2023,
                    pricePerDay: 2000,
                    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=1000',
                    type: 'Hatchback',
                    description: 'Perfect for city drives.'
                },
                {
                    make: 'Toyota',
                    model: 'Fortuner',
                    year: 2024,
                    pricePerDay: 7500,
                    imageUrl: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=1000',
                    type: 'SUV',
                    description: 'Power and luxury combined.'
                }
            ];
            
            await Car.insertMany(seedCars);
            console.log('✓ Database seeded with cars!');
        }
    } catch (err) {
        console.error('Error seeding database:', err);
    }
});
