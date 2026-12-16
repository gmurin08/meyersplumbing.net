import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Facebook, ArrowRight } from 'lucide-react';
import globals from 'globals.json'
import BookOnlineButton from '@/components/book-online-button'

const serviceLinks = [
  { name: 'Emergency Plumbing', href: '/services/emergency-services' },
  { name: 'Residential Plumbing', href: '/services/residential' },
  { name: 'Commercial Plumbing', href: '/services/commercial' },
  { name: 'Water Heater Services', href: '/services/water-heaters' },
  { name: 'Drain Cleaning', href: '/services/drain-cleaning' },
  { name: 'Leak Detection', href: '/services/leak-detection' },
];

const quickLinks = [
  { name: 'About Us', href: '/about' },
  { name: 'Service Areas', href: '/service-areas' },
  { name: 'Customer Reviews', href: '/reviews' },
  { name: 'Before & After Gallery', href: '/gallery' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Financing Options', href: '/financing' },
  { name: 'Careers', href: '/careers' },
];

function LinkList({ title, links }) {
  return (
    <div>
      <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-brand">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white">
              <span className="h-px w-3 bg-brand/60 transition-all group-hover:w-5 group-hover:bg-brand" />
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      {/* Closing CTA, shown on every page */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 md:left-1/2">
          <Image
            src="/images/redesign/van-home.webp"
            alt="M. Meyers Plumbing van parked at a customer's home"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy/80 md:bg-transparent md:bg-gradient-to-r md:from-navy md:via-navy/30 md:to-transparent" />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden md:block">
          <div className="absolute -inset-y-10 -left-4 w-3 -skew-x-[22deg] bg-brand" />
          <div className="absolute -inset-y-10 left-2 w-1.5 -skew-x-[22deg] bg-white/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20">
          <div className="max-w-xl">
            <span className="eyebrow eyebrow-light">Day or night, we answer</span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Plumbing problem?
              <span className="block text-brand">We&apos;re on the way.</span>
            </h2>
            <p className="mt-5 text-lg text-gray-300">
              Licensed, insured Pittsburgh plumbers ready around the clock. Call now or book a time that works for you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${globals.business_phone}`} className="btn btn-call text-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>{globals.business_phone}</span>
              </a>
              <BookOnlineButton className="btn btn-brand text-lg" />
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="wrap-stripes relative h-2 bg-navy-deep" />
      </section>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/logo/mmp-logo-reverse.png"
              alt="M. Meyers Plumbing logo"
              width={800}
              height={441}
              className="h-auto w-48"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-gray-400">
              Professional plumbing services available 24/7. Licensed, insured, and committed to quality workmanship.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={globals.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit us on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-gray-300 ring-1 ring-white/10 transition-colors hover:bg-brand hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <LinkList title="Services" links={serviceLinks} />
          <LinkList title="Quick Links" links={quickLinks} />

          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-brand">Contact Info</h4>
            <div className="mt-5 space-y-5 text-sm">
              <a href={`tel:${globals.business_phone}`} className="group flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-alert">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-extrabold group-hover:text-brand-light">{globals.business_phone}</span>
                  <span className="text-xs text-gray-400">24/7 Emergency Line</span>
                </span>
              </a>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Mail className="h-5 w-5 text-brand" />
                </span>
                <a href={`mailto:${globals.business_email}`} className="pt-2.5 text-gray-300 hover:text-white">
                  {globals.business_email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <MapPin className="h-5 w-5 text-brand" />
                </span>
                <p className="pt-2.5 text-gray-300">Proudly Serving Pittsburgh, PA</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Clock className="h-5 w-5 text-brand" />
                </span>
                <div className="pt-1 text-gray-300">
                  <p className="font-semibold text-white">24/7 Emergency</p>
                  <p className="text-xs text-gray-400">Regular hours: Mon-Fri 8AM-6PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-gray-400 md:flex-row">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} Matt Meyers Plumbing. All rights reserved. | Licensed &amp; Insured | License #PA202254
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white">Terms of Service</Link>
            <a
              href="https://www.aldercreekdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              Website By Alder Creek Digital <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
