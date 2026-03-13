import { useDarkMode } from '../context/DarkModeContext';
import { FiGift, FiStar, FiAward } from 'react-icons/fi';

const REWARDS = [
  {
    icon: '🌱',
    title: 'Tree Planting Certificate',
    description: 'Get a personalized certificate for every 10 trees you help plant through our platform.',
    points: 500,
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: '🎁',
    title: 'Eco Merchandise',
    description: 'Earn exclusive sustainable merchandise including reusable bags, bottles, and eco-kits.',
    points: 1000,
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: '💳',
    title: 'Gift Cards',
    description: 'Redeem your points for gift cards from eco-friendly brands and sustainable stores.',
    points: 2000,
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: '💰',
    title: 'Cash Rewards',
    description: 'Top performers earn real cash rewards ranging from ₹5,000 to ₹1,00,000.',
    points: 5000,
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: '⭐',
    title: 'Celebrity Meet & Greet',
    description: 'Win exclusive meet & greet opportunities with eco-conscious Bollywood celebrities.',
    points: 10000,
    color: 'from-red-400 to-rose-500',
  },
  {
    icon: '🏆',
    title: 'Eco Champion Trophy',
    description: 'Earn the prestigious Eco Champion trophy for outstanding contribution to sustainability.',
    points: 15000,
    color: 'from-yellow-400 to-amber-500',
  },
];

export default function Rewards() {
  const { darkMode } = useDarkMode();

  return (
    <section
      id="rewards"
      className={`py-20 ${
        darkMode ? 'bg-gray-800' : 'bg-gradient-to-b from-white to-green-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
            🎁 Earn & Redeem
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Rewards &{' '}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              Recognition
            </span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Earn points for every eco-friendly action. Log activities, join challenges, and unlock amazing rewards.
          </p>
        </div>

        {/* How to Earn */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: <FiStar />, title: 'Log Activities', desc: 'Earn 10-50 points per activity', bg: 'from-green-500 to-emerald-600' },
            { icon: <FiAward />, title: 'Join Challenges', desc: 'Earn 100 points for joining', bg: 'from-blue-500 to-cyan-600' },
            { icon: <FiGift />, title: 'Complete Challenges', desc: 'Earn 500-5000 bonus points', bg: 'from-purple-500 to-pink-600' },
          ].map((item, i) => (
            <div
              key={i}
              className={`rounded-2xl p-5 text-center ${
                darkMode ? 'bg-gray-700/50' : 'bg-white shadow-md'
              }`}
            >
              <div
                className={`w-12 h-12 bg-gradient-to-br ${item.bg} rounded-xl flex items-center justify-center text-white text-xl mx-auto mb-3`}
              >
                {item.icon}
              </div>
              <h4 className={`font-semibold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {item.title}
              </h4>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Reward Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REWARDS.map((reward, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                darkMode
                  ? 'bg-gray-900 border-gray-700'
                  : 'bg-white border-gray-100'
              }`}
            >
              {/* Top gradient strip */}
              <div className={`h-1.5 bg-gradient-to-r ${reward.color}`} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {reward.icon}
                  </span>
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      darkMode
                        ? 'bg-green-900/30 text-green-400'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {reward.points.toLocaleString()} pts
                  </div>
                </div>
                <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {reward.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {reward.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
