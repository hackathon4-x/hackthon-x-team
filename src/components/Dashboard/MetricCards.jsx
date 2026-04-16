const cards = [
  {
    label: 'Total spend',
    value: '$284,500',
    sub: '+12% vs last month',
    subColor: 'text-emerald-600',
    icon: '💰',
  },
  {
    label: 'Active campaigns',
    value: '38',
    sub: '12 in negotiation',
    subColor: 'text-gray-400',
    icon: '📊',
  },
  {
    label: 'Avg CPM',
    value: '$18.40',
    sub: '+2.1% vs benchmark',
    subColor: 'text-red-500',
    icon: '📈',
  },
  {
    label: 'Negotiation savings',
    value: '14.2%',
    sub: 'avg vs quoted price',
    subColor: 'text-emerald-600',
    icon: '🤝',
  },
];

export default function MetricCards() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className="metric-card bg-white rounded-xl p-5 shadow-sm border border-black/4"
          style={{
            opacity: 0,
            animation: `fadeSlide 0.4s ease-out ${i * 80}ms forwards`,
          }}
        >
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">{card.label}</p>
          <p
            className="text-2xl font-semibold text-gray-900 mb-1 tabular-nums"
            style={{ fontFamily: 'DM Mono, monospace' }}
          >
            {card.value}
          </p>
          <p className={`text-xs font-medium ${card.subColor}`}>{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
