import { Bird, CircleHelp, CloudSun, Footprints, Sprout, Waves } from 'lucide-react';
import { getVariableStatus } from '../utils/environmentStatus';

function Tree({ x, y = 198, scale = 1, dry = false, young = false }) {
  const trunk = dry ? '#8b6b52' : '#79543a';
  const leaf = dry ? '#b58b52' : young ? '#65a30d' : '#15803d';
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-4" y="-45" width="8" height="47" rx="3" fill={trunk} />
      {dry ? (
        <g stroke={trunk} strokeWidth="4" strokeLinecap="round"><path d="M0-33l-14-15M0-26l15-17M-8-42l-5-12M10-40l6-10" /></g>
      ) : (
        <g fill={leaf}><circle cy="-57" r={young ? 15 : 24} /><circle cx="-17" cy="-48" r={young ? 10 : 19} /><circle cx="17" cy="-48" r={young ? 10 : 19} /></g>
      )}
    </g>
  );
}

export default function EcosystemScene({ variables }) {
  const fragmentation = variables.fragmentation / 100;
  const climate = variables.climateChange / 100;
  const invasive = variables.invasiveSpecies / 100;
  const pollution = variables.pollution / 100;
  const restoration = variables.restoration / 100;

  const statuses = Object.fromEntries(
    Object.entries(variables).map(([key, value]) => [key, getVariableStatus(key, value)]),
  );
  const gap = 22 + fragmentation * 72;
  const corridorVisible = restoration > 0.2 || fragmentation < 0.55;
  const dryTreeCount = Math.round(climate * 3);
  const invasiveCount = Math.round(invasive * 5);
  const saplingCount = Math.round(restoration * 5);
  const birdCount = Math.max(0, Math.round((1 - fragmentation * 0.5 - pollution * 0.35 + restoration * 0.35) * 4));
  const sky = `rgb(${Math.round(210 + climate * 28)}, ${Math.round(240 - climate * 40)}, ${Math.round(242 - climate * 65)})`;

  const summary = `현재 숲은 ${statuses.fragmentation.name.toLowerCase()} 상태이며, ${statuses.climateChange.name.toLowerCase()}의 영향을 받고 있습니다. ${statuses.restoration.name} 단계의 활동이 진행 중입니다.`;
  const accessibleText = `${summary} 외래종은 ${statuses.invasiveSpecies.name}, 오염은 ${statuses.pollution.name} 상태입니다.`;

  return (
    <section className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-card" aria-labelledby="scene-title">
      <div className="flex flex-col justify-between gap-3 px-5 pb-3 pt-5 sm:flex-row sm:items-start sm:px-7 sm:pt-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600">Living forest</p>
          <h2 id="scene-title" className="mt-1 text-xl font-bold text-slate-900">변화하는 숲의 모습</h2>
          <p className="mt-1 text-sm text-slate-500">환경 변수가 숲에 주는 영향을 그림에서 찾아보세요.</p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
          <CircleHelp size={13} /> 교육용 모형
        </span>
      </div>

      <div className="scene-canvas mx-3 overflow-hidden rounded-2xl sm:mx-5" role="img" aria-label={accessibleText}>
        <svg viewBox="0 0 760 280" className="block h-auto w-full" aria-hidden="true">
          <rect width="760" height="280" fill={sky} />
          <circle cx="650" cy="55" r={28 + climate * 10} fill="#fbbf24" opacity={0.65 + climate * 0.35} />
          <g fill="none" stroke="#334155" strokeWidth="2" opacity={0.45 + birdCount * 0.1}>
            {Array.from({ length: birdCount }, (_, index) => <path key={index} d={`M${100 + index * 52} ${50 + (index % 2) * 15}q8-8 16 0q8-8 16 0`} />)}
          </g>
          <path d="M0 178Q120 128 240 177T480 166T760 160V280H0Z" fill="#4d7c0f" opacity=".78" />
          <path d="M0 205Q150 175 320 210T760 192V280H0Z" fill="#365314" />
          <path d="M0 230H760V280H0Z" fill="#6b5b35" />

          {/* 파편화 값이 높을수록 숲 중앙의 빈 공간이 넓어집니다. */}
          <path d={`M${355 - gap} 230Q355 205 ${380 - gap / 2} 220`} stroke="#a38b5c" strokeWidth="18" fill="none" />
          <path d={`M${405 + gap} 230Q405 205 ${380 + gap / 2} 220`} stroke="#a38b5c" strokeWidth="18" fill="none" />
          {corridorVisible && <path d={`M${365 - gap / 2} 221Q380 ${205 - restoration * 8} ${395 + gap / 2} 221`} stroke="#84a98c" strokeWidth={7 + restoration * 8} fill="none" strokeDasharray={restoration > 0.55 ? '0' : '8 5'} />}

          {[65, 130, 200, 270, 490, 555, 625, 700].map((x, index) => (
            <Tree key={x} x={x + (index < 4 ? -gap / 4 : gap / 4)} y={230} scale={0.85 + (index % 3) * 0.12} dry={index < dryTreeCount} />
          ))}
          {Array.from({ length: saplingCount }, (_, index) => <Tree key={index} x={315 + index * 31} y={237} scale={0.38} young />)}

          {/* 외래종은 보라색 덩굴로 표시합니다. */}
          {Array.from({ length: invasiveCount }, (_, index) => (
            <g key={index} transform={`translate(${95 + index * 125} 230)`} stroke="#7e22ce" fill="#a855f7">
              <path d="M0 0q-18-25 2-53q14-20 1-41" fill="none" strokeWidth="4" />
              <ellipse cx="-7" cy="-35" rx="7" ry="4" /><ellipse cx="8" cy="-65" rx="7" ry="4" />
            </g>
          ))}

          <path d="M0 248Q115 233 220 249T440 247T760 244V280H0Z" fill="#38bdf8" opacity={0.72 - pollution * 0.35} />
          {pollution > 0.35 && <g fill="#64748b" opacity={pollution * 0.65}><ellipse cx="230" cy="105" rx="80" ry="20" /><ellipse cx="380" cy="125" rx="110" ry="24" /><ellipse cx="510" cy="92" rx="90" ry="18" /></g>}
          {pollution > 0.6 && <g fill="#475569"><rect x="548" y="248" width="18" height="9" rx="2" transform="rotate(15 548 248)" /><circle cx="588" cy="258" r="5" /></g>}

          {restoration > 0.4 && <g stroke="#d6a85f" strokeWidth="3"><path d="M295 224v22M315 224v22M335 224v22M285 230h60M285 240h60" /></g>}
        </svg>
      </div>

      <div className="px-5 py-5 sm:px-7">
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium leading-6 text-emerald-950">{summary}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500 sm:grid-cols-3 lg:grid-cols-6">
          <Legend Icon={Footprints} label="숲 연결성" color="text-amber-700" />
          <Legend Icon={CloudSun} label="기후 압력" color="text-orange-600" />
          <Legend Icon={Sprout} label="복원 묘목" color="text-lime-700" />
          <Legend Icon={Waves} label="물의 청정도" color="text-sky-600" />
          <Legend Icon={Bird} label="관찰되는 새" color="text-slate-600" />
          <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-purple-600" />외래종 덩굴</span>
        </div>
      </div>
    </section>
  );
}

function Legend({ Icon, label, color }) {
  return <span className="flex items-center gap-2"><Icon size={15} className={color} />{label}</span>;
}

