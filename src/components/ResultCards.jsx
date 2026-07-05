import { Activity, AlertTriangle, HeartPulse, Network, Trees } from 'lucide-react';

const cardInfo = [
  { key: 'biodiversity', label: '종다양성', Icon: Trees, color: 'emerald' },
  { key: 'foodWebStability', label: '먹이그물 안정성', Icon: Network, color: 'sky' },
  { key: 'extinctionRisk', label: '멸종 위험도', Icon: AlertTriangle, color: 'rose', reversed: true },
  { key: 'carbonStorage', label: '탄소 저장량', Icon: Activity, color: 'teal' },
  { key: 'ecosystemHealth', label: '생태계 건강 점수', Icon: HeartPulse, color: 'lime' },
];

const colors = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  sky: 'bg-sky-50 text-sky-700 border-sky-100',
  rose: 'bg-rose-50 text-rose-700 border-rose-100',
  teal: 'bg-teal-50 text-teal-700 border-teal-100',
  lime: 'bg-lime-50 text-lime-700 border-lime-100',
};

function interpret(value, reversed) {
  if (reversed) return value >= 70 ? '위험' : value >= 40 ? '주의' : '낮음';
  return value >= 70 ? '양호' : value >= 40 ? '주의' : '위험';
}

export default function ResultCards({ results }) {
  return (
    <section aria-labelledby="result-title">
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Live results</p>
        <h2 id="result-title" className="mt-1 text-2xl font-bold text-slate-900">생태 지표</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {cardInfo.map(({ key, label, Icon, color, reversed }) => {
          const value = results[key];
          return (
            <article key={key} className={`rounded-2xl border p-4 ${colors[color]}`}>
              <div className="flex items-center justify-between">
                <Icon size={20} aria-hidden="true" />
                <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-bold">{interpret(value, reversed)}</span>
              </div>
              <p className="mt-5 text-sm font-semibold opacity-80">{label}</p>
              <div className="mt-1 flex items-end gap-1">
                <strong className="text-3xl font-extrabold text-slate-900">{value}</strong>
                <span className="mb-1 text-sm font-medium opacity-60">/ 100</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
