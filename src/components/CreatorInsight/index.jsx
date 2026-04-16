import { useEffect, useState } from 'react';
import ProfileHeader from './ProfileHeader';
import PriceHistoryChart from './PriceHistoryChart';
import SavingsChart from './SavingsChart';
import CampaignHistoryTable from './CampaignHistoryTable';
import AIInsightCard from './AIInsightCard';
import AllPlatformsView from './AllPlatformsView';
import ApiKeyGate from '../ApiKeyGate';
import { BASE_URL, getApiKey, subscribeApiKey } from '../../utils/apiKey';

const YT_CHANNEL_ID = 'UCX6OQ3DkcsbYNE6H8uQQuVA';

const PLATFORM_DATA = {
  YouTube: {
    months: ['Jun \'24', 'Aug \'24', 'Oct \'24', 'Dec \'24', 'Feb \'25', 'Apr \'25', 'Jun \'25'],
    quoted: [12000, 11500, 13000, 12500, 11800, 12000, 12200],
    final: [9800, 9500, 10500, 10200, 9900, 9800, 10100],
    savings: [18.3, 17.4, 19.2, 18.4, 16.1, 18.3, 17.2],
    rows: [
      { name: 'YT Q3 2024', month: 'Jun \'24', format: '60s integration', quoted: 12000, final: 9800, savingPct: 18.3, cpm: 24.50 },
      { name: 'YT Aug 2024', month: 'Aug \'24', format: 'Dedicated video', quoted: 11500, final: 9500, savingPct: 17.4, cpm: 22.80 },
      { name: 'YT Oct 2024', month: 'Oct \'24', format: '60s integration', quoted: 13000, final: 10500, savingPct: 19.2, cpm: 26.25 },
      { name: 'YT Q4 2024', month: 'Dec \'24', format: '60s integration', quoted: 12500, final: 10200, savingPct: 18.4, cpm: 25.50 },
      { name: 'YT Feb 2025', month: 'Feb \'25', format: 'Dedicated video', quoted: 11800, final: 9900, savingPct: 16.1, cpm: 23.10 },
      { name: 'YT Apr 2025', month: 'Apr \'25', format: '60s integration', quoted: 12000, final: 9800, savingPct: 18.3, cpm: 24.50 },
      { name: 'YT Jun 2025', month: 'Jun \'25', format: '60s integration', quoted: 12200, final: 10100, savingPct: 17.2, cpm: 25.25 },
    ],
  },
  Instagram: {
    months: ['Mar \'25', 'May \'25', 'Jul \'25'],
    quoted: [4500, 5000, 4800],
    final: [4000, 4400, 4200],
    savings: [11.1, 12.0, 12.5],
    rows: [
      { name: 'IG Mar', month: 'Mar \'25', format: 'Carousel', quoted: 4500, final: 4000, savingPct: 11.1, cpm: 12.90 },
      { name: 'IG May', month: 'May \'25', format: 'Reel', quoted: 5000, final: 4400, savingPct: 12.0, cpm: 14.20 },
      { name: 'IG Jul', month: 'Jul \'25', format: 'Carousel + Story', quoted: 4800, final: 4200, savingPct: 12.5, cpm: 13.50 },
    ],
  },
  TikTok: {
    months: ['Feb \'25', 'Apr \'25', 'Jun \'25'],
    quoted: [2800, 3000, 2600],
    final: [2400, 2600, 2300],
    savings: [14.3, 13.3, 11.5],
    rows: [
      { name: 'TT Feb', month: 'Feb \'25', format: 'Brand mention', quoted: 2800, final: 2400, savingPct: 14.3, cpm: 13.20 },
      { name: 'TT Apr', month: 'Apr \'25', format: 'Shorts feature', quoted: 3000, final: 2600, savingPct: 13.3, cpm: 12.80 },
      { name: 'TT Jun', month: 'Jun \'25', format: 'Brand mention', quoted: 2600, final: 2300, savingPct: 11.5, cpm: 12.40 },
    ],
  },
};

function formatCount(n) {
  if (n == null) return null;
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1) + 'M';
  if (n >= 1_000) return Math.round(n / 1_000) + 'K';
  return String(n);
}

export default function CreatorInsight() {
  const [activeTab, setActiveTab] = useState('YouTube');
  const [aiCache, setAiCache] = useState({});
  const [apiKey, setApiKeyState] = useState(() => getApiKey());
  const [profile, setProfile] = useState({ state: 'idle', data: null, error: '' });

  useEffect(() => subscribeApiKey((v) => setApiKeyState(v)), []);

  useEffect(() => {
    if (!apiKey) { setProfile({ state: 'idle', data: null, error: '' }); return; }
    let cancelled = false;
    setProfile({ state: 'loading', data: null, error: '' });
    (async () => {
      try {
        const r = await fetch(`${BASE_URL}/youtube/profile?channelId=${YT_CHANNEL_ID}`, {
          headers: { 'api-key': apiKey, Accept: 'application/json' },
        });
        if (!r.ok) {
          const body = await r.text().catch(() => '');
          throw new Error(`HTTP ${r.status}${body ? ': ' + body.slice(0, 120) : ''}`);
        }
        const json = await r.json();
        if (json && json.success === false) {
          throw new Error(json.errorDescription || 'API error');
        }
        const d = (json && json.data) ? json.data : json;
        if (!cancelled) setProfile({ state: 'ok', data: d, error: '' });
      } catch (e) {
        if (!cancelled) setProfile({ state: 'error', data: null, error: e.message });
      }
    })();
    return () => { cancelled = true; };
  }, [apiKey]);

  if (!apiKey) {
    return (
      <div>
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-1">Creator profile</p>
          <h2 className="text-xl font-bold text-gray-900">Creator insight</h2>
        </div>
        <ApiKeyGate page="Creator insight" />
      </div>
    );
  }

  const liveSubs = profile.data?.totalSubscribers ?? profile.data?.subscriberCount;
  const tabs = [
    { id: 'YouTube', label: 'YouTube', followers: formatCount(liveSubs) || (profile.state === 'loading' ? '…' : '—'), color: '#CC3300' },
    { id: 'Instagram', label: 'Instagram', followers: '310K', color: '#B5287A' },
    { id: 'TikTok', label: 'TikTok', followers: '180K', color: '#5046D4' },
    { id: 'All', label: 'All platforms', followers: null, color: '#1A1917' },
  ];

  const data = PLATFORM_DATA[activeTab];

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-1">Creator profile</p>
        <h2 className="text-xl font-bold text-gray-900">Creator insight</h2>
      </div>

      <ProfileHeader profile={profile} channelId={YT_CHANNEL_ID} />

      {/* Platform tabs */}
      <div className="flex items-center gap-1 mb-5 border-b border-gray-200">
        {tabs.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all ${
                isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span>{tab.label}</span>
              {tab.followers && (
                <span
                  className="text-xs text-gray-400"
                  style={{ fontFamily: 'DM Mono, monospace' }}
                >
                  {tab.followers}
                </span>
              )}
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t"
                  style={{ backgroundColor: tab.color }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      {activeTab === 'All' ? (
        <AllPlatformsView
          aiCache={aiCache.All}
          onCacheResult={text => setAiCache(c => ({ ...c, All: text }))}
        />
      ) : (
        <div key={activeTab} className="space-y-4" style={{ animation: 'fadeIn 0.3s ease-out both' }}>
          <div className="grid grid-cols-2 gap-4">
            <PriceHistoryChart months={data.months} quoted={data.quoted} final={data.final} />
            <SavingsChart months={data.months} savings={data.savings} />
          </div>
          <CampaignHistoryTable rows={data.rows} />
          <AIInsightCard
            platform={activeTab}
            textCache={aiCache[activeTab]}
            onCacheResult={text => setAiCache(c => ({ ...c, [activeTab]: text }))}
          />
        </div>
      )}
    </div>
  );
}
