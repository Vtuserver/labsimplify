import { Disclaimer } from '../components/Layout.jsx'
const PAGES = {
  about: ['About LabSimplify', 'LabSimplify helps people understand laboratory results in everyday language. It is educational and does not diagnose.'],
  privacy: ['Privacy Policy', 'No account is needed. Your five most recent analyses are stored in this browser until you clear them. If you use the AI explanation, the entered results, notes and optional age, sex and pregnancy status are sent through our server to Anthropic. Do not enter names or ID numbers. Our hosting provider may keep technical logs.'],
  disclaimer: ['Disclaimer', 'Always discuss your results with a qualified healthcare professional.'],
  contact: ['Contact', 'Add your support email here before launch.'],
}
export default function Info({ route }) {
  const [title, body] = PAGES[route] || PAGES.about
  return <div className="space-y-4"><h1 className="text-3xl font-extrabold">{title}</h1><p>{body}</p><Disclaimer /></div>
}
