'use client';
import { useId, useState } from 'react';
import { pilotPassages } from '../lib/pilot-corpus';
import { PILOT_UNITS, searchPilotPassages } from '../lib/pilot-learning';
import PilotSources from './PilotSources';
export default function PilotSearch({ lesson }: { lesson?: string }) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [scope, setScope] = useState(lesson || 'all');
  const [searched, setSearched] = useState(false);
  const sources = searchPilotPassages(pilotPassages, submitted, { lesson: scope === 'all' ? undefined : scope });
  return <section className="pilotSearch" aria-label="Recherche locale dans les cours"><h3>Retrouver un passage du cours</h3><p>Recherche locale dans les trois unités du pilote. Aucun modèle ni connexion nécessaire une fois la page chargée.</p><form onSubmit={event => { event.preventDefault(); setSubmitted(query); setSearched(true); }}><label htmlFor={id + '-query'}>Que cherches-tu dans les cours ?</label><input id={id + '-query'} type="search" maxLength={300} value={query} onChange={event => setQuery(event.target.value)} placeholder="Unité du poids, factoriser, rôle d’un argument…"/><label htmlFor={id + '-scope'}>Cours à explorer</label><select id={id + '-scope'} value={scope} onChange={event => setScope(event.target.value)}><option value="all">Les trois unités</option>{PILOT_UNITS.map(unit => <option key={unit.lesson} value={unit.lesson}>{unit.title}</option>)}</select><button type="submit" disabled={!query.trim()}>Rechercher dans les cours</button></form>{searched && <p role="status">{sources.length ? sources.length + ' passage(s) trouvé(s).' : 'Aucun passage trouvé dans ce périmètre. Essaie un terme du cours ou les trois unités.'}</p>}<PilotSources sources={sources} label="Sources trouvées dans les cours"/></section>;
}
