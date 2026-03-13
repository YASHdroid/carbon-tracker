import { FaLeaf } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';
import { useDarkMode } from '../context/DarkModeContext';

export default function Footer() {
  const { darkMode } = useDarkMode();

  const links = {
    Product: ['Features', 'Calculator', 'Challenges', 'Rewards', 'Pricing'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
    Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'FAQ'],
  };

  return (
    <footer
      className={`${
        darkMode
          ? 'bg-gray-950 border-t border-gray-800'
          : 'bg-gray-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
                <FaLeaf className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold text-white">
                Carbon<span className="text-green-400">Tracker</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering individuals and communities to track, reduce, and offset their carbon
              footprint through innovative technology and collective action.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <FiMail size={14} className="text-green-500" />
                <span>hello@carbontracker.io</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone size={14} className="text-green-500" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin size={14} className="text-green-500" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-green-400 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CarbonTracker. All rights reserved. 🌍
          </p>
          <div className="flex gap-3">
            {[FiGithub, FiTwitter, FiInstagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-green-600 hover:text-white transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
