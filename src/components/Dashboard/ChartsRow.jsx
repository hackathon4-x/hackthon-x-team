import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const spendData = [
  { platform: 'YouTube', spend: 148000 },
  { platform: 'Instagram', spend: 84500 },
  { platform: 'TikTok', spend: 52500 },
];

const spendColors = { YouTube: '#CC3300', Instagram: '#B5287A', TikTok: '#5046D4' };

const nicheData = [
  { niche: 'Finance', cpm: 28 },
  { niche: 'Tech', cpm: 22 },
  { niche: 'Gaming', cpm: 18 },
  { niche: 'Lifestyle', cpm: 16 },
  { niche: 'Fitness', cpm: 14 },
  { niche: 'Food', cpm: 11 },
];

// Gradient from darkest (#2D4EFF) to lightest (#CEC9FF)
const nicheColors = ['#2D4EFF', '#4A65FF', '#677CFF', '#849AFF', '#A1B1FF', '#CEC9FF'];

function fmtK(v) { return v >= 1000 ? `$${(v / 1000).toFixed(0)}k` : `$${v}`; }

const TooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 12,
  fontFamily: 'DM Sans, sans-serif',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

export default function ChartsRow() {
  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      {/* Spend by Platform */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
        <p className="text-sm font-semibold text-gray-800 mb-4">Spend by platform</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={spendData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#F0EDE8" />
            <XAxis
              dataKey="platform"
              tick={{ fontSize: 12, fontFamily: 'DM Sans', fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={fmtK}
              tick={{ fontSize: 11, fontFamily: 'DM Mono', fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              width={42}
            />
            <Tooltip
              contentStyle={TooltipStyle}
              formatter={v => [fmtK(v), 'Spend']}
              cursor={{ fill: 'rgba(0,0,0,0.03)' }}
            />
            <Bar dataKey="spend" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {spendData.map((entry) => (
                <Cell key={entry.platform} fill={spendColors[entry.platform]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Avg CPM by Niche */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
        <p className="text-sm font-semibold text-gray-800 mb-4">Avg CPM by niche</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={nicheData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid horizontal={false} stroke="#F0EDE8" />
            <XAxis
              type="number"
              tickFormatter={v => `$${v}`}
              tick={{ fontSize: 11, fontFamily: 'DM Mono', fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="niche"
              tick={{ fontSize: 12, fontFamily: 'DM Sans', fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
              width={60}
            />
            <Tooltip
              contentStyle={TooltipStyle}
              formatter={v => [`$${v}`, 'Avg CPM']}
              cursor={{ fill: 'rgba(0,0,0,0.03)' }}
            />
            <Bar dataKey="cpm" radius={[0, 4, 4, 0]} maxBarSize={20}>
              {nicheData.map((entry, i) => (
                <Cell key={entry.niche} fill={nicheColors[i]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
