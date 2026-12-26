import { useEffect, useState } from 'react'
import { Plus, Trash2, Upload } from 'lucide-react'
import { blank } from '../App.jsx'
import { validate } from '../utils/resultClassifier.js'
import TestInput from '../components/TestInput.jsx'
import { CATEGORIES } from './Dashboard.jsx'

export default function NewAnalysis({ route, analyse, trySample }) {
  const preset = CATEGORIES[decodeURIComponent(route.slice(4))]
  const [tests, setTests] = useState(() => preset ? preset.map(name => blank({ name })) : [blank()])
  const [context, setContext] = useState({ age: '', sex: '', pregnancy: '' })
  const [errors, setErrors] = useState({})
  const [file, setFile] = useState(null)
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url) }, [file])
  const submit = e => {
    e.preventDefault()
    // Preset rows left without a result are skipped
    const filled = tests.filter(t => t.value.trim())
    const list = filled.length ? filled : tests
    const errs = Object.fromEntries(list.map(t => [t.id, validate(t)]).filter(x => x[1]))
    setErrors(errs)
    if (!Object.keys(errs).length) analyse(list, context)
  }
  const select = (k, label, opts) => <label className="text-sm font-medium">{label}<select className="input" value={context[k]} onChange={e => setContext({ ...context, [k]: e.target.value })}><option value="">Prefer not to say</option>{opts.map(o => <option key={o}>{o}</option>)}</select></label>
  return (<form onSubmit={submit} noValidate className="space-y-5">
    <h1 className="text-3xl font-extrabold">Enter your results</h1>
    <div className="flex flex-wrap gap-2">{Object.entries(CATEGORIES).map(([c, names]) => <button type="button" key={c} className="btn2 !px-3 !py-1.5 text-sm" onClick={() => setTests(t => [...t.filter(x => x.name || x.value), ...names.map(name => blank({ name }))])}><Plus size={14} />{c}</button>)}</div>
    <div className="card"><label className="flex cursor-pointer items-center gap-2 font-semibold text-brand"><Upload />Preview a report (PDF or image)<input type="file" accept="application/pdf,image/*" className="sr-only" onChange={e => { const f = e.target.files[0]; if (f) setFile({ url: URL.createObjectURL(f), pdf: f.type === 'application/pdf', name: f.name }) }} /></label>
      <p className="text-sm text-muted">Preview only. Results are not read automatically, so type them in below. The file stays on your device.</p>
      {file && <div className="mt-3">{file.pdf ? <><iframe src={file.url} title="Report preview" className="h-96 w-full" /><a className="underline" href={file.url} target="_blank">Open {file.name}</a></> : <img src={file.url} alt="Your report" className="max-h-96" />}</div>}</div>
    {tests.map((t, i) => <TestInput key={t.id} test={t} index={i} error={errors[t.id]} onChange={(k, v) => setTests(a => a.map(x => x.id === t.id ? { ...x, [k]: v } : x))} onRemove={tests.length > 1 ? () => setTests(a => a.filter(x => x.id !== t.id)) : null} />)}
    <button type="button" className="btn2" onClick={() => setTests(a => [...a, blank()])}><Plus />Add Another Test</button>
    <fieldset className="card grid gap-3 sm:grid-cols-3"><legend className="sr-only">About you (optional)</legend>
      <label className="text-sm font-medium">Age (optional)<input className="input" type="number" min="0" max="120" value={context.age} onChange={e => setContext({ ...context, age: e.target.value })} /></label>
      {select('sex', 'Sex (optional)', ['Female', 'Male'])}{select('pregnancy', 'Pregnant? (optional)', ['Yes', 'No', 'Not sure'])}</fieldset>
    {Object.keys(errors).length > 0 && <p role="alert" className="font-semibold text-crit">Please fix the highlighted tests.</p>}
    <div className="flex flex-wrap gap-3"><button className="btn">Analyse My Results</button><button type="button" className="btn2" onClick={trySample}>Try Sample Results</button></div>
  </form>)
}
