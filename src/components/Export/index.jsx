import { useEffect, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import ApiKeyGate from '../ApiKeyGate';
import { getApiKey, subscribeApiKey } from '../../utils/apiKey';

function csvEscape(v) {
  const s = v == null ? '' : String(v);
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const DATA = [
  { creator: '@techwithjay', plat: 'YouTube', niche: 'Tech', country: 'US', campaign: "TechWithJay Apr '26", month: 'Apr 2026', q: '$12,000', f: '—', sv: '—', cpm: '—', views: '—', roi: '—', eng: '—' },
  { creator: '@financefiona', plat: 'YouTube', niche: 'Finance', country: 'UK', campaign: "FinanceFiona Q1 '26", month: 'Jan 2026', q: '$18,500', f: '$15,000', sv: '18.9%', cpm: '$30.00', views: '500K', roi: '2.8×', eng: '3.9%' },
  { creator: '@lifestylelucy', plat: 'Instagram', niche: 'Lifestyle', country: 'AU', campaign: "LifestyleLucy Mar '26", month: 'Mar 2026', q: '$5,500', f: '$4,900', sv: '10.9%', cpm: '$16.33', views: '300K', roi: '1.9×', eng: '4.2%' },
  { creator: '@gaminggreg', plat: 'TikTok', niche: 'Gaming', country: 'US', campaign: "GamingGreg Feb '26", month: 'Feb 2026', q: '$3,200', f: '$2,800', sv: '12.5%', cpm: '$14.00', views: '200K', roi: '2.1×', eng: '5.8%' },
  { creator: '@fitnessfrank', plat: 'Instagram', niche: 'Fitness', country: 'CA', campaign: "FitnessFrank Jan '26", month: 'Jan 2026', q: '$2,200', f: '$2,000', sv: '9.1%', cpm: '$13.33', views: '150K', roi: '1.7×', eng: '3.4%' },
];

const COLUMN_GROUPS = [
  { label: 'Creator info', cols: [['creator', 'Creator name'], ['plat', 'Platform'], ['niche', 'Niche'], ['country', 'Country']] },
  { label: 'Campaign', cols: [['campaign', 'Campaign name'], ['month', 'Live month']] },
  { label: 'Pricing', cols: [['q', 'Quoted price'], ['f', 'Final price'], ['sv', 'Saving %'], ['cpm', 'CPM']] },
  { label: 'Performance', cols: [['views', 'Avg views'], ['roi', 'ROI'], ['eng', 'Engagement rate']] },
];

const DEFAULT_ON = new Set(['creator', 'plat', 'niche', 'campaign', 'month', 'q', 'f', 'sv', 'cpm', 'views', 'roi']);

const CREATORS = [
  ['all', 'All creators'],
  ['techwithjay', '@techwithjay'],
  ['financefiona', '@financefiona'],
  ['lifestylelucy', '@lifestylelucy'],
  ['gaminggreg', '@gaminggreg'],
  ['fitnessfrank', '@fitnessfrank'],
];

export default function Export() {
  const [creator, setCreator] = useState('all');
  const [format, setFormat] = useState('csv');
  const [selected, setSelected] = useState(() => new Set(DEFAULT_ON));
  const [apiKey, setApiKey] = useState(() => getApiKey());

  useEffect(() => subscribeApiKey((v) => setApiKey(v)), []);

  const rows = useMemo(() => creator === 'all' ? DATA : DATA.filter((r) => r.creator.replace('@', '') === creator), [creator]);
  const cols = COLUMN_GROUPS.flatMap((g) => g.cols).filter(([k]) => selected.has(k));

  function toggle(k) {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(k)) next.delete(k); else next.add(k);
      return next;
    });
  }

  function download() {
    if (cols.length === 0 || rows.length === 0) {
      alert('Select at least one column and one row to export.');
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const filename = `x-team_export_${today}.${format}`;
    const headerLabels = cols.map(([, label]) => label);
    const dataRows = rows.map((r) => cols.map(([k]) => r[k] ?? ''));

    if (format === 'csv') {
      const lines = [headerLabels, ...dataRows].map((row) => row.map(csvEscape).join(','));
      const csv = '\ufeff' + lines.join('\r\n');
      downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), filename);
      return;
    }

    const ws = XLSX.utils.aoa_to_sheet([headerLabels, ...dataRows]);
    ws['!cols'] = headerLabels.map((label, i) => {
      const maxLen = Math.max(label.length, ...dataRows.map((r) => String(r[i] ?? '').length));
      return { wch: Math.min(Math.max(maxLen + 2, 10), 40) };
    });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Export');
    XLSX.writeFile(wb, filename);
  }

  if (!apiKey) {
    return (
      <div>
        <div className="mb-4">
          <p className="text-xs text-gray-400 mb-1">Tools</p>
          <h2 className="text-xl font-bold text-gray-900">Export</h2>
        </div>
        <ApiKeyGate page="Export" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 mb-1">Tools</p>
        <h2 className="text-xl font-bold text-gray-900">Export</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 items-start">
        <div className="bg-white rounded-xl border border-black/5">
          <div className="px-4 py-3 border-b border-black/5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Export settings</div>
          <div className="p-4 flex flex-col gap-4">
            <div>
              <p className="text-[11px] font-semibold text-gray-500 mb-1">Creator</p>
              <select value={creator} onChange={(e) => setCreator(e.target.value)} className="w-full px-2.5 py-1.5 text-sm rounded-md border border-black/10 bg-white focus:border-blue-400 focus:outline-none">
                {CREATORS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
            </div>

            <div>
              <p className="text-[11px] font-semibold text-gray-500 mb-2">Format</p>
              <div className="flex gap-1.5">
                {[['csv', 'CSV'], ['xlsx', 'Excel (.xlsx)']].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => setFormat(id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${format === id ? 'text-blue-700' : 'text-gray-600 border-black/10 hover:bg-gray-50'}`}
                    style={format === id ? { backgroundColor: '#EEF1FF', borderColor: 'rgba(45,78,255,0.3)' } : {}}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold text-gray-500 mb-2">Columns</p>
              {COLUMN_GROUPS.map((g) => (
                <div key={g.label} className="py-2 border-b border-black/5 last:border-b-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5">{g.label}</p>
                  {g.cols.map(([k, lbl]) => (
                    <label key={k} className="flex items-center gap-2 py-0.5 text-[12px] text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selected.has(k)}
                        onChange={() => toggle(k)}
                        className="w-3.5 h-3.5 cursor-pointer"
                        style={{ accentColor: '#2D4EFF' }}
                      />
                      {lbl}
                    </label>
                  ))}
                </div>
              ))}
            </div>

            <button
              onClick={download}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-white mt-1"
              style={{ backgroundColor: '#2D4EFF' }}
            >
              <Download size={14} /> Download export
            </button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-gray-800">Preview</p>
            <p className="text-[11.5px] text-gray-400">{rows.length} rows · {cols.length} columns</p>
          </div>
          <div className="bg-white rounded-xl border border-black/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {cols.map(([k, label]) => (
                      <th key={k} className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 px-3 py-2 border-b border-black/5">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => (
                    <tr key={idx} className="border-b border-black/5 last:border-b-0">
                      {cols.map(([k]) => (
                        <td key={k} className="px-3 py-2 text-[12px] text-gray-700">{r[k] ?? '—'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
