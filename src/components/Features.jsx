import { useDarkMode } from '../context/DarkModeContext';
import { FiGift, FiTrendingUp, FiUsers } from 'react-icons/fi';

const FEATURES = [
  {
    icon: <FiGift className="text-white" size={24} />,
    title: 'Earn Rewards',
    description:
      'Get points and unlock exciting rewards including cash prizes, merchandise, and celebrity meet & greets.',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: <FiTrendingUp className="text-white" size={24} />,
    title: 'Track Impact',
    description:
      'Monitor your carbon footprint reduction with beautiful charts and detailed analytics dashboard.',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: <FiUsers className="text-white" size={24} />,
    title: 'Join Challenges',
    description:
      'Participate in community sustainability challenges and compete with eco-warriors worldwide.',
    color: 'from-purple-400 to-pink-500',
  },
];

export default function Features() {
  const { darkMode } = useDarkMode();

  return (
    <section
      className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className={`group rounded-2xl p-7 border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                darkMode
                  ? 'bg-gray-900 border-gray-700 hover:shadow-green-900/10'
                  : 'bg-white border-gray-100 hover:shadow-green-100/50'
              }`}
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {feature.icon}
              </div>
              <h3
                className={`text-xl font-bold mb-3 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}
              >
                {feature.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
