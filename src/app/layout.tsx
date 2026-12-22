import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { BookingProvider } from '@/context/BookingContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import BookingModals from '@/components/BookingModals';
import PageMainWrapper from '@/components/PageMainWrapper';

export const metadata: Metadata = {
  title: 'E-Prarthana | Online Pooja Booking, Sacred Temples & Daily Panjangam',
  description:
    'Book authentic temple poojas and vrathams online with devotee details, explore Indian temples, and check daily Panjangam & Rahu Kalam timings.',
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
          <PageMainWrapper>{children}</PageMainWrapper>
          <SiteFooter />
          <BookingModals />
        </BookingProvider>
      </body>
    </html>
  );
}
