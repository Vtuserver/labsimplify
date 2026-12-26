import { Trash2 } from 'lucide-react'
const FIELDS = [['name', 'Test name'], ['value', 'Result value'], ['unit', 'Unit'], ['min', 'Range minimum'], ['max', 'Range maximum'], ['refUnit', 'Range unit (if different)'], ['notes', 'Lab notes (optional, no names)']]
export default function TestInput({ test, index, error, onChange, onRemove }) {
  return (
    <fieldset className={`card ${error ? '!ring-2 !ring-crit' : ''}`}>
      <div className="mb-3 flex justify-between"><b>Test {index + 1}</b>{onRemove && <button type="button" onClick={onRemove} aria-label={`Remove test ${index + 1}`} className="cursor-pointer text-crit"><Trash2 size={18} /></button>}</div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{FIELDS.map(([k, l]) =>
        <label key={k} className={`text-sm font-medium ${k === 'name' || k === 'notes' ? 'col-span-2 md:col-span-1' : ''}`}>{l}
          <input className="input" value={test[k]} maxLength={k === 'notes' ? 300 : 60} inputMode={['value', 'min', 'max'].includes(k) ? 'decimal' : 'text'} onChange={e => onChange(k, e.target.value)} /></label>)}</div>
      {error && <p className="mt-2 text-sm text-crit">{error}</p>}
    </fieldset>
  )
}
