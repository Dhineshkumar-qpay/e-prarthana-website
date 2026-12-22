'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** Wraps route content and marks non-home pages for consistent outer/inner padding. */
export default function PageMainWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <main className={isHomePage ? 'ep-home-main' : 'ep-inner-page-main'}>
      {children}
    </main>
  );
}
