import { useState } from 'react';
import BookingForm from './BookingForm';

const CarCard = ({ car }) => {
    const [showBooking, setShowBooking] = useState(false);

    return (
        <>
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                    <img src={car.imageUrl} alt={car.model} referrerPolicy="no-referrer" className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>
                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">{car.make} {car.model}</h3>
                            <p className="text-gray-500 text-sm">{car.year} • {car.type}</p>
                        </div>
                        <div className="bg-blue-50 text-brand-primary px-3 py-1 rounded-full font-bold text-sm">
                            ₹{car.pricePerDay}/day
                        </div>
                    </div>

                    <p className="text-gray-600 mb-4 text-sm line-clamp-2">{car.description}</p>

                    <button
                        onClick={() => setShowBooking(true)}
                        className="w-full bg-brand-dark text-white font-medium py-3 rounded-xl hover:bg-gray-800 transition-colors"
                    >
                        Rent Now
                    </button>
                </div>
            </div>

            {showBooking && <BookingForm car={car} onClose={() => setShowBooking(false)} />}
        </>
    );
};

export default CarCard;
