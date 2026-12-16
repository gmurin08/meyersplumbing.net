import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import serviceAreaContent from '@/data/service-area-content';

/**
 * Town-specific copy for a service-area page, pulled from
 * src/data/service-area-content.js. Renders nothing if the town has no entry,
 * so it is safe to drop onto any town page before its copy is written.
 */
export default function LocalAreaContent({ slug }) {
  const area = serviceAreaContent[slug];
  if (!area) return null;

  return (
    <section className="border-b border-gray-100 bg-white py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <span className="eyebrow">Plumbing in {area.name}</span>
          <h2 className="mt-3 text-3xl font-extrabold text-navy md:text-4xl">{area.heading}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-gray-700">
            {area.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {area.services?.length > 0 && (
          <aside className="self-start rounded-2xl bg-navy p-7 text-white">
            <h3 className="text-lg font-extrabold">Popular services in {area.name}</h3>
            <ul className="mt-5 divide-y divide-white/10">
              {area.services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group flex items-center justify-between py-3 font-semibold text-gray-200 hover:text-white"
                  >
                    <span>{s.label} in {area.name}</span>
                    <ArrowRight className="h-4 w-4 text-brand transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </section>
  );
}
