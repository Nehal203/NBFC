import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaEye,
  FaCheck,
  FaTimes,
  FaUserTie,
  FaRupeeSign,
  FaFileInvoiceDollar,
  FaClock,
  FaArrowRight
} from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';

const mockLoanApplications = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    loanType: 'Personal Loan',
    amount: '₹2,50,000',
    status: 'Pending',
    date: '2023-05-15',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+91 98765 12345',
    loanType: 'Home Loan',
    amount: '₹25,00,000',
    status: 'Approved',
    date: '2023-05-10',
  },
  {
    id: 3,
    name: 'Robert Johnson',
    email: 'robert@example.com',
    phone: '+91 98765 67890',
    loanType: 'Business Loan',
    amount: '₹50,00,000',
    status: 'Rejected',
    date: '2023-05-05',
  },
  {
    id: 4,
    name: 'Emily Davis',
    email: 'emily@example.com',
    phone: '+91 98765 98765',
    loanType: 'Vehicle Loan',
    amount: '₹8,50,000',
    status: 'Pending',
    date: '2023-05-18',
  },
];

const StatCard = ({ title, value, icon: Icon, color, trend, trendText }) => (
  <div className="bg-white rounded-lg shadow p-4 sm:p-6 flex-1 min-w-0 hover:shadow-md transition-shadow duration-200">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm sm:text-base font-medium text-gray-500">{title}</p>
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{value}</p>
        {trend && (
          <div className={`mt-2 text-xs sm:text-sm ${trend > 0 ? 'text-green-600' : 'text-red-600'} flex items-center`}>
            {trend > 0 ? (
              <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
            {Math.abs(trend)}% {trendText}
          </div>
        )}
      </div>
      <div className={`p-2 sm:p-3 rounded-full ${color} bg-opacity-10`}>
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${color}`} />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loanApplications] = useState(mockLoanApplications);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [navigate]);

  const stats = useMemo(() => ({
    totalApplications: loanApplications.length,
    pending: loanApplications.filter(app => app.status === 'Pending').length,
    approved: loanApplications.filter(app => app.status === 'Approved').length,
    rejected: loanApplications.filter(app => app.status === 'Rejected').length,
    totalAmount: loanApplications.reduce((sum, app) => {
      const amount = Number(app.amount.replace(/[^0-9.-]+/g, ''));
      return sum + (isNaN(amount) ? 0 : amount);
    }, 0)
  }), [loanApplications]);

  const recentApplications = useMemo(() =>
    [...loanApplications]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
  , [loanApplications]);

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <AdminLayout activeTab="dashboard">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <StatCard 
            title="Total Applications" 
            value={stats.totalApplications} 
            icon={FaFileInvoiceDollar} 
            color="text-blue-500" 
            trend={12.5} 
            trendText="from last month"
          />
          <StatCard 
            title="Pending" 
            value={stats.pending} 
            icon={FaClock} 
            color="text-yellow-500"
            trend={5.2}
            trendText="new today"
          />
          <StatCard 
            title="Approved" 
            value={stats.approved} 
            icon={FaCheck} 
            color="text-green-500"
            trend={8.1}
            trendText="from last week"
          />
          <StatCard 
            title="Total Amount" 
            value={`₹${(stats.totalAmount / 100000).toFixed(1)}L`} 
            icon={FaRupeeSign} 
            color="text-purple-500"
            trend={15.3}
            trendText="increase"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Recent Loan Applications</h3>
              <button 
                onClick={() => navigate('/admin/loans')}
                className="text-sm font-medium text-[#0E7C61] hover:text-[#0a5e49] flex items-center"
              >
                View all <FaArrowRight className="ml-1" size={12} />
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Applicant
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                      Loan Details
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 sm:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {recentApplications.map((application) => (
                    <tr key={application.id} className="hover:bg-gray-50">
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <FaUserTie className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">{application.name}</div>
                            <div className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-none">{application.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                        <div className="text-sm text-gray-900">{application.loanType}</div>
                        <div className="text-xs text-gray-500">{application.amount}</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${getStatusBadge(application.status)}`}>
                          {application.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          className="text-blue-600 hover:text-blue-900 text-sm"
                          onClick={() => navigate(`/admin/loans/${application.id}`)}
                        >
                          <FaEye className="inline mr-1" /> <span className="hidden sm:inline">View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Application Status</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{stats.pending}</div>
                <div className="text-sm font-medium text-gray-600 mt-1">Pending</div>
                <div className="mt-2 h-2 bg-blue-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500" 
                    style={{ width: `${(stats.pending / stats.totalApplications) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{stats.approved}</div>
                <div className="text-sm font-medium text-gray-600 mt-1">Approved</div>
                <div className="mt-2 h-2 bg-green-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500" 
                    style={{ width: `${(stats.approved / stats.totalApplications) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-3xl font-bold text-red-600">{stats.rejected}</div>
                <div className="text-sm font-medium text-gray-600 mt-1">Rejected</div>
                <div className="mt-2 h-2 bg-red-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-red-500" 
                    style={{ width: `${(stats.rejected / stats.totalApplications) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-sm font-medium text-gray-900">Approval Rate</h4>
                <span className="text-sm font-medium text-gray-700">
                  {stats.totalApplications > 0 
                    ? Math.round((stats.approved / stats.totalApplications) * 100) 
                    : 0}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-green-600 h-2.5 rounded-full" 
                  style={{ width: `${(stats.approved / stats.totalApplications) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;