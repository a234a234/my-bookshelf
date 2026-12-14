import { Noto_Sans_KR, Noto_Serif_KR } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import './globals.css';

const sans = Noto_Sans_KR({
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  preload: false,
});

const serif = Noto_Serif_KR({
  weight: ['500', '600', '700'],
  variable: '--font-serif',
  preload: false,
});

export const metadata = {
  title: {
    default: '나의 책장',
    template: '%s | 나의 책장',
  },
  description: '읽은 책에 별점과 서평을 남기는 작은 도서관',
};

export const viewport = {
  themeColor: '#f6f3ec',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
