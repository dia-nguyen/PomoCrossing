import type { Metadata } from 'next';
import { Varela_Round } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { ClerkProvider } from '@clerk/nextjs';

const varelaRound = Varela_Round({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-varela-round',
  weight: '400',
});

export const viewport = {
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  title: 'Pomo Crossing',
  description: 'A cozy pomo app',
  manifest: '/manifest.json',
  appleWebApp: {
    title: 'Pomo Crossing',
    statusBarStyle: 'black-translucent',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="icon" href="/app-icons/favicon.ico" />
        </head>
        <body className={`${varelaRound.className} acnh`}>{children} <Analytics/></body>
      </html>
    </ClerkProvider>
  );
}


