import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaDownload, FaEye, FaCheck, FaTimes, FaUserTie, FaChevronLeft, FaChevronRight, FaCalendarAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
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
];

const Loans = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loanApplications, setLoanApplications] = useState(mockLoanApplications);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const itemsPerPage = isMobile ? 3 : 10;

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

  const handleStatusChange = (id, newStatus) => {
    setLoanApplications(prev => 
      prev.map(app => 
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
  };

  const filteredApplications = loanApplications.filter(application => {
    const matchesSearch = 
      application.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.phone.includes(searchTerm);
    
    const matchesStatus = 
      filterStatus === 'all' || application.status.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  const { currentApplications, totalPages, indexOfFirstApplication, indexOfLastApplication } = useMemo(() => {
    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    return {
      currentApplications: filteredApplications.slice(indexOfFirst, indexOfLast),
      totalPages: Math.ceil(filteredApplications.length / itemsPerPage),
      indexOfFirstApplication: indexOfFirst,
      indexOfLastApplication: indexOfLast
    };
  }, [currentPage, itemsPerPage, filteredApplications]);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <AdminLayout activeTab="loans" setActiveTab={() => {}}>
      <div className="p-4 sm:p-6">
        <div className="flex flex-col space-y-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Loan Applications</h2>
            <div className="mt-2 sm:mt-0">
              <button className="w-full sm:w-auto bg-[#0E7C61] hover:bg-[#0a5e49] text-white px-4 py-2 rounded-lg flex items-center justify-center">
                <FaDownload className="mr-2" /> <span className="whitespace-nowrap">Export</span>
              </button>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search applications..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
            <select
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent w-full sm:w-auto"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1); 
              }}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Applicant
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Loan Details
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 sm:px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentApplications.length > 0 ? (
                  currentApplications.map((application) => (
                    <tr key={`desktop-${application.id}`} className="hover:bg-gray-50">
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <FaUserTie className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{application.name}</div>
                            <div className="text-sm text-gray-500">{application.email}</div>
                            <div className="text-xs text-gray-500">{application.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="text-sm text-gray-900">{application.loanType}</div>
                        <div className="text-sm text-gray-500">{application.amount}</div>
                        <div className="text-xs text-gray-500">{application.date}</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(application.status)}`}>
                          {application.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-right text-sm font-medium space-x-2">
                        <Link
                          to={`/admin/loans/${application.id}`}
                          className="text-blue-600 hover:text-blue-900"
                          title="View details"
                        >
                          <FaEye className="inline mr-1" /> <span className="hidden sm:inline">View</span>
                        </Link>
                        {application.status.toLowerCase() === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(application.id, 'Approved')}
                              className="text-green-600 hover:text-green-900"
                              title="Approve"
                            >
                              <FaCheck className="inline mr-1" /> <span className="hidden sm:inline">Approve</span>
                            </button>
                            <button
                              onClick={() => handleStatusChange(application.id, 'Rejected')}
                              className="text-red-600 hover:text-red-900"
                              title="Reject"
                            >
                              <FaTimes className="inline mr-1" /> <span className="hidden sm:inline">Reject</span>
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                      No loan applications found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="md:hidden">
            {currentApplications.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {currentApplications.map((application) => (
                  <div key={`mobile-${application.id}`} className="p-4 hover:bg-gray-50">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                        <FaUserTie className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="text-base font-medium text-gray-900">{application.name}</h3>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusBadge(application.status)}`}>
                            {application.status}
                          </span>
                        </div>
                        
                        <div className="mt-1 text-sm text-gray-500">
                          <div className="flex items-center">
                            <FaEnvelope className="mr-2 text-gray-400" />
                            <span className="truncate">{application.email}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <FaPhone className="mr-2 text-gray-400" />
                            <span>{application.phone}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <FaCalendarAlt className="mr-2 text-gray-400" />
                            <span>{application.date}</span>
                          </div>
                        </div>
                        
                        <div className="mt-2 pt-2 border-t border-gray-100">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm font-medium text-gray-900">{application.loanType}</p>
                              <p className="text-sm text-gray-500">{application.amount}</p>
                            </div>
                            <div className="flex space-x-2">
                              <Link
                                to={`/admin/loans/${application.id}`}
                                className="p-2 text-blue-600 hover:text-blue-900 rounded-full hover:bg-blue-50"
                                title="View details"
                              >
                                <FaEye className="h-4 w-4" />
                              </Link>
                              {application.status.toLowerCase() === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleStatusChange(application.id, 'Approved')}
                                    className="p-2 text-green-600 hover:text-green-900 rounded-full hover:bg-green-50"
                                    title="Approve"
                                  >
                                    <FaCheck className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => handleStatusChange(application.id, 'Rejected')}
                                    className="p-2 text-red-600 hover:text-red-900 rounded-full hover:bg-red-50"
                                    title="Reject"
                                  >
                                    <FaTimes className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-gray-500">
                No loan applications found matching your criteria.
              </div>
            )}
          </div>
          
          {totalPages > 1 && (
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
                <div className="text-sm text-gray-500 text-center sm:text-left">
                  Showing <span className="font-medium">{indexOfFirstApplication + 1}</span> to{' '}
                  <span className="font-medium">
                    {Math.min(indexOfLastApplication, filteredApplications.length)}
                  </span>{' '}
                  of <span className="font-medium">{filteredApplications.length}</span> results
                </div>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
                    disabled={currentPage === 1}
                    className={`p-2 sm:px-3 sm:py-1 border rounded-md text-sm font-medium ${
                      currentPage === 1
                        ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                        : 'text-gray-700 bg-white hover:bg-gray-50'
                    }`}
                    aria-label="Previous page"
                  >
                    <FaChevronLeft className="h-3 w-3 sm:mr-1" />
                    <span className="hidden sm:inline">Prev</span>
                  </button>
                  
                  <div className="hidden sm:flex space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      if (
                        i === 0 || 
                        i === totalPages - 1 || 
                        (i >= currentPage - 2 && i <= currentPage) || 
                        (i <= 2 && currentPage <= 3) || 
                        (i >= totalPages - 3 && currentPage >= totalPages - 2) 
                      ) {
                        return (
                          <button
                            key={i}
                            onClick={() => paginate(i + 1)}
                            className={`w-8 h-8 flex items-center justify-center border rounded-md text-sm font-medium ${
                              currentPage === i + 1
                                ? 'bg-[#0E7C61] text-white border-[#0E7C61]'
                                : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                            }`}
                            aria-label={`Page ${i + 1}`}
                            aria-current={currentPage === i + 1 ? 'page' : undefined}
                          >
                            {i + 1}
                          </button>
                        );
                      } else if (
                        (i === 1 && currentPage > 3) ||
                        (i === totalPages - 2 && currentPage < totalPages - 2)
                      ) {
                        // Show ellipsis when there are skipped pages
                        return (
                          <span key={i} className="w-8 h-8 flex items-center justify-center text-gray-500">
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>
                  
                  <div className="sm:hidden text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </div>
                  
                  <button
                    onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : totalPages)}
                    disabled={currentPage === totalPages}
                    className={`p-2 sm:px-3 sm:py-1 border rounded-md text-sm font-medium ${
                      currentPage === totalPages
                        ? 'text-gray-400 bg-gray-100 cursor-not-allowed'
                        : 'text-gray-700 bg-white hover:bg-gray-50'
                    }`}
                    aria-label="Next page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <FaChevronRight className="h-3 w-3 sm:ml-1" />
                  </button>
                </div>
                
                <div className="text-xs text-gray-500 sm:hidden">
                  {filteredApplications.length} total applications
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Loans;
