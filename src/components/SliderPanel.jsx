import { CloudSun, FlaskConical, Leaf, Network, Sprout } from 'lucide-react';
import { getVariableStatus } from '../utils/environmentStatus';

const sliders = [
  { key: 'fragmentation', label: '서식지 파편화', Icon: Network },
  { key: 'climateChange', label: '기후 변화', Icon: CloudSun },
  { key: 'invasiveSpecies', label: '외래종 유입', Icon: Leaf },
  { key: 'pollution', label: '오염 수준', Icon: FlaskConical },
  { key: 'restoration', label: '복원 노력', Icon: Sprout },
];

export default function SliderPanel({ variables, onChange }) {
  return (
    <section className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-card sm:p-7" aria-labelledby="environment-title">
      <div className="mb-7 flex items-start gap-3">
        <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700"><Leaf size={22} /></div>
        <div>
          <h2 id="environment-title" className="text-xl font-bold text-slate-900">환경 변수 설정</h2>
          <p className="mt-1 text-sm text-slate-500">수치를 움직이면 숲의 상태 설명도 함께 바뀝니다.</p>
        </div>
      </div>

      <div className="space-y-7">
        {sliders.map(({ key, label, Icon }) => {
          const status = getVariableStatus(key, variables[key]);
          return (
            <div key={key}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon size={17} style={{ color: status.color.dot }} aria-hidden="true" />
                  <label htmlFor={key} className="font-semibold text-slate-700">{label}</label>
                </div>
                <output htmlFor={key} className="min-w-12 rounded-lg bg-slate-100 px-2.5 py-1 text-center text-sm font-bold text-slate-700">
                  {variables[key]}
                </output>
              </div>
              <input
                id={key}
                type="range"
                min="0"
                max="100"
                value={variables[key]}
                onChange={(event) => onChange(key, Number(event.target.value))}
                className="range-slider"
                style={{ '--range-color': status.color.dot, '--range-progress': `${variables[key]}%` }}
                aria-valuetext={`${status.name}, ${status.description}`}
              />
              <div className="slider-scale" aria-hidden="true">
                {[0, 20, 40, 60, 80, 100].map((value) => <span key={value}>{value}</span>)}
              </div>
              <div className={`mt-2.5 rounded-xl border p-3 transition-colors ${status.color.panel}`} aria-live="polite">
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${status.color.badge}`}>
                    {status.levelIndex + 1}단계 · {status.name}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-600">{status.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

