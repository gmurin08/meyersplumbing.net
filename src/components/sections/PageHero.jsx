import Image from 'next/image';
import Link from 'next/link';
import { Phone, Star, ShieldCheck, Clock } from 'lucide-react';
import globals from '/globals.json';
import reviewsData from '@/data/reviews.json';
import BookOnlineButton from '@/components/book-online-button';

/**
 * Shared hero for service, area and info pages.
 *
 * Full-bleed photo on the right, navy fade on the left for the copy, and the
 * van-wrap diagonal slash between them. Pages keep their own wording and pass
 * it in; the visual treatment lives here so every page matches.
 *
 * @param {object}  props
 * @param {string}  [props.eyebrow]    small label above the title
 * @param {string}  props.title        H1 text
 * @param {string}  [props.highlight]  optional second line of the H1, shown in brand cyan
 * @param {string}  [props.subtitle]   supporting paragraph
 * @param {string}  [props.image]      background photo path
 * @param {string}  [props.imageAlt]
 * @param {any}     [props.icon]       lucide icon component shown beside the eyebrow
 * @param {string}  [props.callLabel]  text before the phone number on the call button
 * @param {{href: string, label: string}} [props.secondary] second link button
 * @param {boolean} [props.showBook]   show the Housecall Pro Book Online button (md+)
 * @param {boolean} [props.emergency]  tint the hero for emergency pages
 * @param {any}     [props.children]
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  image = '/images/redesign/van-street.webp',
  imageAlt = 'M. Meyers Plumbing service van',
  icon: Icon,
  callLabel = 'Call',
  secondary,
  showBook = true,
  emergency = false,
  children,
}) {
  const rating = reviewsData?.aggregate?.ratingValue;
  const reviewCount = reviewsData?.aggregate?.reviewCount;

  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0 lg:left-[38%]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover"
        />
      </div>

      {/* Copy-side fade: full wash on mobile, left-to-right on desktop */}
      <div className="absolute inset-0 bg-navy-deep/80 lg:hidden" />
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, #071824 0%, #071824 38%, rgba(7,24,36,0.85) 46%, rgba(7,24,36,0.25) 70%, rgba(7,24,36,0) 100%)',
        }}
      />
      {emergency && <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 to-transparent" />}

      {/* Van-wrap slash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[44%] hidden lg:block">
        <div className="absolute -inset-y-10 left-0 w-3 -skew-x-[22deg] bg-brand" />
        <div className="absolute -inset-y-10 left-6 w-1.5 -skew-x-[22deg] bg-white/70" />
        <div className="absolute -inset-y-10 left-11 w-1 -skew-x-[22deg] bg-brand/60" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[460px] max-w-7xl items-center px-4 py-16 md:min-h-[540px] md:py-20">
        <div className="max-w-xl">
          {eyebrow && (
            <div className="mb-5 flex items-center gap-3">
              {Icon && (
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/15 ring-1 ring-brand/40">
                  <Icon className="h-5 w-5 text-brand-light" aria-hidden="true" />
                </span>
              )}
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
            </div>
          )}

          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
            {title}
            {highlight && (
              <span className="mt-1 block text-brand">{highlight}</span>
            )}
          </h1>

          {subtitle && (
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-200">{subtitle}</p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`tel:${globals.business_phone}`} className="btn btn-call text-lg">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>{callLabel ? `${callLabel} ` : ''}{globals.business_phone}</span>
            </a>
            {secondary && (
              <Link href={secondary.href} className="btn btn-ghost text-lg">
                {secondary.label}
              </Link>
            )}
            {showBook && (
              <BookOnlineButton className="btn btn-brand hidden text-lg md:inline-flex" />
            )}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-gray-200">
            {rating && (
              <li className="flex items-center gap-2">
                <span className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </span>
                {rating} Google rating{reviewCount ? ` · ${reviewCount}+ reviews` : ''}
              </li>
            )}
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
              Licensed &amp; Insured
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand" aria-hidden="true" />
              24/7 Emergency Service
            </li>
          </ul>

          {children}
        </div>
      </div>

      <div aria-hidden="true" className="wrap-stripes relative z-10 h-2 bg-navy" />
    </section>
  );
}
