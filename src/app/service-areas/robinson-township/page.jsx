import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Robinson Township PA',
  description: 'Professional plumbing services in Robinson Township, PA. Emergency plumber serving Robinson Township residential and commercial properties.',
  keywords: 'plumber Robinson Township PA, Robinson Township plumbing services, emergency plumber Robinson Township, water heater repair Robinson Township, drain cleaning Robinson Township',
  alternates: {
    canonical: '/service-areas/robinson-township'
  }
};

export default function RobinsonTownshipServicePage() {
  const neighborhoods = [
    'Robinson Town Centre', 'Settlers Ridge', 'Village of Pine',
    'Thornburg', 'Cross Creek', 'Valley Brook Farms', 'Parkway West',
    'McDonald Pike', 'Campbells Run', 'Beaver Grade Road'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: '24/7 emergency service for Robinson Township properties'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for Robinson Township homes'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for Robinson Township businesses'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Robinson Township", href: "/service-areas/robinson-township" }
      ]} />
      <PageHero
        eyebrow="Serving Robinson Township, PA"
        title="Plumber in"
        highlight="Robinson Township, PA"
        subtitle="Expert plumbing services for Robinson Township's growing community. Serving Settlers Ridge, Robinson Town Centre, and all surrounding areas."
        image="/images/redesign/tech-kitchen-sink.webp"
        imageAlt="Robinson Township plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Robinson Township</span>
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
              Robinson Township Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              As one of the fastest-growing areas in western Pennsylvania, Robinson Township 
              needs reliable plumbing services for both new and established properties.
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
                Robinson Township Plumbing Experts
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Robinson Township's modern developments and shopping centers require 
                experienced plumbers who understand both residential and commercial needs. 
                We've been serving this community through its remarkable growth.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Robinson Township?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Familiar with Robinson Township's modern infrastructure</li>
                  <li>• Quick response to Settlers Ridge and Town Centre</li>
                  <li>• Experience with new construction plumbing</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Robinson Township Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Serving all of Robinson Township's residential and commercial areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="robinson-township" />

      {/* Common Robinson Township Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Robinson Township Plumbing Specialties
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">New Home Plumbing</h3>
              <p className="text-gray-600">
                With ongoing development in Robinson Township, we provide complete 
                plumbing installation for new homes and townhouses.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Commercial Services</h3>
              <p className="text-gray-600">
                From retail shops at Robinson Town Centre to office buildings, 
                we handle all commercial plumbing needs in the township.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Modern Fixtures</h3>
              <p className="text-gray-600">
                We install and service the latest plumbing fixtures and technologies 
                that match Robinson Township's modern lifestyle.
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
            Need a Plumber in Robinson Township?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            Whether you're in Settlers Ridge or near the Town Centre, our Robinson Township 
            plumbers provide fast, professional service when you need it most.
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