import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSave, FaLock, FaBell, FaUserCog, FaInfoCircle, FaShieldAlt, FaFileInvoiceDollar } from 'react-icons/fa';
import AdminLayout from '../../components/admin/AdminLayout';

const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    siteName: 'NBFC Finance',
    siteDescription: 'Your trusted financial partner',
    adminEmail: 'admin@nbfcfinance.com',
    itemsPerPage: 10,
    enableEmailNotifications: true,
    enableSMSNotifications: false,
    minLoanAmount: 10000,
    maxLoanAmount: 5000000,
    interestRate: 12.5,
    processingFee: 2.5,
    maintenanceMode: false,
    enableTwoFactorAuth: true,
    passwordExpiryDays: 90,
    maxLoginAttempts: 5,
    enableIPWhitelist: false,
    allowedIPs: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [navigate]);

  useEffect(() => {
    const savedSettings = localStorage.getItem('adminSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    
    const newErrors = {};
    if (!settings.siteName.trim()) {
      newErrors.siteName = 'Site name is required';
    }
    if (!settings.adminEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.adminEmail)) {
      newErrors.adminEmail = 'Please enter a valid email address';
    }
    if (settings.minLoanAmount >= settings.maxLoanAmount) {
      newErrors.minLoanAmount = 'Minimum amount must be less than maximum amount';
      newErrors.maxLoanAmount = 'Maximum amount must be greater than minimum amount';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSaving(true);
    
    setTimeout(() => {
      localStorage.setItem('adminSettings', JSON.stringify(settings));
      
      setIsSaving(false);
      setSuccessMessage('Settings saved successfully!');
      

      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    }, 1000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">General Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="siteName" className="block text-sm font-medium text-gray-700">
                    Site Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="siteName"
                    name="siteName"
                    value={settings.siteName}
                    onChange={handleChange}
                    className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm ${errors.siteName ? 'border-red-500' : ''}`}
                  />
                  {errors.siteName && <p className="mt-1 text-sm text-red-600">{errors.siteName}</p>}
                </div>
                
                <div>
                  <label htmlFor="adminEmail" className="block text-sm font-medium text-gray-700">
                    Admin Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="adminEmail"
                    name="adminEmail"
                    value={settings.adminEmail}
                    onChange={handleChange}
                    className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm ${errors.adminEmail ? 'border-red-500' : ''}`}
                  />
                  {errors.adminEmail && <p className="mt-1 text-sm text-red-600">{errors.adminEmail}</p>}
                </div>
                
                <div>
                  <label htmlFor="itemsPerPage" className="block text-sm font-medium text-gray-700">
                    Items Per Page
                  </label>
                  <select
                    id="itemsPerPage"
                    name="itemsPerPage"
                    value={settings.itemsPerPage}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm"
                  >
                    <option value="5">5 items</option>
                    <option value="10">10 items</option>
                    <option value="25">25 items</option>
                    <option value="50">50 items</option>
                    <option value="100">100 items</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <div className="flex items-center h-5">
                    <input
                      id="maintenanceMode"
                      name="maintenanceMode"
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={handleChange}
                      className="focus:ring-[#0E7C61] h-4 w-4 text-[#0E7C61] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="maintenanceMode" className="font-medium text-gray-700">
                      Maintenance Mode
                    </label>
                    <p className="text-gray-500">Put the site in maintenance mode</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Settings</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="enableEmailNotifications"
                      name="enableEmailNotifications"
                      type="checkbox"
                      checked={settings.enableEmailNotifications}
                      onChange={handleChange}
                      className="focus:ring-[#0E7C61] h-4 w-4 text-[#0E7C61] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="enableEmailNotifications" className="font-medium text-gray-700">
                      Email Notifications
                    </label>
                    <p className="text-gray-500">Receive email notifications for important events</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="enableSMSNotifications"
                      name="enableSMSNotifications"
                      type="checkbox"
                      checked={settings.enableSMSNotifications}
                      onChange={handleChange}
                      className="focus:ring-[#0E7C61] h-4 w-4 text-[#0E7C61] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="enableSMSNotifications" className="font-medium text-gray-700">
                      SMS Notifications
                    </label>
                    <p className="text-gray-500">Receive SMS notifications for important alerts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'loan':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Loan Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="minLoanAmount" className="block text-sm font-medium text-gray-700">
                    Minimum Loan Amount (₹)
                  </label>
                  <input
                    type="number"
                    id="minLoanAmount"
                    name="minLoanAmount"
                    value={settings.minLoanAmount}
                    onChange={handleChange}
                    min="0"
                    className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm ${errors.minLoanAmount ? 'border-red-500' : ''}`}
                  />
                  {errors.minLoanAmount && <p className="mt-1 text-sm text-red-600">{errors.minLoanAmount}</p>}
                </div>
                
                <div>
                  <label htmlFor="maxLoanAmount" className="block text-sm font-medium text-gray-700">
                    Maximum Loan Amount (₹)
                  </label>
                  <input
                    type="number"
                    id="maxLoanAmount"
                    name="maxLoanAmount"
                    value={settings.maxLoanAmount}
                    onChange={handleChange}
                    min={settings.minLoanAmount}
                    className={`mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm ${errors.maxLoanAmount ? 'border-red-500' : ''}`}
                  />
                  {errors.maxLoanAmount && <p className="mt-1 text-sm text-red-600">{errors.maxLoanAmount}</p>}
                </div>
                
                <div>
                  <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700">
                    Default Interest Rate (%)
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                      type="number"
                      id="interestRate"
                      name="interestRate"
                      value={settings.interestRate}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      max="100"
                      className="block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">%</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="processingFee" className="block text-sm font-medium text-gray-700">
                    Processing Fee (%)
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <input
                      type="number"
                      id="processingFee"
                      name="processingFee"
                      value={settings.processingFee}
                      onChange={handleChange}
                      step="0.1"
                      min="0"
                      max="10"
                      className="block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-[#0E7C61] focus:border-[#0E7C61] sm:text-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'security':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Security Settings</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="enableTwoFactorAuth"
                      name="enableTwoFactorAuth"
                      type="checkbox"
                      checked={settings.enableTwoFactorAuth}
                      onChange={handleChange}
                      className="focus:ring-[#0E7C61] h-4 w-4 text-[#0E7C61] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="enableTwoFactorAuth" className="font-medium text-gray-700">
                      Two-Factor Authentication
                    </label>
                    <p className="text-gray-500">Require a second factor of authentication when signing in</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="enableIPWhitelist"
                      name="enableIPWhitelist"
                      type="checkbox"
                      checked={settings.enableIPWhitelist}
                      onChange={handleChange}
                      className="focus:ring-[#0E7C61] h-4 w-4 text-[#0E7C61] border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="enableIPWhitelist" className="font-medium text-gray-700">
                      IP Whitelist
                    </label>
                    <p className="text-gray-500">Restrict admin access to specific IP addresses</p>
                  </div>
                </div>
                
                {settings.enableIPWhitelist && (
                  <div className="ml-8">
                    <label htmlFor="allowedIPs" className="block text-sm font-medium text-gray-700">
                      Allowed IP Addresses
                    </label>
                    <div className="mt-1">
                      <textarea
                        id="allowedIPs"
                        name="allowedIPs"
                        rows={3}
                        value={settings.allowedIPs}
                        onChange={handleChange}
                        placeholder="Enter one IP address per line"
                        className="shadow-sm focus:ring-[#0E7C61] focus:border-[#0E7C61] block w-full sm:text-sm border border-gray-300 rounded-md"
                      />
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      Enter one IP address per line (e.g., 192.168.1.1)
                    </p>
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div>
                    <label htmlFor="passwordExpiryDays" className="block text-sm font-medium text-gray-700">
                      Password Expiry (Days)
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        id="passwordExpiryDays"
                        name="passwordExpiryDays"
                        value={settings.passwordExpiryDays}
                        onChange={handleChange}
                        min="1"
                        max="365"
                        className="shadow-sm focus:ring-[#0E7C61] focus:border-[#0E7C61] block w-full sm:text-sm border border-gray-300 rounded-md py-2 px-3"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Number of days after which passwords expire (0 to disable)
                    </p>
                  </div>
                  
                  <div>
                    <label htmlFor="maxLoginAttempts" className="block text-sm font-medium text-gray-700">
                      Max Login Attempts
                    </label>
                    <div className="mt-1">
                      <input
                        type="number"
                        id="maxLoginAttempts"
                        name="maxLoginAttempts"
                        value={settings.maxLoginAttempts}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        className="shadow-sm focus:ring-[#0E7C61] focus:border-[#0E7C61] block w-full sm:text-sm border border-gray-300 rounded-md py-2 px-3"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Maximum number of failed login attempts before account is locked
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <AdminLayout activeTab="settings" setActiveTab={() => {}}>
      <div className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Settings</h2>
          {successMessage && (
            <div className="mt-2 md:mt-0 px-4 py-2 bg-green-100 text-green-800 rounded-md text-sm">
              {successMessage}
            </div>
          )}
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('general')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'general'
                    ? 'border-[#0E7C61] text-[#0E7C61]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <FaUserCog className="inline-block mr-2" />
                General
              </button>
              
              <button
                onClick={() => setActiveTab('loan')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'loan'
                    ? 'border-[#0E7C61] text-[#0E7C61]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <FaFileInvoiceDollar className="inline-block mr-2" />
                Loan Settings
              </button>
              
              <button
                onClick={() => setActiveTab('security')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'security'
                    ? 'border-[#0E7C61] text-[#0E7C61]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <FaLock className="inline-block mr-2" />
                Security
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            <form onSubmit={handleSubmit}>
              {renderTabContent()}
              
              <div className="pt-6 border-t border-gray-200 mt-8">
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0E7C61]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-[#0E7C61] hover:bg-[#0a5e49] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0E7C61] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave className="-ml-1 mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
        
        <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <FaInfoCircle className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                Changes to these settings will affect all users of the admin panel. Please review carefully before saving.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Settings;
