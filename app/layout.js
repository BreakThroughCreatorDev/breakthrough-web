import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteFx from '@/components/SiteFx';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-head', weight: ['500', '600', '700', '800'], display: 'swap' });

export const metadata = {
  title: {
    default: 'BREAKTHROUGH | 360° Marketing Agency',
    template: '%s | BREAKTHROUGH',
  },
  description:
    'BREAKTHROUGH is a leading 360° marketing agency with nearly two decades of experience helping businesses build powerful brands, reach the right audience and achieve measurable growth.',
  keywords: ['marketing agency', 'branding', 'digital marketing', 'website development', 'brand activation', 'SEO', 'mobile apps'],
  openGraph: {
    title: 'BREAKTHROUGH | 360° Marketing Agency',
    description: 'Grow your brand with creativity, strategy and technology.',
    type: 'website',
  },
};

export const viewport = { themeColor: '#0a0910' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <SiteFx />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
