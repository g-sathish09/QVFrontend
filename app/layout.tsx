import type { Metadata } from 'next';
import { Providers } from '@/lib/session';
import './globals.css';

export const metadata: Metadata = {
  title: 'QuantamSphereHRportal AI',
  description: 'Your private QuantamSphereHRportal HR workspace.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}