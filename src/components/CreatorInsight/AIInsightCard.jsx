import { useState, useEffect } from 'react';
import { callClaude } from '../../utils/api';
import { Loader2 } from 'lucide-react';

const PLATFORM_CONFIG = {
  YouTube: {
    system: `You are an AI analyst inside CreatorIQ. Analyse a creator's pricing pattern and provide a 3-sentence insight. Cover: pricing trend, negotiation behaviour, and a recommended strategy. No markdown, no bullet points, plain prose.`,
    user: `Creator: @techwithjay. Platform: YouTube. Niche: Tech. Tier: Macro (850K subs). Across 7 campaigns, quoted prices range $11,500–$13,000 (avg $11,857), final prices range $9,500–$10,500 (avg $9,971). Average saving: 15.4%. Latest quoted: $12,200, latest final: $10,100. Write a pricing pattern insight and negotiation recommendation.`,
    fallback: `@techwithjay consistently quotes 15–19% above their achievable price across all YouTube campaigns. The pattern shows minimal variation — this creator expects negotiation and prices accordingly. Recommend opening counter-offers at $9,500–$10,000 to settle in the $10,000–$10,500 range.`,
    chips: ['Full negotiation script ↗', 'Compare with similar creators ↗'],
  },
  Instagram: {
    system: null,
    user: null,
    fallback: `Instagram campaigns show lower CPM ($13.20 avg) than YouTube but strong engagement rates of 4.8%. The creator quotes conservatively on IG — less negotiation room than YouTube. Consider bundling IG + YouTube in future deals for a package discount.`,
    chips: ['Bundle deal calculator ↗', 'IG benchmark comparison ↗'],
  },
  TikTok: {
    system: null,
    user: null,
    fallback: `TikTok shows the widest CPM spread ($12.80 avg) but lowest consistent views. TikTok content from this creator underperforms relative to their IG and YouTube. Recommend limiting TikTok spend or testing at lower budget before committing.`,
    chips: ['TikTok performance report ↗', 'Reallocate budget ↗'],
  },
  All: {
    system: `You are an AI strategist inside CreatorIQ. Write a 2-sentence cross-platform budget allocation recommendation for an influencer. No markdown, plain prose.`,
    user: `Creator: @techwithjay. YouTube: CPM $24.50, ROI 2.8x, avg 400K views. Instagram: CPM $13.20, ROI 1.9x, avg 120K views. TikTok: CPM $12.80, ROI 1.4x, avg 85K views. The team has $30,000 to allocate across platforms. Recommend how to split it.`,
    fallback: `YouTube delivers the strongest ROI at 2.8x and should anchor any budget at 60% or more. A secondary Instagram allocation adds engagement depth; TikTok is only worth testing if reach volume is a primary KPI.`,
    chips: ['Budget planner ↗', 'ROI deep dive ↗'],
  },
};

export default function AIInsightCard({ platform, textCache, onCacheResult }) {
  const [text, setText] = useState(textCache || '');
  const [loading, setLoading] = useState(!textCache);
  const config = PLATFORM_CONFIG[platform] || PLATFORM_CONFIG.YouTube;

  useEffect(() => {
    if (textCache) { setText(textCache); setLoading(false); return; }
    if (!config.system) {
      setText(config.fallback); setLoading(false);
      onCacheResult(config.fallback);
      return;
    }
    setLoading(true);
    callClaude({ system: config.system, user: config.user })
      .then(t => { setText(t); setLoading(false); onCacheResult(t); })
      .catch(() => { setText(config.fallback); setLoading(false); onCacheResult(config.fallback); });
  }, [platform]);

  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm border border-black/4"
      style={{ animation: 'fadeIn 0.4s ease-out both' }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: '#2D4EFF' }}
        >
          AI insight
        </span>
        <span className="text-sm font-semibold text-gray-800">{platform}</span>
      </div>

      <div className="min-h-[3.5rem]">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-gray-400 italic">
            <Loader2 size={14} className="animate-spin" />
            Analysing pricing patterns...
          </div>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {config.chips.map(chip => (
          <button
            key={chip}
            onClick={() => console.log('Chip:', chip)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-black/10 text-gray-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/50 transition-all"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
