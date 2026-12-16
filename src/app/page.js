import Link from 'next/link';
import Image from 'next/image';
import { Phone, Clock, Shield, Star, ArrowRight, ArrowUpRight, Siren, Flame, Droplets, Wrench, Home, Building2, CheckCircle2 } from 'lucide-react';
import globals from '/globals.json'
import ReviewsWidget from '@/components/reviews-widget'
import CompactContactForm from '@/components/forms/compact-contact'
import reviewsData from '@/data/reviews.json'
import Certifications from '@/components/sections/Certifications'
import BookOnlineButton from '@/components/book-online-button'

const featuredServices = [
  { title: 'Emergency Repairs', Icon: Siren, desc: '24/7 emergency plumbing services', image: '/images/redesign/emergency-hero.webp', href: '/services/emergency-services' },
  { title: 'Water Heaters', Icon: Flame, desc: 'Installation, repair, and maintenance', image: '/images/redesign/water-heater-hero.webp', href: '/services/water-heaters' },
  { title: 'Drain Cleaning', Icon: Droplets, desc: 'Professional drain and sewer cleaning', image: '/images/redesign/drain-hero.webp', href: '/services/drain-cleaning' },
  { title: 'Trenchless Pipe Repair', Icon: Wrench, desc: 'Advanced trenchless pipe repair solutions', image: '/images/redesign/trenchless-hero.webp', href: '/services/trenchless' },
  { title: 'Residential', Icon: Home, desc: 'Complete residential plumbing services', image: '/images/redesign/tech-kitchen-sink.webp', href: '/services/residential' },
  { title: 'Commercial', Icon: Building2, desc: 'Professional commercial plumbing services', image: '/images/redesign/commercial-hero.webp', href: '/services/commercial' },
];

const moreServices = [
  { name: 'Sewer Line Repair', href: '/services/sewer-line-repair' },
  { name: 'Leak Detection', href: '/services/leak-detection' },
  { name: 'Sump Pumps', href: '/services/sump-pump' },
  { name: 'Hydro Jetting', href: '/services/hydro-jetting' },
  { name: 'Camera Inspections', href: '/services/camera-inspections' },
  { name: 'Backflow Testing', href: '/services/backflow-testing' },
  { name: 'Dye Testing', href: '/services/dye-testing' },
  { name: 'Gas Lines', href: '/services/gas-lines' },
  { name: 'Excavation', href: '/services/excavation' },
  { name: 'Toilet Repair', href: '/services/toilets' },
  { name: 'Pool Plumbing', href: '/services/pools' },
];

const trustItems = [
  '24/7 Emergency Service',
  'Licensed & Insured',
  'Allegheny County Master Plumber',
  'NASSCO Certified',
  'ASSE Backflow Certified',
  'DOT Gas Certified',
  `${reviewsData.aggregate.ratingValue}★ on Google`,
];

const reasons = [
  { Icon: Clock, title: '24/7 Availability', body: "Plumbing emergencies don't wait for business hours. We're here when you need us most." },
  { Icon: Shield, title: 'Licensed & Insured', body: 'Fully licensed and insured for your protection and peace of mind.' },
  { Icon: Star, title: 'Quality Work', body: 'Professional workmanship backed by our satisfaction guarantee.' },
];

/** The client's broadcast-style lower third, rebuilt in HTML so it stays crisp and clickable. */
function LowerThird() {
  return (
    <div className="relative hidden h-[88px] overflow-hidden bg-navy md:flex">
      <div className="relative flex w-[300px] shrink-0 items-center bg-white pl-8 [clip-path:polygon(0_0,85%_0,100%_100%,0_100%)]">
        <Image src="/logo/mmp-logo.png" alt="" width={800} height={441} className="h-14 w-auto" />
      </div>
      <div aria-hidden="true" className="absolute inset-y-0 left-[255px] w-[14px] bg-brand [clip-path:polygon(0_0,40%_0,100%_100%,60%_100%)]" />
      <a href={`tel:${globals.business_phone}`} className="group flex flex-col justify-center pl-14 pr-10">
        <span className="text-xs font-bold tracking-[0.15em] text-brand-light">CALL TODAY</span>
        <span className="font-display text-3xl font-extrabold text-white group-hover:text-brand-light">{globals.business_phone}</span>
      </a>
      <div aria-hidden="true" className="my-5 w-px bg-white/30" />
      <div className="hidden flex-col justify-center px-10 lg:flex">
        <span className="text-xs font-bold tracking-[0.15em] text-brand-light">VISIT US ONLINE</span>
        <span className="font-display text-xl font-bold text-white">MeyersPlumbing.net</span>
      </div>
      <div className="ml-auto hidden items-center gap-3 pr-8 xl:flex">
        <span className="flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
          ))}
        </span>
        <span className="text-sm font-semibold text-white">
          {reviewsData.aggregate.ratingValue} · {reviewsData.aggregate.reviewCount}+ Google reviews
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { ratingValue, reviewCount } = reviewsData.aggregate;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/redesign/hero-poster.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero-720.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/videos/hero-1080.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, rgba(7,24,36,0.92) 0%, rgba(7,24,36,0.75) 40%, rgba(7,24,36,0.2) 75%, rgba(7,24,36,0.1) 100%)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-center px-4 py-20 lg:min-h-[720px]">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow-light">Greater Pittsburgh&apos;s Licensed Plumbers</span>
            <h1 className="mt-5 text-[2.6rem] font-black leading-[1.02] sm:text-6xl lg:text-7xl">
              24/7 Emergency
              <span className="block text-brand">Plumbing Services</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-200 sm:text-xl">
              Licensed, insured, and ready to solve your plumbing problems day or night.
              Fast response times and quality workmanship guaranteed.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`tel:${globals.business_phone}`} className="btn btn-call text-lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>Call Now: {globals.business_phone}</span>
              </a>
              <BookOnlineButton className="btn btn-brand text-lg" />
              <Link href="/contact" className="btn btn-ghost hidden text-lg sm:inline-flex">
                Schedule Service
              </Link>
            </div>

            <Link
              href="/reviews"
              className="mt-8 inline-flex items-center gap-4 rounded-xl bg-white/10 px-5 py-3 ring-1 ring-white/20 backdrop-blur-md transition-colors hover:bg-white/15"
            >
              <span className="font-display text-4xl font-black">{ratingValue}</span>
              <span>
                <span className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </span>
                <span className="text-sm font-semibold text-gray-200">{reviewCount}+ verified Google reviews</span>
              </span>
            </Link>
          </div>
        </div>

        <div className="relative z-10">
          <LowerThird />
        </div>
      </section>

      {/* Credentials marquee */}
      <div className="overflow-hidden bg-brand py-3.5 text-white">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-sm font-extrabold uppercase tracking-[0.15em]">
          {[...trustItems, ...trustItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-navy" />
            </span>
          ))}
        </div>
      </div>

      {/* Reviews callout / stats */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-gray-100 px-4 md:grid-cols-4 md:divide-x">
          {[
            { value: ratingValue, label: 'Star Google Rating' },
            { value: `${reviewCount}+`, label: 'Verified Reviews' },
            { value: '24/7', label: 'Emergency Response' },
            { value: '19', label: 'Plumbing Services' },
          ].map((s) => (
            <div key={s.label} className="px-4 py-7 text-center md:py-10">
              <p className="font-display text-4xl font-black text-navy md:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">What we do</span>
              <h2 className="mt-3 text-4xl font-extrabold text-navy md:text-5xl">Our Plumbing Services</h2>
              <p className="mt-4 text-lg text-gray-600">
                From a dripping faucet to a collapsed sewer line, one licensed team handles it all — and treats your home like our own.
              </p>
            </div>
            <Link href="/contact" className="btn btn-navy self-start md:self-auto">
              Schedule Service <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map(({ title, Icon, desc, image, href }, index) => (
              <Link
                key={href}
                href={href}
                className="group relative flex h-[290px] flex-col md:h-[360px] justify-end overflow-hidden rounded-2xl bg-navy shadow-lg ring-1 ring-black/5"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />
                <span className="absolute right-5 top-5 font-display text-sm font-extrabold text-white/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="relative p-7">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white shadow-lg transition-transform group-hover:-translate-y-1">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-extrabold text-white">{title}</h3>
                  <p className="mt-1 text-gray-300">{desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-brand-light">
                    Learn More <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-bold uppercase tracking-wider text-gray-500">Also:</span>
            {moreServices.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-gray-200 transition-colors hover:bg-navy hover:text-white"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-28">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 lg:grid-cols-2">
          <div className="relative">
            <div aria-hidden="true" className="wrap-stripes absolute -bottom-5 -left-5 h-40 w-40 rounded-2xl" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster="/images/redesign/tech-carrying-bag.webp"
                aria-hidden="true"
              >
                <source src="/videos/tech-walk.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute -right-3 bottom-8 rounded-xl bg-white px-5 py-4 text-navy shadow-2xl sm:-right-6">
              <p className="font-display text-3xl font-black">{ratingValue}<span className="text-brand">★</span></p>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">{reviewCount}+ Google reviews</p>
            </div>
          </div>

          <div>
            <span className="eyebrow eyebrow-light">The Meyers difference</span>
            <h2 className="mt-3 text-4xl font-extrabold md:text-5xl">Why Choose M. Meyers Plumbing?</h2>
            <div className="mt-10 space-y-6">
              {reasons.map(({ Icon, title, body }) => (
                <div key={title} className="flex gap-5 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold">{title}</h3>
                    <p className="mt-1 text-gray-300">{body}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/about" className="mt-10 inline-flex items-center gap-2 font-bold text-brand-light hover:text-white">
              Meet the team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <Certifications />

      {/* Testimonials */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center">
            <span className="eyebrow">From our neighbors</span>
            <h2 className="mt-3 text-4xl font-extrabold text-navy md:text-5xl">What Our Customers Say</h2>
            <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-gray-50 px-5 py-2 ring-1 ring-gray-200">
              <span className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                ))}
              </span>
              <span className="font-semibold text-gray-700">
                {ratingValue} stars · {reviewCount}+ Google reviews
              </span>
            </div>
          </div>
          <div className="mt-12">
            <ReviewsWidget />
          </div>
          <div className="mt-10 text-center">
            <Link href="/reviews" className="btn btn-navy text-lg">
              Read All {reviewCount}+ Reviews <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Compact Contact Form */}
      <section className="relative w-full py-20">
        <div className="absolute inset-0">
          <Image
            src="/images/redesign/van-bridge.webp"
            alt="M. Meyers Plumbing service van crossing a Pittsburgh bridge"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-navy-deep/85" />
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center text-white">
            <span className="eyebrow eyebrow-light">Get on the schedule</span>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-semibold text-gray-200">
              {['Licensed & insured', 'Residential & commercial', 'Serving Greater Pittsburgh'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <CompactContactForm />
        </div>
      </section>
    </div>
  );
}
