import Link from 'next/link';
import { PILOT_UNITS } from '../../lib/pilot-learning';
import PilotSearch from '../../components/PilotSearch';
import PilotHistory from '../../components/PilotHistory';
export default function PilotPage() {
  return <main className="appShell"><aside className="sideNav"><Link href="/" className="brand">🇨🇮<b>BEPC<br/>AUTONOME</b></Link><Link href="/programme">Programme 3e</Link><Link href="/progres">Mes progrès</Link></aside><section className="screen lessonScreen"><header className="compactHead"><div><p className="eyebrow">PILOTE · APPRENTISSAGE LOCAL</p><h1>Comprendre, essayer, revoir</h1></div></header><div className="focusCard curriculumUnit pilotHub"><p>Trois unités pour travailler avec les cours, des sources consultables et des indices progressifs. La correction reste fondée sur les règles ; Qwen est facultatif.</p><nav aria-label="Unités du pilote" className="pilotUnits">{PILOT_UNITS.map(unit => <Link key={unit.lesson} href={'/programme/' + unit.subject + '/' + unit.lesson}>{unit.title} →</Link>)}</nav><PilotSearch/><PilotHistory/></div></section></main>;
}
