import { useEffect, useState } from 'react'
import { Navbar, Footer } from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NewAnalysis from './pages/NewAnalysis.jsx'
import Results from './pages/Results.jsx'
import Info from './pages/Info.jsx'

const load = () => { try { return JSON.parse(localStorage.getItem('labsimplify')) || [] } catch { return [] } }
export const blank = (o = {}) => ({ id: crypto.randomUUID(), name: '', value: '', unit: '', min: '', max: '', refUnit: '', notes: '', ...o })
const sample = () => [
  blank({ name: 'Haemoglobin', value: '9', unit: 'g/dL', min: '12', max: '16' }),
  blank({ name: 'WBC', value: '6,000', unit: 'cells/mm³', min: '4,000', max: '11,000' }),
  blank({ name: 'Platelets', value: '250,000', unit: 'cells/mm³', min: '150,000', max: '450,000' }),
]

export default function App() {
  const [route, setRoute] = useState(location.hash.slice(1) || 'home')
  const [history, setHistory] = useState(load)
  const [current, setCurrent] = useState(history[0] || null)
  useEffect(() => {
    const f = () => { setRoute(location.hash.slice(1) || 'home'); scrollTo(0, 0) }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  useEffect(() => { try { localStorage.setItem('labsimplify', JSON.stringify(history)) } catch {} }, [history])
  const go = r => { location.hash = r }
  const analyse = (tests, context, isSample) => {
    const a = { id: Date.now(), tests, context, isSample }
    setCurrent(a); setHistory(h => [a, ...h].slice(0, 5)); go('results')
  }
  const props = {
    go, history, current, analyse,
    trySample: () => analyse(sample(), {}, true),
    open: a => { setCurrent(a); go('results') },
    clear: () => { setHistory([]); setCurrent(null) },
  }
  const Page = { home: Home, how: Home, dashboard: Dashboard, new: NewAnalysis, results: Results }[route.split('-')[0]] || Info
  return (<>
    <Navbar route={route} />
    <main className="mx-auto min-h-[70vh] max-w-5xl px-4 py-8"><Page key={route.startsWith('new') ? route : current?.id} route={route} {...props} /></main>
    <Footer />
  </>)
}
