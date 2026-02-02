import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AddCar = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            // If not admin, redirect. 
            // Ideally show a nice "unauthorized" message or redirect to login.
            // For now, simple redirect.
            if (!user) navigate('/login');
            else navigate('/');
        }
    }, [user, navigate]);

    const [formData, setFormData] = useState({
        make: '',
        model: '',
        year: new Date().getFullYear(),
        pricePerDay: '',
        imageUrl: '',
        type: 'Sedan',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.post('http://localhost:5001/api/cars', formData, config);
            navigate('/admin'); // Redirect back to admin dashboard
        } catch (err) {
            console.error(err);
            alert('Error adding car');
        }
    };

    if (!user || user.role !== 'admin') return null;

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8 text-center">Add New Vehicle</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Make</label>
                        <input name="make" value={formData.make} onChange={handleChange} required className="w-full border rounded-lg p-3" placeholder="e.g. Toyota" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                        <input name="model" value={formData.model} onChange={handleChange} required className="w-full border rounded-lg p-3" placeholder="e.g. Camry" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                        <input type="number" name="year" value={formData.year} onChange={handleChange} required className="w-full border rounded-lg p-3" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Day (₹)</label>
                        <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required className="w-full border rounded-lg p-3" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} required className="w-full border rounded-lg p-3" placeholder="https://..." />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} className="w-full border rounded-lg p-3 h-24" placeholder="Vehicle details..."></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition-colors">
                    Add Vehicle
                </button>
            </form>
        </div>
    );
};

export default AddCar;
