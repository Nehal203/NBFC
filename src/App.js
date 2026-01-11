import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import LoanProcess from './components/sections/LoanProcess';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Contact from './components/sections/Contact';

import Home from './pages/Home';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/Dashboard';
import AdminLoans from './pages/admin/Loans';
import AdminCustomers from './pages/admin/Customers';
import AdminSettings from './pages/admin/Settings';

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated');
  return isAuthenticated ? children : <Navigate to="/admin" replace />;
};

function AppLayout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminRoute && <Navbar />}

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/loans" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/apply-now" element={<ApplyNowPage />} />

          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/loans"
            element={
              <ProtectedRoute>
                <AdminLoans />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/customers"
            element={
              <ProtectedRoute>
                <AdminCustomers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute>
                <AdminSettings />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}
    </div>
  );
}
function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppLayout />
    </Router>
  );
}




function AboutPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-[#0A2A66] mb-8">About NBFC Finance</h1>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <p className="text-gray-700 mb-6">
              NBFC Finance is a leading non-banking financial company committed to providing innovative and customer-centric financial solutions.
              With a strong presence in the financial sector, we have been serving individuals and businesses with integrity and excellence.
            </p>
            <p className="text-gray-700 mb-6">
              Our mission is to empower our customers by providing accessible, transparent, and reliable financial services that help them achieve
              their personal and business goals. We believe in building long-term relationships based on trust, transparency, and mutual growth.
            </p>
            <h2 className="text-2xl font-semibold text-[#0A2A66] mb-4">Our Values</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li><strong>Integrity:</strong> We conduct our business with the highest ethical standards.</li>
              <li><strong>Customer Focus:</strong> Our customers are at the heart of everything we do.</li>
              <li><strong>Innovation:</strong> We embrace change and continuously improve our services.</li>
              <li><strong>Transparency:</strong> We believe in clear and open communication.</li>
              <li><strong>Excellence:</strong> We strive for excellence in all our operations.</li>
            </ul>
            <h2 className="text-2xl font-semibold text-[#0A2A66] mb-4">Our Team</h2>
            <p className="text-gray-700 mb-6">
              Our team consists of experienced financial professionals dedicated to providing the best service to our customers.
              We combine deep industry knowledge with a passion for helping our clients succeed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* <h1 className="text-4xl font-bold text-center text-[#0A2A66] mb-8">Our Loan Services</h1> */}
        <Services />

        <div className="mt-16 bg-gradient-to-r from-[#0A2A66] to-[#0E7C61] rounded-2xl p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Not sure which loan is right for you?</h3>
            <p className="text-gray-200 mb-6">Our financial experts can help you choose the best loan option based on your needs and financial situation.</p>
            <button className="bg-white text-[#0A2A66] hover:bg-gray-100 px-8 py-3 rounded-full font-medium transition">
              Talk to an Expert
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <div className="bg-[#0A2A66] py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We're here to help and answer any questions you might have. We look forward to hearing from you.
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
}

function ApplyNowPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
          <h1 className="text-3xl font-bold text-center text-[#0A2A66] mb-8">Loan Application</h1>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                required
              />
            </div>

            <div>
              <label htmlFor="loanType" className="block text-sm font-medium text-gray-700 mb-1">Loan Type *</label>
              <select
                id="loanType"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                required
              >
                <option value="">Select Loan Type</option>
                <option value="personal">Personal Loan</option>
                <option value="business">Business Loan</option>
                <option value="home">Home Loan</option>
                <option value="vehicle">Vehicle Loan</option>
                <option value="education">Education Loan</option>
              </select>
            </div>

            <div>
              <label htmlFor="loanAmount" className="block text-sm font-medium text-gray-700 mb-1">Loan Amount (₹) *</label>
              <input
                type="number"
                id="loanAmount"
                min="10000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                placeholder="100000"
                required
              />
            </div>

            <div>
              <label htmlFor="employmentType" className="block text-sm font-medium text-gray-700 mb-1">Employment Type *</label>
              <select
                id="employmentType"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                required
              >
                <option value="">Select Employment Type</option>
                <option value="salaried">Salaried</option>
                <option value="self-employed">Self-Employed</option>
                <option value="business">Business Owner</option>
                <option value="professional">Professional</option>
              </select>
            </div>

            <div>
              <label htmlFor="monthlyIncome" className="block text-sm font-medium text-gray-700 mb-1">Monthly Income (₹) *</label>
              <input
                type="number"
                id="monthlyIncome"
                min="10000"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                placeholder="50000"
                required
              />
            </div>

            <div>
              <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 mb-1">Purpose of Loan</label>
              <textarea
                id="purpose"
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E7C61] focus:border-transparent"
                placeholder="Briefly describe the purpose of your loan..."
              ></textarea>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  className="h-4 w-4 text-[#0E7C61] focus:ring-[#0E7C61] border-gray-300 rounded"
                  required
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="font-medium text-gray-700">
                  I agree to the <a href="/terms" className="text-[#0E7C61] hover:underline">Terms & Conditions</a> and
                  <a href="/privacy" className="text-[#0E7C61] hover:underline"> Privacy Policy</a> *
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-[#0E7C61] hover:bg-[#0a5e49] text-white py-3 px-6 rounded-lg font-medium transition"
              >
                Submit Application
              </button>
            </div>

            <p className="text-sm text-gray-500 text-center">
              By submitting this form, you agree to our terms and conditions. We'll contact you shortly regarding your application.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h1 className="text-9xl font-bold text-[#0A2A66]">404</h1>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Page not found</h2>
          <p className="mt-2 text-sm text-gray-600">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <div className="mt-8">
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#0E7C61] hover:bg-[#0a5e49] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0E7C61]"
          >
            Go back home
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
