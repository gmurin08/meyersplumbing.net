import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Coraopolis PA',
  description: 'Professional plumbing services in Coraopolis, PA. Emergency plumber serving Coraopolis residential and commercial properties near Pittsburgh International Airport with fast, reliable service.',
  keywords: 'plumber Coraopolis PA, Coraopolis plumbing services, emergency plumber Coraopolis, water heater repair Coraopolis, drain cleaning Coraopolis',
  alternates: {
    canonical: '/service-areas/coraopolis'
  }
};

export default function CoraopolisServicePage() {
  const neighborhoods = [
    'Coraopolis Borough', 'Heights Area', 'Montour Trail Area', 'Fifth Avenue',
    'State Avenue', 'Mill Street', 'Ferree Street', 'Vance Avenue',
    'Neville Island', 'Moon Township Border', 'Airport Corridor'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Coraopolis area residents'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for Coraopolis homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for Coraopolis businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Coraopolis", href: "/service-areas/coraopolis" }
      ]} />
      <PageHero
        eyebrow="Serving Coraopolis, PA"
        title="Plumber in"
        highlight="Coraopolis, PA"
        subtitle="Trusted plumbing services for Coraopolis borough. Fast response times and quality workmanship for your home or business."
        image="/images/redesign/tech-carrying-bag.webp"
        imageAlt="Coraopolis plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Coraopolis</span>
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
              Coraopolis Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Situated near Pittsburgh International Airport, Coraopolis features a mix
              of classic borough homes and growing commercial properties. We provide
              dependable plumbing service to this thriving community.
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
                Local Coraopolis Plumbers
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Coraopolis borough sits along the Ohio River with a rich industrial
                heritage. Many homes date back decades, featuring older pipe materials
                and plumbing layouts that require specialized knowledge. Our team
                understands these systems inside and out.
              </p>

              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Coraopolis?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Local plumbers who know Coraopolis well</li>
                  <li>• Quick response throughout the borough</li>
                  <li>• Experience with older borough homes</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Coraopolis Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of Coraopolis borough and neighboring communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="coraopolis" />

      {/* Common Coraopolis Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Coraopolis Plumbing Solutions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Older Borough Homes</h3>
              <p className="text-gray-600">
                Many Coraopolis homes have aging galvanized or cast iron pipes that
                need upgrading. We replace outdated plumbing while preserving the
                character of your home.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Sewer Line Repairs</h3>
              <p className="text-gray-600">
                The borough's older sewer infrastructure can lead to backups and
                line damage. We provide expert sewer repair and replacement services
                throughout Coraopolis.
              </p>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Commercial Plumbing</h3>
              <p className="text-gray-600">
                From shops along Fifth Avenue to businesses near the airport corridor,
                we handle commercial plumbing needs for Coraopolis properties.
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
            Need a Plumber in Coraopolis?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            For reliable plumbing service in Coraopolis borough, trust our experienced
            team to handle all your residential and commercial plumbing needs.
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
