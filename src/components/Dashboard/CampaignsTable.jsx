const PLATFORM_COLORS = {
  YouTube: { bg: '#FEE9E3', text: '#CC3300' },
  Instagram: { bg: '#FCE7F5', text: '#B5287A' },
  TikTok: { bg: '#EEEAFD', text: '#5046D4' },
};

const STATUS_CONFIG = {
  Live: { dot: '#16A34A', text: '#16A34A' },
  Negotiating: { dot: '#D97706', text: '#D97706' },
  Signed: { dot: '#2563EB', text: '#2563EB' },
  'Review needed': { dot: '#DC2626', text: '#DC2626' },
};

function PlatformPill({ platform }) {
  const c = PLATFORM_COLORS[platform] || { bg: '#F3F4F6', text: '#6B7280' };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      {platform}
    </span>
  );
}

function SavingBadge({ pct }) {
  if (pct == null) return <span className="text-gray-300 font-mono text-sm">—</span>;
  const bg = pct >= 15 ? '#DCFCE7' : pct >= 10 ? '#FEF3C7' : '#F3F4F6';
  const color = pct >= 15 ? '#16A34A' : pct >= 10 ? '#D97706' : '#6B7280';
  return (
    <span
      className="inline-flex px-2 py-0.5 rounded text-xs font-semibold"
      style={{ backgroundColor: bg, color, fontFamily: 'DM Mono, monospace' }}
    >
      {pct.toFixed(1)}%
    </span>
  );
}

function CpmCell({ cpm, aboveBenchmark }) {
  if (!cpm) return <span className="text-gray-300 font-mono text-sm">—</span>;
  if (aboveBenchmark) {
    return (
      <span
        className="inline-flex px-2 py-0.5 rounded text-xs font-semibold"
        style={{ backgroundColor: '#FEE2E2', color: '#DC2626', fontFamily: 'DM Mono, monospace' }}
      >
        ${cpm.toFixed(2)}
      </span>
    );
  }
  return <span className="text-sm text-gray-700" style={{ fontFamily: 'DM Mono, monospace' }}>${cpm.toFixed(2)}</span>;
}

const campaigns = [
  { id: 'c1', handle: '@techwithjay', initials: 'TJ', platform: 'YouTube', format: '60s integration', quoted: 12000, final: 9800, savingPct: 18.3, cpm: 24.50, status: 'Live', aboveBenchmark: true, clickable: true },
  { id: 'c2', handle: '@financefiona', initials: 'FF', platform: 'YouTube', format: 'Dedicated video', quoted: 18500, final: 15000, savingPct: 18.9, cpm: 30.00, status: 'Live', aboveBenchmark: true },
  { id: 'c3', handle: '@lifestylelucy', initials: 'LL', platform: 'Instagram', format: '30s mid-roll', quoted: 5500, final: 4900, savingPct: 10.9, cpm: 16.33, status: 'Negotiating', aboveBenchmark: false },
  { id: 'c4', handle: '@gaminggreg', initials: 'GG', platform: 'TikTok', format: 'Brand mention', quoted: 3200, final: 2800, savingPct: 12.5, cpm: 14.00, status: 'Signed', aboveBenchmark: false },
  { id: 'c5', handle: '@fitnessfrank', initials: 'FK', platform: 'Instagram', format: 'Story mention', quoted: 2200, final: 2000, savingPct: 9.1, cpm: 13.33, status: 'Live', aboveBenchmark: false },
  { id: 'c6', handle: '@foodiefaye', initials: 'FY', platform: 'TikTok', format: 'Shorts/Reel', quoted: 4100, final: null, savingPct: null, cpm: null, status: 'Negotiating', aboveBenchmark: false },
];

export default function CampaignsTable({ onCreatorClick }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-black/4 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
        <p className="text-sm font-semibold text-gray-800">Recent campaigns</p>
        <span className="text-xs text-gray-400">{campaigns.length} campaigns</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-50">
              {['Creator', 'Platform', 'Format', 'Quoted', 'Final', 'Saving', 'CPM', 'Status'].map(h => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {campaigns.map((row, i) => {
              const sc = STATUS_CONFIG[row.status] || { dot: '#9CA3AF', text: '#6B7280' };
              return (
                <tr
                  key={row.id}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                  style={{ animation: `fadeSlide 0.3s ease-out ${i * 50}ms both` }}
                >
                  {/* Creator */}
                  <td className="px-4 py-3.5">
                    <button
                      className={`flex items-center gap-2.5 ${row.clickable ? 'group' : ''}`}
                      onClick={() => row.clickable ? onCreatorClick() : alert('Creator insight coming in v2')}
                    >
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: PLATFORM_COLORS[row.platform]?.text || '#6B7280' }}
                      >
                        {row.initials}
                      </div>
                      <span className={`text-sm font-medium ${row.clickable ? 'text-indigo-600 group-hover:underline' : 'text-gray-800'}`}>
                        {row.handle}
                      </span>
                    </button>
                  </td>
                  {/* Platform */}
                  <td className="px-4 py-3.5"><PlatformPill platform={row.platform} /></td>
                  {/* Format */}
                  <td className="px-4 py-3.5 text-sm text-gray-600 whitespace-nowrap">{row.format}</td>
                  {/* Quoted */}
                  <td className="px-4 py-3.5 text-sm text-gray-700 whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace' }}>
                    ${row.quoted.toLocaleString()}
                  </td>
                  {/* Final */}
                  <td className="px-4 py-3.5 text-sm text-gray-700 whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace' }}>
                    {row.final ? `$${row.final.toLocaleString()}` : <span className="text-gray-300">—</span>}
                  </td>
                  {/* Saving */}
                  <td className="px-4 py-3.5"><SavingBadge pct={row.savingPct} /></td>
                  {/* CPM */}
                  <td className="px-4 py-3.5 whitespace-nowrap"><CpmCell cpm={row.cpm} aboveBenchmark={row.aboveBenchmark} /></td>
                  {/* Status */}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: sc.dot }} />
                      <span className="text-xs font-medium" style={{ color: sc.text }}>{row.status}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
