import { useDarkMode } from '../context/DarkModeContext';
import { FiX, FiUsers, FiCalendar, FiAward } from 'react-icons/fi';
import { FaTrophy, FaStar } from 'react-icons/fa';

const CHALLENGES = [
  {
    id: 1,
    title: '30-Day Zero Waste Challenge',
    description: 'Eliminate single-use plastics and reduce waste for 30 days.',
    participants: 1234,
    endDate: 'March 15, 2024',
    reward: 'Meet & Greet with Akshay Kumar + ₹50,000 Cash Prize',
    difficulty: 'Intermediate',
    color: 'from-green-400 to-emerald-500',
    icon: '♻️',
    requirements: [
      'Must be 16 years or older',
      'Parental consent for minors',
      'Must organize at least one community event',
      'Must document the clean-up process',
    ],
    steps: [
      'Form a team of at least 5 members',
      'Select a location for clean-up',
      'Get permission from local authorities',
      'Organize and execute the event',
    ],
  },
  {
    id: 2,
    title: 'Community Clean-up Drive',
    description: 'Organize and participate in local area clean-up initiatives.',
    participants: 856,
    endDate: 'March 30, 2024',
    reward: 'Exclusive Dinner with Sonu Sood + ₹25,000 Cash Prize',
    difficulty: 'Easy',
    color: 'from-blue-400 to-cyan-500',
    icon: '🧹',
    requirements: [
      'Must be 14 years or older',
      'Register with valid ID proof',
      'Clean at least 3 public areas',
      'Submit before & after photos',
    ],
    steps: [
      'Choose a neighborhood or public space',
      'Gather volunteers and supplies',
      'Document the before state',
      'Clean and document the after state',
    ],
  },
  {
    id: 3,
    title: 'Plant 100 Trees Challenge',
    description: 'Help reforest our planet by planting and nurturing 100 native trees.',
    participants: 2150,
    endDate: 'April 20, 2024',
    reward: 'VIP Pass to Green India Summit + ₹75,000 Cash Prize',
    difficulty: 'Advanced',
    color: 'from-emerald-400 to-teal-500',
    icon: '🌳',
    requirements: [
      'Must be 18 years or older',
      'Access to planting areas',
      'Must use native tree species',
      'GPS-tag each planted tree',
    ],
    steps: [
      'Research native tree species for your region',
      'Secure land permissions for planting',
      'Source saplings from verified nurseries',
      'Plant, photograph, and GPS-tag each tree',
    ],
  },
  {
    id: 4,
    title: 'Green Commute Month',
    description: 'Switch to eco-friendly transportation for an entire month and track your impact.',
    participants: 3478,
    endDate: 'April 10, 2024',
    reward: 'Electric Scooter + ₹30,000 Cash Prize',
    difficulty: 'Easy',
    color: 'from-yellow-400 to-orange-500',
    icon: '🚲',
    requirements: [
      'Must commute at least 5 days a week',
      'Use only walking, cycling, or public transit',
      'Log daily commute data in the app',
      'Share weekly progress on social media',
    ],
    steps: [
      'Download the CarbonTracker app and join',
      'Plan your green commute routes',
      'Log your daily transportation mode',
      'Share your progress and inspire others',
    ],
  },
  {
    id: 5,
    title: 'Plastic-Free Kitchen Challenge',
    description: 'Transform your kitchen by replacing all plastic items with sustainable alternatives.',
    participants: 967,
    endDate: 'May 5, 2024',
    reward: 'Complete Eco Kitchen Set + ₹20,000 Cash Prize',
    difficulty: 'Intermediate',
    color: 'from-purple-400 to-pink-500',
    icon: '🍃',
    requirements: [
      'Must replace at least 15 plastic items',
      'Document each replacement with photos',
      'Share tips on the community forum',
      'Complete within 30 days of joining',
    ],
    steps: [
      'Audit your kitchen for plastic items',
      'Research eco-friendly alternatives',
      'Replace items one by one and document',
      'Share your journey on CarbonTracker',
    ],
  },
  {
    id: 6,
    title: 'Solar Energy Adoption Drive',
    description: 'Encourage your neighborhood to adopt solar energy solutions.',
    participants: 542,
    endDate: 'June 15, 2024',
    reward: 'Solar Panel Kit + ₹1,00,000 Cash Prize',
    difficulty: 'Advanced',
    color: 'from-amber-400 to-red-500',
    icon: '☀️',
    requirements: [
      'Must be a homeowner or have landlord permission',
      'Recruit at least 5 households',
      'Document energy savings over 2 months',
      'Present results at a community meeting',
    ],
    steps: [
      'Assess your home for solar potential',
      'Research local solar installation companies',
      'Coordinate group installation discounts',
      'Track and share energy savings data',
    ],
  },
];

export { CHALLENGES };

export default function ChallengeList({ onViewDetails }) {
  const { darkMode } = useDarkMode();

  return (
    <section
      id="challenges"
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            🏆 Community Challenges
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Active{' '}
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              Challenges
            </span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Join exciting sustainability challenges, earn amazing rewards, and make a real difference.
          </p>
        </div>

        {/* Challenge List - scrollable card list style (matches reference) */}
        <div className={`max-w-3xl mx-auto rounded-2xl border overflow-hidden ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="max-h-[520px] overflow-y-auto divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-100'}">
            {CHALLENGES.map((challenge) => (
              <div
                key={challenge.id}
                className={`p-5 sm:p-6 transition-colors cursor-pointer group ${
                  darkMode ? 'hover:bg-gray-700/50 border-gray-700' : 'hover:bg-gray-50 border-gray-100'
                } ${challenge.id !== 1 ? (darkMode ? 'border-t border-gray-700' : 'border-t border-gray-100') : ''}`}
                onClick={() => onViewDetails(challenge)}
              >
                {/* Title + Trophy/Star icons */}
                <div className="flex items-start justify-between mb-1">
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {challenge.title}
                  </h3>
                  <div className="flex items-center gap-1.5 ml-4 flex-shrink-0">
                    <FaTrophy className="text-amber-400" size={18} />
                    <FaStar className="text-amber-400" size={18} />
                  </div>
                </div>

                {/* Description */}
                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {challenge.description}
                </p>

                {/* Meta row */}
                <div className="flex items-center gap-4 mb-3">
                  <div className={`flex items-center gap-1.5 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    <FiUsers size={13} />
                    <span>{challenge.participants.toLocaleString()} participants</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    <FiCalendar size={13} />
                    <span>Ends: {challenge.endDate}</span>
                  </div>
                </div>

                {/* Reward */}
                <div>
                  <div className={`text-sm font-semibold mb-0.5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Reward
                  </div>
                  <p className="text-sm font-medium text-amber-600">{challenge.reward}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
