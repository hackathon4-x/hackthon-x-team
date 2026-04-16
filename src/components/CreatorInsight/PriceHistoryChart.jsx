import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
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

export default function PriceHistoryChart({ months, quoted, final }) {
  const data = months.map((m, i) => ({ month: m, quoted: quoted[i], final: final[i] }));

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-black/4">
      <p className="text-sm font-semibold text-gray-800 mb-4">Price history</p>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="#F0EDE8" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fontFamily: 'DM Sans', fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 11, fontFamily: 'DM Mono', fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            width={42}
          />
          <Tooltip
            contentStyle={TooltipStyle}
            formatter={(v, name) => [`$${v.toLocaleString()}`, name === 'quoted' ? 'Quoted' : 'Final']}
          />
          <Legend
            iconType="line"
            wrapperStyle={{ fontSize: 12, fontFamily: 'DM Sans', paddingTop: 4 }}
            formatter={v => <span className="text-gray-600 capitalize">{v}</span>}
          />
          <Line
            type="monotone"
            dataKey="quoted"
            stroke="#A09F9B"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={{ r: 3, fill: '#A09F9B' }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="final"
            stroke="#2D4EFF"
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: '#2D4EFF' }}
            activeDot={{ r: 5.5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
