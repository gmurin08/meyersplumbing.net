import { CheckCircle, Phone, Home } from 'lucide-react';
import Link from 'next/link';
import data from 'globals.json';
import BookingConversion from '@/components/booking-conversion';

export const metadata = {
  title: 'Booking Confirmed - M. Meyers Plumbing',
  description: 'Thank you for booking with M. Meyers Plumbing. Your appointment request has been received.',
  alternates: {
    canonical: '/booking-complete'
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function BookingCompletePage() {
  return (
    <div>
      <BookingConversion />
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <span className="eyebrow eyebrow-light">Booking received</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold">You're Booked!</h1>
          <p className="mt-4 text-xl max-w-2xl mx-auto text-gray-200">
            Your appointment request has been received
          </p>
        </div>
        <div aria-hidden="true" className="wrap-stripes relative h-2 bg-navy" />
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-lg ring-1 ring-gray-200 text-center">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">
              Thanks for Booking with Us!
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              We've received your appointment request. You'll get a confirmation with your appointment details shortly, and our team will reach out if we need anything else before your visit.
            </p>
            
            <div className="bg-blue-50 ring-1 ring-blue-200 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-extrabold text-navy mb-3">
                Plumbing Emergency?
              </h3>
              <p className="text-gray-700 mb-4">
                If you can't wait for your appointment, call us directly — we're available 24/7:
              </p>
              <a 
                href={`tel:${data.business_phone}`}
                className="btn btn-call whitespace-normal text-center"
              >
                <Phone className="h-5 w-5" />
                {data.business_phone} - Emergency Service
              </a>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/services/residential"
                className="btn btn-brand"
              >
                Browse Our Services
              </Link>
              
              <Link 
                href="/"
                className="btn btn-navy"
              >
                <Home className="h-5 w-5" />
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
