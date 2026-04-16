import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer
} from 'recharts';

const TooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 8,
  padding: '8px 12px',
  fontSize: 12,
  fontFamily: 'DM Sans, sans-serif',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

export default function SavingsChart({ months, savings }) {
  const data = months.map((m, i) => ({ month: m, saving: savings[i] }));

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
      <p className="text-sm font-semibold text-gray-800 mb-4">Saving % per campaign</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#F0EDE8" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => `${v}%`}
            tick={{ fontSize: 11, fontFamily: 'DM Mono', fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            width={42}
            domain={[0, 'dataMax + 4']}
          />
          <Tooltip
            contentStyle={TooltipStyle}
            formatter={v => [`${v}%`, 'Saving']}
            cursor={{ fill: 'rgba(0,0,0,0.03)' }}
          />
          <ReferenceLine
            y={15}
            stroke="#B42318"
            strokeDasharray="5 4"
            strokeWidth={1.5}
            label={{ value: 'Benchmark 15%', position: 'right', fill: '#B42318', fontSize: 10, fontFamily: 'DM Sans' }}
          />
          <Bar dataKey="saving" fill="#2D4EFF" radius={[3, 3, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
