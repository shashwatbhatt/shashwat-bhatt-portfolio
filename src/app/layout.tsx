import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://shashwatbhatt.in'),
  title: 'Shashwat Bhatt — Product Manager',
  description: 'Product Manager building thoughtful products across fintech, SaaS and technology.',
  openGraph: { title: 'Shashwat Bhatt — Product Manager', description: 'Product Manager building thoughtful products across fintech, SaaS and technology.', url: 'https://shashwatbhatt.in', siteName: 'Shashwat Bhatt', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
