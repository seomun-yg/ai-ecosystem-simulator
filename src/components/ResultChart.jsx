import { BarChart3 } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const chartItems = [
  ['biodiversity', '종다양성', '#10b981'],
  ['foodWebStability', '먹이그물', '#0ea5e9'],
  ['extinctionRisk', '멸종 위험', '#f43f5e'],
  ['carbonStorage', '탄소 저장', '#14b8a6'],
  ['ecosystemHealth', '건강 점수', '#84cc16'],
];

export default function ResultChart({ results }) {
  const data = chartItems.map(([key, name, color]) => ({ name, value: results[key], color }));

  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-card sm:p-7" aria-labelledby="chart-title">
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700"><BarChart3 size={21} /></div>
        <div>
          <h2 id="chart-title" className="text-xl font-bold text-slate-900">지표 비교</h2>
          <p className="text-sm text-slate-500">현재 생태 지표를 한눈에 비교해보세요.</p>
        </div>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 4, left: -24, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: '#f0fdf4' }} contentStyle={{ borderRadius: 12, borderColor: '#d1fae5' }} formatter={(value) => [`${value}점`, '점수']} />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
              {data.map((item) => <Cell key={item.name} fill={item.color} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
