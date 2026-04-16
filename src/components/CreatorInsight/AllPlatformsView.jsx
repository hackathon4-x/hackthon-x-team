import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CheckCircle2 } from 'lucide-react';
import AIInsightCard from './AIInsightCard';

const COMPARISON = [
  { metric: 'Avg CPM', YouTube: '$24.50', Instagram: '$13.20', TikTok: '$12.80' },
  { metric: 'Avg views', YouTube: '400K', Instagram: '120K', TikTok: '85K' },
  { metric: 'Engagement', YouTube: '3.2%', Instagram: '4.8%', TikTok: '5.1%' },
  { metric: 'ROI', YouTube: '2.8x', Instagram: '1.9x', TikTok: '1.4x' },
];

const PLATFORM_COLORS = {
  YouTube: '#CC3300',
  Instagram: '#B5287A',
  TikTok: '#5046D4',
};

const ROI_DATA = [
  { platform: 'YouTube', roi: 2.8 },
  { platform: 'Instagram', roi: 1.9 },
  { platform: 'TikTok', roi: 1.4 },
];

const SCENARIOS = [
  { name: 'Option A', label: 'YouTube-focused', split: '80 / 15 / 5', summary: 'Highest ROI, lower reach', recommended: false },
  { name: 'Option B', label: 'Balanced split', split: '60 / 25 / 15', summary: 'Best risk-adjusted profile', recommended: true },
  { name: 'Option C', label: 'TikTok-heavy', split: '20 / 35 / 45', summary: 'Max reach, lower conversion', recommended: false },
];

const TooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 12,
  fontFamily: 'DM Sans, sans-serif',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

export default function AllPlatformsView({ aiCache, onCacheResult }) {
  return (
    <div className="space-y-4">
      {/* Comparison stats */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
        <p className="text-sm font-semibold text-gray-800 mb-4">Cross-platform comparison</p>
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wide pb-3"></th>
              {['YouTube', 'Instagram', 'TikTok'].map(p => (
                <th key={p} className="text-left text-xs font-semibold uppercase tracking-wide pb-3">
                  <span style={{ color: PLATFORM_COLORS[p] }}>{p}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(row => (
              <tr key={row.metric} className="border-b border-gray-50 last:border-0">
                <td className="py-3 text-sm text-gray-500 font-medium">{row.metric}</td>
                <td className="py-3 text-sm font-semibold text-gray-800" style={{ fontFamily: 'DM Mono, monospace' }}>{row.YouTube}</td>
                <td className="py-3 text-sm font-semibold text-gray-800" style={{ fontFamily: 'DM Mono, monospace' }}>{row.Instagram}</td>
                <td className="py-3 text-sm font-semibold text-gray-800" style={{ fontFamily: 'DM Mono, monospace' }}>{row.TikTok}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ROI Chart */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
        <p className="text-sm font-semibold text-gray-800 mb-4">ROI by platform</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={ROI_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#F0EDE8" />
            <XAxis
              dataKey="platform"
              tick={{ fontSize: 12, fontFamily: 'DM Sans', fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={v => `${v}x`}
              tick={{ fontSize: 11, fontFamily: 'DM Mono', fill: '#9CA3AF' }}
              axisLine={false}
              tickLine={false}
              width={42}
            />
            <Tooltip
              contentStyle={TooltipStyle}
              formatter={v => [`${v}x`, 'ROI']}
              cursor={{ fill: 'rgba(0,0,0,0.03)' }}
            />
            <Bar dataKey="roi" radius={[4, 4, 0, 0]} maxBarSize={64}>
              {ROI_DATA.map(entry => (
                <Cell key={entry.platform} fill={PLATFORM_COLORS[entry.platform]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Budget scenarios */}
      <div>
        <p className="text-sm font-semibold text-gray-800 mb-3 px-1">Budget allocation scenarios</p>
        <div className="grid grid-cols-3 gap-3">
          {SCENARIOS.map(s => (
            <div
              key={s.name}
              className={`relative bg-white rounded-xl p-5 shadow-sm border transition-all ${
                s.recommended ? 'border-indigo-300 ring-2 ring-indigo-100' : 'border-black/4'
              }`}
            >
              {s.recommended && (
                <div className="absolute -top-2 right-4 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: '#2D4EFF' }}>
                  <CheckCircle2 size={11} /> Recommended
                </div>
              )}
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{s.name}</p>
              <p className="text-base font-semibold text-gray-900 mb-1">{s.label}</p>
              <p
                className="text-lg font-semibold mb-2 text-gray-800"
                style={{ fontFamily: 'DM Mono, monospace' }}
              >
                {s.split}
              </p>
              <p className="text-xs text-gray-500 mb-1">YT / IG / TT split</p>
              <p className="text-xs text-gray-600 mt-3 pt-3 border-t border-gray-100">{s.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insight */}
      <AIInsightCard platform="All" textCache={aiCache} onCacheResult={onCacheResult} />
    </div>
  );
}
