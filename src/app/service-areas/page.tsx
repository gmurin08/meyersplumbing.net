import { MapPin, Phone, Clock } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import ServiceAreaMap from '@/components/ui/ServiceAreaMap';
import CTAButton from '@/components/ui/ctabtn';

export const metadata = {
  title: 'Service Areas - Plumber Serving Pittsburgh & Western PA',
  description: 'M. Meyers Plumbing serves Pittsburgh, Oakdale, Moon Township, Robinson Township, Sewickley, Carnegie, Mt. Lebanon, Upper St. Clair, Peters Township & surrounding communities. 24/7 emergency plumbing.',
  keywords: 'plumber Pittsburgh, plumber Oakdale PA, plumber Moon Township, plumber Robinson Township, plumber Sewickley, plumber Carnegie, plumber Mt Lebanon, Western PA plumber',
  openGraph: {
    title: 'Service Areas - Matt Meyers Plumbing Pittsburgh',
    description: 'Professional plumbing services throughout western Pittsburgh and surrounding communities. Fast response times and 24/7 emergency service.',
    url: 'https://meyersplumbing.net/service-areas',
  },
  alternates: {
    canonical: '/service-areas'
  }
};

export default function ServiceAreasPage() {
  const serviceAreas = [
    {
      name: 'Pittsburgh',
      description: 'Western neighborhoods and downtown Pittsburgh area',
      coverage: 'Full service'
    },
    {
      name: 'Moon Township',
      description: 'Northwestern community near Pittsburgh International Airport',
      coverage: 'Full service'
    },
    {
      name: 'Robinson Township',
      description: 'Fast-growing western suburb',
      coverage: 'Full service'
    },
    {
      name: 'Sewickley',
      description: 'Historic Ohio River community',
      coverage: 'Full service'
    },
    {
      name: 'Coraopolis',
      description: 'Major population center near Pittsburgh International Airport',
      coverage: 'Full service'
    },
    {
      name: 'Carnegie',
      description: 'Southwestern Pittsburgh suburb',
      coverage: 'Full service'
    },
    {
      name: 'Bridgeville',
      description: 'Established southwestern community',
      coverage: 'Full service'
    },
    {
      name: 'Mt. Lebanon',
      description: 'Prestigious South Hills community',
      coverage: 'Full service'
    },
    {
      name: 'Upper St. Clair',
      description: 'Upscale residential community',
      coverage: 'Full service'
    },
    {
      name: 'Peters Township',
      description: 'Growing southwestern suburb',
      coverage: 'Full service'
    },
    {
      name: 'McMurray',
      description: 'Family-friendly residential area',
      coverage: 'Full service'
    },
    {
      name: 'Canonsburg',
      description: 'Historic Washington County seat',
      coverage: 'Full service'
    },
    {
      name: 'Bethel Park',
      description: 'Large South Hills community',
      coverage: 'Full service'
    },
    {
      name: 'Dormont',
      description: 'Historic streetcar suburb',
      coverage: 'Full service'
    },
    {
      name: 'Imperial',
      description: 'Rural community near Oakdale',
      coverage: 'Full service'
    },
    {
      name: 'Findlay Township',
      description: 'Rural township west of Pittsburgh',
      coverage: 'Full service'
    }
  ];

  return (
    <div>
      <PageHero
        eyebrow="Serving Western Pittsburgh"
        title="Our"
        highlight="Service Areas"
        subtitle="Comprehensive plumbing services throughout western Pittsburgh and surrounding communities"
        image="/images/redesign/van-bridge-2.webp"
        imageAlt="Service areas background"
        callLabel="Call"
        showBook={false}
      />

      {/* Coverage Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow">Where we work</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">Comprehensive Service Coverage</h2>
              <p className="text-lg text-gray-700 mb-6">
                Based in Oakdale, Matt Meyers Plumbing provides exceptional service throughout 
                western Pittsburgh and surrounding communities. Our strategic location ensures 
                rapid response times and comprehensive coverage across the region.
              </p>
              
              <div className="bg-blue-50 p-6 rounded-2xl ring-1 ring-blue-100">
                <div className="flex items-center mb-3">
                  <MapPin className="h-6 w-6 text-brand mr-3" />
                  <h3 className="font-bold text-navy">Service Coverage Area</h3>
                </div>
                <p className="text-gray-600">
                  From our Oakdale headquarters, we serve communities throughout western Pittsburgh, 
                  including the South Hills, Peters Township, McMurray, Canonsburg, Moon Township, 
                  Sewickley, Coraopolis, Robinson Township, and many other areas.
                </p>
              </div>
            </div>
            
            <div>
              <ServiceAreaMap />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Our communities</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">
            Communities We Serve
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-white rounded-2xl ring-1 ring-gray-200 p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-extrabold mb-2 text-navy">{area.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{area.description}</p>
                <div className="flex items-center">
                  <span className={`inline-block w-3 h-3 rounded-full mr-2 ${
                    area.coverage === 'Both locations' ? 'bg-navy' :
                    area.coverage === 'Primary hub' ? 'bg-red-500' :
                    area.coverage === 'Moon Township area' ? 'bg-green-500' : 'bg-brand'
                  }`}></span>
                  <span className="text-xs text-gray-500">{area.coverage}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Don't see your area listed? We may still be able to help! 
              Contact us to discuss service availability in your location.
            </p>
            <div className="flex justify-center">
              <CTAButton className="text-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Guarantee */}
      <section className="relative py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/redesign/van-street-2.webp')" }}
        />
        <div className="absolute inset-0 bg-navy-deep/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <span className="eyebrow eyebrow-light">Always nearby</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-10">Fast Response Times Guaranteed</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-brand">
                <Clock className="h-8 w-8" />
              </span>
              <h3 className="text-xl font-extrabold mb-2">Emergency Service</h3>
              <p className="text-gray-300">24/7 emergency response within our service areas</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-brand">
                <Phone className="h-8 w-8" />
              </span>
              <h3 className="text-xl font-extrabold mb-2">Quick Response</h3>
              <p className="text-gray-300">Same-day service available for most routine calls</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
              <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-brand">
                <MapPin className="h-8 w-8" />
              </span>
              <h3 className="text-xl font-extrabold mb-2">Local Coverage</h3>
              <p className="text-gray-300">Our central location ensures we're always nearby</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}