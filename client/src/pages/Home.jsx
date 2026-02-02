import { useState, useEffect } from 'react';
import axios from 'axios';
import CarCard from '../components/CarCard';

const Home = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const res = await axios.get('http://localhost:5001/api/cars');
            setCars(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    return (
        <div>
            <header className="mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                    Find Your Perfect Drive
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Choose from our wide range of premium vehicles. Cheapest rates in India.
                </p>
            </header>

            {loading ? (
                <div className="text-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary mx-auto"></div>
                    <p className="mt-4 text-gray-500">Loading fleet...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map(car => (
                        <CarCard key={car._id} car={car} />
                    ))}
                </div>
            )}

            {cars.length === 0 && !loading && (
                <div className="text-center mt-12 bg-yellow-50 p-8 rounded-xl">
                    <p className="text-yellow-700">No cars available. Please verify the backend is running and seeded.</p>
                    <p className="text-sm mt-2 text-yellow-600">Try visiting <code>http://localhost:5001/seed</code> to populate data.</p>
                </div>
            )}
        </div>
    );
};

export default Home;
