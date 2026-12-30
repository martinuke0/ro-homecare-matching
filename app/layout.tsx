import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ingrijire la Domiciliu Romania',
  description: 'Potriveste familii cu ingrijitori verificati pentru varstnici',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body style={{fontFamily: 'system-ui', margin: 0, background: '#f8f5f0'}}>{children}</body>
    </html>
  );
}
