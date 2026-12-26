import { CheckCircle2, ArrowDown, ArrowUp, HelpCircle } from 'lucide-react'
import { classify, rangeText, toNum, STATUS } from '../utils/resultClassifier.js'

export default function ResultCard({ test }) {
  const s = classify(test), { label, color } = STATUS[s]
  const Icon = { within: CheckCircle2, below: ArrowDown, above: ArrowUp }[s] || HelpCircle
  const lo = toNum(test.min), hi = toNum(test.max), v = toNum(test.value)
  const bar = s !== 'mismatch' && lo !== null && hi !== null && hi > lo
  const pos = bar && Math.min(98, Math.max(2, 25 + ((v - lo) / (hi - lo)) * 50))
  return (
    <div className="card">
      <h3 className="font-semibold">{test.name}</h3>
      <p className="text-3xl font-extrabold">{test.value} <span className="text-base font-medium text-muted">{test.unit}</span></p>
      {bar && <div className="relative my-3 h-2 rounded-full bg-slate-200" aria-hidden>
        <div className="absolute inset-y-0 left-1/4 w-1/2 bg-ok/40" />
        <div className="absolute -top-1 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white" style={{ left: pos + '%', background: color }} />
      </div>}
      <p className="text-sm text-muted">Reference range: {rangeText(test)}</p>
      <p className="mt-2 flex items-center gap-1.5 font-semibold" style={{ color: s === 'mismatch' ? '#8a6100' : color }}><Icon size={18} />{label}</p>
      {test.notes && <p className="mt-2 text-sm">Note: {test.notes}</p>}
    </div>
  )
}
