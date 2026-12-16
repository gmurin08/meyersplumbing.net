import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Upper St. Clair PA',
  description: 'Professional plumbing services in Upper St. Clair, PA. Emergency plumber serving Upper St. Clair luxury homes and commercial properties.',
  keywords: 'plumber Upper St Clair PA, Upper St Clair plumbing services, emergency plumber Upper St Clair, water heater repair Upper St Clair, luxury home plumbing',
  alternates: {
    canonical: '/service-areas/upper-st-clair'
  }
};

export default function UpperStClairServicePage() {
  const neighborhoods = [
    'Upper St. Clair Township', 'Boyce Park', 'Rolling Hills',
    'McLaughlin Run Road', 'Clifton Road', 'Old Clairton Road',
    'Village of Upper St. Clair', 'St. Clair Country Club', 'Peterswood'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Upper St. Clair properties'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Luxury Home Plumbing',
      description: 'Specialized service for Upper St. Clair\'s upscale homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Services',
      description: 'Professional plumbing for Upper St. Clair businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Upper St. Clair", href: "/service-areas/upper-st-clair" }
      ]} />
      <PageHero
        eyebrow="Serving Upper St. Clair, PA"
        title="Plumber in"
        highlight="Upper St. Clair, PA"
        subtitle="Exceptional plumbing services for Upper St. Clair's luxury homes and businesses. Professional service that matches your community's high standards."
        image="/images/redesign/tech-carrying-bag.webp"
        imageAlt="Upper St. Clair plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Upper St. Clair</span>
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
              Upper St. Clair Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upper St. Clair's distinguished community deserves the finest plumbing services. 
              We deliver premium solutions for this exclusive South Hills township.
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
                Upper St. Clair Luxury Plumbing
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Upper St. Clair is home to some of the finest residences in western Pennsylvania. 
                Our plumbing services are designed to meet the exacting standards of this 
                prestigious community, from custom installations to emergency repairs.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Upper St. Clair?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Premium service for luxury homes</li>
                  <li>• Experience with high-end plumbing systems</li>
                  <li>• Discretion and professionalism</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Upper St. Clair Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of Upper St. Clair Township and surrounding areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="upper-st-clair" />

      {/* Common Upper St. Clair Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Upper St. Clair Plumbing Specialties
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Custom Installations</h3>
              <p className="text-gray-600">
                Bespoke plumbing installations for Upper St. Clair's luxury homes, 
                including designer fixtures and custom bathroom suites.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Master Suite Plumbing</h3>
              <p className="text-gray-600">
                Specialized plumbing for luxury master bathrooms, including 
                steam showers, jetted tubs, and heated floors.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Pool & Spa Systems</h3>
              <p className="text-gray-600">
                Professional plumbing for pools, spas, and outdoor kitchens 
                that complement Upper St. Clair's luxury lifestyle.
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
            Need a Plumber in Upper St. Clair?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            For the finest plumbing service in Upper St. Clair, trust our team 
            to deliver the exceptional quality your luxury home deserves.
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