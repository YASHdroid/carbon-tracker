import { useState } from 'react';
import { useDarkMode } from '../context/DarkModeContext';

const initialForm = {
  fullName: '',
  aadhaarNumber: '',
  dateOfBirth: '',
  phoneNumber: '',
  email: '',
  address: '',
};

export default function RegistrationForm({ challengeTitle, onClose }) {
  const { darkMode } = useDarkMode();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.aadhaarNumber.trim()) errs.aadhaarNumber = 'Aadhaar number is required';
    else if (!/^\d{12}$/.test(form.aadhaarNumber.replace(/\s/g, '')))
      errs.aadhaarNumber = 'Enter valid 12-digit Aadhaar number';
    if (!form.dateOfBirth) errs.dateOfBirth = 'Date of birth is required';
    if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phoneNumber))
      errs.phoneNumber = 'Enter valid 10-digit phone number';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Enter a valid email address';
    if (!form.address.trim()) errs.address = 'Address is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // Save to localStorage
    const registrations = JSON.parse(localStorage.getItem('carbontracker-registrations') || '[]');
    registrations.push({
      ...form,
      challenge: challengeTitle,
      registeredAt: new Date().toISOString(),
    });
    localStorage.setItem('carbontracker-registrations', JSON.stringify(registrations));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-6 animate-counter">
          <span className="text-3xl">✅</span>
        </div>
        <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Registration Successful!
        </h3>
        <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          You've been registered for <strong>{challengeTitle}</strong>. 
          We'll send a confirmation to your email.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md active:scale-95"
        >
          Back to Challenges
        </button>
      </div>
    );
  }

  const inputClasses = (field) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-all focus:ring-2 focus:ring-green-500 focus:outline-none ${
      errors[field]
        ? 'border-red-400 bg-red-50 dark:bg-red-900/10 dark:border-red-600'
        : darkMode
        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
        : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'
    }`;

  return (
    <div>
      <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
        Register for Challenge
      </h3>
      <p className={`text-sm mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        Fill in your details to join "{challengeTitle}"
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={inputClasses('fullName')}
          />
          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
        </div>

        {/* Aadhaar */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Aadhaar Card Number <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="aadhaarNumber"
            value={form.aadhaarNumber}
            onChange={handleChange}
            placeholder="XXXX XXXX XXXX"
            maxLength="14"
            className={inputClasses('aadhaarNumber')}
          />
          {errors.aadhaarNumber && <p className="text-red-500 text-xs mt-1">{errors.aadhaarNumber}</p>}
        </div>

        {/* Date of Birth */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={form.dateOfBirth}
            onChange={handleChange}
            className={inputClasses('dateOfBirth')}
          />
          {errors.dateOfBirth && <p className="text-red-500 text-xs mt-1">{errors.dateOfBirth}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="Enter 10-digit phone number"
            maxLength="10"
            className={inputClasses('phoneNumber')}
          />
          {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClasses('email')}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Address */}
        <div>
          <label className={`block text-sm font-medium mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Address <span className="text-red-500">*</span>
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter your full address"
            rows="3"
            className={inputClasses('address')}
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl text-base font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg shadow-green-500/20 active:scale-[0.98] mt-2"
        >
          Register for Challenge
        </button>
      </form>
    </div>
  );
}
