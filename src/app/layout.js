import { Inter, Montserrat } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'
import StructuredData from '@/components/structured-data'
import GoogleAdsTag from '@/components/google-ads-tag'
import CallClickTracker from '@/components/call-click-tracker'
import MetaPixelPageView from '@/components/meta-pixel-pageview'
import StickyCallBar from '@/components/sticky-call-bar'
import { HCP_TOKEN, HCP_ORG_NAME } from '@/lib/gtag'
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const montserrat = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-heading', display: 'swap' })

export const metadata = {
  title: {
    default: 'M. Meyers Plumbing - 24/7 Emergency Plumbing Services',
    template: '%s | M. Meyers Plumbing'
  },
  description: 'Professional plumbing services available 24/7. Licensed, insured plumber serving residential and commercial clients. Emergency repairs, water heaters, drain cleaning, and more.',
  keywords: 'plumber, plumbing, emergency plumbing, water heater, drain cleaning, residential plumbing, commercial plumbing, 24/7 plumber',
  authors: [{ name: 'M. Meyers Plumbing' }],
  creator: 'M. Meyers Plumbing',
  publisher: 'M. Meyers Plumbing',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://meyersplumbing.net'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'M. Meyers Plumbing - 24/7 Emergency Plumbing Services',
    description: 'Professional plumbing services available 24/7. Licensed, insured plumber serving residential and commercial clients.',
    url: 'https://meyersplumbing.net',
    siteName: 'M. Meyers Plumbing',
    images: [
      {
        url: '/og-image.jpg', // You'll need to add this image
        width: 1200,
        height: 630,
        alt: 'M. Meyers Plumbing Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M. Meyers Plumbing - 24/7 Emergency Plumbing Services',
    description: 'Professional plumbing services available 24/7. Licensed, insured plumber.',
    images: ['/og-image.jpg'],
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
}

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TMR8WDHB');`
        }} />
        {/* Emergency Phone Number for Click-to-Call */}
        <meta name="format-detection" content="telephone=yes" />
      </head>
      <body className="font-sans antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TMR8WDHB"
            height="0" width="0" style={{display: 'none', visibility: 'hidden'}}></iframe>
        </noscript>
        <StructuredData />
        <GoogleAdsTag />
        <CallClickTracker />
        <MetaPixelPageView />
        <div className="min-h-screen flex flex-col pb-20 md:pb-0">
          <Header />
          <main className="flex-grow">
            {children}
            <Analytics />
          </main>
          <Footer />
        </div>
        <StickyCallBar />
        {/* Housecall Pro online booking widget — opened by BookOnlineButton */}
        <Script
          id="hcp-booking-widget"
          strategy="afterInteractive"
          src={`https://online-booking.housecallpro.com/script.js?token=${HCP_TOKEN}&orgName=${HCP_ORG_NAME}`}
        />
      </body>
    </html>
  )
}