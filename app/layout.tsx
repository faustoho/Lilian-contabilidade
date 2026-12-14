import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Lilian Contabilidade Digital', description: 'Contabilidade digital com clareza, proximidade e organização.' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="pt-BR"><body>{children}</body></html>; }