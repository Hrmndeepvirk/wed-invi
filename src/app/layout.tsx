import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Simran ♡ Harman | Wedding – 25 January 2027',
  description:
    'With the blessings of Waheguru Ji, Simran Kaur and Harman Singh invite you to celebrate their sacred Anand Karaj on 25th January 2027, Chandigarh.',
  keywords: 'Simran Harman Wedding, Punjabi Sikh Wedding, Anand Karaj, Wedding Invitation, Chandigarh Wedding 2027',
  authors: [{ name: 'Simran & Harman' }],
  openGraph: {
    title: 'Simran ♡ Harman | Wedding 2027',
    description:
      'With the blessings of Waheguru Ji — join us for a sacred Anand Karaj on 25th January 2027.',
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Simran ♡ Harman | Wedding 2027',
    description: 'A royal Punjabi Sikh wedding — 25 January 2027, Chandigarh.',
    images: ['/images/og.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080503',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Great+Vibes&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600&family=Noto+Serif+Gurmukhi:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#080503] text-[#F5E6C8] overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}