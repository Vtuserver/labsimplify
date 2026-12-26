export async function getExplanation(tests, context) {
  try {
    const r = await fetch('/api/explain', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tests, context }) })
    const d = await r.json()
    if (r.ok && d.text) return { text: d.text }
    return { demo: d.error || 'AI is unavailable.' }
  } catch {
    return { demo: 'AI is not configured or could not be reached.' }
  }
}
