import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Wrench } from 'lucide-react';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PageHero from '@/components/sections/PageHero';

export const metadata = {
  title: 'Plumbing Services in Pittsburgh, PA',
  description:
    'Every plumbing service M. Meyers Plumbing offers in Pittsburgh and the surrounding suburbs: emergency repairs, water heaters, drain cleaning, sewer and gas lines, trenchless repair, backflow testing and more.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Plumbing Services in Pittsburgh, PA | Matt Meyers Plumbing',
    description:
      'Emergency repairs, water heaters, drain cleaning, sewer and gas lines, trenchless repair and more across Greater Pittsburgh.',
    url: 'https://meyersplumbing.net/services',
  },
};

const groups = [
  {
    heading: 'Emergency & General Plumbing',
    items: [
      { name: 'Emergency Services', href: '/services/emergency-services', image: '/images/redesign/emergency-hero.webp', desc: 'Burst pipes, sewage backups and no-water calls, answered 24/7.' },
      { name: 'Residential Plumbing', href: '/services/residential', image: '/images/redesign/tech-kitchen-sink.webp', desc: 'Kitchens, bathrooms, fixtures and whole-home plumbing.' },
      { name: 'Commercial Plumbing', href: '/services/commercial', image: '/images/redesign/commercial-hero.webp', desc: 'Offices, retail, healthcare and industrial properties.' },
      { name: 'Leak Detection', href: '/services/leak-detection', image: '/images/redesign/leak-hero.webp', desc: 'Find hidden and slab leaks before they cause damage.' },
      { name: 'Toilet Repair', href: '/services/toilets', image: '/images/redesign/toilet-hero.webp', desc: 'Running, clogged and leaking toilets repaired or replaced.' },
      { name: 'Gas Lines', href: '/services/gas-lines', image: '/images/redesign/gas-hero.webp', desc: 'Gas line installation, repair and leak response.' },
    ],
  },
  {
    heading: 'Water Heaters',
    items: [
      { name: 'Water Heaters', href: '/services/water-heaters', image: '/images/redesign/water-heater-hero.webp', desc: 'Tank, tankless and hybrid water heater service.' },
      { name: 'Water Heater Repair', href: '/services/water-heater-repair', image: '/images/redesign/water-heater-detail.webp', desc: 'No hot water, leaks, noises and pilot problems.' },
      { name: 'Water Heater Installation', href: '/services/water-heater-installation', image: '/images/redesign/water-heater-hero.webp', desc: 'Replacement and new installs, permits included.' },
    ],
  },
  {
    heading: 'Drains & Sewer',
    items: [
      { name: 'Drain Cleaning', href: '/services/drain-cleaning', image: '/images/redesign/drain-hero.webp', desc: 'Clogs and slow drains cleared and kept clear.' },
      { name: 'Hydro Jetting', href: '/services/hydro-jetting', image: '/images/redesign/hydro-hero.webp', desc: 'High-pressure cleaning for grease, scale and roots.' },
      { name: 'Camera Inspections', href: '/services/camera-inspections', image: '/images/redesign/camera-hero.webp', desc: 'Video inspection of drain and sewer lines.' },
      { name: 'Sewer Line Repair', href: '/services/sewer-line-repair', image: '/images/redesign/sewer-hero.webp', desc: 'Sewer line repair and replacement.' },
      { name: 'Trenchless Repair', href: '/services/trenchless', image: '/images/redesign/trenchless-hero.webp', desc: 'Pipe bursting and CIPP lining with minimal digging.' },
      { name: 'Excavation', href: '/services/excavation', image: '/images/redesign/sewer-detail.webp', desc: 'Plumbing excavation for line replacement and repair.' },
      { name: 'Sump Pumps', href: '/services/sump-pump', image: '/images/redesign/sump-hero.webp', desc: 'Sump pump installation, repair and battery backups.' },
    ],
  },
  {
    heading: 'Testing & Specialty',
    items: [
      { name: 'Backflow Testing', href: '/services/backflow-testing', image: '/images/redesign/backflow-hero.webp', desc: 'Certified backflow testing and compliance reporting.' },
      { name: 'Dye Testing', href: '/services/dye-testing', image: '/images/redesign/dye-hero.webp', desc: 'Trace leaks, cross-connections and drainage issues.' },
      { name: 'Pool Plumbing', href: '/services/pools', image: '/images/pools/pool_1.webp', desc: 'Pool installation and pool plumbing.' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      <Breadcrumbs items={[
        { label: 'Home', href: '/' },
        { label: 'Services', href: '/services' },
      ]} />

      <PageHero
        eyebrow="Pittsburgh Plumbing Services"
        title="Plumbing"
        highlight="Services"
        subtitle="Every service we offer across Pittsburgh and the surrounding suburbs, from emergency repairs to sewer replacement. Pick a service to learn more, or call and we'll point you in the right direction."
        icon={Wrench}
        image="/images/redesign/van-street.webp"
        imageAlt="M. Meyers Plumbing service van parked on a Pittsburgh street"
        callLabel="Call"
        secondary={{ href: '/contact', label: 'Schedule Service' }}
        showBook
      />

      {groups.map((group, gi) => (
        <section key={group.heading} className={gi % 2 ? 'bg-white py-16' : 'bg-gray-50 py-16'}>
          <div className="mx-auto max-w-7xl px-4">
            <span className="eyebrow">{String(gi + 1).padStart(2, '0')}</span>
            <h2 className="mt-3 text-3xl font-extrabold text-navy md:text-4xl">{group.heading}</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-brand/40"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={s.image}
                      alt={s.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="flex items-center justify-between text-xl font-extrabold text-navy">
                      {s.name}
                      <ArrowUpRight className="h-5 w-5 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </h3>
                    <p className="mt-2 text-gray-600">{s.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
