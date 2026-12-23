import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Khmer AI Dub Studio',
  description: 'Chinese to Khmer AI dubbing workspace',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
