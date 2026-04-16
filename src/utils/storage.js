// Polyfill for window.storage using localStorage
if (!window.storage) {
  window.storage = {
    get(key) {
      const val = localStorage.getItem(`creatoriq_${key}`);
      if (val === null) throw new Error(`Key '${key}' not found`);
      return JSON.parse(val);
    },
    set(key, value) {
      localStorage.setItem(`creatoriq_${key}`, JSON.stringify(value));
    },
    remove(key) {
      localStorage.removeItem(`creatoriq_${key}`);
    },
  };
}

const CREATORS = [
  { id: 'techwithjay', handle: '@techwithjay', name: 'TechWithJay', niche: 'Tech', country: 'US', tier: 'Macro', platforms: ['YouTube', 'Instagram', 'TikTok'], followers: { yt: 850000, ig: 310000, tt: 180000 } },
  { id: 'financefiona', handle: '@financefiona', name: 'Finance Fiona', niche: 'Finance', country: 'UK', tier: 'Macro', platforms: ['YouTube'], followers: { yt: 1200000 } },
  { id: 'lifestylelucy', handle: '@lifestylelucy', name: 'Lifestyle Lucy', niche: 'Lifestyle', country: 'AU', tier: 'Mid-tier', platforms: ['Instagram', 'TikTok'], followers: { ig: 280000, tt: 410000 } },
  { id: 'gaminggreg', handle: '@gaminggreg', name: 'Gaming Greg', niche: 'Gaming', country: 'US', tier: 'Micro', platforms: ['TikTok', 'YouTube'], followers: { tt: 620000, yt: 95000 } },
  { id: 'fitnessfrank', handle: '@fitnessfrank', name: 'Fitness Frank', niche: 'Fitness', country: 'CA', tier: 'Mid-tier', platforms: ['Instagram'], followers: { ig: 190000 } },
];

const CAMPAIGNS = [
  { id: 'c1', creator: 'techwithjay', handle: '@techwithjay', name: 'TechWithJay', platform: 'YouTube', format: '60s integration', quoted: 12000, final: 9800, savingPct: 18.3, cpm: 24.50, status: 'Live', aboveBenchmark: true },
  { id: 'c2', creator: 'financefiona', handle: '@financefiona', name: 'Finance Fiona', platform: 'YouTube', format: 'Dedicated video', quoted: 18500, final: 15000, savingPct: 18.9, cpm: 30.00, status: 'Live', aboveBenchmark: true },
  { id: 'c3', creator: 'lifestylelucy', handle: '@lifestylelucy', name: 'Lifestyle Lucy', platform: 'Instagram', format: '30s mid-roll', quoted: 5500, final: 4900, savingPct: 10.9, cpm: 16.33, status: 'Negotiating', aboveBenchmark: false },
  { id: 'c4', creator: 'gaminggreg', handle: '@gaminggreg', name: 'Gaming Greg', platform: 'TikTok', format: 'Brand mention', quoted: 3200, final: 2800, savingPct: 12.5, cpm: 14.00, status: 'Signed', aboveBenchmark: false },
  { id: 'c5', creator: 'fitnessfrank', handle: '@fitnessfrank', name: 'Fitness Frank', platform: 'Instagram', format: 'Story mention', quoted: 2200, final: 2000, savingPct: 9.1, cpm: 13.33, status: 'Live', aboveBenchmark: false },
  { id: 'c6', creator: 'foodiefaye', handle: '@foodiefaye', name: 'Foodie Faye', platform: 'TikTok', format: 'Shorts/Reel', quoted: 4100, final: null, savingPct: null, cpm: null, status: 'Negotiating', aboveBenchmark: false },
];

export function seedData() {
  try {
    window.storage.get('creators');
  } catch {
    window.storage.set('creators', CREATORS);
    window.storage.set('campaigns', CAMPAIGNS);
  }
}

export function getCreators() {
  try { return window.storage.get('creators'); } catch { return CREATORS; }
}

export function getCampaigns() {
  try { return window.storage.get('campaigns'); } catch { return CAMPAIGNS; }
}
