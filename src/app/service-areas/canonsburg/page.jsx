import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Canonsburg PA',
  description: 'Professional plumbing services in Canonsburg, PA. Emergency plumber serving Canonsburg borough, North Strabane Township, and the Southpointe area with fast, reliable service.',
  keywords: 'plumber Canonsburg PA, Canonsburg plumbing services, emergency plumber Canonsburg, water heater repair Canonsburg, drain cleaning Canonsburg, Southpointe plumber',
  alternates: {
    canonical: '/service-areas/canonsburg'
  }
};

export default function CanonsburgServicePage() {
  const neighborhoods = [
    'Canonsburg Borough', 'Pike Street', 'Central Avenue', 'North Strabane Township',
    'Cecil Township', 'Southpointe', 'Chartiers Township', 'Houston Borough',
    'West Pike Street', 'Canonsburg Lake Area', 'Morganza Road Area'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Canonsburg area residents'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for Canonsburg homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for Canonsburg businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Canonsburg", href: "/service-areas/canonsburg" }
      ]} />
      <PageHero
        eyebrow="Serving Canonsburg, PA"
        title="Plumber in"
        highlight="Canonsburg, PA"
        subtitle="Trusted plumbing services for Canonsburg borough and surrounding townships. Fast response times and quality workmanship for your home or business."
        image="/images/redesign/van-bridge-2.webp"
        imageAlt="Canonsburg plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Canonsburg</span>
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
              Canonsburg Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Canonsburg is a historic borough with a vibrant mix of older homes and
              thriving new developments like Southpointe. We provide professional
              plumbing service for every type of property in the area.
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
                Local Canonsburg Plumbers
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Canonsburg's historic borough center features homes dating back over
                a century, while nearby North Strabane and Cecil Townships are home
                to modern developments and the Southpointe business park. Our team
                handles the full spectrum of plumbing systems in this diverse area.
              </p>

              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Canonsburg?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Local plumbers who know Canonsburg well</li>
                  <li>• Quick response throughout the borough</li>
                  <li>• Experience with historic and modern homes</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Canonsburg Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of Canonsburg borough and neighboring townships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="canonsburg" />

      {/* Common Canonsburg Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Canonsburg Plumbing Solutions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Historic Home Plumbing</h3>
              <p className="text-gray-600">
                Canonsburg's older borough homes often have original plumbing that
                needs careful updating. We modernize systems while preserving the
                integrity of these historic properties.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Commercial Services</h3>
              <p className="text-gray-600">
                From downtown Canonsburg shops to Southpointe office buildings, we
                provide comprehensive commercial plumbing maintenance, repair, and
                installation services.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Sewer & Drain Service</h3>
              <p className="text-gray-600">
                Canonsburg's mix of old clay sewer lines and modern connections means
                drain issues are common. We provide expert cleaning, repair, and
                replacement services.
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
            Need a Plumber in Canonsburg?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            For reliable plumbing service in Canonsburg borough and surrounding
            townships, trust our experienced team to handle all your plumbing needs.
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
