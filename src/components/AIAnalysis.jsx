import { Bot, CheckCircle2, Lightbulb, RefreshCw, Sparkles } from 'lucide-react';

export default function AIAnalysis({ analysis, onAnalyze, isAnalyzing }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-900 to-green-800 text-white shadow-card" aria-labelledby="ai-title">
      <div className="p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white/15 p-2.5"><Bot size={24} /></div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="ai-title" className="text-xl font-bold">AI 생태 분석</h2>
                <span className="rounded-full bg-emerald-300/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-100">Mock</span>
              </div>
              <p className="mt-1 text-sm text-emerald-100/80">현재 지표를 바탕으로 원인과 복원 전략을 살펴보세요.</p>
            </div>
          </div>
          <button onClick={onAnalyze} disabled={isAnalyzing} className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50 disabled:opacity-70">
            {isAnalyzing ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
            {isAnalyzing ? '분석 중...' : analysis ? '다시 분석하기' : 'AI 분석하기'}
          </button>
        </div>
      </div>

      {analysis ? (
        <div className="border-t border-white/10 bg-white p-5 text-slate-700 sm:p-7">
          <div className="grid gap-5 md:grid-cols-2">
            <AnalysisItem number="1" title="현재 생태계 상태 요약" text={analysis.summary} />
            <AnalysisItem number="2" title="가장 큰 문제 요인" text={analysis.mainProblem} />
            <AnalysisItem number="3" title="생태학적 원인" text={analysis.cause} />
            <div className="rounded-2xl bg-emerald-50 p-4 md:row-span-2">
              <h3 className="flex items-center gap-2 font-bold text-emerald-900"><span className="step-number">4</span>복원 전략 3가지</h3>
              <ol className="mt-3 space-y-3">
                {analysis.strategies.map((strategy) => (
                  <li key={strategy} className="flex gap-2 text-sm leading-6"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={16} />{strategy}</li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <h3 className="flex items-center gap-2 font-bold text-amber-900"><span className="step-number bg-amber-100 text-amber-700">5</span><Lightbulb size={17} />핵심 정리</h3>
              <p className="mt-2 text-sm leading-6">{analysis.conclusion}</p>
            </div>
          </div>
          <p className="mt-5 text-center text-xs text-slate-400">이 분석은 학습용 규칙을 사용한 예시이며 실제 AI 응답이 아닙니다.</p>
        </div>
      ) : (
        <div className="border-t border-white/10 bg-black/10 px-7 py-5 text-center text-sm text-emerald-100/80">
          버튼을 누르면 5가지 항목으로 구성된 분석 보고서가 나타납니다.
        </div>
      )}
    </section>
  );
}

function AnalysisItem({ number, title, text }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <h3 className="flex items-center gap-2 font-bold text-slate-900"><span className="step-number">{number}</span>{title}</h3>
      <p className="mt-2 text-sm leading-6">{text}</p>
    </div>
  );
}
