import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
import CreatorInsight from './components/CreatorInsight';
import { seedData } from './utils/storage';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  'creator-insight': 'Creator insight',
  campaigns: 'Campaigns',
  'price-entry': 'Price entry',
  'value-checker': 'Value checker',
  export: 'Export',
};

function ComingSoonToast({ message, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 3000);
    return () => clearTimeout(t);
  }, [onDismiss]);
  return (
    <div
      className="fixed bottom-6 right-6 px-4 py-3 rounded-xl text-white shadow-lg flex items-center gap-2"
      style={{ backgroundColor: '#1A1917', zIndex: 100, animation: 'fadeSlide 0.3s ease-out both' }}
    >
      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: '#2D4EFF' }}>v2</span>
      <span className="text-sm">{message}</span>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [toast, setToast] = useState(null);

  useEffect(() => { seedData(); }, []);

  function handleNavigate(page) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function handleComingSoon(label) {
    setToast(`${label} module is coming in v2`);
  }

  // Dashboard renders its own full self-contained layout (sidebar + main)
  if (activePage === 'dashboard') {
    return (
      <>
        <Dashboard onCreatorClick={() => handleNavigate('creator-insight')} />
        {toast && <ComingSoonToast message={toast} onDismiss={() => setToast(null)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F4F3EF' }}>
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onComingSoon={handleComingSoon}
      />
      <TopNav
        onNavigate={handleNavigate}
        pageTitle={PAGE_TITLES[activePage] || activePage}
      />

      <main style={{ marginLeft: 220, paddingTop: 60 }}>
        <div className="px-8 py-6 max-w-[1400px] mx-auto">
          {activePage === 'creator-insight' && <CreatorInsight />}
          {!['creator-insight'].includes(activePage) && (
            <div className="bg-white rounded-xl p-12 shadow-sm border border-black/4 text-center">
              <p className="text-2xl font-semibold text-gray-300 mb-2">Coming soon</p>
              <p className="text-sm text-gray-400">The {PAGE_TITLES[activePage]} module ships in v2.</p>
            </div>
          )}
        </div>
      </main>

      {toast && <ComingSoonToast message={toast} onDismiss={() => setToast(null)} />}
    </div>
  );
}
