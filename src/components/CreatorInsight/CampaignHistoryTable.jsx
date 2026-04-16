function SavingBadge({ pct }) {
  const bg = pct >= 15 ? '#DCFCE7' : pct >= 10 ? '#FEF3C7' : '#F3F4F6';
  const color = pct >= 15 ? '#16A34A' : pct >= 10 ? '#D97706' : '#6B7280';
  return (
    <span
      className="inline-flex px-2 py-0.5 rounded text-xs font-semibold"
      style={{ backgroundColor: bg, color, fontFamily: 'DM Mono, monospace' }}
    >
      {pct.toFixed(1)}%
    </span>
  );
}

export default function CampaignHistoryTable({ rows }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-black/4 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-50">
        <p className="text-sm font-semibold text-gray-800">Campaign history</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-50">
              {['Campaign', 'Live month', 'Format', 'Quoted', 'Final', 'Saving', 'CPM'].map(h => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.name}
                className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors"
                style={{ animation: `fadeSlide 0.3s ease-out ${i * 40}ms both` }}
              >
                <td className="px-4 py-3 text-sm font-medium text-gray-800 whitespace-nowrap">{row.name}</td>
                <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{row.month}</td>
                <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{row.format}</td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace' }}>
                  ${row.quoted.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace' }}>
                  ${row.final.toLocaleString()}
                </td>
                <td className="px-4 py-3 whitespace-nowrap"><SavingBadge pct={row.savingPct} /></td>
                <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace' }}>
                  ${row.cpm.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
