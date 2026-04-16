import { useEffect, useMemo, useState } from 'react';
import ApiKeyGate from '../ApiKeyGate';
import { getApiKey, subscribeApiKey } from '../../utils/apiKey';

const CREATORS = {
  tj: { label: '@techwithjay — YouTube · Tech · Macro', name: '@techwithjay', views: 485000, eng: 3.9, bench: 10200, tier: 'Macro' },
  ff: { label: '@financefiona — YouTube · Finance · Macro', name: '@financefiona', views: 500000, eng: 3.9, bench: 14000, tier: 'Macro' },
  ll: { label: '@lifestylelucy — Instagram · Lifestyle · Mid-tier', name: '@lifestylelucy', views: 300000, eng: 4.2, bench: 4800, tier: 'Mid-tier' },
  gg: { label: '@gaminggreg — TikTok · Gaming · Micro', name: '@gaminggreg', views: 200000, eng: 5.8, bench: 2800, tier: 'Micro' },
  fk: { label: '@fitnessfrank — Instagram · Fitness · Micro', name: '@fitnessfrank', views: 150000, eng: 3.4, bench: 3500, tier: 'Micro' },
};

const GEO = { us: { label: 'United States', mult: 1 }, uk: { label: 'United Kingdom', mult: 0.85 }, au: { label: 'Australia', mult: 0.8 }, apac: { label: 'APAC', mult: 0.65 }, eu: { label: 'Europe', mult: 0.75 } };
const NICHE = { tech: 22, finance: 28, lifestyle: 16, fitness: 14, gaming: 18, food: 11 };
const FORMAT = { '1.0': '60s integration', '1.8': 'Dedicated video', '0.6': 'Story mention', '0.7': 'Shorts/Reel' };

export default function ValueChecker() {
  const [tab, setTab] = useState('creator');
  const [apiKey, setApiKey] = useState(() => getApiKey());

  useEffect(() => subscribeApiKey((v) => setApiKey(v)), []);

  if (!apiKey) {
    return (
      <div>
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-1">Tools</p>
          <h2 className="text-xl font-bold text-gray-900">Value checker</h2>
        </div>
        <ApiKeyGate page="Value checker" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-1">Tools</p>
        <h2 className="text-xl font-bold text-gray-900">Value checker</h2>
      </div>

      <div className="inline-flex items-center p-1 rounded-lg mb-5" style={{ backgroundColor: '#EDECE8' }}>
        {[{ id: 'creator', label: 'Creator check' }, { id: 'budget', label: 'Budget check' }].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-1.5 text-sm rounded-md font-medium transition-all ${tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'creator' ? <CreatorCheck /> : <BudgetCheck />}
    </div>
  );
}

function FormCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl border border-black/5">
      <div className="px-4 py-3 border-b border-black/5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">{title}</div>
      <div className="p-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div>
      <div className="text-[11px] font-semibold text-gray-500 mb-1">{label}{hint && <span className="text-gray-400 font-normal ml-1">{hint}</span>}</div>
      {children}
    </div>
  );
}

const selectCls = 'w-full px-2.5 py-1.5 text-sm rounded-md border border-black/10 bg-white focus:border-blue-400 focus:outline-none';
const inputCls = selectCls;

function CreatorCheck() {
  const [creatorKey, setCreatorKey] = useState('');
  const [price, setPrice] = useState('');
  const [targetCpm, setTargetCpm] = useState('');

  const result = useMemo(() => {
    const c = CREATORS[creatorKey];
    const p = parseFloat(price);
    if (!c || !p) return null;
    const cpmScore = p <= c.bench ? 40 : Math.max(0, 40 - ((p - c.bench) / c.bench) * 60);
    const viewScore = 35;
    const engScore = c.eng >= 3.5 ? 25 : Math.max(0, (c.eng / 3.5) * 25);
    const total = Math.round(cpmScore + viewScore + engScore);
    const verdict = total >= 70 ? { label: 'Fair deal', color: '#1A7F4E', ring: '#1A7F4E', bg: '#E8F8EF' }
      : total >= 45 ? { label: 'Push back', color: '#A05C00', ring: '#A05C00', bg: '#FEF3E2' }
      : { label: 'Poor value', color: '#B42318', ring: '#B42318', bg: '#FEE9E7' };
    const vc = parseFloat(targetCpm);
    const nego = vc > 0 ? { target: Math.round((c.views * vc) / 1000), gap: p - Math.round((c.views * vc) / 1000), cpm: vc } : null;
    return { c, p, cpmScore: Math.round(cpmScore), viewScore, engScore: Math.round(engScore), total, verdict, nego };
  }, [creatorKey, price, targetCpm]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
      <FormCard title="Creator check">
        <Field label="Creator">
          <select value={creatorKey} onChange={(e) => setCreatorKey(e.target.value)} className={selectCls}>
            <option value="">Select a creator…</option>
            {Object.entries(CREATORS).map(([id, c]) => <option key={id} value={id}>{c.label}</option>)}
          </select>
        </Field>
        <Field label="Quoted price ($)">
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 12000" className={inputCls} />
        </Field>
        <Field label="Client target CPM ($)" hint="(optional)">
          <input type="number" value={targetCpm} onChange={(e) => setTargetCpm(e.target.value)} placeholder="e.g. 20" className={inputCls} />
        </Field>
      </FormCard>

      <div>
        {!result ? (
          <div className="bg-white rounded-xl border border-black/5 p-10 text-center text-sm text-gray-400">
            <div className="text-2xl mb-2">🔍</div>
            Select a creator and enter a quoted price to see their value score.
          </div>
        ) : (
          <FormCard title={result.c.name}>
            <div className="flex items-center gap-4 py-2">
              <div className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-2xl font-semibold border-[3px]" style={{ color: result.verdict.ring, borderColor: result.verdict.ring, backgroundColor: result.verdict.bg }}>
                {result.total}
              </div>
              <div>
                <p className="text-lg font-semibold" style={{ color: result.verdict.color }}>{result.verdict.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">Score out of 100</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <ScorePoint label="CPM check (40pts)" value={result.cpmScore} />
              <ScorePoint label="Views vs tier (35pts)" value={result.viewScore} />
              <ScorePoint label="Engagement (25pts)" value={result.engScore} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <ScorePoint label="Quoted" value={'$' + result.p.toLocaleString()} />
              <ScorePoint label="Benchmark" value={'$' + result.c.bench.toLocaleString()} />
            </div>
            {result.nego && (
              <div className="rounded-lg p-3 border" style={{ backgroundColor: '#FEF3E2', borderColor: 'rgba(160,92,0,0.2)' }}>
                <p className="text-[11.5px] font-semibold mb-1" style={{ color: '#A05C00' }}>Client CPM gap</p>
                <p className="text-[12.5px] text-gray-800">
                  To hit ${result.nego.cpm} CPM, target is <strong className="font-semibold">${result.nego.target.toLocaleString()}</strong> — {result.nego.gap > 0 ? `needs $${result.nego.gap.toLocaleString()} reduction` : 'budget is sufficient'}.
                </p>
              </div>
            )}
          </FormCard>
        )}
      </div>
    </div>
  );
}

function ScorePoint({ label, value }) {
  return (
    <div className="rounded-md bg-gray-50 px-3 py-2">
      <p className="text-[10px] uppercase tracking-wide text-gray-400">{label}</p>
      <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
    </div>
  );
}

function BudgetCheck() {
  const [budget, setBudget] = useState('');
  const [geo, setGeo] = useState('us');
  const [niche, setNiche] = useState('tech');
  const [format, setFormat] = useState('1.0');
  const [targetCpm, setTargetCpm] = useState('20');

  const result = useMemo(() => {
    const b = parseFloat(budget);
    if (!b) return null;
    const geoMult = GEO[geo].mult;
    const nCpm = NICHE[niche];
    const fMult = parseFloat(format);
    const tcpm = parseFloat(targetCpm) || 20;
    const blended = +(nCpm * geoMult * fMult).toFixed(2);
    const estViews = Math.round((b / blended) * 1000);
    const viability = b >= 5000 ? (b >= 20000 ? 85 : 65) : 35;
    const viabilityColor = viability >= 70 ? '#1A7F4E' : viability >= 50 ? '#A05C00' : '#B42318';
    const viabilityLabel = viability >= 70 ? 'Viable' : viability >= 50 ? 'Feasible' : 'Budget too low';
    const tiers = [
      ['Nano', 500, 2000],
      ['Micro', 2000, 8000],
      ['Mid-tier', 8000, 25000],
      ['Macro', 25000, 60000],
    ];
    const tierRows = tiers.map(([t, lo, hi]) => {
      const n = Math.floor(b / ((lo + hi) / 2));
      if (n < 1) return null;
      const isRec = b > 20000 ? t === 'Mid-tier' : t === 'Micro';
      return { tier: t, range: `$${lo.toLocaleString()}–$${hi.toLocaleString()}`, count: n, isRec };
    }).filter(Boolean);
    return { b, blended, estViews, viability, viabilityColor, viabilityLabel, tcpm, tierRows };
  }, [budget, geo, niche, format, targetCpm]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
      <FormCard title="Campaign parameters">
        <Field label="Budget ($)"><input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. 30000" className={inputCls} /></Field>
        <Field label="Geography">
          <select value={geo} onChange={(e) => setGeo(e.target.value)} className={selectCls}>
            {Object.entries(GEO).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </Field>
        <Field label="Niche">
          <select value={niche} onChange={(e) => setNiche(e.target.value)} className={selectCls}>
            {Object.keys(NICHE).map((k) => <option key={k} value={k}>{k.charAt(0).toUpperCase() + k.slice(1)}</option>)}
          </select>
        </Field>
        <Field label="Format">
          <select value={format} onChange={(e) => setFormat(e.target.value)} className={selectCls}>
            {Object.entries(FORMAT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </Field>
        <Field label="Client target CPM ($)">
          <input type="number" value={targetCpm} onChange={(e) => setTargetCpm(e.target.value)} className={inputCls} />
        </Field>
      </FormCard>

      <div>
        {!result ? (
          <div className="bg-white rounded-xl border border-black/5 p-10 text-center text-sm text-gray-400">
            <div className="text-2xl mb-2">💰</div>
            Fill in campaign parameters to evaluate budget feasibility.
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Viability score</p>
                <p className="text-sm font-semibold mt-0.5" style={{ color: result.viabilityColor }}>{result.viability}/100</p>
                <p className="text-[11px] mt-0.5" style={{ color: result.viabilityColor }}>{result.viabilityLabel}</p>
              </div>
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Est. total views</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{(result.estViews / 1000).toFixed(0)}K</p>
              </div>
              <div className="rounded-lg bg-gray-50 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-wide text-gray-400">Blended CPM</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">${result.blended}</p>
              </div>
            </div>

            <FormCard title="Creator tier fit">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr>{['Tier', 'Price range', 'Affordable', ''].map((h) => (
                      <th key={h} className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-2 py-1.5">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody>
                    {result.tierRows.map((r) => (
                      <tr key={r.tier} className="border-t border-black/5">
                        <td className="px-2 py-2"><span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#EEF1FF', color: '#1A33CC' }}>{r.tier}</span></td>
                        <td className="px-2 py-2 text-gray-600 text-[12px]">{r.range}</td>
                        <td className="px-2 py-2 font-semibold">{r.count}</td>
                        <td className="px-2 py-2">{r.isRec && <span className="inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#E8F8EF', color: '#1A7F4E' }}>Best fit</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FormCard>

            <div className="mt-3 rounded-xl p-4 border" style={{ backgroundColor: '#EEF1FF', borderColor: 'rgba(45,78,255,0.2)' }}>
              <span className="inline-block text-[10px] font-semibold tracking-wider uppercase text-white px-2 py-0.5 rounded-full mb-2" style={{ backgroundColor: '#2D4EFF' }}>AI insight</span>
              <p className="text-[13px] text-gray-800 leading-relaxed">
                At ${result.b.toLocaleString()}, blended CPM is ${result.blended} — {result.blended <= result.tcpm ? 'within' : 'above'} the ${result.tcpm} target.{' '}
                {result.b >= 20000 ? 'Mid-tier creators offer the best balance.' : 'Micro creators give better CPM efficiency at this budget level.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
