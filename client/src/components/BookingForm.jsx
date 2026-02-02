import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const BookingForm = ({ car, onClose }) => {
    const [days, setDays] = useState(1);
    const [total, setTotal] = useState(car.pricePerDay);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const { user } = useAuth();
    const navigate = useNavigate();

    const handleDaysChange = (e) => {
        const d = parseInt(e.target.value);
        setDays(d);
        setTotal(d * car.pricePerDay);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            alert('You must be logged in to book a car.');
            navigate('/login');
            return;
        }

        if (!days || days <= 0) {
            setError('Please select valid rental days.');
            return;
        }

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };

            const res = await axios.post('http://localhost:5001/api/bookings', {
                carId: car._id,
                days: days
            }, config);

            setSuccess(`Booking Confirmed! Total: ₹${res.data.totalCost}`);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Booking Failed. Try again.');
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full relative animate-fade-in-up">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-500">&times;</button>

                <h2 className="text-2xl font-bold mb-4">Book {car.make} {car.model}</h2>

                {!user && (
                    <div className="bg-yellow-100 text-yellow-800 p-3 rounded mb-4 text-sm">
                        Please <span className="font-bold">Login</span> to complete your booking.
                    </div>
                )}

                <div className="mb-4">
                    <span className="text-gray-600">Price per day: </span>
                    <span className="font-bold text-brand-primary">₹{car.pricePerDay}</span>
                </div>

                {success ? (
                    <div className="text-green-600 font-bold text-center mb-6">
                        {success}
                        <button onClick={onClose} className="block w-full mt-4 bg-gray-200 py-2 rounded">Close</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="mb-6">
                            <label className="block text-gray-700 font-medium mb-2">Rental Days (Compulsory)</label>
                            <input
                                type="number"
                                min="1"
                                value={days}
                                onChange={handleDaysChange}
                                className="w-full border-2 border-gray-200 rounded-lg p-3 focus:outline-none focus:border-brand-primary transition-colors"
                                required
                            />
                        </div>

                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xl font-bold">Total:</span>
                            <span className="text-2xl font-bold text-brand-accent">₹{total}</span>
                        </div>

                        {error && <p className="text-red-500 mb-4">{error}</p>}

                        <button
                            type="submit"
                            className={`w-full text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-colors shadow-lg ${user ? 'bg-brand-primary shadow-blue-500/30' : 'bg-gray-400 cursor-not-allowed'}`}
                            disabled={!user}
                        >
                            {user ? 'Confirm Booking' : 'Login to Book'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default BookingForm;
