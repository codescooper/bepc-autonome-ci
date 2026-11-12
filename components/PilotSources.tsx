import Link from 'next/link';
import type { CoursePassage } from '../lib/pilot-learning';
export default function PilotSources({ sources, label = 'Passages du cours' }: { sources: CoursePassage[]; label?: string }) {
  if (!sources.length) return null;
  return <div className="pilotSources" aria-label={label}><p><strong>{label}</strong></p><ul>{sources.map((source, index) => <li key={source.id}><details><summary>[S{index + 1}] {source.title} · {source.section}</summary><blockquote>{source.text}</blockquote><small>Référence locale : {source.id} · version {source.fingerprint}</small><Link href={'/programme/' + source.subject + '/' + source.lesson}>Lire le cours complet</Link></details></li>)}</ul></div>;
}
