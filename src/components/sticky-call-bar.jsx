import { Phone } from 'lucide-react';
import globals from '/globals.json';
import BookOnlineButton from '@/components/book-online-button';

/**
 * Fixed call/schedule bar pinned to the bottom of the viewport on phones.
 * Hidden from md up, where the header already exposes the phone number and the
 * Book Online / Schedule Service CTAs.
 *
 * The tel: link needs no click handler — CallClickTracker's delegated listener
 * fires the call conversion for any tel: link on the page.
 */
export default function StickyCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-deep/95 backdrop-blur-sm shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center gap-2 px-4 py-3">
        <a
          href={`tel:${globals.business_phone}`}
          className="btn btn-call flex-[3] !px-4 !py-3.5"
        >
          <Phone className="h-5 w-5 shrink-0" />
          <span>Call Now</span>
        </a>
        <BookOnlineButton
          label="Book Online"
          className="btn btn-brand flex-[2] !px-4 !py-3.5"
        />
      </div>
    </div>
  );
}
