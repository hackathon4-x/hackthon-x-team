import { LayoutDashboard, TrendingUp, UserRound, CheckSquare, Download, Users, KeyRound } from 'lucide-react';
import creatorDbLogo from '../assets/creatordb-logo.svg';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'campaigns', label: 'Campaigns', icon: TrendingUp },
  { id: 'creator-insight', label: 'Creator insight', icon: UserRound },
  { id: 'value-checker', label: 'Value checker', icon: CheckSquare },
  { id: 'export', label: 'Export', icon: Download },
  { id: 'api-settings', label: 'API settings', icon: KeyRound },
];

const BUILT_PAGES = new Set(['dashboard', 'campaigns', 'creator-insight', 'value-checker', 'export', 'api-settings']);

export default function Sidebar({ activePage, onNavigate, onComingSoon }) {
  return (
    <aside
      className="fixed left-0 top-0 h-screen flex flex-col"
      style={{ width: 220, backgroundColor: '#1A1917', zIndex: 40 }}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center justify-center rounded-lg text-white font-bold text-base"
            style={{ width: 32, height: 32, backgroundColor: '#2D4EFF', fontFamily: 'DM Mono, monospace' }}
          >
            X
          </div>
          <span className="text-white font-semibold text-base tracking-tight">X Team</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pt-4 space-y-0.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activePage === id;
          const isBuilt = BUILT_PAGES.has(id);
          return (
            <button
              key={id}
              onClick={() => isBuilt ? onNavigate(id) : onComingSoon(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-left ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5'
              }`}
            >
              <Icon size={15} strokeWidth={isActive ? 2 : 1.5} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/10 space-y-3">
        <div>
          <p className="text-white/40 text-[10px] font-semibold uppercase tracking-[0.12em] mb-1.5">Powered by:</p>
          <a
            href="https://creatordb.app"
            target="_blank"
            rel="noreferrer"
            className="block bg-white rounded-md px-2.5 py-1.5 hover:bg-white/95 transition-colors"
          >
            <img src={creatorDbLogo} alt="CreatorDB" className="h-5 w-auto" />
          </a>
        </div>
        <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
          <div
            className="flex items-center justify-center rounded-full text-xs font-semibold text-white/80"
            style={{ width: 28, height: 28, backgroundColor: '#2D4EFF33' }}
          >
            <Users size={13} className="text-white/60" />
          </div>
          <div>
            <p className="text-white/70 text-xs font-medium leading-tight">Team</p>
            <p className="text-white/40 text-xs leading-tight">15 users</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
