import { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';

const BASE = 'https://apiv3.creatordb.app';
const SEARCH_EP = { youtube: '/youtube/search', instagram: '/instagram/search', tiktok: '/tiktok/search' };
const PROFILE_EP = { youtube: '/youtube/profile', instagram: '/instagram/profile', tiktok: '/tiktok/profile' };
const SUB_FIELD = { youtube: 'totalSubscribers', instagram: 'totalFollowers', tiktok: 'totalFollowers' };
const ID_FIELD = { youtube: 'channelId', instagram: 'userId', tiktok: 'uniqueId' };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
:root {
  --bg:#F4F3EF;--surface:#FFFFFF;--surface-2:#EDECE8;
  --border:rgba(0,0,0,0.09);--border-med:rgba(0,0,0,0.14);
  --text-primary:#1A1917;--text-secondary:#6B6A66;--text-muted:#A09F9B;
  --accent:#2D4EFF;--accent-bg:#EEF1FF;--accent-text:#1A33CC;
  --success:#1A7F4E;--success-bg:#E8F8EF;
  --warning:#A05C00;--warning-bg:#FEF3E2;
  --danger:#B42318;--danger-bg:#FEE9E7;
  --yt:#CC3300;--yt-bg:#FFF0ED;
  --ig:#B5287A;--ig-bg:#FFF0F9;
  --tt:#5046D4;--tt-bg:#F0EFFF;
  --r-sm:6px;--r-md:10px;--r-lg:14px;
}
.ciq-wrap *{box-sizing:border-box;margin:0;padding:0}
.ciq-wrap{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text-primary);min-height:100vh}
.ciq-wrap .app{display:flex;min-height:100vh}

/* Sidebar */
.ciq-wrap .sidebar{width:220px;background:var(--surface);border-right:1px solid var(--border);padding:24px 16px;flex-shrink:0;position:sticky;top:0;height:100vh;overflow-y:auto}
.ciq-wrap .logo{display:flex;align-items:center;gap:8px;padding:0 8px;margin-bottom:32px}
.ciq-wrap .logo-mark{width:28px;height:28px;background:var(--accent);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:#fff}
.ciq-wrap .logo-text{font-size:15px;font-weight:600;letter-spacing:-0.3px}
.ciq-wrap .nav-label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);padding:0 8px;margin-bottom:6px;margin-top:20px}
.ciq-wrap .nav-item{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:var(--r-sm);font-size:13px;color:var(--text-secondary);cursor:pointer;transition:all .12s;margin-bottom:2px}
.ciq-wrap .nav-item:hover{background:var(--surface-2);color:var(--text-primary)}
.ciq-wrap .nav-item.active{background:var(--accent-bg);color:var(--accent-text);font-weight:500}
.ciq-wrap .nav-icon{font-size:14px;width:18px;text-align:center}

/* Main */
.ciq-wrap .main{flex:1;padding:32px;overflow-x:hidden;min-width:0}
.ciq-wrap .page-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px}
.ciq-wrap .page-title{font-size:22px;font-weight:600;letter-spacing:-0.5px}
.ciq-wrap .page-meta{font-size:13px;color:var(--text-muted);margin-top:2px}

/* API Banner */
.ciq-wrap .api-banner{border-radius:var(--r-md);padding:14px 16px;margin-bottom:20px;display:flex;align-items:center;gap:12px;border:1px solid;flex-wrap:wrap}
.ciq-wrap .api-banner.warn{background:var(--warning-bg);border-color:rgba(160,92,0,.2)}
.ciq-wrap .api-banner.ok{background:var(--success-bg);border-color:rgba(26,127,78,.2)}
.ciq-wrap .api-banner-label{font-size:13px;font-weight:500;flex-shrink:0}
.ciq-wrap .api-banner-sub{font-size:12px;color:var(--text-secondary);margin-top:2px}
.ciq-wrap .api-input-wrap{display:flex;gap:8px;align-items:center;flex:1;min-width:200px}
.ciq-wrap .api-input{flex:1;padding:7px 10px;border:1px solid var(--border-med);border-radius:var(--r-sm);font-size:13px;font-family:'DM Mono',monospace;background:var(--surface);color:var(--text-primary);min-width:0}
.ciq-wrap .api-input:focus{outline:none;border-color:var(--accent)}

/* Buttons */
.ciq-wrap .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:var(--r-sm);font-size:13px;font-weight:500;cursor:pointer;transition:all .12s;border:none;font-family:inherit}
.ciq-wrap .btn-primary{background:var(--accent);color:#fff}
.ciq-wrap .btn-primary:hover{background:#1A33CC}
.ciq-wrap .btn-sm{padding:5px 10px;font-size:12px}
.ciq-wrap .btn-outline{background:transparent;border:1px solid var(--border-med);color:var(--text-secondary)}
.ciq-wrap .btn-outline:hover{background:var(--surface-2)}

/* Metrics */
.ciq-wrap .metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:20px}
.ciq-wrap .mc{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px}
.ciq-wrap .mc-label{font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px}
.ciq-wrap .mc-value{font-size:26px;font-weight:600;letter-spacing:-.8px;font-family:'DM Mono',monospace;margin-bottom:6px}
.ciq-wrap .mc-sub{font-size:12px}
.ciq-wrap .t-success{color:var(--success)}.ciq-wrap .t-danger{color:var(--danger)}.ciq-wrap .t-muted{color:var(--text-muted)}

/* AI Panel */
.ciq-wrap .ai-panel{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;margin-bottom:20px;position:relative;overflow:hidden}
.ciq-wrap .ai-panel::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--accent),#7C6EFF,var(--accent))}
.ciq-wrap .ai-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.ciq-wrap .ai-badge{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;background:var(--accent-bg);color:var(--accent-text);padding:3px 8px;border-radius:99px;border:1px solid rgba(45,78,255,.2)}
.ciq-wrap .ai-body{font-size:14px;line-height:1.65;min-height:42px}
.ciq-wrap .chips{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.ciq-wrap .chip{font-size:12px;padding:5px 12px;border-radius:99px;border:1px solid var(--border-med);background:transparent;color:var(--text-secondary);cursor:pointer;font-family:inherit;transition:all .12s}
.ciq-wrap .chip:hover{background:var(--accent-bg);color:var(--accent-text);border-color:rgba(45,78,255,.25)}

/* Platform tabs */
.ciq-wrap .panel-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);margin-bottom:20px;overflow:hidden}
.ciq-wrap .panel-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border);flex-wrap:wrap;gap:10px}
.ciq-wrap .panel-title{font-size:13px;font-weight:600}
.ciq-wrap .panel-meta{font-size:12px;color:var(--text-muted)}
.ciq-wrap .tabs{display:flex;gap:2px;background:var(--surface-2);padding:3px;border-radius:var(--r-sm)}
.ciq-wrap .tab{padding:6px 14px;border-radius:5px;font-size:13px;cursor:pointer;color:var(--text-muted);transition:all .12s}
.ciq-wrap .tab.active{background:var(--surface);color:var(--text-primary);font-weight:500;box-shadow:0 1px 3px rgba(0,0,0,.08)}

/* Search filters */
.ciq-wrap .search-row{display:flex;gap:8px;padding:12px 16px;border-bottom:1px solid var(--border);flex-wrap:wrap}
.ciq-wrap .search-input{flex:1;min-width:160px;padding:8px 12px;border:1px solid var(--border-med);border-radius:var(--r-sm);font-size:13px;font-family:inherit;background:var(--surface);color:var(--text-primary)}
.ciq-wrap .search-input:focus{outline:none;border-color:var(--accent)}
.ciq-wrap select.fsel{padding:7px 10px;border:1px solid var(--border-med);border-radius:var(--r-sm);font-size:12px;font-family:inherit;background:var(--surface);color:var(--text-secondary);cursor:pointer}
.ciq-wrap select.fsel:focus{outline:none;border-color:var(--accent)}

/* Creator grid */
.ciq-wrap .creator-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;padding:16px}
.ciq-wrap .creator-card{border:1px solid var(--border);border-radius:var(--r-md);padding:12px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:all .12s}
.ciq-wrap .creator-card:hover{border-color:var(--accent);background:var(--accent-bg)}
.ciq-wrap .cc-avatar{width:38px;height:38px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--surface-2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;color:var(--text-muted)}
.ciq-wrap .cc-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%}
.ciq-wrap .cc-name{font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ciq-wrap .cc-handle{font-size:11px;color:var(--text-muted)}
.ciq-wrap .cc-subs{font-size:12px;color:var(--text-secondary);font-family:'DM Mono',monospace;margin-top:2px}

/* Charts */
.ciq-wrap .charts-row{display:grid;grid-template-columns:5fr 6fr;gap:12px;margin-bottom:20px}
.ciq-wrap .card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px}
.ciq-wrap .card-title{font-size:13px;font-weight:600;margin-bottom:14px}
.ciq-wrap .legend{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px}
.ciq-wrap .legend-item{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--text-secondary)}
.ciq-wrap .ld{width:9px;height:9px;border-radius:2px;flex-shrink:0}

/* Campaigns table */
.ciq-wrap .table-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);overflow:hidden}
.ciq-wrap .table-header{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--border)}
.ciq-wrap .table-wrap{overflow-x:auto}
.ciq-wrap table{width:100%;border-collapse:collapse;font-size:13px}
.ciq-wrap thead th{text-align:left;font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.06em;padding:0 16px 12px;border-bottom:1px solid var(--border)}
.ciq-wrap tbody tr{border-bottom:1px solid var(--border);cursor:pointer;transition:background .1s}
.ciq-wrap tbody tr:last-child{border-bottom:none}
.ciq-wrap tbody tr:hover{background:var(--bg)}
.ciq-wrap tbody td{padding:12px 16px;vertical-align:middle}
.ciq-wrap .cc{display:flex;align-items:center;gap:10px}
.ciq-wrap .av{width:30px;height:30px;border-radius:50%;background:var(--surface-2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:var(--text-secondary);flex-shrink:0}
.ciq-wrap .cn{font-weight:500;font-size:13px}
.ciq-wrap .cn2{font-size:11px;color:var(--text-muted)}
.ciq-wrap .pill{display:inline-flex;align-items:center;font-size:11px;font-weight:500;padding:3px 9px;border-radius:99px}
.ciq-wrap .pyt{background:var(--yt-bg);color:var(--yt)}.ciq-wrap .pig{background:var(--ig-bg);color:var(--ig)}.ciq-wrap .ptt{background:var(--tt-bg);color:var(--tt)}
.ciq-wrap .mono{font-family:'DM Mono',monospace;font-size:12px}
.ciq-wrap .sdot{display:inline-flex;align-items:center;gap:5px;font-size:12px}
.ciq-wrap .dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.ciq-wrap .dlive{background:var(--success)}.ciq-wrap .dneg{background:var(--warning)}.ciq-wrap .dclosed{background:var(--text-muted)}
.ciq-wrap .sv-badge{display:inline-block;font-size:11px;font-family:'DM Mono',monospace;padding:2px 7px;border-radius:4px;background:var(--success-bg);color:var(--success);font-weight:500}
.ciq-wrap .ab-badge{display:inline-block;font-size:11px;padding:2px 7px;border-radius:4px;background:var(--danger-bg);color:var(--danger);font-weight:500;font-family:'DM Mono',monospace}

/* Loader / empty */
.ciq-wrap .loader{display:flex;align-items:center;gap:8px;color:var(--text-muted);font-size:13px;font-style:italic;padding:24px 16px}
.ciq-wrap .spin{width:14px;height:14px;border:1.5px solid var(--border-med);border-top-color:var(--accent);border-radius:50%;animation:ciq-sp .7s linear infinite;flex-shrink:0}
@keyframes ciq-sp{to{transform:rotate(360deg)}}
.ciq-wrap .empty{text-align:center;padding:36px 20px;color:var(--text-muted);font-size:13px}
.ciq-wrap .ei{font-size:28px;margin-bottom:10px}

/* Modal */
.ciq-wrap .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.35);display:none;align-items:center;justify-content:center;z-index:100}
.ciq-wrap .modal-overlay.open{display:flex}
.ciq-wrap .modal{background:var(--surface);border-radius:var(--r-lg);width:540px;max-width:92vw;max-height:82vh;overflow-y:auto;border:1px solid var(--border)}
.ciq-wrap .modal-hdr{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid var(--border)}
.ciq-wrap .modal-body{padding:20px}
.ciq-wrap .modal-close{background:none;border:none;font-size:18px;color:var(--text-muted);cursor:pointer;line-height:1}
.ciq-wrap .modal-close:hover{color:var(--text-primary)}
.ciq-wrap .prof-hdr{display:flex;align-items:center;gap:14px;margin-bottom:20px}
.ciq-wrap .prof-av{width:52px;height:52px;border-radius:50%;overflow:hidden;flex-shrink:0;background:var(--surface-2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:600;color:var(--text-muted)}
.ciq-wrap .prof-av img{width:100%;height:100%;object-fit:cover}
.ciq-wrap .prof-name{font-size:17px;font-weight:600}
.ciq-wrap .prof-handle{font-size:13px;color:var(--text-muted);margin-top:2px}
.ciq-wrap .stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.ciq-wrap .stat-box{background:var(--bg);border-radius:var(--r-sm);padding:12px;text-align:center}
.ciq-wrap .stat-val{font-size:18px;font-weight:600;font-family:'DM Mono',monospace}
.ciq-wrap .stat-lbl{font-size:10px;color:var(--text-muted);margin-top:3px;text-transform:uppercase;letter-spacing:.05em}
.ciq-wrap .sec-lbl{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted);margin-bottom:10px}
.ciq-wrap .api-ref-box{background:var(--bg);border-radius:var(--r-sm);padding:12px;font-size:12px;font-family:'DM Mono',monospace;color:var(--text-secondary);margin-top:12px;word-break:break-all}
`;

const CAMPAIGN_ROWS = [
  { h: '@techwithjay', i: 'TJ', n: 'Tech', p: 'YouTube', f: '60s integration', q: 12000, fin: 9800, cpm: 24.50, s: 'live', ab: true },
  { h: '@financefiona', i: 'FF', n: 'Finance', p: 'YouTube', f: 'Dedicated video', q: 18500, fin: 15000, cpm: 30.00, s: 'live', ab: false },
  { h: '@lifestylelucy', i: 'LL', n: 'Lifestyle', p: 'Instagram', f: '30s mid-roll', q: 5500, fin: 4900, cpm: 16.33, s: 'negotiation', ab: false },
  { h: '@gaminggreg', i: 'GG', n: 'Gaming', p: 'TikTok', f: 'Brand mention', q: 3200, fin: 2800, cpm: 14.00, s: 'closed', ab: false },
  { h: '@fitnessfrank', i: 'FK', n: 'Fitness', p: 'Instagram', f: 'Story mention', q: 2200, fin: 2000, cpm: 13.33, s: 'live', ab: false },
  { h: '@foodiefaye', i: 'FY', n: 'Food', p: 'TikTok', f: 'Shorts/Reel', q: 4100, fin: null, cpm: null, s: 'negotiation', ab: false },
];
const PC = { YouTube: 'pyt', Instagram: 'pig', TikTok: 'ptt' };
const DC = { live: 'dlive', negotiation: 'dneg', closed: 'dclosed' };
const SL = { live: 'Live', negotiation: 'Negotiating', closed: 'Closed' };

function fmtNum(n) {
  if (!n) return '—';
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return Math.round(n / 1000) + 'K';
  return String(n);
}

const AI_FALLBACK = '@techwithjay (Tech · YouTube) is quoted at $12,000 for a 60s integration — 18% above the $10,200 niche benchmark. Based on historical patterns, target $10,500–$11,000 to align with comparable Tech creators.';

export default function Dashboard() {
  const [apiKey, setApiKey] = useState('');
  const [connected, setConnected] = useState(false);
  const [activeTab, setActiveTab] = useState('youtube');
  const [queryName, setQueryName] = useState('');
  const [minSubs, setMinSubs] = useState('');
  const [country, setCountry] = useState('');
  const [resultsMeta, setResultsMeta] = useState('Connect your API key to search 30M+ creators');
  const [resultsState, setResultsState] = useState({ kind: 'empty-initial' });
  const [apiCall, setApiCall] = useState(null);
  const [aiText, setAiText] = useState('');
  const [modal, setModal] = useState(null);
  const [modalStats, setModalStats] = useState({ eng: null, views: null });

  const pcRef = useRef(null);
  const ncRef = useRef(null);

  // Charts
  useEffect(() => {
    const charts = [];
    if (pcRef.current) {
      charts.push(new Chart(pcRef.current, {
        type: 'bar',
        data: {
          labels: ['YouTube', 'Instagram', 'TikTok'],
          datasets: [{ data: [148000, 84500, 52500], backgroundColor: ['#CC3300', '#B5287A', '#5046D4'], borderWidth: 0, borderRadius: 6 }],
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' $' + (c.raw / 1000).toFixed(1) + 'K' } } },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#A09F9B', font: { size: 12 } } },
            y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { color: '#A09F9B', font: { size: 11 }, callback: (v) => '$' + (v / 1000).toFixed(0) + 'K' } },
          },
        },
      }));
    }
    if (ncRef.current) {
      charts.push(new Chart(ncRef.current, {
        type: 'bar',
        data: {
          labels: ['Finance', 'Tech', 'Gaming', 'Lifestyle', 'Fitness', 'Food'],
          datasets: [{ data: [28, 22, 18, 16, 14, 11], backgroundColor: ['#2D4EFF', '#5046D4', '#7C6EFF', '#9B93FF', '#B5AEFF', '#CEC9FF'], borderWidth: 0, borderRadius: 4 }],
        },
        options: {
          indexAxis: 'y', responsive: true, maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => ' $' + c.raw + ' CPM' } } },
          scales: {
            x: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { color: '#A09F9B', font: { size: 11 }, callback: (v) => '$' + v } },
            y: { grid: { display: false }, ticks: { color: '#6B6A66', font: { size: 12 } } },
          },
        },
      }));
    }
    return () => charts.forEach((c) => c.destroy());
  }, []);

  // AI insight
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            system: 'You are an AI pricing analyst inside CreatorIQ. Write a 2-sentence dashboard alert. Specific, direct, no markdown.',
            messages: [{ role: 'user', content: '@techwithjay quoted $12,000 for a YouTube 60s integration in Tech niche — 18% above $10,200 benchmark. They historically negotiate down 12-15%. Write the alert with target range.' }],
          }),
        });
        const d = await r.json();
        const t = (d.content || []).map((b) => b.text || '').join('');
        if (!cancelled) setAiText(t || AI_FALLBACK);
      } catch (_e) {
        if (!cancelled) setAiText(AI_FALLBACK);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  async function apiGet(path, params) {
    const url = BASE + path + '?' + new URLSearchParams(params);
    const r = await fetch(url, { headers: { 'api-key': apiKey } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }

  function connectApi() {
    const k = apiKey.trim();
    if (!k) { alert('Please paste your CreatorDB API key.'); return; }
    setConnected(true);
    setResultsMeta('Ready — 30M+ creators across YouTube, Instagram & TikTok');
    setTimeout(() => doSearch(k, activeTab), 0);
  }

  function disconnectApi() {
    setApiKey('');
    setConnected(false);
    setResultsState({ kind: 'empty-initial' });
    setResultsMeta('Connect your API key to search 30M+ creators');
    setApiCall(null);
  }

  function handleSetTab(p) {
    setActiveTab(p);
    if (connected) setTimeout(() => doSearch(apiKey, p), 0);
  }

  async function doSearch(key, tab) {
    const filters = [];
    if (queryName.trim()) filters.push({ filterName: 'displayName', op: '=', value: queryName.trim(), isFuzzySearch: true });
    if (minSubs) filters.push({ filterName: SUB_FIELD[tab], op: '>', value: parseInt(minSubs) });
    if (country) filters.push({ filterName: 'country', op: '=', value: country });
    if (filters.length === 0) filters.push({ filterName: SUB_FIELD[tab], op: '>', value: 100000 });

    const body = { filters, pageSize: 12, offset: 0, desc: true, sortBy: SUB_FIELD[tab] };
    setApiCall('POST ' + BASE + SEARCH_EP[tab] + '\napi-key: ••••••••\n\n' + JSON.stringify(body, null, 2));
    setResultsState({ kind: 'loading' });
    setResultsMeta('Searching...');

    try {
      const r = await fetch(BASE + SEARCH_EP[tab], {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'api-key': key },
        body: JSON.stringify(body),
      });
      if (!r.ok) { const t = await r.text(); throw new Error('HTTP ' + r.status + ': ' + t.slice(0, 120)); }
      const data = await r.json();
      if (!data.success) {
        setResultsState({ kind: 'error', message: data.errorDescription || 'API returned an error.' });
        return;
      }
      const list = (data.data && data.data.creatorList) ? data.data.creatorList : [];
      const hasMore = data.data && data.data.hasNextPage;
      setResultsMeta(list.length + ' creators returned' + (hasMore ? ' · more available' : '') + ' · ' + tab);
      if (list.length === 0) { setResultsState({ kind: 'empty-search' }); return; }
      setResultsState({ kind: 'grid', list });
    } catch (e) {
      setResultsState({ kind: 'error', message: 'Request failed: ' + e.message, note: true });
    }
  }

  function searchCreators() {
    if (!connected) {
      setResultsState({ kind: 'empty-nokey' });
      return;
    }
    doSearch(apiKey, activeTab);
  }

  async function openProfile(c) {
    setModal(c);
    setModalStats({ eng: null, views: null });
    const idVal = c.channelId || c.userId || c.uniqueId;
    if (!idVal || !apiKey) return;
    try {
      const paramKey = activeTab === 'youtube' ? 'channelId' : 'userId';
      const params = {}; params[paramKey] = idVal;
      const data = await apiGet(PROFILE_EP[activeTab], params);
      if (data.success && data.data) {
        const d = data.data;
        const eng = d.avgRecentVideosEngagementRate || d.avgRecentReelsEngagementRate || d.avgRecentContentsEngagementRate;
        const views = d.avgRecentVideosViews || d.avgRecentReelsViews || d.avgRecentContentsViews;
        setModalStats({
          eng: eng ? (eng * 100).toFixed(2) + '%' : null,
          views: views ? fmtNum(views) : null,
        });
      }
    } catch (_e) { /* ignore */ }
  }

  const subsLabel = activeTab === 'youtube' ? 'subs' : 'followers';
  const modalSubs = modal ? (modal.totalSubscribers || modal.totalFollowers || 0) : 0;
  const modalPCls = modal ? { youtube: 'pyt', instagram: 'pig', tiktok: 'ptt' }[activeTab] : '';
  const modalPLabel = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
  const modalIdParam = activeTab === 'youtube' ? 'channelId' : 'userId';
  const modalIdValue = modal ? (modal[ID_FIELD[activeTab]] || '...') : '';

  return (
    <div className="ciq-wrap">
      <style>{CSS}</style>
      <div className="app">

        <nav className="sidebar">
          <div className="logo"><div className="logo-mark">CQ</div><div className="logo-text">CreatorIQ</div></div>
          <div className="nav-item active"><span className="nav-icon">◉</span>Dashboard</div>
          <div className="nav-item"><span className="nav-icon">◎</span>Creator search</div>
          <div className="nav-item"><span className="nav-icon">▦</span>Campaigns</div>
          <div className="nav-label">Tools</div>
          <div className="nav-item"><span className="nav-icon">＋</span>New campaign</div>
          <div className="nav-item"><span className="nav-icon">↓</span>Export</div>
          <div className="nav-label">Platforms</div>
          <div className="nav-item" onClick={() => handleSetTab('youtube')}><span className="nav-icon">▶</span>YouTube</div>
          <div className="nav-item" onClick={() => handleSetTab('instagram')}><span className="nav-icon">◈</span>Instagram</div>
          <div className="nav-item" onClick={() => handleSetTab('tiktok')}><span className="nav-icon">◆</span>TikTok</div>
        </nav>

        <main className="main">

          <div className="page-header">
            <div>
              <div className="page-title">Dashboard</div>
              <div className="page-meta">April 2026 · CreatorDB API v3</div>
            </div>
            <button className="btn btn-primary">＋ New campaign</button>
          </div>

          {/* API Key banner */}
          {!connected ? (
            <div className="api-banner warn">
              <div style={{ fontSize: 18, flexShrink: 0 }}>🔑</div>
              <div style={{ flexShrink: 0 }}>
                <div className="api-banner-label">Connect CreatorDB API</div>
                <div className="api-banner-sub">Load live creator data from 30M+ creators across YouTube, Instagram &amp; TikTok</div>
              </div>
              <div className="api-input-wrap">
                <input
                  className="api-input"
                  type="password"
                  placeholder="Paste your api-key here..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <button className="btn btn-primary btn-sm" onClick={connectApi}>Connect</button>
              </div>
            </div>
          ) : (
            <div className="api-banner ok">
              <div style={{ fontSize: 18, flexShrink: 0 }}>✅</div>
              <div>
                <div className="api-banner-label" style={{ color: 'var(--success)' }}>CreatorDB API connected</div>
                <div className="api-banner-sub">Base URL: apiv3.creatordb.app · API v3 Beta · 30M+ creators available</div>
              </div>
              <button className="btn btn-outline btn-sm" onClick={disconnectApi} style={{ marginLeft: 'auto' }}>Disconnect</button>
            </div>
          )}

          {/* Metrics */}
          <div className="metrics">
            <div className="mc"><div className="mc-label">Total spend</div><div className="mc-value">$284.5K</div><div className="mc-sub t-success">↑ +12% vs last month</div></div>
            <div className="mc"><div className="mc-label">Active campaigns</div><div className="mc-value">38</div><div className="mc-sub t-muted">12 in negotiation</div></div>
            <div className="mc"><div className="mc-label">Avg CPM</div><div className="mc-value">$18.40</div><div className="mc-sub t-danger">↑ +2.1% vs benchmark</div></div>
            <div className="mc"><div className="mc-label">Creators in DB</div><div className="mc-value">30M+</div><div className="mc-sub t-muted">YT · IG · TT</div></div>
          </div>

          {/* AI Panel */}
          <div className="ai-panel">
            <div className="ai-head"><span className="ai-badge">AI insight</span><span style={{ fontSize: 13, fontWeight: 500 }}>Pricing alert</span></div>
            <div className="ai-body">
              {aiText
                ? aiText
                : <div className="loader"><div className="spin"></div>Analysing campaign pricing data...</div>}
            </div>
            <div className="chips">
              <button className="chip" onClick={() => alert('Opening negotiation tips for Tech niche YouTube creators')}>Negotiation tips ↗</button>
              <button className="chip" onClick={() => alert('Opening creator history for @techwithjay')}>Creator history ↗</button>
              <button className="chip" onClick={() => alert('Opening ROI comparison for Finance campaigns')}>ROI comparison ↗</button>
            </div>
          </div>

          {/* Creator search panel */}
          <div className="panel-card">
            <div className="panel-header">
              <div>
                <div className="panel-title">Live creator search</div>
                <div className="panel-meta">{resultsMeta}</div>
              </div>
              <div className="tabs">
                {['youtube', 'instagram', 'tiktok'].map((t) => (
                  <div key={t} className={`tab${activeTab === t ? ' active' : ''}`} onClick={() => handleSetTab(t)}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </div>
                ))}
              </div>
            </div>
            <div className="search-row">
              <input
                className="search-input"
                placeholder="Search by name or handle..."
                value={queryName}
                onChange={(e) => setQueryName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') searchCreators(); }}
              />
              <select className="fsel" value={minSubs} onChange={(e) => setMinSubs(e.target.value)}>
                <option value="">Any followers</option>
                <option value="10000">10K+ (Nano)</option>
                <option value="50000">50K+ (Micro)</option>
                <option value="100000">100K+ (Mid-tier)</option>
                <option value="500000">500K+ (Macro)</option>
                <option value="1000000">1M+ (Mega)</option>
              </select>
              <select className="fsel" value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="">Any country</option>
                <option value="USA">USA</option>
                <option value="GBR">UK</option>
                <option value="TWN">Taiwan</option>
                <option value="AUS">Australia</option>
                <option value="CAN">Canada</option>
                <option value="SGP">Singapore</option>
                <option value="JPN">Japan</option>
                <option value="KOR">South Korea</option>
                <option value="IND">India</option>
              </select>
              <button className="btn btn-primary btn-sm" onClick={() => searchCreators()}>Search</button>
            </div>
            <div id="creator-results">
              {resultsState.kind === 'empty-initial' && (
                <div className="empty"><div className="ei">🔍</div>Enter your CreatorDB API key above to search live creator data across all platforms.</div>
              )}
              {resultsState.kind === 'empty-nokey' && (
                <div className="empty"><div className="ei">🔑</div>Enter your CreatorDB API key above.</div>
              )}
              {resultsState.kind === 'empty-search' && (
                <div className="empty"><div className="ei">🔍</div>No creators matched your filters.</div>
              )}
              {resultsState.kind === 'loading' && (
                <div className="loader"><div className="spin"></div>Calling CreatorDB API — {activeTab}/search...</div>
              )}
              {resultsState.kind === 'error' && (
                <div className="empty">
                  <div className="ei">⚠️</div>
                  {resultsState.message}
                  {resultsState.note && (<><br /><small>Note: Browser CORS restrictions may block direct API calls. Consider a backend proxy for production.</small></>)}
                </div>
              )}
              {resultsState.kind === 'grid' && (
                <div className="creator-grid">
                  {resultsState.list.map((c, idx) => {
                    const subs = c.totalSubscribers || c.totalFollowers || 0;
                    const key = c.channelId || c.userId || c.uniqueId || idx;
                    return (
                      <div key={key} className="creator-card" onClick={() => openProfile(c)}>
                        <div className="cc-avatar">
                          {c.avatarUrl
                            ? <img src={c.avatarUrl} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                            : (c.displayName || '?').charAt(0).toUpperCase()}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div className="cc-name">{c.displayName || c.uniqueId || 'Unknown'}</div>
                          <div className="cc-handle">{c.uniqueId || ''}</div>
                          <div className="cc-subs">{fmtNum(subs)} {subsLabel}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            {/* API call reference */}
            {apiCall && (
              <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-muted)', marginBottom: 6 }}>Last API call</div>
                <div className="api-ref-box" style={{ whiteSpace: 'pre-wrap' }}>{apiCall}</div>
              </div>
            )}
          </div>

          {/* Charts */}
          <div className="charts-row">
            <div className="card">
              <div className="card-title">Spend by platform</div>
              <div className="legend">
                <div className="legend-item"><span className="ld" style={{ background: '#CC3300' }}></span>YouTube $148K</div>
                <div className="legend-item"><span className="ld" style={{ background: '#B5287A' }}></span>Instagram $84.5K</div>
                <div className="legend-item"><span className="ld" style={{ background: '#5046D4' }}></span>TikTok $52.5K</div>
              </div>
              <div style={{ position: 'relative', height: 190 }}>
                <canvas ref={pcRef} role="img" aria-label="Spend by platform bar chart" />
              </div>
            </div>
            <div className="card">
              <div className="card-title">Avg CPM by niche</div>
              <div style={{ position: 'relative', height: 240 }}>
                <canvas ref={ncRef} role="img" aria-label="Avg CPM by niche" />
              </div>
            </div>
          </div>

          {/* Campaigns table */}
          <div className="table-card">
            <div className="table-header">
              <div className="panel-title">Recent campaigns</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click row to view detail</div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Creator</th><th>Platform</th><th>Format</th><th>Quoted</th><th>Final</th><th>Savings</th><th>CPM</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {CAMPAIGN_ROWS.map((r) => {
                    const sv = r.fin
                      ? <span className="sv-badge">-{Math.round((r.q - r.fin) / r.q * 100)}%</span>
                      : <span style={{ color: 'var(--text-muted)' }}>—</span>;
                    const cpm = r.cpm
                      ? (r.ab
                        ? <span className="ab-badge">${r.cpm.toFixed(2)}</span>
                        : <span className="mono">${r.cpm.toFixed(2)}</span>)
                      : <span style={{ color: 'var(--text-muted)' }}>—</span>;
                    return (
                      <tr key={r.h} onClick={() => alert('Campaign detail: ' + r.h)}>
                        <td>
                          <div className="cc">
                            <div className="av">{r.i}</div>
                            <div>
                              <div className="cn">{r.h}</div>
                              <div className="cn2">{r.n}</div>
                            </div>
                          </div>
                        </td>
                        <td><span className={`pill ${PC[r.p]}`}>{r.p}</span></td>
                        <td style={{ color: 'var(--text-secondary)' }}>{r.f}</td>
                        <td className="mono">${r.q.toLocaleString()}</td>
                        <td className="mono">{r.fin ? `$${r.fin.toLocaleString()}` : <span style={{ color: 'var(--text-muted)' }}>—</span>}</td>
                        <td>{sv}</td>
                        <td>{cpm}</td>
                        <td><div className="sdot"><div className={`dot ${DC[r.s]}`}></div>{SL[r.s]}</div></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

      {/* Creator modal */}
      <div className={`modal-overlay${modal ? ' open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
        <div className="modal">
          <div className="modal-hdr">
            <span style={{ fontSize: 14, fontWeight: 600 }}>Creator profile</span>
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
          </div>
          <div className="modal-body">
            {modal ? (
              <>
                <div className="prof-hdr">
                  <div className="prof-av">
                    {modal.avatarUrl
                      ? <img src={modal.avatarUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : (modal.displayName || '?').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="prof-name">{modal.displayName || modal.uniqueId || 'Unknown'}</div>
                    <div className="prof-handle">
                      {modal.uniqueId || ''} &nbsp;<span className={`pill ${modalPCls}`}>{modalPLabel}</span>
                    </div>
                    {modal.country && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>🌍 {modal.country}</div>}
                  </div>
                </div>
                <div className="stats-grid">
                  <div className="stat-box">
                    <div className="stat-val">{fmtNum(modalSubs)}</div>
                    <div className="stat-lbl">{activeTab === 'youtube' ? 'Subscribers' : 'Followers'}</div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-val">{modalStats.eng || '—'}</div>
                    <div className="stat-lbl">Avg eng. rate</div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-val">{modalStats.views || '—'}</div>
                    <div className="stat-lbl">Avg views</div>
                  </div>
                </div>
                <div className="sec-lbl">Actions</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => alert('Creator added to campaign queue.')}>＋ Add to campaign</button>
                  <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => alert('Running value checker for this creator.')}>Run value check</button>
                </div>
                <div className="sec-lbl" style={{ marginTop: 16 }}>API reference</div>
                <div className="api-ref-box">GET {BASE}{PROFILE_EP[activeTab]}?{modalIdParam}={modalIdValue}</div>
              </>
            ) : (
              <div className="loader"><div className="spin"></div>Loading...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
