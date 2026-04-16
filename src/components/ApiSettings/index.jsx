import { useEffect, useRef, useState } from 'react';
import { Check, Eye, EyeOff, KeyRound, Loader2, PlugZap, Save, Trash2 } from 'lucide-react';
import { BASE_URL, getApiKey, setApiKey as persistApiKey } from '../../utils/apiKey';

const YT_SAMPLE_ID = 'UC83AILrMkQSzeGbN0rJV7JA';

function Section({ label, children }) {
  return (
    <div className="mb-8">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">{label}</p>
      {children}
    </div>
  );
}

function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-black/5 p-5 ${className}`}>{children}</div>
  );
}

async function apiGet(key, path) {
  const r = await fetch(BASE_URL + path, { headers: { 'api-key': key, Accept: 'application/json' } });
  if (!r.ok) {
    const body = await r.text().catch(() => '');
    throw new Error(`HTTP ${r.status}${body ? ': ' + body.slice(0, 140) : ''}`);
  }
  return r.json();
}

export default function ApiSettings() {
  const [draft, setDraft] = useState('');
  const [savedKey, setSavedKeyState] = useState('');
  const [reveal, setReveal] = useState(false);
  const [saveFlash, setSaveFlash] = useState('');

  const [testState, setTestState] = useState({ status: 'idle', message: '' });
  const [usage, setUsage] = useState(null);

  const [channelId, setChannelId] = useState('');
  const [ytState, setYtState] = useState({ status: 'idle', data: null, error: '' });

  const flashRef = useRef(null);

  useEffect(() => {
    const k = getApiKey();
    setSavedKeyState(k);
    setDraft(k);
  }, []);

  function handleSave() {
    const v = draft.trim();
    persistApiKey(v);
    setSavedKeyState(v);
    setSaveFlash(v ? 'API key saved for this session.' : 'API key cleared.');
    if (flashRef.current) clearTimeout(flashRef.current);
    flashRef.current = setTimeout(() => setSaveFlash(''), 2400);
  }

  function handleClear() {
    persistApiKey('');
    setSavedKeyState('');
    setDraft('');
    setUsage(null);
    setTestState({ status: 'idle', message: '' });
    setYtState({ status: 'idle', data: null, error: '' });
  }

  async function handleTest() {
    if (!savedKey) {
      setTestState({ status: 'error', message: 'Save an API key first.' });
      return;
    }
    setTestState({ status: 'loading', message: '' });
    try {
      const data = await apiGet(savedKey, '/api/v3/usage');
      const payload = data?.data || data || {};
      setUsage({
        remaining: payload.creditsRemaining ?? payload.remaining ?? '—',
        used: payload.creditsUsedToday ?? payload.used ?? '—',
        plan: payload.plan ?? 'Beta',
      });
      setTestState({ status: 'ok', message: 'Connected successfully.' });
    } catch (e) {
      setUsage(null);
      setTestState({ status: 'error', message: 'Connection failed: ' + e.message });
    }
  }

  async function handleFetchYT() {
    if (!savedKey) {
      setYtState({ status: 'error', data: null, error: 'Save an API key first.' });
      return;
    }
    const id = channelId.trim();
    if (!id) {
      setYtState({ status: 'error', data: null, error: 'Enter a YouTube channel ID.' });
      return;
    }
    setYtState({ status: 'loading', data: null, error: '' });
    try {
      const data = await apiGet(savedKey, '/youtube/profile?channelId=' + encodeURIComponent(id));
      const c = data?.data || data || {};
      setYtState({ status: 'ok', data: c, error: '' });
    } catch (e) {
      setYtState({ status: 'error', data: null, error: e.message });
    }
  }

  const masked = savedKey ? savedKey.slice(0, 4) + '…' + savedKey.slice(-4) : '';
  const dirty = draft.trim() !== savedKey;

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-1">Account</p>
        <h2 className="text-xl font-bold text-gray-900">API settings</h2>
      </div>

      <Section label="CreatorDB API v3">
        <Card>
          <div className="flex items-start gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#EEF1FF', color: '#1A33CC' }}>
              <KeyRound size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">API key</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Stored locally in your browser and sent as the <span className="font-mono text-[11px] bg-gray-100 px-1 py-0.5 rounded">api-key</span> header to <span className="font-mono text-[11px] bg-gray-100 px-1 py-0.5 rounded">apiv3.creatordb.app</span>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type={reveal ? 'text' : 'password'}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Paste your CreatorDB API key…"
              className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-black/10 focus:border-blue-400 focus:outline-none bg-white"
            />
            <button
              type="button"
              onClick={() => setReveal((v) => !v)}
              className="p-2 rounded-lg border border-black/10 text-gray-500 hover:bg-gray-50"
              aria-label={reveal ? 'Hide key' : 'Show key'}
            >
              {reveal ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!dirty}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D4EFF' }}
            >
              <Save size={14} /> Save
            </button>
            {savedKey && (
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 border border-black/10 hover:bg-gray-50"
              >
                <Trash2 size={14} /> Clear
              </button>
            )}
          </div>

          <div className="mt-3 text-xs flex items-center gap-2">
            {savedKey ? (
              <>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full" style={{ backgroundColor: '#E8F8EF', color: '#1A7F4E' }}>
                  <Check size={11} /> Key saved
                </span>
                <span className="text-gray-400 font-mono">{masked}</span>
              </>
            ) : (
              <span className="text-gray-400">No API key configured.</span>
            )}
            {saveFlash && <span className="ml-auto text-gray-500">{saveFlash}</span>}
          </div>

          <div className="mt-4 text-xs text-gray-500 leading-relaxed bg-gray-50 rounded-lg px-3 py-2.5">
            <strong className="font-semibold text-gray-700">How to get a key:</strong> Contact the CreatorDB sales team at <span className="text-blue-600">sales@creatordb.app</span> to join the beta program.
          </div>
        </Card>
      </Section>

      <Section label="Connection test">
        <Card>
          <div className="flex items-start gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: '#E8F8EF', color: '#1A7F4E' }}>
              <PlugZap size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Verify your API key</p>
              <p className="text-xs text-gray-500 mt-0.5">Checks account usage via <span className="font-mono text-[11px] bg-gray-100 px-1 py-0.5 rounded">GET /api/v3/usage</span> — uses 1 API credit.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTest}
              disabled={!savedKey || testState.status === 'loading'}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D4EFF' }}
            >
              {testState.status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : <PlugZap size={14} />}
              Test connection
            </button>
            {testState.status === 'ok' && <span className="text-xs" style={{ color: '#1A7F4E' }}>{testState.message}</span>}
            {testState.status === 'error' && <span className="text-xs" style={{ color: '#B42318' }}>{testState.message}</span>}
          </div>

          {usage && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Credits remaining</p>
                <p className="text-sm font-semibold font-mono text-gray-800 mt-0.5">{usage.remaining}</p>
              </div>
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Used today</p>
                <p className="text-sm font-semibold font-mono text-gray-800 mt-0.5">{usage.used}</p>
              </div>
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Plan</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{usage.plan}</p>
              </div>
            </div>
          )}
        </Card>
      </Section>

      <Section label="YouTube profile lookup">
        <Card>
          <p className="text-xs text-gray-500 mb-3">
            Fetch a creator's live data by YouTube channel ID via <span className="font-mono text-[11px] bg-gray-100 px-1 py-0.5 rounded">GET /youtube/profile</span>. Uses 1 API credit.
          </p>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={channelId}
              onChange={(e) => setChannelId(e.target.value)}
              placeholder={`e.g. ${YT_SAMPLE_ID}`}
              className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-black/10 focus:border-blue-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleFetchYT}
              disabled={!savedKey || ytState.status === 'loading'}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D4EFF' }}
            >
              {ytState.status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : null}
              Fetch
            </button>
          </div>

          {ytState.status === 'error' && (
            <p className="mt-3 text-xs" style={{ color: '#B42318' }}>Error: {ytState.error}</p>
          )}

          {ytState.status === 'ok' && ytState.data && <YTProfileResult data={ytState.data} fallbackId={channelId.trim()} />}
        </Card>
      </Section>
    </div>
  );
}

function YTProfileResult({ data, fallbackId }) {
  const name = data.channelName || data.displayName || data.name || fallbackId;
  const channelId = data.channelId || fallbackId;
  const subs = data.totalSubscribers ?? data.subscribers ?? data.subscriberCount;
  const avgViews = data.avgRecentVideosViews ?? data.avgViews;
  const eng = data.avgRecentVideosEngagementRate ?? data.engagementRate;
  const engDisplay = eng == null ? '—' : (eng <= 1 ? (eng * 100).toFixed(2) : Number(eng).toFixed(2)) + '%';
  const country = data.country || '—';
  const lang = data.mainLanguage || '—';
  const cpm = data.estimatedCpm ? '$' + data.estimatedCpm : '—';

  const stats = [
    ['Subscribers', subs != null ? Number(subs).toLocaleString() : '—'],
    ['Avg views', avgViews != null ? Number(avgViews).toLocaleString() : '—'],
    ['Engagement', engDisplay],
    ['Country', country],
    ['Main language', lang],
    ['Est. CPM', cpm],
  ];

  return (
    <div className="mt-4 rounded-lg bg-gray-50 p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm" style={{ backgroundColor: '#EEEDFE', color: '#534AB7' }}>
          {(name || '?').slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate">{name}</p>
          <p className="text-[11px] text-gray-400 font-mono truncate">{channelId}</p>
        </div>
        <span className="ml-auto text-[11px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#FFF0ED', color: '#CC3300' }}>YouTube</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-md bg-white border border-black/5 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-gray-400">{label}</p>
            <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
