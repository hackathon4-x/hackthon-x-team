import { Loader2 } from 'lucide-react';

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

function formatCount(n) {
  if (n == null) return '—';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1) + 'M';
  if (n >= 1_000) return Math.round(n / 1_000) + 'K';
  return String(n);
}

export default function ProfileHeader({ profile, channelId }) {
  const d = profile?.data || {};
  const loading = profile?.state === 'loading';
  const error = profile?.state === 'error';

  const name = d.displayName || d.channelName || d.name || 'Creator';
  const handle = d.uniqueId
    ? (d.uniqueId.startsWith('@') ? d.uniqueId : '@' + d.uniqueId)
    : (d.customUrl || channelId);
  const country = d.country || '—';
  const mainLanguage = d.mainLanguage || '—';
  const subs = d.totalSubscribers ?? d.subscriberCount;
  const totalViews = d.totalViews ?? d.viewCount;
  const totalVideos = d.totalContents ?? d.totalVideos ?? d.videoCount;
  const avatarUrl = d.avatarUrl || d.profileImage || d.thumbnailUrl;
  const initials = (name || 'C').slice(0, 2).toUpperCase();

  return (
    <div className="mb-6">
      {/* Main header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-black/4 mb-4">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="flex items-center gap-4">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt=""
                className="w-14 h-14 rounded-xl object-cover"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            ) : (
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: '#CC3300' }}
              >
                {initials}
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-0.5 flex items-center gap-2">
                {loading ? <Loader2 size={16} className="animate-spin text-gray-400" /> : null}
                {name}
              </h2>
              <p className="text-sm text-gray-400 mb-2">
                {country} · {mainLanguage} · <span className="font-mono text-[11px] bg-gray-50 px-1.5 py-0.5 rounded">{channelId}</span>
              </p>
              <p className="text-xs text-gray-400">
                Subscribers: <span className="font-semibold text-gray-700" style={{ fontFamily: 'DM Mono, monospace' }}>{formatCount(subs)}</span>
                {totalViews != null && (<>
                  {' · '}
                  Total views: <span className="font-semibold text-gray-700" style={{ fontFamily: 'DM Mono, monospace' }}>{formatCount(totalViews)}</span>
                </>)}
                {totalVideos != null && (<>
                  {' · '}
                  <span className="font-semibold text-gray-700">{Number(totalVideos).toLocaleString()}</span> videos
                </>)}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">{handle}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <PlatformPill platform="YouTube" />
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#E8F8EF', color: '#1A7F4E' }}>Live from CreatorDB API</span>
          </div>
        </div>
        {error && (
          <p className="mt-3 text-xs" style={{ color: '#B42318' }}>
            Couldn't load live profile: {profile.error}
          </p>
        )}
      </div>

      {/* Summary metrics (campaign-level — internal data) */}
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
