import type { Metadata } from 'next';
import { Varela_Round } from 'next/font/google';
import './globals.css';

const varelaRound = Varela_Round({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-varela-round',
  weight: ['400'],
});

export const viewport = {
  initialScale: 1,
  viewportFit: 'cover',
  maximumScale: 1,
  userScalable: 0
};

export const metadata: Metadata = {
  title: 'My Pomodoro',
  description: 'Simple Pomo App',
  manifest: '/manifest.json',
  appleWebApp: {
    title: 'Pomo Web App',
    statusBarStyle: 'black-translucent',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${varelaRound.className} acnh`}>{children}</body>
    </html>
  );
}


