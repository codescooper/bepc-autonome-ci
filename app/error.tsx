'use client';
import Link from 'next/link';
export default function ErrorPage({reset}:{reset:()=>void}){return <main className="centerState"><h1>Cette page n’a pas pu s’ouvrir</h1><p>Réessaie. Si le problème persiste, relance le programme avec « Lancer BEPC.cmd ». Tes progrès restent dans ce navigateur.</p><button type="button" onClick={reset}>Réessayer</button><p><Link href="/">Revenir à l’accueil</Link></p></main>}
