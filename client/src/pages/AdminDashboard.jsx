import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('bookings');
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }
        fetchData();
    }, [user, navigate, activeTab]);

    const fetchData = async () => {
        setLoading(true);
        const config = {
            headers: { Authorization: `Bearer ${user.token}` }
        };

        try {
            if (activeTab === 'bookings') {
                const { data } = await axios.get('http://localhost:5001/api/admin/bookings', config);
                setBookings(data);
            } else if (activeTab === 'users') {
                const { data } = await axios.get('http://localhost:5001/api/admin/users', config);
                setUsers(data);
            } else if (activeTab === 'cars') {
                const { data } = await axios.get('http://localhost:5001/api/cars');
                setCars(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCar = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5001/api/admin/cars/${id}`, config);
            fetchData();
        } catch (error) {
            alert('Failed to delete car');
        }
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="flex space-x-4 mb-8 border-b">
                <button
                    onClick={() => setActiveTab('bookings')}
                    className={`pb-2 px-4 ${activeTab === 'bookings' ? 'border-b-2 border-brand-primary text-brand-primary font-bold' : 'text-gray-500'}`}
                >
                    Bookings
                </button>
                <button
                    onClick={() => setActiveTab('users')}
                    className={`pb-2 px-4 ${activeTab === 'users' ? 'border-b-2 border-brand-primary text-brand-primary font-bold' : 'text-gray-500'}`}
                >
                    Users
                </button>
                <button
                    onClick={() => setActiveTab('cars')}
                    className={`pb-2 px-4 ${activeTab === 'cars' ? 'border-b-2 border-brand-primary text-brand-primary font-bold' : 'text-gray-500'}`}
                >
                    Cars Management
                </button>
            </div>

            {loading ? <p>Loading...</p> : (
                <div className="bg-white rounded-xl shadow p-6">
                    {activeTab === 'bookings' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="p-3 text-left">User</th>
                                        <th className="p-3 text-left">Car</th>
                                        <th className="p-3 text-left">Days</th>
                                        <th className="p-3 text-left">Cost</th>
                                        <th className="p-3 text-left">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map(b => (
                                        <tr key={b._id} className="border-b">
                                            <td className="p-3">{b.user?.name}</td>
                                            <td className="p-3">{b.car?.make} {b.car?.model}</td>
                                            <td className="p-3">{b.days}</td>
                                            <td className="p-3">₹{b.totalCost}</td>
                                            <td className="p-3">
                                                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">{b.status}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="p-3 text-left">Name</th>
                                        <th className="p-3 text-left">Email</th>
                                        <th className="p-3 text-left">Role</th>
                                        <th className="p-3 text-left">Joined</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id} className="border-b">
                                            <td className="p-3">{u.name}</td>
                                            <td className="p-3">{u.email}</td>
                                            <td className="p-3">
                                                <span className={`px-2 py-1 rounded text-xs ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100'}`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="p-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'cars' && (
                        <div>
                            <div className="flex justify-end mb-4">
                                <button onClick={() => navigate('/add-car')} className="bg-brand-primary text-white px-4 py-2 rounded">Add New Car</button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                {cars.map(c => (
                                    <div key={c._id} className="flex justify-between items-center border p-4 rounded">
                                        <div className="flex items-center space-x-4">
                                            <img src={c.imageUrl} alt={c.model} className="w-16 h-16 object-cover rounded" />
                                            <div>
                                                <h3 className="font-bold">{c.make} {c.model}</h3>
                                                <p className="text-sm text-gray-500">₹{c.pricePerDay}/day</p>
                                            </div>
                                        </div>
                                        <button onClick={() => handleDeleteCar(c._id)} className="text-red-500 hover:text-red-700">Delete</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
