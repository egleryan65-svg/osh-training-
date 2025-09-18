import type { Metadata } from "next";
import { Abel } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Head from "next/head";
import Footer from "@/components/Footer/Footer";
import QueryProvider from "@/lib/QueryProvider";
import { SnackbarProvider } from "@/hooks/useSnackbar";
import {schemas, siteConfig, pagesSEO} from "@/config/seo";
import { OrganizationSchema } from "../components/SEO/SchemaMarkup"


const abel = Abel({
  subsets: ["latin"],
  variable: "--font-abel",
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    images: [siteConfig.ogImage],
  },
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
  verification: {
    google: "IMok6TCLmxdq8jxD65ONg_pfSG7BRynpxOrJ1wkQXDc", 
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  category: 'education',
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Abel&display=swap"
          rel="stylesheet"
        />
         {/* Preconnect to external resources */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          
          {/* DNS prefetch for performance */}
          <link rel="dns-prefetch" href="//www.google-analytics.com" />
          <link rel="dns-prefetch" href="//fonts.googleapis.com" />
          
          {/* Optimized font loading */}
          <link 
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" 
            rel="stylesheet" 
          />
          
          {/* Favicon and PWA icons */}
          <link rel="icon" href="/favicon.ico" />
          <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
          <link rel="manifest" href="/site.webmanifest" />
          
          {/* Theme configuration */}
          <meta name="theme-color" content="#1e40af" />
          <meta name="msapplication-TileColor" content="#1e40af" />
          <meta name="msapplication-config" content="/browserconfig.xml" />
      </Head>
      <body className={`${abel.variable}`}>
        <>
         <OrganizationSchema schema={schemas.organization} />
        <SnackbarProvider>
        <QueryProvider>
          <Navbar />
          {children}
          <Footer />
        </QueryProvider>
        </SnackbarProvider>
        </>
      </body>
    </html>
  );
}
