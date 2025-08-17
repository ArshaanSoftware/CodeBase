import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'NoteCoder - Smart Notes & Code Snippets',
    template: '%s | NoteCoder'
  },
  description: 'A modern note-taking app designed for developers. Organize your thoughts, code snippets, and ideas with powerful tagging, search, and syntax highlighting.',
  keywords: ['notes', 'code snippets', 'developer tools', 'syntax highlighting', 'note taking', 'organization'],
  authors: [{ name: 'NoteCoder Team' }],
  creator: 'NoteCoder',
  publisher: 'NoteCoder',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://notecoder.vercel.app',
    title: 'NoteCoder - Smart Notes & Code Snippets',
    description: 'A modern note-taking app designed for developers. Organize your thoughts, code snippets, and ideas with powerful tagging, search, and syntax highlighting.',
    siteName: 'NoteCoder',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NoteCoder - Smart Notes & Code Snippets',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NoteCoder - Smart Notes & Code Snippets',
    description: 'A modern note-taking app designed for developers. Organize your thoughts, code snippets, and ideas with powerful tagging, search, and syntax highlighting.',
    images: ['/og-image.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://notecoder.vercel.app" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}