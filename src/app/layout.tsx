import type { Metadata } from 'next';
import './globals.css';
import { ToastProvider } from '@/lib/toast';

export const metadata: Metadata = {
  title: 'Cleaen — Intelligent Energy Management',
  description: 'Monitor every watt. Optimize every decision. Save every month.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><meta name="theme-color" content="#050805" /></head>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
