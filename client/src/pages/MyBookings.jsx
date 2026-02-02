import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyBookings = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchBookings();
    }, [user, navigate]);

    const fetchBookings = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const { data } = await axios.get('http://localhost:5001/api/my-bookings', config);
            setBookings(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">My Bookings</h1>

            {bookings.length === 0 ? (
                <div className="text-center bg-white p-8 rounded-xl shadow">
                    <p className="text-gray-500 mb-4">You haven't booked any cars yet.</p>
                    <button onClick={() => navigate('/')} className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        Browse Cars
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {bookings.map((booking) => (
                        <div key={booking._id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                            <div className="h-40 overflow-hidden relative">
                                <img
                                    src={booking.car.imageUrl}
                                    alt={booking.car.model}
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-gray-700">
                                    {booking.status}
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-bold text-gray-800 mb-1">{booking.car.make} {booking.car.model}</h3>
                                <p className="text-xs text-gray-500 mb-4">Referene ID: {booking._id}</p>

                                <div className="flex justify-between items-center text-sm mb-2">
                                    <span className="text-gray-600">Rental Days:</span>
                                    <span className="font-bold">{booking.days}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm mb-4">
                                    <span className="text-gray-600">Total Cost:</span>
                                    <span className="font-bold text-brand-primary text-lg">₹{booking.totalCost}</span>
                                </div>
                                <div className="text-xs text-gray-400 text-center">
                                    Booked on {new Date(booking.bookingDate).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookings;
