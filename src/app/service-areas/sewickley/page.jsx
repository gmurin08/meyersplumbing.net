import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Sewickley PA',
  description: 'Professional plumbing services in Sewickley, PA. Emergency plumber serving historic Sewickley homes and businesses along the Ohio River.',
  keywords: 'plumber Sewickley PA, Sewickley plumbing services, emergency plumber Sewickley, water heater repair Sewickley, drain cleaning Sewickley',
  alternates: {
    canonical: '/service-areas/sewickley'
  }
};

export default function SewickleyServicePage() {
  const neighborhoods = [
    'Sewickley Heights', 'Edgeworth', 'Glen Osborne', 'Sewickley Hills',
    'Haysville', 'Fair Oaks', 'Backbone', 'Little Sewickley Creek',
    'Ohio River Boulevard', 'Broad Street', 'Beaver Street'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Sewickley area properties'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Historic Home Plumbing',
      description: 'Specialized service for Sewickley\'s historic homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Services',
      description: 'Professional plumbing for Sewickley businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Sewickley", href: "/service-areas/sewickley" }
      ]} />
      <PageHero
        eyebrow="Serving Sewickley, PA"
        title="Plumber in"
        highlight="Sewickley, PA"
        subtitle="Expert plumbing services for Sewickley's historic community along the Ohio River. Specializing in both classic and modern plumbing systems."
        image="/images/redesign/van-bridge-2.webp"
        imageAlt="Sewickley plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Sewickley</span>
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
              Sewickley Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sewickley's charming historic homes and tree-lined streets deserve plumbing 
              services that respect the community's character while providing modern reliability.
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
                Historic Sewickley Plumbing Specialists
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Sewickley's historic homes require plumbers who understand both heritage 
                preservation and modern convenience. Our team respects the character of 
                this Ohio River community while ensuring reliable plumbing systems.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Sewickley?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Experience with historic home plumbing</li>
                  <li>• Respectful approach to heritage properties</li>
                  <li>• Knowledge of Sewickley's unique challenges</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Sewickley Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving Sewickley and the surrounding Ohio River communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="sewickley" />

      {/* Common Sewickley Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Sewickley Plumbing Specialties
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Historic Home Updates</h3>
              <p className="text-gray-600">
                Carefully updating plumbing in Sewickley's historic homes while 
                preserving their character and meeting modern needs.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Pipe Restoration</h3>
              <p className="text-gray-600">
                Restoring and replacing aging pipes in older Sewickley homes, 
                often working with galvanized and cast iron systems.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Basement Solutions</h3>
              <p className="text-gray-600">
                Addressing basement plumbing challenges common in Sewickley's 
                river valley location, including drainage and sump pumps.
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
            Need a Plumber in Sewickley?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            Trust your Sewickley home to plumbers who understand and respect 
            the community's historic character while providing modern reliability.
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