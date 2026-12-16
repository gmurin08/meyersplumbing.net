'use client'
import { Award, Users, Clock, Shield, Wrench, Heart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import ServiceAreas from '@/components/sections/ServiceAreas';
import NumbersCounter from '@/components/ui/NumbersCounter';
import CompactContactForm from '@/components/forms/compact-contact';
import PageHero from '@/components/sections/PageHero';
import globals from '/globals.json';
export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <PageHero
        eyebrow="Serving Greater Pittsburgh"
        title="About"
        highlight="M. Meyers Plumbing"
        subtitle="Trusted plumbing expertise serving the Pittsburgh area with integrity and quality craftsmanship."
        image="/images/redesign/truck-real.webp"
        imageAlt="M. Meyers Plumbing company pickup truck"
        callLabel="Call"
        showBook={false}
      />

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow">Who we are</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  With over 20 years of hands-on plumbing experience, Matt Meyers has built M. Meyers Plumbing on the foundation of integrity, quality workmanship, and exceptional customer service. What started as a commitment to serving the local community has grown into a trusted plumbing business that treats every customer like family.
                </p>
                <p>
                  Our commitment to quality workmanship and honest service has earned us thousands of satisfied customers throughout the greater Pittsburgh area. We treat every home and business like our own, ensuring that each job is completed to the highest standards.
                </p>
                <p>
                  From emergency repairs to complete plumbing installations, we've seen it all and fixed it all. Our experience spans residential homes, commercial buildings, and everything in between.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-gray-200 rounded-2xl h-96 overflow-hidden shadow-xl ring-1 ring-gray-200">
                <Image
                  src="/images/redesign/van-driveway.webp"
                  alt="M. Meyers Plumbing service van ready to serve the Pittsburgh area"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Matt */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-1">
              <div className="relative h-96 lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200">
                <Image 
                  src='/images/portraits/matt.webp' 
                  fill
                  alt='Matthew Meyers, owner of Matt Meyers Plumbing'
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="order-2">
              <span className="eyebrow">The owner</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">Meet Matt Meyers</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Matt Meyers is a licensed Master Plumber with over 20 years of experience in the plumbing industry. With deep roots in the industry, Matt learned the trade from skilled professionals and has been dedicated to maintaining the high standards that M. Meyers Plumbing is known for.
                </p>
                <p>
                  Matt holds state certifications in residential and commercial plumbing, backflow prevention, and gas line installation. He stays current with the latest plumbing technologies and techniques through continuing education and industry training.
                </p>
 
              </div>
              <div className="mt-6 space-y-2">
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Licensed Master Plumber</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Fully Insured & Bonded</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">20+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="eyebrow">What we stand for</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Integrity</h3>
              <p className="text-gray-600">
                We believe in honest communication, fair pricing, and doing the right thing even when no one is watching. Your trust is our most valuable asset.
              </p>
            </div>
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Quality</h3>
              <p className="text-gray-600">
                Every job we complete meets our high standards for craftsmanship. We use quality materials and stand behind our work with comprehensive warranties.
              </p>
            </div>
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Service</h3>
              <p className="text-gray-600">
                We're available 24/7 for emergencies and always treat our customers with respect. Your satisfaction is our priority from start to finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* By the Numbers - Animated Counter */}
      <NumbersCounter />
      {/* Service Areas*/}
      
<ServiceAreas/> 

      {/* Compact Contact Form */}
      <div className="relative w-full py-8">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image 
            src="/images/redesign/van-street.webp"
            alt="M. Meyers Plumbing service van background"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-navy-deep/85"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <CompactContactForm />
        </div>
      </div>

      {/* Call to Action */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="eyebrow eyebrow-light">Get started</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">Ready to Experience the M. Meyers Difference?</h2>
          <p className="text-xl mb-8">
            Join thousands of satisfied customers who trust us with their plumbing needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`tel:${globals.business_phone}`}
              className="btn btn-call text-lg"
            >
              Call Today: {globals.business_phone}
            </a>
            <Link 
              href="/contact"
              className="btn btn-ghost text-lg"
            >
              Schedule Service
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}