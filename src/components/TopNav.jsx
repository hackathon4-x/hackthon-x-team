import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

const MOCK_CREATORS = [
  { id: 'techwithjay', handle: '@techwithjay', niche: 'Tech', type: 'creator' },
  { id: 'financefiona', handle: '@financefiona', niche: 'Finance', type: 'creator' },
  { id: 'lifestylelucy', handle: '@lifestylelucy', niche: 'Lifestyle', type: 'creator' },
  { id: 'gaminggreg', handle: '@gaminggreg', niche: 'Gaming', type: 'creator' },
  { id: 'fitnessfrank', handle: '@fitnessfrank', niche: 'Fitness', type: 'creator' },
];

const MOCK_CAMPAIGNS = [
  { id: 'c1', name: 'TechJay Q3 2024', creator: '@techwithjay', type: 'campaign' },
  { id: 'c2', name: 'FinanceFiona Dedicated', creator: '@financefiona', type: 'campaign' },
  { id: 'c3', name: 'Lucy IG Mid-roll', creator: '@lifestylelucy', type: 'campaign' },
];

export default function TopNav({ onNavigate, pageTitle }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const filtered = query.trim().length > 0
    ? {
        creators: MOCK_CREATORS.filter(c =>
          c.handle.toLowerCase().includes(query.toLowerCase()) ||
          c.niche.toLowerCase().includes(query.toLowerCase())
        ),
        campaigns: MOCK_CAMPAIGNS.filter(c =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.creator.toLowerCase().includes(query.toLowerCase())
        ),
      }
    : null;

  const hasResults = filtered && (filtered.creators.length > 0 || filtered.campaigns.length > 0);

  function handleKeyDown(e) {
    if (e.key === 'Escape') { setOpen(false); setQuery(''); }
    if (e.key === 'Enter') {
      const q = query.toLowerCase();
      if (q.includes('jay') || q.includes('techwithjay')) {
        setOpen(false); setQuery('');
        onNavigate('creator-insight');
      }
    }
  }

  function handleCreatorClick(id) {
    if (id === 'techwithjay') {
      setOpen(false); setQuery('');
      onNavigate('creator-insight');
    } else {
      setOpen(false); setQuery('');
      alert(`Creator insight for ${id} — coming in v2`);
    }
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className="fixed top-0 right-0 flex items-center gap-4 px-6 border-b border-black/5"
      style={{ left: 220, height: 60, backgroundColor: '#F4F3EF', zIndex: 30 }}
    >
      <div className="flex-1 flex items-center gap-4">
        <h1 className="text-sm font-semibold text-gray-500 capitalize">{pageTitle}</h1>
      </div>

      {/* Search */}
      <div ref={containerRef} className="relative" style={{ width: 320 }}>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-black/8 shadow-sm">
          <Search size={14} className="text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search creators, campaigns..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
            style={{ fontFamily: 'DM Sans, sans-serif' }}
          />
          {query && (
            <button onClick={() => { setQuery(''); setOpen(false); }}>
              <X size={13} className="text-gray-400" />
            </button>
          )}
        </div>

        {open && hasResults && (
          <div
            className="absolute top-full mt-1.5 right-0 w-full bg-white rounded-xl shadow-xl border border-black/8 overflow-hidden"
            style={{ zIndex: 50 }}
          >
            {filtered.creators.length > 0 && (
              <div>
                <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide border-b border-gray-50">Creators</p>
                {filtered.creators.map(c => (
                  <button
                    key={c.id}
                    onClick={() => handleCreatorClick(c.id)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ backgroundColor: '#2D4EFF' }}>
                      {c.handle[1].toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{c.handle}</p>
                      <p className="text-xs text-gray-400">{c.niche}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
            {filtered.campaigns.length > 0 && (
              <div>
                <p className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide border-t border-gray-50">Campaigns</p>
                {filtered.campaigns.map(c => (
                  <button
                    key={c.id}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors text-left"
                    onClick={() => { setOpen(false); setQuery(''); }}
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                      style={{ backgroundColor: '#5046D4' }}>
                      C
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.creator}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
