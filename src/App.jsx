import { useMemo, useState } from 'react';
import { Leaf, RotateCcw } from 'lucide-react';
import AIAnalysis from './components/AIAnalysis';
import EcosystemScene from './components/EcosystemScene';
import ResultCards from './components/ResultCards';
import ResultChart from './components/ResultChart';
import SliderPanel from './components/SliderPanel';
import { calculateEcosystem } from './utils/calculateEcosystem';
import { generateMockAIAnalysis } from './utils/mockAIAnalysis';

const initialVariables = {
  fragmentation: 50,
  climateChange: 50,
  invasiveSpecies: 50,
  pollution: 50,
  restoration: 50,
};

export default function App() {
  const [variables, setVariables] = useState(initialVariables);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // 슬라이더 값이 바뀔 때만 지표를 다시 계산합니다.
  const results = useMemo(() => calculateEcosystem(variables), [variables]);

  const changeVariable = (key, value) => {
    setVariables((current) => ({ ...current, [key]: value }));
    setAnalysis(null); // 이전 수치로 만든 분석은 숨깁니다.
  };

  const reset = () => {
    setVariables(initialVariables);
    setAnalysis(null);
  };

  const analyze = () => {
    setIsAnalyzing(true);
    // 짧은 지연으로 AI가 분석하는 느낌을 주며, 실제 네트워크 요청은 하지 않습니다.
    window.setTimeout(() => {
      setAnalysis(generateMockAIAnalysis(variables, results));
      setIsAnalyzing(false);
    }, 550);
  };

  return (
    <div className="min-h-screen bg-[#f7faf7] text-slate-800">
      <header className="relative overflow-hidden bg-emerald-950 text-white">
        <div className="forest-glow absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-100">
                <Leaf size={14} /> Forest Learning Lab
              </div>
              <h1 className="text-3xl font-black tracking-tight sm:text-5xl">AI 생태계 시뮬레이터</h1>
              <p className="mt-4 max-w-2xl text-base text-emerald-100/80 sm:text-lg">환경 변화가 산림 생태계에 미치는 영향을 탐구해보세요.</p>
            </div>
            <button onClick={reset} className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-bold transition hover:bg-white/20">
              <RotateCcw size={16} /> 초기화
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8 sm:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[380px_1fr]">
          <SliderPanel variables={variables} onChange={changeVariable} />
          <div className="space-y-8">
            <EcosystemScene variables={variables} />
            <ResultCards results={results} />
            <ResultChart results={results} />
          </div>
        </div>
        <AIAnalysis analysis={analysis} onAnalyze={analyze} isAnalyzing={isAnalyzing} />
      </main>

      <footer className="border-t border-emerald-100 bg-white py-6 text-center text-sm text-slate-400">
        수치를 바꿔보며 생태계 구성 요소가 서로 연결되는 방식을 발견해보세요.
      </footer>
    </div>
  );
}
