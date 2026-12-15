import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import { QueryProvider } from '@/components/providers/query-provider';
import './globals.css';

const notoSansKr = Noto_Sans_KR({
  variable: '--font-noto-sans-kr',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'mood.',
    template: '%s | mood.',
  },
  description: '나에게 맞는 헤어디자이너를 찾고, 바로 예약하세요.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
