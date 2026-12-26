import { useState } from 'react'
import { Sparkles, Copy, Printer, Trash2 } from 'lucide-react'
import ResultCard from '../components/ResultCard.jsx'
import { Disclaimer } from '../components/Layout.jsx'
import { classify, explain, questions } from '../utils/resultClassifier.js'
import { getExplanation } from '../services/aiService.js'

export default function Results({ current, go, clear }) {
  const [ai, setAi] = useState(null)
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState('')
  if (!current) return <div className="card"><p>No results to show yet.</p><button className="btn mt-3" onClick={() => go('new')}>New Analysis</button></div>
  const { tests, context, isSample } = current
  const qs = questions(tests)
  const count = s => tests.filter(t => classify(t) === s).length
  const run = async () => { setBusy(true); setAi(await getExplanation(tests, context)); setBusy(false) }
  const copy = () => navigator.clipboard.writeText(qs.join('\n')).then(() => setCopied('Questions copied'), () => setCopied('Could not copy. Select the text instead.'))
  return (<div className="space-y-8">
    <h1 className="text-3xl font-extrabold">Your LabSimplify results</h1>
    {isSample && <p className="rounded-xl bg-warn/20 p-3 font-semibold">Sample results: fictional and for illustration only.</p>}
    <div className="grid gap-4 md:grid-cols-3">{tests.map(t => <ResultCard key={t.id} test={t} />)}</div>
    <section><h2 className="mb-3 text-2xl font-extrabold">What Do These Results Mean?</h2>
      <div className="space-y-3">{tests.map(t => <div className="card" key={t.id}><h3 className="font-semibold">{t.name}</h3><p>{explain(t)}</p></div>)}</div>
      <button className="btn no-print mt-4" disabled={busy} onClick={run}><Sparkles />{busy ? 'Explaining…' : 'Explain My Results with AI'}</button>
      <p className="no-print mt-2 text-sm text-muted">This sends the entered results, notes and optional details to an AI provider.</p>
      <div aria-live="polite">{ai && <div className="card mt-3">{ai.demo
        ? <><b>Demo explanation mode (not AI)</b><p>{ai.demo} The explanations above are pre-written general text.</p></>
        : <><b>AI-generated explanation. It can contain mistakes.</b><p className="whitespace-pre-wrap">{ai.text}</p></>}</div>}</div>
      <p className="mt-3 rounded-xl bg-crit/10 p-3">Do not wait for this app if you feel very unwell. Get urgent medical care for chest pain, trouble breathing, fainting, confusion or heavy bleeding. If your lab marked a result as critical, contact a healthcare professional now.</p>
    </section>
    <section className="card"><h2 className="text-xl font-extrabold">Questions You May Want to Ask Your Doctor</h2>
      <ul className="my-3 list-disc pl-5">{qs.map((q, i) => <li key={i}>{q}</li>)}</ul>
      <button className="btn2 no-print" onClick={copy}><Copy size={18} />Copy questions</button><span role="status" className="ml-3 text-sm">{copied}</span></section>
    <section className="card"><h2 className="text-xl font-extrabold">Analysis Summary</h2>
      <dl className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Total analysed', tests.length], ['Within range', count('within')], ['Below range', count('below')], ['Above range', count('above')]].map(([l, n]) => <div key={l} className="rounded-xl bg-tint p-3"><dt className="text-sm">{l}</dt><dd className="text-3xl font-extrabold text-brand">{n}</dd></div>)}</dl>
      {count('norange') + count('mismatch') > 0 && <p className="mt-2">Not compared: {count('norange') + count('mismatch')}</p>}
      <div className="no-print mt-4 flex flex-wrap gap-3"><button className="btn" onClick={() => print()}><Printer size={18} />Print or save as PDF</button><button className="btn2" onClick={() => { clear(); go('dashboard') }}><Trash2 size={18} />Clear analysis data</button></div></section>
    <Disclaimer />
  </div>)
}
