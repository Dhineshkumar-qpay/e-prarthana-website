import type { Metadata } from 'next';
import type { ReactNode } from 'react';
// @ts-expect-error Next.js processes global CSS imports at build time.
import './globals.css';
import { BookingProvider } from '@/context/BookingContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BookingModals from '@/components/BookingModals';

export const metadata: Metadata = {
  title: 'E-Prarthana | Online Pooja Booking, Sacred Temples & Daily Panjangam',
  description:
    'Book authentic temple poojas, homams, and vrathams online with family Sankalpam, explore Indian temples, and check daily Panjangam & Rahu Kalam timings.',
  icons: {
    icon: '/images/e-prarthana-logo.png',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@600;700&family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="ep-body">
        <BookingProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <BookingModals />
        </BookingProvider>
      </body>
    </html>
  );
}
