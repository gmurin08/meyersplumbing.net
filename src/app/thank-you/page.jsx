import { CheckCircle, Phone, Home } from 'lucide-react';
import Link from 'next/link';
import data from 'globals.json';

export const metadata = {
  title: 'Thank You - M. Meyers Plumbing',
  description: 'Thank you for contacting M. Meyers Plumbing. We\'ll get back to you within 24 hours.',
  alternates: {
    canonical: '/thank-you'
  },
  robots: {
    index: false,
    follow: true,
  }
};

export default function ThankYouPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-navy text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center md:py-20">
          <span className="eyebrow eyebrow-light">Message received</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold">Thank You!</h1>
          <p className="mt-4 text-xl max-w-2xl mx-auto text-gray-200">
            Your message has been received
          </p>
        </div>
        <div aria-hidden="true" className="wrap-stripes relative h-2 bg-navy" />
      </section>

      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-lg ring-1 ring-gray-200 text-center">
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy mb-4">
              We've Got Your Message!
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              Thank you for contacting M. Meyers Plumbing. One of our expert plumbers will review your request and get back to you within 24 hours.
            </p>
            
            <div className="bg-blue-50 ring-1 ring-blue-200 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-extrabold text-navy mb-3">
                Need Immediate Assistance?
              </h3>
              <p className="text-gray-700 mb-4">
                For emergency plumbing services, don't wait! Call us directly:
              </p>
              <a 
                href={`tel:${data.business_phone}`}
                className="btn btn-call whitespace-normal text-center"
              >
                <Phone className="h-5 w-5" />
                {data.business_phone} - Emergency Service
              </a>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-600">
                While you wait, you might want to:
              </p>
              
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
        </div>
      </section>
    </div>
  );
}