import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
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
      <body className={`${poppins.variable}`}>{children}</body>
    </html>
  );
}
