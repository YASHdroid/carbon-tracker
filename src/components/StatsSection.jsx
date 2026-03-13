import { useState, useEffect, useRef } from 'react';
import { useDarkMode } from '../context/DarkModeContext';
import { FiTrendingUp } from 'react-icons/fi';

const STATS = [
  {
    icon: '🌳',
    value: 125000,
    suffix: '+',
    label: 'Trees Planted',
    color: 'from-green-400 to-emerald-500',
  },
  {
    icon: '👥',
    value: 50000,
    suffix: '+',
    label: 'Active Users',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: '🌍',
    value: 2500000,
    suffix: ' kg',
    label: 'Carbon Reduced',
    color: 'from-purple-400 to-violet-500',
  },
  {
    icon: '♻️',
    value: 890000,
    suffix: ' kg',
    label: 'Waste Recycled',
    color: 'from-amber-400 to-orange-500',
  },
];

function AnimatedCounter({ target, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = Date.now();
          const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K';
    return num.toLocaleString();
  };

  return (
    <span ref={ref}>
      {formatNumber(count)}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const { darkMode } = useDarkMode();

  return (
    <section
      id="stats"
      className={`py-20 ${
        darkMode
          ? 'bg-gradient-to-b from-gray-900 to-gray-800'
          : 'bg-gradient-to-b from-green-50 to-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            <FiTrendingUp /> Platform Statistics
          </div>
          <h2
            className={`text-3xl sm:text-4xl font-extrabold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Our Global{' '}
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <p className={`max-w-2xl mx-auto text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Together, our community is creating measurable positive impact for the environment.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl overflow-hidden ${
                darkMode
                  ? 'bg-gray-800 border-gray-700 hover:shadow-green-900/20'
                  : 'bg-white border-gray-100 hover:shadow-green-100/60'
              }`}
            >
              {/* Background glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              <div className="relative">
                <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </span>
                <div
                  className={`text-3xl sm:text-4xl font-extrabold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className={`text-sm font-medium ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
