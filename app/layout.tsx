import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gujarati Government Form Generator - PMAY-G',
  description: 'Professional Gujarati Government Document Form Generator Website for Pradhan Mantri Awas Yojana Gramin (PMAY-G) Installment Applications, Construction Reports, and Completion Certificates.',
  openGraph: {
    title: 'Gujarati Government Form Generator - PMAY-G',
    description: 'Professional Gujarati Government Document Form Generator Website for Pradhan Mantri Awas Yojana Gramin (PMAY-G).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gujarati Government Form Generator - PMAY-G',
    description: 'Professional Gujarati Government Document Form Generator Website for Pradhan Mantri Awas Yojana Gramin (PMAY-G).',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="gu">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-['Noto_Sans_Gujarati',sans-serif] bg-slate-100 text-slate-900 antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
