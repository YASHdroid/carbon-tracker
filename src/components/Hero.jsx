import { FaArrowRight } from 'react-icons/fa';
import { useDarkMode } from '../context/DarkModeContext';

export default function Hero({ onGetStarted, onCalculateImpact }) {
  const { darkMode } = useDarkMode();

  return (
    <section
      className={`relative min-h-screen flex items-center overflow-hidden ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-green-50 via-white to-emerald-50'
      }`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
        {darkMode && (
          <>
            <div className="absolute top-20 left-20 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <div className="absolute top-40 right-40 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse delay-300" />
            <div className="absolute bottom-40 left-1/3 w-1 h-1 bg-green-300 rounded-full animate-pulse delay-500" />
          </>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6 dark:bg-green-900/30 dark:text-green-400">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              🌍 Join 50,000+ eco-warriors
            </div>

            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              Make Every Action{' '}
              <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                Count
              </span>{' '}
              for Our Planet
            </h1>

            <p
              className={`text-lg sm:text-xl leading-relaxed mb-8 max-w-lg ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Join our community of eco-warriors and earn rewards while reducing your carbon
              footprint. Together, we can make a difference.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl text-base font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 active:scale-95"
              >
                Get Started
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onCalculateImpact}
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-base font-semibold border-2 transition-all duration-300 active:scale-95 ${
                  darkMode
                    ? 'border-green-500 text-green-400 hover:bg-green-900/30'
                    : 'border-green-500 text-green-600 hover:bg-green-50'
                }`}
              >
                Calculate Your Impact
              </button>
            </div>

            {/* Mini stats */}
            <div className="flex gap-8 mt-10">
              {[
                { value: '2.5M+', label: 'Carbon Offset (kg)' },
                { value: '50K+', label: 'Active Users' },
                { value: '100K+', label: 'Trees Planted' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </div>
                  <div className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-slide-in-right lg:pl-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-500/20 rounded-3xl blur-2xl transform rotate-3" />
              <img
                src="/solar-panels.png"
                alt="Solar panels representing renewable energy"
                className="relative rounded-3xl shadow-2xl w-full object-cover max-h-[500px] hover:scale-[1.02] transition-transform duration-500"
              />
              {/* Floating card */}
              <div
                className={`absolute -bottom-6 -left-6 p-4 rounded-2xl shadow-xl animate-fade-in delay-500 ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">🌱</span>
                  </div>
                  <div>
                    <div className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Eco Impact Today
                    </div>
                    <div className="text-green-500 text-lg font-bold">-12.5 kg CO₂</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
