'use client'
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Menu, X, ChevronDown, Star, MapPin } from 'lucide-react';
import { useState } from 'react';
import globals from '/globals.json'
import reviewsData from '@/data/reviews.json'
import CTAButton from '@/components/ui/ctabtn'
import BookOnlineButton from '@/components/book-online-button'

const services = [
  { name: 'Emergency Services', href: '/services/emergency-services' },
  { name: 'Residential Plumbing', href: '/services/residential' },
  { name: 'Commercial Plumbing', href: '/services/commercial' },
  { name: 'Water Heaters', href: '/services/water-heaters' },
  { name: 'Water Heater Repair', href: '/services/water-heater-repair' },
  { name: 'Water Heater Installation', href: '/services/water-heater-installation' },
  { name: 'Drain Cleaning', href: '/services/drain-cleaning' },
  { name: 'Sewer Line Repair', href: '/services/sewer-line-repair' },
  { name: 'Leak Detection', href: '/services/leak-detection' },
  { name: 'Sump Pumps', href: '/services/sump-pump' },
  { name: 'Hydro Jetting', href: '/services/hydro-jetting' },
  { name: 'Camera Inspections', href: '/services/camera-inspections' },
  { name: 'Backflow Testing', href: '/services/backflow-testing' },
  { name: 'Dye Testing', href: '/services/dye-testing' },
  { name: 'Gas Lines', href: '/services/gas-lines' },
  { name: 'Excavation', href: '/services/excavation' },
  { name: 'Trenchless Repair', href: '/services/trenchless' },
  { name: 'Toilet Repair', href: '/services/toilets' },
  { name: 'Pool Plumbing', href: '/services/pools' }
];

const serviceAreas = [
  { name: 'All Service Areas', href: '/service-areas' },
  { name: 'Pittsburgh', href: '/service-areas/pittsburgh' },
  { name: 'Oakdale', href: '/service-areas/oakdale' },
  { name: 'Moon Township', href: '/service-areas/moon-township' },
  { name: 'Robinson Township', href: '/service-areas/robinson-township' },
  { name: 'Sewickley', href: '/service-areas/sewickley' },
  { name: 'Carnegie', href: '/service-areas/carnegie' },
  { name: 'Coraopolis', href: '/service-areas/coraopolis' },
  { name: 'Bridgeville', href: '/service-areas/bridgeville' },
  { name: 'Mt. Lebanon', href: '/service-areas/mt-lebanon' },
  { name: 'Upper St. Clair', href: '/service-areas/upper-st-clair' },
  { name: 'Peters Township', href: '/service-areas/peters-township' },
  { name: 'Bethel Park', href: '/service-areas/bethel-park' },
  { name: 'Dormont', href: '/service-areas/dormont' },
  { name: 'Imperial', href: '/service-areas/imperial' },
  { name: 'Findlay Township', href: '/service-areas/findlay-township' },
  { name: 'McMurray', href: '/service-areas/mcmurray' },
  { name: 'Canonsburg', href: '/service-areas/canonsburg' }
];

const about = [
  { name: 'About Us', href: '/about' },
  { name: 'FAQs', href: '/faq' },
  { name: 'Careers', href: '/careers' },
];

const navLink = 'flex items-center gap-1 py-2 text-[0.95rem] font-semibold text-gray-800 transition-colors hover:text-brand-dark';
const dropLink = 'block rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-brand-dark';

function Dropdown({ label, href = '#', width = 'w-56', cols = 1, items }) {
  return (
    <div className="group relative">
      <Link href={href} className={navLink}>
        <span>{label}</span>
        <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
      </Link>
      <div className={`invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 ${width}`}>
        <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-gray-900/5">
          <div className="h-1 wrap-stripes bg-navy" />
          <div className={`grid gap-x-2 p-3 ${cols === 3 ? 'grid-cols-3' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {items.map((item) => (
              <Link key={item.href} href={item.href} className={dropLink}>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileGroup({ label, open, onToggle, items, onNavigate }) {
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-3 text-left font-bold text-gray-900"
        aria-expanded={open}
      >
        <span>{label}</span>
        <ChevronDown className={`h-5 w-5 text-brand transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="grid grid-cols-2 gap-x-3 pb-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="block py-2 text-sm text-gray-600 hover:text-brand-dark"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setOpenGroup(null);
  };
  const toggleGroup = (name) => setOpenGroup((g) => (g === name ? null : name));

  const { ratingValue, reviewCount } = reviewsData.aggregate;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_6px_24px_-12px_rgba(11,37,55,0.35)]">
      {/* Utility bar */}
      <div className="bg-navy-deep text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs font-semibold sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="live-dot" aria-hidden="true" />
            <span>24/7 Emergency Service</span>
            <span className="hidden text-gray-400 md:inline">— a plumber is on call right now</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 text-gray-300 lg:flex">
              <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
              Proudly serving Greater Pittsburgh
            </span>
            <Link href="/reviews" className="hidden items-center gap-1.5 hover:text-brand-light sm:flex">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
              {ratingValue} · {reviewCount}+ Google Reviews
            </Link>
            <a href={`tel:${globals.business_phone}`} className="flex items-center gap-1.5 text-brand-light hover:text-white">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {globals.business_phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between gap-4 py-3">
          <Link href="/" className="shrink-0" aria-label="M. Meyers Plumbing home">
            <Image
              src="/logo/mmp-logo.png"
              alt="M. Meyers Plumbing logo"
              width={800}
              height={441}
              priority
              className="h-12 w-auto sm:h-14"
            />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main">
            <Link href="/" className={navLink}>Home</Link>
            <Dropdown label="About" href="/about" width="w-52" items={about} />
            <Dropdown label="Services" href="/services" width="w-[640px]" cols={3} items={services} />
            <Dropdown label="Service Areas" href="/service-areas" width="w-[420px]" cols={2} items={serviceAreas} />
            <Link href="/reviews" className={navLink}>Reviews</Link>
            <Link href="/contact" className={navLink}>Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${globals.business_phone}`}
              className="hidden items-center gap-3 2xl:flex"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-alert text-white">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-bold uppercase tracking-wider text-gray-500">Call 24/7</span>
                <span className="font-display text-lg font-extrabold text-navy">{globals.business_phone}</span>
              </span>
            </a>
            <CTAButton className="hidden !px-4 !py-3 text-sm xl:inline-flex !bg-navy hover:!bg-navy-light !shadow-none" />
            <BookOnlineButton className="btn btn-brand hidden !px-4 !py-3 text-sm md:inline-flex" />

            <a
              href={`tel:${globals.business_phone}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-alert text-white md:hidden"
              aria-label={`Call ${globals.business_phone}`}
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-navy" /> : <Menu className="h-6 w-6 text-navy" />}
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-1 bg-brand" />

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100vh-120px)] overflow-y-auto border-t border-gray-100 bg-white lg:hidden">
          <div className="px-4 pb-6 pt-2">
            <Link href="/" onClick={closeMenu} className="block border-b border-gray-100 py-3 font-bold text-gray-900">
              Home
            </Link>
            <MobileGroup label="About" open={openGroup === 'about'} onToggle={() => toggleGroup('about')} items={about} onNavigate={closeMenu} />
            <MobileGroup label="Services" open={openGroup === 'services'} onToggle={() => toggleGroup('services')} items={services} onNavigate={closeMenu} />
            <MobileGroup label="Service Areas" open={openGroup === 'areas'} onToggle={() => toggleGroup('areas')} items={serviceAreas} onNavigate={closeMenu} />
            <Link href="/reviews" onClick={closeMenu} className="block border-b border-gray-100 py-3 font-bold text-gray-900">
              Reviews
            </Link>
            <Link href="/contact" onClick={closeMenu} className="block border-b border-gray-100 py-3 font-bold text-gray-900">
              Contact
            </Link>
            <div className="mt-5 grid gap-3">
              <a href={`tel:${globals.business_phone}`} className="btn btn-call w-full">
                <Phone className="h-5 w-5" />
                <span>Call {globals.business_phone}</span>
              </a>
              <BookOnlineButton className="btn btn-brand w-full" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
