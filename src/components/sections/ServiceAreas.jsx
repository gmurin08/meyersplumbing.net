'use client'
import Link from 'next/link'
import { MapPin } from 'lucide-react'

const ServiceAreas = () =>{
    return(<>
        
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <span className="eyebrow">Service areas</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Proudly Serving Pittsburgh and Surrounding Areas</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 text-center">
            {[
              'Pittsburgh', 'Moon Township', 'Robinson Township', 'Sewickley',
              'Coraopolis', 'Carnegie', 'Bridgeville', 'Mt. Lebanon',
              'Upper St. Clair', 'Peters Township', 'McMurray', 'Canonsburg',
              'Bethel Park', 'Dormont', 'Imperial', 'Findlay Township'
            ].map((area, index) => (
              <div key={index} className="flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-4 ring-1 ring-gray-200">
                <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="font-semibold text-navy">{area}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-600">
              Don't see your area listed? <Link href="/contact" className="font-bold text-brand-dark hover:text-navy">Contact us</Link> to see if we service your location.
            </p>
          </div>
        </div>
      </section>
    </>)
}

export default ServiceAreas