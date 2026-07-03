import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata: Metadata = {
  title: 'VICORA | The Editorial Venue Marketplace for Exceptional Events',
  description: 'Discover, compare, and secure architecturally significant luxury event venues globally. The premium SaaS workspace for elite wedding planning and corporate retreats.',
  keywords: 'luxury venues, wedding venues, event space marketplace, corporate retreats, premium venue booking, VICORA',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full bg-bg-primary text-text-charcoal flex flex-col font-sans">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
