import './globals.css';
import StorageNotice from '../components/StorageNotice';
import ServiceWorker from '../components/ServiceWorker';
export const metadata={title:'BEPC Autonome CI',description:'Préparation autonome au BEPC ivoirien',manifest:'/manifest.webmanifest'};
export const viewport={themeColor:'#173d2b'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body><StorageNotice/>{children}<ServiceWorker/></body></html>}
