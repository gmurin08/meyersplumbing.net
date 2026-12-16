import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Phone, Clock, MapPin, Wrench, Home, Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import CTAButton from '@/components/ui/ctabtn';
import globals from '/globals.json';

export const metadata = {
  title: 'Plumber in Pittsburgh PA',
  description: 'Professional plumbing services in Pittsburgh, PA. Emergency plumber available 24/7 for repairs, installations, and maintenance. Serving all Pittsburgh neighborhoods.',
  keywords: 'plumber Pittsburgh PA, Pittsburgh plumbing services, emergency plumber Pittsburgh, Pittsburgh water heater repair, drain cleaning Pittsburgh',
  alternates: {
    canonical: '/service-areas/pittsburgh'
  }
};

export default function PittsburghServicePage() {
  const neighborhoods = [
    'Downtown', 'Oakland', 'Shadyside', 'Squirrel Hill', 'Lawrenceville',
    'Strip District', 'South Side', 'North Shore', 'East End', 'West End',
    'Bloomfield', 'Polish Hill', 'Troy Hill', 'Spring Garden', 'Garfield'
  ];

  const services = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Emergency Plumbing',
      description: 'Available 24/7 for urgent plumbing issues throughout Pittsburgh'
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: 'Residential Services',
      description: 'Complete plumbing solutions for Pittsburgh homes and apartments'
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Plumbing',
      description: 'Professional plumbing for Pittsburgh businesses and offices'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Pittsburgh", href: "/service-areas/pittsburgh" }
      ]} />
      <PageHero
        eyebrow="Serving Pittsburgh, PA"
        title="Plumber in"
        highlight="Pittsburgh, PA"
        subtitle="Professional plumbing services for all Pittsburgh neighborhoods. Emergency service available 24/7."
        image="/images/redesign/van-bridge.webp"
        imageAlt="Pittsburgh plumbing services"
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
              <span className="font-medium">24/7 Emergency Service in Pittsburgh</span>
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
              Pittsburgh Plumbing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From the North Shore to the South Side, we provide comprehensive plumbing 
              solutions for all Pittsburgh residents and businesses.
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
                Serving All Pittsburgh Neighborhoods
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Our experienced plumbers know Pittsburgh inside and out. Whether you're in 
                a historic home in Shadyside or a modern apartment in Downtown, we understand 
                the unique plumbing challenges that come with Pittsburgh's diverse architecture.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <h3 className="font-bold text-navy mb-3 flex items-center">
                  <MapPin className="h-5 w-5 text-brand mr-2" />
                  Why Choose Us for Pittsburgh Plumbing?
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Local Pittsburgh plumbers who know the area</li>
                  <li>• Fast response times to all Pittsburgh neighborhoods</li>
                  <li>• Experience with older Pittsburgh homes and buildings</li>
                  <li>• Emergency service available 24/7</li>
                  <li>• Licensed and insured in Pennsylvania</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-extrabold mb-4 text-navy">
                Pittsburgh Areas We Serve
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {neighborhoods.map((neighborhood, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg ring-1 ring-gray-200">
                    <span className="text-gray-700 font-medium">{neighborhood}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-4">
                Don't see your Pittsburgh neighborhood? We serve the entire city - 
                just give us a call!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="pittsburgh" />

      {/* Common Pittsburgh Plumbing Issues */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Common problems</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Common Pittsburgh Plumbing Problems
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Old Pipe Systems</h3>
              <p className="text-gray-600">
                Many Pittsburgh homes have aging galvanized or cast iron pipes that need 
                replacement or repair. We specialize in updating these older systems.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Basement Flooding</h3>
              <p className="text-gray-600">
                Pittsburgh's hilly terrain and heavy rains can cause basement flooding. 
                We provide sump pump installation and drainage solutions.
              </p>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-2xl ring-1 ring-gray-200 border-t-4 border-brand">
              <h3 className="text-xl font-extrabold mb-3 text-navy">Water Heater Issues</h3>
              <p className="text-gray-600">
                From repairs to full replacements, we handle all water heater services 
                for Pittsburgh homes, including tankless options.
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
            Need a Plumber in Pittsburgh?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
            Don't let plumbing problems disrupt your day. Our Pittsburgh plumbers 
            are ready to help with fast, reliable service.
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