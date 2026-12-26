import { useState } from 'react'
import { Menu, X, ShieldAlert } from 'lucide-react'

export function Navbar({ route }) {
  const [open, setOpen] = useState(false)
  const links = [['home', 'Home'], ['how', 'How It Works'], ['about', 'About'], ['dashboard', 'Dashboard']]
  return (
    <nav className="border-b border-tint bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2 text-xl font-extrabold text-brand"><img src="/logo.svg" alt="" className="h-8 w-8" />LabSimplify</a>
        <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col md:flex md:w-auto md:flex-row md:gap-1`}>
          {links.map(([r, l]) => <a key={r} href={'#' + r} onClick={() => setOpen(false)} className={`rounded-lg px-3 py-2 font-medium ${route === r ? 'bg-tint text-brand' : ''}`}>{l}</a>)}
        </div>
      </div>
    </nav>
  )
}
export const Footer = () => (
  <footer className="border-t border-tint bg-white px-4 py-8 text-center text-sm text-muted">
    <p className="font-semibold text-ink">LabSimplify</p><p>Your Lab Results, Made Simple.</p>
    <div className="mt-3 flex justify-center gap-5">{['About', 'Privacy', 'Disclaimer', 'Contact'].map(l => <a key={l} href={'#' + l.toLowerCase()}>{l === 'Privacy' ? 'Privacy Policy' : l}</a>)}</div>
  </footer>
)
export const Disclaimer = () => (
  <p className="card flex gap-3 text-sm"><ShieldAlert className="shrink-0 text-brand" />LabSimplify provides educational explanations of laboratory results. It does not provide medical diagnoses or replace consultation with a qualified healthcare professional. Laboratory results must be interpreted alongside clinical history, symptoms and physical examination.</p>
)
