import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "../globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "وكالة مناسك الحج للسفر والسياحة",
  description: "أفضل العروض لرحلات الحج والعمرة وإصدار التأشيرات وتذاكر الطيران",
};

export async function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'ar';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body className={`${cairo.variable} antialiased bg-gray-50 text-navy font-cairo`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
