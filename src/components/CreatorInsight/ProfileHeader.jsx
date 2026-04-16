const PLATFORM_COLORS = {
  YouTube: { bg: '#FEE9E3', text: '#CC3300' },
  Instagram: { bg: '#FCE7F5', text: '#B5287A' },
  TikTok: { bg: '#EEEAFD', text: '#5046D4' },
};

function PlatformPill({ platform }) {
  const c = PLATFORM_COLORS[platform] || { bg: '#F3F4F6', text: '#6B7280' };
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ backgroundColor: c.bg, color: c.text }}
    >
      {platform}
    </span>
  );
}

const summaryCards = [
  { label: 'Total campaigns', value: '7' },
  { label: 'Avg quoted', value: '$11,400' },
  { label: 'Avg final', value: '$9,650' },
  { label: 'Avg savings', value: '15.4%' },
];

export default function ProfileHeader() {
  return (
    <div className="mb-6">
      {/* Main header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-black/4 mb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: '#CC3300' }}
            >
              TJ
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-0.5">@techwithjay</h2>
              <p className="text-sm text-gray-400 mb-2">Tech · United States · Macro tier</p>
              <p className="text-xs text-gray-400">
                Total spend: <span className="font-semibold text-gray-700" style={{ fontFamily: 'DM Mono, monospace' }}>$84,200</span>
                {' · '}
                <span className="font-semibold text-gray-700">7</span> campaigns
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {['YouTube', 'Instagram', 'TikTok'].map(p => <PlatformPill key={p} platform={p} />)}
          </div>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-4 gap-3">
        {summaryCards.map((card, i) => (
          <div
            key={card.label}
            className="bg-white rounded-xl p-4 shadow-sm border border-black/4"
            style={{ animation: `fadeSlide 0.35s ease-out ${i * 60}ms both` }}
          >
            <p className="text-xs font-medium text-gray-400 mb-2">{card.label}</p>
            <p
              className="text-xl font-semibold text-gray-900"
              style={{ fontFamily: 'DM Mono, monospace' }}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
