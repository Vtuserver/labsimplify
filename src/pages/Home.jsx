import { useEffect } from 'react'
import { BookOpen, AlertCircle, Sparkles, FileText, ChevronRight } from 'lucide-react'
import ResultCard from '../components/ResultCard.jsx'

export default function Home({ route, go, trySample }) {
  useEffect(() => { if (route === 'how') document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' }) }, [route])
  return (<div className="space-y-14">
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Understand Your Lab Results, Simply.</h1>
        <p className="mt-4 text-lg text-muted">Turn complicated laboratory reports into clear, understandable health information.</p>
        <div className="mt-6 flex flex-wrap gap-3"><button className="btn" onClick={() => go('new')}>Analyse My Results</button><a className="btn2" href="#how">Learn How It Works</a></div>
        <button className="mt-4 cursor-pointer font-semibold text-brand underline" onClick={trySample}>Try Sample Results (fictional)</button>
      </div>
      <div className="flex items-center gap-2" role="img" aria-label="A lab report becoming a simple result card">
        <div className="card w-2/5 font-mono text-xs leading-6 text-muted"><FileText className="mb-2" />HGB 9.0 L<br />WBC 6.0<br />PLT 250<br />MCV 78<br />RDW 15.1</div>
        <ChevronRight className="shrink-0 text-brand2" />
        <div className="flex-1"><ResultCard test={{ name: 'Haemoglobin', value: '9', unit: 'g/dL', min: '12', max: '16' }} /></div>
      </div>
    </section>
    <section className="grid gap-4 md:grid-cols-3">
      {[[BookOpen, 'Understand Your Results', 'Get simple explanations of laboratory parameters.'], [AlertCircle, 'Identify Abnormal Values', 'See which results fall outside the supplied reference ranges.'], [Sparkles, 'AI-Powered Explanations', 'Understand complicated medical terminology in everyday language.']].map(([I, t, d]) =>
        <div key={t} className="card"><I className="mb-3 text-brand" /><h2 className="font-semibold">{t}</h2><p className="text-muted">{d}</p></div>)}
    </section>
    <section id="how"><h2 className="mb-4 text-2xl font-extrabold">How It Works</h2>
      <ol className="grid gap-4 md:grid-cols-3">{['Enter or upload your laboratory results.', 'Review your results and reference ranges.', 'Get simplified explanations.'].map((s, i) =>
        <li key={s} className="card"><span className="mb-2 grid h-9 w-9 place-items-center rounded-full bg-tint font-extrabold text-brand">{i + 1}</span>{s}</li>)}</ol>
    </section>
  </div>)
}
