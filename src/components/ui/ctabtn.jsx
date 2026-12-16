import Link from 'next/link';
import { CalendarDays } from 'lucide-react';

/**
 * "Schedule Service" button that links to the contact page.
 * Used in the header and on every service-area page.
 */
export default function CTAButton({ className = '', label = 'Schedule Service' }) {
  return (
    <Link href="/contact" className={`btn btn-brand ${className}`}>
      <CalendarDays className="h-5 w-5" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
