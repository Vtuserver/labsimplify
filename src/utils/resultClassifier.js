// Accepts 9, 9.5, 6,000. Rejects ambiguous input such as "4,5".
export const toNum = s => {
  const t = String(s ?? '').trim()
  return /^-?(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/.test(t) ? Number(t.replaceAll(',', '')) : null
}
const norm = u => String(u || '').toLowerCase().replace(/\s/g, '').replace(/[µμ]/g, 'u').replace(/³/g, '3').replace('^', '')

export function classify({ value, unit, min, max, refUnit }) {
  if (refUnit && norm(refUnit) !== norm(unit)) return 'mismatch'
  const v = toNum(value), lo = toNum(min), hi = toNum(max)
  if (v === null || (lo === null && hi === null)) return 'norange'
  if (lo !== null && v < lo) return 'below'
  if (hi !== null && v > hi) return 'above'
  return 'within'
}

export function validate(t) {
  if (!t.name.trim()) return 'Enter the test name.'
  if (toNum(t.value) === null) return 'Enter the result as a number, such as 9.5 or 6,000.'
  if (!t.unit.trim()) return 'Enter the unit shown on your report (use "ratio" or "none" if there is none).'
  if ([t.min, t.max].some(x => x.trim() && toNum(x) === null)) return 'Reference limits must be numbers.'
  if (toNum(t.min) !== null && toNum(t.max) !== null && toNum(t.min) > toNum(t.max)) return 'Minimum is higher than maximum.'
  return ''
}

export const STATUS = {
  within: { label: 'Within reference range', color: '#27A878' },
  below: { label: 'Below reference range', color: '#DC5555' },
  above: { label: 'Above reference range', color: '#DC5555' },
  norange: { label: 'Reference range not provided', color: '#718096' },
  mismatch: { label: 'Not compared: units differ', color: '#F4B740' },
}
export const rangeText = t => {
  const u = t.refUnit || t.unit
  if (t.min && t.max) return `${t.min}–${t.max} ${u}`
  if (t.min) return `At least ${t.min} ${u}`
  if (t.max) return `Up to ${t.max} ${u}`
  return 'Reference range not provided'
}

const INFO = [
  [/h(a)?emoglobin(?! a1c)|^hb$/i, 'Haemoglobin is a protein in red blood cells that carries oxygen from your lungs around your body.'],
  [/wbc|white/i, 'White blood cells help your body fight infections.'],
  [/platelet/i, 'Platelets help your blood clot and stop bleeding.'],
  [/hba1c|a1c/i, 'HbA1c reflects your average blood sugar over the past few months.'],
  [/glucose|sugar/i, 'Glucose is the sugar in your blood that your body uses for energy.'],
  [/cholesterol|hdl|ldl|triglyceride/i, 'This measures a type of fat carried in your blood.'],
  [/alt|ast|alp|bilirubin|albumin/i, 'This is commonly checked to help assess how the liver is working.'],
  [/creatinine|urea|egfr/i, 'This is commonly checked to help assess how the kidneys are working.'],
  [/sodium|potassium|chloride|bicarbonate/i, 'This is a mineral or salt that helps balance fluids, nerves and muscles.'],
]
export function explain(t) {
  const s = classify(t)
  const what = INFO.find(([r]) => r.test(t.name.trim()))?.[1] || 'We do not have a built-in description for this test. Your healthcare professional can tell you what it measures.'
  const result = s === 'within' ? 'Your value falls within the reference range you provided.'
    : s === 'below' || s === 'above' ? `Your value is ${s} the reference range you provided. This is worth discussing with your healthcare professional, who can interpret it alongside your symptoms and history.`
    : 'This value could not be compared with a reference range.'
  return `${what} ${result}`
}
export function questions(tests) {
  const off = tests.filter(t => ['below', 'above'].includes(classify(t)))
  return [
    ...off.flatMap(t => [`What could explain my ${t.name} result being ${classify(t)} the range?`, `Should my ${t.name} test be repeated?`]),
    'Do I need any additional investigations?',
    'How do these results relate to my symptoms?',
    'Are there any lifestyle changes I should consider?',
  ]
}
