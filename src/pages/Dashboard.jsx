import { Plus, FlaskConical, Lightbulb, Trash2 } from 'lucide-react'
export const CATEGORIES = {
  'Full Blood Count (FBC)': ['Haemoglobin', 'WBC', 'Platelets'],
  'Blood Glucose': ['Fasting glucose', 'HbA1c'],
  'Lipid Profile': ['Total cholesterol', 'LDL cholesterol', 'HDL cholesterol', 'Triglycerides'],
  'Liver Function Tests': ['ALT', 'AST', 'ALP', 'Total bilirubin', 'Albumin'],
  'Kidney Function Tests': ['Creatinine', 'Urea', 'eGFR'],
  Electrolytes: ['Sodium', 'Potassium', 'Chloride', 'Bicarbonate'],
}
export default function Dashboard({ go, history, open, clear, trySample }) {
  return (<div className="space-y-8">
    <header><h1 className="text-3xl font-extrabold">Welcome to LabSimplify</h1><p className="text-muted">Let's help you understand your laboratory results.</p>
      <div className="mt-4 flex flex-wrap gap-3"><button className="btn" onClick={() => go('new')}><Plus />New Analysis</button><button className="btn2" onClick={trySample}>Try Sample Results</button></div></header>
    <section><h2 className="mb-3 text-xl font-semibold">Recent analyses</h2>
      {!history.length && <p className="card text-muted">No analyses yet. Start a new one or try the sample.</p>}
      <div className="space-y-2">{history.map(a => <button key={a.id} onClick={() => open(a)} className="card block w-full cursor-pointer text-left"><b>{a.isSample ? 'Sample (fictional)' : new Date(a.id).toLocaleString()}</b><br /><span className="text-muted">{a.tests.map(t => t.name).join(', ')}</span></button>)}</div>
      {!!history.length && <button className="btn2 mt-3" onClick={clear}><Trash2 size={18} />Clear analysis data</button>}
    </section>
    <section><h2 className="mb-3 text-xl font-semibold">Supported investigations</h2>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">{Object.keys(CATEGORIES).map(c => <button key={c} className="card flex cursor-pointer items-center gap-3 text-left" onClick={() => go('new-' + encodeURIComponent(c))}><FlaskConical className="shrink-0 text-brand" />{c}</button>)}</div></section>
    <p className="card flex gap-3 bg-tint"><Lightbulb className="shrink-0 text-brand" />Reference ranges differ between laboratories, so always use the ones printed on your own report.</p>
  </div>)
}
