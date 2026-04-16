import { useState, useEffect } from 'react';
import { callClaude } from '../../utils/api';
import { Loader2, ExternalLink } from 'lucide-react';

const FALLBACK = `@techwithjay (Tech · YouTube) is quoted at $12,000 for a 60s integration — 18% above the $10,200 niche benchmark. Based on historical patterns, target $10,500–$11,000 to stay within range.`;

const SYSTEM = `You are an AI pricing analyst inside CreatorIQ, an influencer marketing platform. Write a 2-sentence pricing alert for the team dashboard. Be specific about creator names, percentages, and negotiation targets. No markdown, no bullet points, plain prose only.`;

const USER = `Campaign alert: @techwithjay is quoting $12,000 for a YouTube 60s integration in the Tech niche. The benchmark for this format and niche is $10,200, making this 18% above average. The team has historically negotiated this creator down by 12–15%. Write the alert with a recommended negotiation target range.`;

const CHIPS = ['Negotiation tips ↗', 'Creator history ↗', 'Compare ROI ↗'];

export default function AIInsightPanel() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    callClaude({ system: SYSTEM, user: USER })
      .then(t => { setText(t); setLoading(false); })
      .catch(() => { setText(FALLBACK); setLoading(false); });
  }, []);

  return (
    <div
      className="bg-white rounded-xl p-5 shadow-sm border border-black/4 mb-6"
      style={{ animation: 'fadeIn 0.5s ease-out 320ms both' }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: '#2D4EFF' }}
        >
          AI insight
        </span>
        <span className="text-sm font-semibold text-gray-800">Pricing alert</span>
      </div>

      <div className="min-h-[3.5rem]">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-gray-400 italic">
            <Loader2 size={14} className="animate-spin" />
            Analysing campaign pricing data...
          </div>
        ) : (
          <p
            className="text-sm text-gray-700 leading-relaxed"
            style={{ animation: 'fadeIn 0.3s ease-out both' }}
          >
            {text}
          </p>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {CHIPS.map(chip => (
          <button
            key={chip}
            onClick={() => console.log('Chip clicked:', chip)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-black/10 text-gray-600 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50/50 transition-all"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
