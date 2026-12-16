import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Imperial PA',
  description: 'Professional plumbing services in Imperial, PA and North Fayette Township. Emergency plumber near Oakdale serving residential properties with fast, reliable service.',
  keywords: 'plumber Imperial PA, Imperial plumbing services, emergency plumber Imperial, North Fayette Township plumber, water heater repair Imperial, drain cleaning Imperial',
  alternates: {
    canonical: '/service-areas/imperial'
  }
};

export default function ImperialServicePage() {
  const neighborhoods = [
    'Imperial', 'North Fayette Township', 'Donaldson Crossroads', 'Hankey Farms',
    'North Branch', 'Santiago Road Area', 'Steubenville Pike', 'Oakdale Border',
    'Noblestown Road Area', 'Valley Brook Road', 'Cliff Mine Road Area'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Imperial area residents'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for Imperial homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for Imperial businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Imperial", href: "/service-areas/imperial" }
      ]} />
      <PageHero
        eyebrow="Serving Imperial, PA"
        title="Plumber in"
        highlight="Imperial, PA"
        subtitle="Trusted plumbing services for Imperial and North Fayette Township. Your nearby neighbor from Oakdale with fast response and quality work."
        image="/images/redesign/van-street.webp"
        imageAlt="Imperial plumbing services"
        callLabel="Call"
        secondary={{ href: '/contact', label: 'Schedule Service' }}
        showBook={false}
      />

      {/* Quick Contact Bar */}
      <section className="bg-navy text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <Clock className="h-5 w-5 text-brand" />
              <span className="font-medium">24/7 Emergency Service in Imperial</span>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="h-5 w-5 text-brand" />
              <a href={`tel:${globals.business_phone}`} className="font-bold text-lg hover:text-brand-light">
                {globals.business_phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="eyebrow">What we do</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4 text-navy">
              Imperial Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Imperial and North Fayette Township are right in our backyard. As your
              neighbors based in Oakdale, we provide the fastest response times and
              most reliable plumbing service in the area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-8 rounded-2xl bg-white ring-1 ring-gray-200 hover:shadow-lg transition-shadow">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-brand text-white">
                  {service.icon}
                </div>
                <h3 className="text-xl font-extrabold mb-3 text-navy">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Area Focus */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="eyebrow">Local service</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">
                Local Imperial Plumbers
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                The Imperial area has seen steady growth in North Fayette Township,
                with new housing developments alongside established rural properties.
                Whether you have a newer home in Hankey Farms or an older farmstead,
                we handle it all, including well pump and septic-connected systems.
              </p>

              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Imperial?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Based in nearby Oakdale for fast response</li>
                  <li>• Experience with rural and suburban homes</li>
                  <li>• Well pump and septic system knowledge</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Imperial Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of Imperial, North Fayette Township, and surrounding areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="imperial" />

      {/* Common Imperial Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Imperial Plumbing Solutions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Well & Pump Systems</h3>
              <p className="text-gray-600">
                Many Imperial properties rely on private wells. We service well
                pumps, pressure tanks, and water treatment systems to keep your
                water supply reliable and clean.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">New Construction</h3>
              <p className="text-gray-600">
                With North Fayette Township growing rapidly, we provide plumbing
                installation for new homes and renovations throughout the
                Imperial area.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Water Line Service</h3>
              <p className="text-gray-600">
                From rural water line connections to municipal supply repairs, we
                handle all water line work for Imperial and North Fayette Township
                properties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-navy text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <span className="eyebrow eyebrow-light">Get on the schedule</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">
            Need a Plumber in Imperial?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            For reliable plumbing service in Imperial and North Fayette Township,
            trust your Oakdale neighbors to handle all your plumbing needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${globals.business_phone}`}
              className="btn btn-call text-lg"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span>Call Now: {globals.business_phone}</span>
            </a>
            <div className="flex justify-center">
              <CTAButton className="text-lg" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
