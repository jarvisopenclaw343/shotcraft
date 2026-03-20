import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'ShotCraft — Screenshot Beautifier',
  description: 'Transform plain screenshots into beautiful, share-ready mockups.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-[#0a0a0a] text-white antialiased">
        <Header />
        <div className="h-full pt-14">{children}</div>
      </body>
    </html>
  );
}
