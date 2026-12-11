import type { Metadata, Viewport } from 'next';
import { ClientInit } from '@/app-providers/ClientInit';
import './globals.css';

export const metadata: Metadata = {
  title: 'Babbadoo | بابادو',
  description: 'بابادو | منظومة رقمية للسوق المحلي',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-white">
        <ClientInit>{children}</ClientInit>
      </body>
    </html>
  );
}
