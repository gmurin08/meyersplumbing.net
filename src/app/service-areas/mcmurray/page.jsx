import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in McMurray PA',
  description: 'Professional plumbing services in McMurray, PA and Peters Township. Emergency plumber serving this upscale residential community with fast, reliable service.',
  keywords: 'plumber McMurray PA, McMurray plumbing services, emergency plumber McMurray, Peters Township plumber, water heater repair McMurray, drain cleaning McMurray',
  alternates: {
    canonical: '/service-areas/mcmurray'
  }
};

export default function McMurrayServicePage() {
  const neighborhoods = [
    'McMurray', 'Peters Township', 'Donaldson Crossroads', 'Valley Brook Country Club',
    'Waterdam Road Area', 'Bebout Road Area', 'Gallery of Shops Area',
    'East McMurray Road', 'Venetia Road Area', 'Thomas Road Area',
    'Peters Township Park Area'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for McMurray area residents'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for McMurray homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for McMurray businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "McMurray", href: "/service-areas/mcmurray" }
      ]} />
      <PageHero
        eyebrow="Serving McMurray, PA"
        title="Plumber in"
        highlight="McMurray, PA"
        subtitle="Trusted plumbing services for McMurray and Peters Township. Premium workmanship and reliable service for your home or business."
        image="/images/redesign/van-driveway.webp"
        imageAlt="McMurray plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in McMurray</span>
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
              McMurray Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              McMurray and Peters Township feature upscale homes and a growing
              community in Washington County. We provide premium plumbing services
              that match the quality of this outstanding residential area.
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
                Local McMurray Plumbers
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                McMurray's upscale homes in Peters Township often feature complex
                plumbing systems, multiple bathrooms, and high-end fixtures. Our team
                brings the expertise needed for larger residential properties and
                delivers the quality this community expects.
              </p>

              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for McMurray?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Experience with upscale residential systems</li>
                  <li>• Quick response across Peters Township</li>
                  <li>• High-end fixture installation expertise</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                McMurray Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of McMurray, Peters Township, and surrounding communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="mcmurray" />

      {/* Common McMurray Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            McMurray Plumbing Solutions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Custom Home Plumbing</h3>
              <p className="text-gray-600">
                McMurray's custom-built homes often feature multi-zone water heaters,
                radiant floor heating, and complex layouts. We design and maintain
                plumbing systems for homes of every size.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Fixture Installation</h3>
              <p className="text-gray-600">
                From luxury kitchen faucets to spa-style bathroom fixtures, we install
                premium plumbing products that complement McMurray's fine homes.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Whole-Home Repiping</h3>
              <p className="text-gray-600">
                As McMurray homes age, complete repiping ensures consistent water
                pressure and clean water throughout your home for years to come.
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
            Need a Plumber in McMurray?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            For reliable plumbing service in McMurray and Peters Township, trust our
            experienced team to handle all your residential and commercial plumbing needs.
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
