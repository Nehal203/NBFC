import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaFileInvoiceDollar, 
  FaUserTie,
  FaUsers,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaBars,
  FaTimes
} from 'react-icons/fa';

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const activeTab = location.pathname.split('/').pop() || 'dashboard';

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/admin');
    };

    const navItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: <FaHome className="mr-3" />,
            path: '/admin/dashboard'
        },
        {
            id: 'loans',
            label: 'Loan Applications',
            icon: <FaFileInvoiceDollar className="mr-3" />,
            path: '/admin/loans'
        },
        {
            id: 'customers',
            label: 'Customers',
            icon: <FaUserTie className="mr-3" />,
            path: '/admin/customers'
        },
        // {
        //     id: 'reports',
        //     label: 'Reports',
        //     icon: <FaChartLine className="mr-3" />,
        //     path: '/admin/reports'
        // },
        {
            id: 'settings',
            label: 'Settings',
            icon: <FaCog className="mr-3" />,
            path: '/admin/settings'
        }
    ];

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden w-full">
            <button 
                onClick={toggleMobileMenu}
                className="md:hidden fixed bottom-4 right-4 z-50 bg-[#0A2A66] text-white p-3 rounded-full shadow-lg"
                aria-label="Toggle menu"
            >
                {isMobileMenuOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>

            <div className={`fixed md:relative inset-y-0 left-0 transform ${
                isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            } md:translate-x-0 w-64 bg-[#0A2A66] text-white flex flex-col transition-transform duration-300 ease-in-out z-40`}>
                <div className="p-4 border-b border-blue-800">
                    <h1 className="text-2xl font-bold">NBFC Admin</h1>
                    <p className="text-sm text-gray-300">Welcome back, Admin</p>
                </div>
                
                <nav className="flex-1 overflow-y-auto py-4">
                    {navItems.map((item) => (
                        <Link 
                            key={item.id}
                            to={item.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center px-6 py-3 transition-colors duration-200 ${
                                activeTab === item.id 
                                    ? 'bg-blue-700 text-white' 
                                    : 'text-gray-200 hover:bg-blue-800 hover:text-white'
                            }`}
                        >
                            {item.icon}
                            <span className="ml-2">{item.label}</span>
                        </Link>
                    ))}
                </nav>
                
                <div className="p-4 border-t border-blue-800">
                    <button 
                        onClick={handleLogout}
                        className="w-full flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors"
                    >
                        <FaSignOutAlt className="mr-2" />
                        Logout
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
            )}

            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white shadow-sm z-10 w-full">
                    <div className="w-full px-4 sm:px-6">
                        <div className="flex items-center justify-between h-16 w-full">
                            <div className="flex items-center">
                                <h1 className="text-xl font-bold text-[#0A2A66] md:hidden">NBFC</h1>
                                <h2 className="ml-4 text-lg md:text-xl font-semibold text-gray-800">
                                    {activeTab === 'dashboard' && 'Dashboard'}
                                    {activeTab === 'loans' && 'Loan Applications'}
                                    {activeTab === 'customers' && 'Customers'}
                                    {activeTab === 'settings' && 'Settings'}
                                </h2>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="hidden sm:block">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            className="w-40 sm:w-48 md:w-56 lg:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                                        />
                                        <FaSearch className="absolute left-3 top-3 text-gray-400" />
                                    </div>
                                </div>
                                <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                    <span className="text-sm font-medium text-gray-600">AD</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 w-full">
                    <div className="w-full h-full p-4 sm:p-4 md:p-6">
                        {children}
                    </div>
                </main>

                <footer className="bg-white border-t border-gray-200 w-full">
                    <div className="w-full px-4 sm:px-6 py-3">
                        <div className="flex flex-col sm:flex-row justify-between items-center">
                            <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left mb-2 sm:mb-0">
                                {new Date().getFullYear()} NBFC Finance. All rights reserved.
                            </p>
                            <div className="flex flex-wrap justify-center gap-x-2 sm:gap-x-4 text-xs sm:text-sm">
                                <a href="#" className="text-gray-500 hover:text-gray-700">Privacy</a>
                                <span className="text-gray-400">•</span>
                                <a href="#" className="text-gray-500 hover:text-gray-700">Terms</a>
                                <span className="text-gray-400">•</span>
                                <a href="#" className="text-gray-500 hover:text-gray-700">Help</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default AdminLayout;
