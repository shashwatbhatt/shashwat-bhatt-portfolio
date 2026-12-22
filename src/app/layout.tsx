import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://shashwatbhatt.in'),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  title: 'Shashwat Bhatt — Product Manager',
  description: 'Product Manager building thoughtful products across fintech, SaaS and technology.',
  openGraph: { title: 'Shashwat Bhatt — Product Manager', description: 'Product Manager building thoughtful products across fintech, SaaS and technology.', url: 'https://shashwatbhatt.in', siteName: 'Shashwat Bhatt', type: 'website', images: [{ url: '/opengraph-image.png?v=0de73a1', width: 1731, height: 909, alt: 'Shashwat Bhatt — Product Manager across fintech, SaaS and technology' }] },
  twitter: { card: 'summary_large_image', title: 'Shashwat Bhatt — Product Manager', description: 'Product Manager building thoughtful products across fintech, SaaS and technology.', images: ['/opengraph-image.png?v=0de73a1'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
