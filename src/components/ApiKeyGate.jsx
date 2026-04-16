import { useEffect, useState } from 'react';
import { KeyRound, Save } from 'lucide-react';
import { getApiKey, setApiKey as persistApiKey } from '../utils/apiKey';

export default function ApiKeyGate({ page }) {
  const [draft, setDraft] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => { setDraft(getApiKey()); }, []);

  function handleSave() {
    const v = draft.trim();
    if (!v) return;
    persistApiKey(v);
    setSaved(true);
  }

  return (
    <div className="bg-white rounded-xl p-12 shadow-sm border border-black/5 text-center">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: '#EEF1FF', color: '#1A33CC' }}
      >
        <KeyRound size={22} />
      </div>
      <p className="text-xl font-semibold text-gray-800 mb-2">Connect your CreatorDB API key</p>
      <p className="text-sm text-gray-500 max-w-md mx-auto mb-5">
        {page} needs a CreatorDB API v3 key to load live data. Paste your key below, or add it in <span className="font-medium text-gray-700">API settings</span>.
      </p>
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <input
          type="password"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Paste your CreatorDB API key…"
          className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-black/10 focus:border-blue-400 focus:outline-none bg-white"
        />
        <button
          type="button"
          onClick={handleSave}
          disabled={!draft.trim()}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ backgroundColor: '#2D4EFF' }}
        >
          <Save size={14} /> Save
        </button>
      </div>
      {saved && <p className="text-xs text-gray-400 mt-3">Saved. Reloading…</p>}
    </div>
  );
}
