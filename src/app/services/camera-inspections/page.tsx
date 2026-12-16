import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Camera, AlertTriangle, Shield, CheckCircle, Clock, Wrench, MapPinned, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Script from 'next/script';
import Link from 'next/link';
import ServiceSchema from '@/components/seo/ServiceSchema';
import globals from 'globals.json';
import PageHero from '@/components/sections/PageHero';

export const metadata = {
  title: 'Camera Inspections - Sewer & Drain Video Inspections',
  description: 'High-definition camera inspections for drains and sewer lines. Pinpoint blockages, breaks, and root intrusion fast. Emergency service available 24/7.',
  keywords: 'camera inspection, sewer camera, drain inspection, video inspection, emergency plumbing',
  openGraph: {
    title: 'Camera Inspections - Video Pipe Diagnostics',
    description: 'See exactly what is happening inside your pipes with high-definition camera inspections.',
    url: 'https://meyersplumbing.net/services/camera-inspections'
  },
  alternates: {
    canonical: '/services/camera-inspections'
  }
};

export default function CameraInspectionsPage() {
  const inspectionUses = [
    {
      title: 'Recurring Clogs',
      description: 'Identify the root cause of repeat backups and slow drains.',
      urgency: 'Urgent'
    },
    {
      title: 'Property Purchase',
      description: 'Confirm pipe condition before closing on a home or business.',
      urgency: 'Moderate'
    },
    {
      title: 'Suspected Breaks',
      description: 'Locate cracks, offsets, or collapsed sections fast.',
      urgency: 'Critical'
    },
    {
      title: 'Post-Repair Verification',
      description: 'Verify repairs, cleanouts, and lining work are complete.',
      urgency: 'Moderate'
    }
  ];

  const processSteps = [
    {
      step: '1',
      title: 'Prep & Access',
      description: 'We locate the best access point and protect your property.',
      icon: Shield
    },
    {
      step: '2',
      title: 'HD Camera Survey',
      description: 'We record the full line and capture problem areas in real time.',
      icon: Camera
    },
    {
      step: '3',
      title: 'Precise Mapping',
      description: 'We pinpoint depth and location to guide repairs or cleaning.',
      icon: MapPinned
    },
    {
      step: '4',
      title: 'Clear Recommendations',
      description: 'You get a clear plan and estimate with no guesswork.',
      icon: Wrench
    }
  ];

  const benefits = [
    'Pinpoint issues without destructive digging',
    'Speed up emergency response and repair times',
    'Verify trenchless and cleaning work',
    'Document line conditions for planning',
    'Reduce repeat clogs and surprises'
  ];

  const inspectionFindings = [
    {
      title: 'Root Intrusion',
      description: 'We locate root mass and determine if jetting or repair is needed.'
    },
    {
      title: 'Pipe Offsets or Breaks',
      description: 'See collapsed or shifted pipe sections before they become emergencies.'
    },
    {
      title: 'Grease & Scale Buildup',
      description: 'Assess how much buildup remains and where jetting will help most.'
    },
    {
      title: 'Bellies & Low Spots',
      description: 'Identify areas where water collects and causes recurring clogs.'
    }
  ];

  const faqs = [
    {
      question: 'Do I need to clean the line before inspection?',
      answer: 'Not always. We can often inspect first, then recommend cleaning if visibility is limited.'
    },
    {
      question: 'Will I get the footage?',
      answer: 'We can share key images and findings, and we document locations for repairs.'
    },
    {
      question: 'How long does a camera inspection take?',
      answer: 'Most inspections take 30-90 minutes depending on line length and access.'
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  const relatedServices = [
    {
      name: 'Hydro Jetting',
      href: '/services/hydro-jetting',
      description: 'Clear heavy buildup after inspection findings.'
    },
    {
      name: 'Trenchless Repair',
      href: '/services/trenchless',
      description: 'Repair damaged lines with minimal disruption.'
    },
    {
      name: 'Drain Cleaning',
      href: '/services/drain-cleaning',
      description: 'Fast relief for blockages and backups.'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Camera Inspections", href: "/services/camera-inspections" }
      ]} />
      <ServiceSchema serviceName="Sewer Camera Inspections" serviceDescription="High-definition video pipe inspection to diagnose problems inside sewer and drain lines without digging." serviceUrl="/services/camera-inspections" />
      <Script
        id="camera-inspections-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero */}
      <PageHero
        eyebrow="Pittsburgh Sewer Camera Inspections"
        title="Camera Inspections"
        subtitle="Know exactly what is happening inside your pipes before you dig, repair, or replace. Fast diagnostics with HD video."
        icon={Camera}
        callLabel="Emergency Service:"
        secondary={{ href: '/contact', label: 'Schedule Inspection' }}
        showBook
        image="/images/redesign/camera-hero.webp"
        imageAlt="Plumber performing a sewer camera inspection"
      />

      {/* Alert Banner */}
      <section className="py-4 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-4">
            <AlertTriangle className="h-5 w-5 text-brand" />
            <p className="font-medium">Emergency-ready diagnostics for sewer backups and line failures.</p>
          </div>
        </div>
      </section>

      {/* Intro + Image */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative bg-gray-200 rounded-2xl h-96 overflow-hidden shadow-lg ring-1 ring-gray-200">
                <Image
                  src="/images/redesign/camera-detail.webp"
                  alt="Drain line camera inspection monitor view"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="eyebrow">Why inspect</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">Fast Answers Without the Guesswork</h2>
              <p className="text-gray-700 mb-6">
                Our camera inspections locate blockages, root intrusion, and structural problems with precision. You get clear answers and a focused repair plan.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* When to Inspect */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">When to inspect</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">When a Camera Inspection Makes Sense</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {inspectionUses.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl ring-1 ring-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-extrabold text-navy">{item.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.urgency === 'Critical' ? 'bg-red-100 text-red-800' :
                    item.urgency === 'Urgent' ? 'bg-orange-100 text-orange-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.urgency}
                  </span>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">Our process</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Our Inspection Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center bg-gray-50 p-6 rounded-2xl ring-1 ring-gray-200">
                <div className="bg-brand p-4 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-sm font-bold text-brand-dark mb-2">Step {step.step}</div>
                <h3 className="text-lg font-extrabold text-navy mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Findings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">Common findings</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">What We Commonly Find</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {inspectionFindings.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl ring-1 ring-gray-200">
                <h3 className="text-xl font-extrabold text-navy mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">FAQ</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Camera Inspection FAQs</h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-2xl ring-1 ring-gray-200">
                <h3 className="text-lg font-extrabold text-navy mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="relative overflow-hidden py-16 bg-navy text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-24 top-0 h-full w-72 opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <AlertTriangle className="h-14 w-14 mx-auto mb-4 text-yellow-300" />
          <span className="eyebrow eyebrow-light">Fast response</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">Sewer Backup? Get Answers Fast.</h2>
          <p className="text-xl text-gray-300 mb-8">
            We can inspect, locate, and help resolve the issue quickly—any time, day or night.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${globals.business_phone}`}
              className="btn btn-call text-lg"
            >
              Call Now: {globals.business_phone}
            </a>
            <Link
              href="/contact"
              className="btn btn-ghost text-lg"
            >
              Schedule Inspection
            </Link>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">Related services</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-10 text-navy">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((service, index) => (
              <Link key={index} href={service.href} className="group bg-white ring-1 ring-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-extrabold text-navy group-hover:text-brand-dark">{service.name}</h3>
                  <ArrowRight className="h-4 w-4 text-brand" />
                </div>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
