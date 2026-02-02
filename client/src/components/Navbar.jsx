import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-brand-dark text-white shadow-lg">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-tighter text-brand-primary">
                    Rent<span className="text-white">Wheels</span>
                </Link>
                <div className="space-x-6 flex items-center">
                    <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>

                    {user ? (
                        <>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="hover:text-brand-primary transition-colors font-bold">Admin Dashboard</Link>
                            )}
                            <Link to="/my-bookings" className="hover:text-brand-primary transition-colors">My Bookings</Link>
                            <span className="text-gray-400">|</span>
                            <span className="text-gray-300">Hi, {user.name}</span>
                            <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm transition-colors">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-brand-primary transition-colors">Login</Link>
                            <Link to="/signup" className="bg-brand-primary px-4 py-2 rounded hover:bg-blue-600 transition-colors">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
