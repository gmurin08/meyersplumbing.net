import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { MapPin, Phone, Clock, CheckCircle } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import LocalAreaContent from '@/components/sections/LocalAreaContent';
import Link from 'next/link';
import globals from '/globals.json';

export const metadata = {
  title: 'Oakdale Plumber - Local Emergency Plumbing Services',
  description: `Professional plumbing services in Oakdale, PA. Based locally at ${globals.business_address}, we provide 24/7 emergency plumbing, water heater repair, drain cleaning and more. Call ${globals.business_phone}`,
  keywords: 'Oakdale plumber, Oakdale plumbing, emergency plumber Oakdale PA, water heater repair Oakdale, drain cleaning Oakdale',
  openGraph: {
    title: 'Oakdale Plumber - Local Emergency Plumbing Services',
    description: `Professional plumbing services in Oakdale, PA. Based locally, we provide 24/7 emergency plumbing, water heater repair, drain cleaning and more.`,
    url: 'https://meyersplumbing.net/service-areas/oakdale',
  },
  alternates: {
    canonical: '/service-areas/oakdale'
  }
};

export default function OakdalePage() {
  const services = [
    'Emergency Plumbing Repairs',
    'Water Heater Installation & Repair', 
    'Drain Cleaning & Sewer Services',
    'Leak Detection & Pipe Repair',
    'Toilet & Fixture Installation',
    'Gas Line Services',
    'Residential & Commercial Plumbing',
    'Trenchless Pipe Repair'
  ];

  const whyChooseUs = [
    'Based right here in Oakdale at 161 Saddle Ridge Drive',
    'Fastest response times in the area',
    'Licensed, bonded & insured plumbing contractor',
    '24/7 emergency service availability',
    'Upfront pricing with no hidden fees',
    'Family-owned business serving our community'
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Oakdale", href: "/service-areas/oakdale" }
      ]} />
      <PageHero
        eyebrow="Serving Oakdale, PA"
        title="Oakdale's"
        highlight="Local Plumber"
        subtitle="Based right here in Oakdale, PA - Your trusted neighborhood plumbing experts"
        image="/images/redesign/van-home.webp"
        imageAlt="Oakdale plumber service area"
        callLabel="Call Now:"
        secondary={{ href: '/contact', label: 'Schedule Service' }}
        showBook={false}
      />

      {/* Local Advantage */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow">Local service</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">
                Your Local Oakdale Plumbing Company
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                When you need a plumber in Oakdale, PA, you want someone who knows the area, 
                understands local building codes, and can get to you fast. That's exactly what 
                you get with Matt Meyers Plumbing - we're based right here in Oakdale.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100 mb-6">
                <div className="flex items-center mb-3">
                  <MapPin className="h-6 w-6 text-brand mr-3" />
                  <h3 className="font-bold text-navy">Our Oakdale Location</h3>
                </div>
                <p className="text-gray-700">
                  <strong>Address:</strong> {globals.business_address}<br/>
                  <strong>City:</strong> {globals.business_city}, {globals.business_state} {globals.business_zip}
                </p>
              </div>

              <div className="flex items-center text-blue-600 font-semibold">
                <Clock className="h-5 w-5 mr-2" />
                <span>Available 24/7 for Emergency Service</span>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-2xl ring-1 ring-gray-200">
              <h3 className="text-xl font-extrabold mb-4 text-navy">Why Choose Local?</h3>
              <ul className="space-y-3">
                {whyChooseUs.map((reason, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">What we do</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Complete Plumbing Services in Oakdale
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl ring-1 ring-gray-200 hover:shadow-lg transition-shadow">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-brand mr-3 flex-shrink-0" />
                  <h3 className="text-lg font-bold text-navy">{service}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-6">
              From routine maintenance to emergency repairs, we handle all your plumbing needs in Oakdale and surrounding areas.
            </p>
            <Link 
              href="/services"
              className="btn btn-navy"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Local content (src/data/service-area-content.js) */}
      <LocalAreaContent slug="oakdale" />

      {/* Emergency CTA */}
      <section className="relative overflow-hidden py-16 md:py-20 bg-navy text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="eyebrow eyebrow-light">Emergency service</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">
            Plumbing Emergency in Oakdale?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Don't wait! We're just minutes away and available 24/7 for emergency plumbing service.
          </p>
          <a 
            href={`tel:${globals.business_phone}`}
            className="btn btn-call text-lg"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>Call Now: {globals.business_phone}</span>
          </a>
        </div>
      </section>

      {/* Local Area Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Our community</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Serving Oakdale & Surrounding Communities
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-extrabold mb-2 text-navy">Oakdale Coverage</h3>
              <p className="text-gray-600">
                Complete coverage throughout Oakdale, including residential neighborhoods and commercial districts.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-brand w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-extrabold mb-2 text-navy">Fast Response</h3>
              <p className="text-gray-600">
                Being local means faster response times - usually within 30 minutes for emergency calls.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-brand w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-extrabold mb-2 text-navy">Local Knowledge</h3>
              <p className="text-gray-600">
                We know Oakdale's infrastructure, common plumbing issues, and local building requirements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}