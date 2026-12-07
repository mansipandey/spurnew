import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { AppShell } from '@/components/AppShell';
import { DemoProvider } from '@/components/DemoProvider';
import '@/styles/base.css';
import '@/styles/shell.css';
import '@/styles/components.css';
import '@/styles/phone.css';

const geist = localFont({ src: './geist.woff2', weight: '100 900' });

export const metadata: Metadata = { title: 'Concept redesign: Comment Auto-Reply' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.className}>
      <body>
        <DemoProvider>
          <AppShell>{children}</AppShell>
        </DemoProvider>
      </body>
    </html>
  );
}
