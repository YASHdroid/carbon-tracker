import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiMessageSquare } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import { BsSun, BsMoon } from 'react-icons/bs';
import { useDarkMode } from '../context/DarkModeContext';

export default function Navbar({ onCalculatorOpen }) {
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'News', href: '#news', icon: '📰', showIcon: true },
    { name: 'Resources', href: '#resources', icon: '📚', showIcon: false },
    { name: 'Calculator', href: '#calculator', action: onCalculatorOpen, showIcon: false },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-gray-900/95 shadow-lg shadow-black/20 backdrop-blur-md'
            : 'bg-white/95 shadow-lg shadow-gray-200/50 backdrop-blur-md'
          : darkMode
          ? 'bg-gray-900/80 backdrop-blur-sm'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-green-300/50 transition-shadow duration-300">
              <FaLeaf className="text-white text-lg" />
            </div>
            <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Carbon<span className="text-green-600">Tracker</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={e => {
                  if (link.action) {
                    e.preventDefault();
                    link.action();
                  }
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-green-50 hover:text-green-700 ${
                  darkMode
                    ? 'text-gray-300 hover:bg-green-900/30 hover:text-green-400'
                    : 'text-gray-600'
                }`}
              >
                {link.showIcon && <span className="mr-1">{link.icon}</span>}
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              className={`p-2 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
              aria-label="Messages"
            >
              <FiMessageSquare size={18} />
            </button>
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'text-yellow-400 hover:text-yellow-300 hover:bg-gray-800'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
            </button>
            <button className={`text-sm font-medium transition-colors ${
              darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'
            }`}>
              Sign In
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-xl ${
              darkMode ? 'text-white hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className={`md:hidden pb-4 animate-fade-in ${
              darkMode ? 'border-t border-gray-800' : 'border-t border-gray-100'
            }`}
          >
            <div className="flex flex-col gap-1 pt-2">
              {navLinks.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={e => {
                    if (link.action) {
                      e.preventDefault();
                      link.action();
                    }
                    setIsOpen(false);
                  }}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    darkMode
                      ? 'text-gray-300 hover:bg-gray-800 hover:text-green-400'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  {link.icon} {link.name}
                </a>
              ))}
              <div className="flex items-center gap-3 px-4 pt-3">
                <button
                  onClick={toggleDarkMode}
                  className={`p-2.5 rounded-xl ${
                    darkMode
                      ? 'bg-gray-800 text-yellow-400'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {darkMode ? <BsSun size={18} /> : <BsMoon size={18} />}
                </button>
                <button className="flex-1 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl text-sm font-semibold">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
