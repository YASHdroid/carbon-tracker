import { FiX, FiUsers, FiCalendar, FiCheckCircle, FiAward } from 'react-icons/fi';
import { useDarkMode } from '../context/DarkModeContext';
import RegistrationForm from './RegistrationForm';

export default function ChallengeDetails({ challenge, isOpen, onClose }) {
  const { darkMode } = useDarkMode();

  if (!isOpen || !challenge) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay animate-fade-in">
      <div
        className={`relative w-full max-w-5xl mx-4 max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl ${
          darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
        }`}
      >
        {/* Header Banner */}
        <div className={`h-3 bg-gradient-to-r ${challenge.color}`} />

        <button
          onClick={onClose}
          className={`absolute top-5 right-5 p-2 rounded-xl transition-colors z-10 ${
            darkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
          }`}
        >
          <FiX size={24} />
        </button>

        <div className="grid lg:grid-cols-2 gap-0">
          {/* Left Side - Challenge Overview */}
          <div className="p-6 sm:p-8 lg:border-r border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{challenge.icon}</span>
              <div>
                <h2 className="text-2xl font-bold">{challenge.title}</h2>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {challenge.description}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-green-50'}`}>
                <FiUsers className="text-green-500 mb-2" size={20} />
                <div className="text-xl font-bold">{challenge.participants.toLocaleString()}</div>
                <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  Participants
                </div>
              </div>
              <div className={`rounded-xl p-4 ${darkMode ? 'bg-gray-800' : 'bg-blue-50'}`}>
                <FiCalendar className="text-blue-500 mb-2" size={20} />
                <div className="text-sm font-bold">{challenge.endDate}</div>
                <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  End Date
                </div>
              </div>
            </div>

            {/* Reward */}
            <div className={`rounded-2xl p-5 mb-6 border ${
              darkMode ? 'bg-amber-900/10 border-amber-800/30' : 'bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-100'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <FiAward className="text-amber-500" size={18} />
                <h3 className="font-semibold">Reward</h3>
              </div>
              <p className="text-amber-600 font-medium">{challenge.reward}</p>
            </div>

            {/* Requirements */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Requirements</h3>
              <div className="space-y-2">
                {challenge.requirements.map((req, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-xl ${
                      darkMode ? 'bg-gray-800' : 'bg-gray-50'
                    }`}
                  >
                    <FiCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-sm">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How to Complete */}
            <div>
              <h3 className="text-lg font-semibold mb-3">How To Complete</h3>
              <div className="space-y-3">
                {challenge.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">{i + 1}</span>
                    </div>
                    <p className={`text-sm pt-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className={`p-6 sm:p-8 ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
            <RegistrationForm challengeTitle={challenge.title} onClose={onClose} />
          </div>
        </div>
      </div>
    </div>
  );
}
