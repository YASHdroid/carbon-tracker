import { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useDarkMode } from '../context/DarkModeContext';

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
const TABS = ['Week', 'Month', 'Year'];

export default function ImpactDashboard({ activities = [] }) {
  const { darkMode } = useDarkMode();
  const [activeTab, setActiveTab] = useState('Week');

  // Generate chart data based on activities
  const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const monthLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  const yearLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const barData = useMemo(() => {
    const labels = activeTab === 'Week' ? weekLabels : activeTab === 'Month' ? monthLabels : yearLabels;
    return labels.map((label, i) => {
      const baseVal = activities.length > 0
        ? (activities.reduce((s, a) => s + a.co2Saved, 0) / labels.length) * (0.5 + Math.random())
        : [4.2, 3.8, 5.1, 6.2, 4.5, 7.8, 5.5, 6.1, 4.9, 5.7, 6.8, 7.2][i % 12];
      return { name: label, co2: +baseVal.toFixed(1) };
    });
  }, [activeTab, activities]);

  const lineData = useMemo(() => {
    const labels = activeTab === 'Week' ? weekLabels : activeTab === 'Month' ? monthLabels : yearLabels;
    let cumulative = 0;
    return labels.map((label, i) => {
      cumulative += barData[i]?.co2 || 0;
      return { name: label, total: +cumulative.toFixed(1) };
    });
  }, [barData, activeTab]);

  const pieData = useMemo(() => {
    if (activities.length === 0) {
      return [
        { name: 'Walking', value: 30 },
        { name: 'Cycling', value: 25 },
        { name: 'Public Transport', value: 20 },
        { name: 'Recycling', value: 15 },
        { name: 'Tree Planting', value: 10 },
      ];
    }
    const grouped = {};
    activities.forEach(a => {
      grouped[a.name] = (grouped[a.name] || 0) + a.co2Saved;
    });
    return Object.entries(grouped).map(([name, value]) => ({ name, value: +value.toFixed(1) }));
  }, [activities]);

  const chartTooltipStyle = {
    backgroundColor: darkMode ? '#1f2937' : '#fff',
    border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
    borderRadius: '12px',
    color: darkMode ? '#f9fafb' : '#111827',
  };

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-1 mb-6">
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md'
                : darkMode
                ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div
          className={`rounded-2xl p-4 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <h4 className="text-sm font-semibold mb-3">Eco Activity ({activeTab})</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f3f4f6'} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="co2" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div
          className={`rounded-2xl p-4 border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <h4 className="text-sm font-semibold mb-3">Carbon Reduction Over Time</h4>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#f3f4f6'} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <YAxis tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#6b7280' }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ fill: '#22c55e', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div
          className={`rounded-2xl p-4 border md:col-span-2 ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
          }`}
        >
          <h4 className="text-sm font-semibold mb-3">Activity Distribution</h4>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
