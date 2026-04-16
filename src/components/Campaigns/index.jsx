import { useEffect, useMemo, useState } from 'react';
import { Search, ArrowLeft } from 'lucide-react';
import ApiKeyGate from '../ApiKeyGate';
import { getApiKey, subscribeApiKey } from '../../utils/apiKey';

const CAMPAIGNS = [
  { id: 0, name: "TechWithJay Apr '26", creator: '@techwithjay', plat: 'YouTube', fmt: '60s integration', month: 'Apr 2026', q: 12000, f: null, cpm: null, roi: null, status: 'review', pay: 'overdue', views: null, eng: null },
  { id: 1, name: "FinanceFiona Q1 '26", creator: '@financefiona', plat: 'YouTube', fmt: 'Dedicated video', month: 'Jan 2026', q: 18500, f: 15000, cpm: 30.0, roi: 2.8, status: 'live', pay: 'overdue', views: 500000, eng: 3.9 },
  { id: 2, name: "LifestyleLucy Mar '26", creator: '@lifestylelucy', plat: 'Instagram', fmt: '30s mid-roll', month: 'Mar 2026', q: 5500, f: 4900, cpm: 16.33, roi: 1.9, status: 'signed', pay: 'invoice_pending', views: 300000, eng: 4.2 },
  { id: 3, name: "GamingGreg Feb '26", creator: '@gaminggreg', plat: 'TikTok', fmt: 'Brand mention', month: 'Feb 2026', q: 3200, f: 2800, cpm: 14.0, roi: 2.1, status: 'live', pay: 'paid', views: 200000, eng: 5.8 },
  { id: 4, name: "FitnessFrank Jan '26", creator: '@fitnessfrank', plat: 'Instagram', fmt: 'Story mention', month: 'Jan 2026', q: 2200, f: 2000, cpm: 13.33, roi: 1.7, status: 'live', pay: 'paid', views: 150000, eng: 3.4 },
  { id: 5, name: 'FoodieFaye Negotiation', creator: '@foodiefaye', plat: 'TikTok', fmt: 'Shorts/Reel', month: '—', q: 4100, f: null, cpm: null, roi: null, status: 'negotiation', pay: null, views: null, eng: null },
];

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'signed', label: 'Signed' },
  { id: 'negotiation', label: 'Negotiating' },
  { id: 'review', label: 'Review' },
];

const PLAT_PILL = {
  YouTube: { bg: '#FFF0ED', fg: '#CC3300' },
  Instagram: { bg: '#FFF0F9', fg: '#B5287A' },
  TikTok: { bg: '#F0EFFF', fg: '#5046D4' },
};

const STATUS_LABEL = {
  live: { label: 'Live', color: '#1A7F4E' },
  negotiation: { label: 'Negotiating', color: '#A05C00' },
  signed: { label: 'Signed', color: '#1A33CC' },
  review: { label: 'Review needed', color: '#A05C00' },
};

const PAY_PILL = {
  overdue: { label: 'Overdue', bg: '#FEE9E7', fg: '#B42318' },
  invoice_pending: { label: 'Invoice pending', bg: '#FEF3E2', fg: '#A05C00' },
  paid: { label: 'Paid', bg: '#E8F8EF', fg: '#1A7F4E' },
};

function tabCount(id) {
  if (id === 'all') return CAMPAIGNS.length;
  return CAMPAIGNS.filter((c) => c.status === id).length;
}

function savingPct(c) {
  if (!c.f) return null;
  return ((c.q - c.f) / c.q) * 100;
}

export default function Campaigns() {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('');
  const [sort, setSort] = useState('newest');
  const [openId, setOpenId] = useState(null);
  const [apiKey, setApiKey] = useState(() => getApiKey());

  useEffect(() => subscribeApiKey((v) => setApiKey(v)), []);

  const rows = useMemo(() => {
    let d = CAMPAIGNS.filter((c) => {
      if (tab !== 'all' && c.status !== tab) return false;
      if (platform && c.plat !== platform) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!c.name.toLowerCase().includes(q) && !c.creator.toLowerCase().includes(q)) return false;
      }
      return true;
    });
    if (sort === 'spend') d = [...d].sort((a, b) => (b.f || b.q) - (a.f || a.q));
    if (sort === 'savings') d = [...d].sort((a, b) => (savingPct(b) ?? -1) - (savingPct(a) ?? -1));
    return d;
  }, [tab, query, platform, sort]);

  const detail = openId == null ? null : CAMPAIGNS.find((c) => c.id === openId);

  if (!apiKey) {
    return (
      <div>
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-1">Campaigns</p>
          <h2 className="text-xl font-bold text-gray-900">All campaigns</h2>
        </div>
        <ApiKeyGate page="Campaigns" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-1">Campaigns</p>
        <h2 className="text-xl font-bold text-gray-900">All campaigns</h2>
      </div>

      <div className="flex items-center gap-1 mb-4 border-b border-gray-200">
        {STATUS_TABS.map((t) => {
          const isActive = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all ${isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              style={isActive ? { borderBottom: '2px solid #2D4EFF', marginBottom: '-1px' } : {}}
            >
              {t.label}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${isActive ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>{tabCount(t.id)}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search campaign or creator…"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-black/10 bg-white focus:border-blue-400 focus:outline-none"
          />
        </div>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="px-3 py-2 text-sm rounded-lg border border-black/10 bg-white focus:border-blue-400 focus:outline-none">
          <option value="">All platforms</option>
          <option>YouTube</option>
          <option>Instagram</option>
          <option>TikTok</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 text-sm rounded-lg border border-black/10 bg-white focus:border-blue-400 focus:outline-none">
          <option value="newest">Newest</option>
          <option value="spend">Highest spend</option>
          <option value="savings">Most savings</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-black/5">
                {['Campaign', 'Platform', 'Format', 'Month', 'Quoted', 'Final', 'Saving', 'CPM', 'ROI', 'Status', 'Payment'].map((h) => (
                  <th key={h} className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 && (
                <tr><td colSpan={11} className="px-3 py-10 text-center text-gray-400 text-sm">No campaigns match this filter.</td></tr>
              )}
              {rows.map((c) => {
                const sv = savingPct(c);
                const plat = PLAT_PILL[c.plat];
                const st = STATUS_LABEL[c.status];
                const pay = c.pay ? PAY_PILL[c.pay] : null;
                const cpmHi = c.cpm != null && c.cpm > 25;
                return (
                  <tr key={c.id} onClick={() => setOpenId(c.id)} className="border-b border-black/5 hover:bg-gray-50 cursor-pointer">
                    <td className="px-3 py-2.5">
                      <div className="font-medium text-gray-800">{c.name}</div>
                      <div className="text-[11px] text-gray-400">{c.creator}</div>
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: plat.bg, color: plat.fg }}>{c.plat}</span>
                    </td>
                    <td className="px-3 py-2.5 text-gray-600">{c.fmt}</td>
                    <td className="px-3 py-2.5 text-gray-600">{c.month}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-gray-800">${c.q.toLocaleString()}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-gray-800">{c.f ? `$${c.f.toLocaleString()}` : <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2.5">{sv != null ? (
                      <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: sv >= 10 ? '#E8F8EF' : sv >= 5 ? '#FEF3E2' : '#EEF1FF', color: sv >= 10 ? '#1A7F4E' : sv >= 5 ? '#A05C00' : '#1A33CC' }}>−{sv.toFixed(1)}%</span>
                    ) : <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2.5">{c.cpm != null ? (
                      <span className="font-mono text-[12px]" style={cpmHi ? { color: '#B42318', backgroundColor: '#FEE9E7', padding: '2px 6px', borderRadius: 4 } : {}}>${c.cpm.toFixed(2)}{cpmHi ? ' ↑' : ''}</span>
                    ) : <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2.5">{c.roi != null ? <span className="font-semibold text-gray-800">{c.roi}×</span> : <span className="text-gray-300">—</span>}</td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[12px]" style={{ color: st?.color }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st?.color }}></span>
                        {st?.label}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">{pay ? (
                      <span className="inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: pay.bg, color: pay.fg }}>{pay.label}</span>
                    ) : <span className="text-gray-300">—</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {detail && <DetailPanel campaign={detail} onClose={() => setOpenId(null)} />}
    </div>
  );
}

function DetailPanel({ campaign: c, onClose }) {
  const st = STATUS_LABEL[c.status];
  const sv = savingPct(c);
  const pricing = [
    ['Quoted', '$' + c.q.toLocaleString()],
    ['Final', c.f ? '$' + c.f.toLocaleString() : '—'],
    ['Saving', sv != null ? `−${sv.toFixed(1)}%` : '—'],
    ['CPM', c.cpm != null ? '$' + c.cpm.toFixed(2) : '—'],
  ];
  const perf = c.views ? [
    ['Avg views', (c.views / 1000).toFixed(0) + 'K'],
    ['Engagement', c.eng + '%'],
    ['Likes est.', (Math.round(c.views * 0.03) / 1000).toFixed(0) + 'K'],
    ['Comments est.', (Math.round(c.views * 0.003) / 1000).toFixed(1) + 'K'],
  ] : null;
  const roi = c.roi != null ? [
    ['Total spend', c.f ? '$' + c.f.toLocaleString() : '—'],
    ['Est. revenue', c.f ? '$' + (c.f * c.roi).toLocaleString() : '—'],
    ['Cost/view', c.views && c.f ? '$' + (c.f / c.views).toFixed(3) : '—'],
    ['ROI', c.roi + '×'],
    ['CPM', c.cpm != null ? '$' + c.cpm.toFixed(2) : '—'],
  ] : null;
  const ai = c.roi
    ? `${c.name} delivered ${c.roi}× ROI at $${c.cpm?.toFixed(2)} CPM — ${c.roi >= 2.5 ? 'above' : 'below'} benchmark.`
    : 'Campaign still in progress — performance data will populate once live.';

  return (
    <div className="mt-5 pt-5 border-t border-black/5">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onClose} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800">
          <ArrowLeft size={14} /> Back
        </button>
        <span className="text-sm font-semibold text-gray-800">{c.name}</span>
        <span className="inline-flex items-center gap-1.5 text-[12px] ml-2" style={{ color: st?.color }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st?.color }}></span>
          {st?.label}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        <DetailCard title="Pricing summary">
          <div className="grid grid-cols-2 gap-2">
            {pricing.map(([l, v]) => <Stat key={l} label={l} value={v} />)}
          </div>
        </DetailCard>
        <DetailCard title="Video performance">
          {perf ? (
            <div className="grid grid-cols-2 gap-2">
              {perf.map(([l, v]) => <Stat key={l} label={l} value={v} />)}
            </div>
          ) : (
            <p className="text-xs text-gray-400">Performance data not yet available.</p>
          )}
        </DetailCard>
      </div>

      {roi && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-3">
          {roi.map(([l, v]) => <Stat key={l} label={l} value={v} />)}
        </div>
      )}

      <div className="rounded-xl border p-4" style={{ backgroundColor: '#EEF1FF', borderColor: 'rgba(45,78,255,0.2)' }}>
        <span className="inline-block text-[10px] font-semibold tracking-wider uppercase text-white px-2 py-0.5 rounded-full mb-2" style={{ backgroundColor: '#2D4EFF' }}>AI insight</span>
        <p className="text-[13px] text-gray-800 leading-relaxed">{ai}</p>
      </div>
    </div>
  );
}

function DetailCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-black/5 p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">{title}</p>
      {children}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-lg bg-gray-50 px-3 py-2">
      <p className="text-[10px] uppercase tracking-wide text-gray-400">{label}</p>
      <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
    </div>
  );
}
