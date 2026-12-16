import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Zap, Droplets, AlertTriangle, CheckCircle, Gauge, Wrench, Shield, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Script from 'next/script';
import Link from 'next/link';
import ServiceSchema from '@/components/seo/ServiceSchema';
import globals from 'globals.json';
import PageHero from '@/components/sections/PageHero';

export const metadata = {
  title: 'Hydro Jetting Services - High-Pressure Drain Cleaning',
  description: 'Powerful hydro jetting services to clear grease, scale, and heavy buildup. Emergency drain clearing available 24/7.',
  keywords: 'hydro jetting, high pressure drain cleaning, sewer jetting, emergency plumbing',
  openGraph: {
    title: 'Hydro Jetting Services - Deep Drain Cleaning',
    description: 'High-pressure jetting removes stubborn buildup and restores full pipe flow.',
    url: 'https://meyersplumbing.net/services/hydro-jetting'
  },
  alternates: {
    canonical: '/services/hydro-jetting'
  }
};

export default function HydroJettingPage() {
  const bestFor = [
    {
      title: 'Grease & Sludge Buildup',
      description: 'Commercial kitchens and heavy-use lines benefit from full pipe scouring.',
      urgency: 'Urgent'
    },
    {
      title: 'Repeat Clogs',
      description: 'When snaking only gives temporary relief, jetting clears the full diameter.',
      urgency: 'Urgent'
    },
    {
      title: 'Root Intrusion',
      description: 'Jetting helps remove root mass before follow-up repairs.',
      urgency: 'Critical'
    },
    {
      title: 'Preventive Maintenance',
      description: 'Scheduled jetting keeps systems flowing and prevents emergencies.',
      urgency: 'Moderate'
    }
  ];

  const processSteps = [
    {
      step: '1',
      title: 'Camera Check',
      description: 'We confirm pipe condition and select the right jetting pressure.',
      icon: Shield
    },
    {
      step: '2',
      title: 'High-Pressure Cleaning',
      description: 'We scour the full pipe interior, not just punch a hole through.',
      icon: Gauge
    },
    {
      step: '3',
      title: 'Flow Verification',
      description: 'We verify restored flow and document results.',
      icon: CheckCircle
    },
    {
      step: '4',
      title: 'Maintenance Plan',
      description: 'We recommend intervals to keep lines clear long-term.',
      icon: Wrench
    }
  ];

  const benefits = [
    'Removes 100% of buildup along pipe walls',
    'Restores full flow and reduces backups',
    'Safe for most plumbing systems when done professionally',
    'Ideal for commercial and high-use lines',
    'Pairs well with camera inspections for diagnostics'
  ];

  const idealFor = [
    {
      title: 'Restaurants & Food Service',
      description: 'Grease-heavy lines need aggressive cleaning to prevent shutdowns.'
    },
    {
      title: 'Multi-Unit Buildings',
      description: 'Shared lines stay clear longer with periodic jetting.'
    },
    {
      title: 'Older Homes',
      description: 'Scale and buildup reduce flow over time in older pipes.'
    },
    {
      title: 'Preventive Service',
      description: 'Scheduled jetting keeps emergencies away and reduces odors.'
    }
  ];

  const faqs = [
    {
      question: 'Is hydro jetting safe for older pipes?',
      answer: 'Yes when done professionally. We inspect first to confirm pipe condition and select proper pressure.'
    },
    {
      question: 'How long does hydro jetting last?',
      answer: 'Results often last much longer than snaking because jetting cleans the full pipe interior.'
    },
    {
      question: 'Do I need to be home during service?',
      answer: 'We recommend someone on-site for access, but we keep disruption minimal and fast.'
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
      name: 'Camera Inspections',
      href: '/services/camera-inspections',
      description: 'See inside lines before or after jetting.'
    },
    {
      name: 'Drain Cleaning',
      href: '/services/drain-cleaning',
      description: 'Routine clog removal and line care.'
    },
    {
      name: 'Emergency Services',
      href: '/services/emergency-services',
      description: '24/7 response for severe backups.'
    }
  ];

  return (
    <div>
      <Breadcrumbs items={[
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Hydro Jetting", href: "/services/hydro-jetting" }
      ]} />
      <ServiceSchema serviceName="Hydro Jetting Services" serviceDescription="High-pressure hydro jetting for deep drain cleaning, removing stubborn buildup and restoring full pipe flow." serviceUrl="/services/hydro-jetting" />
      <Script
        id="hydro-jetting-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero */}
      <PageHero
        eyebrow="Pittsburgh Hydro Jetting"
        title="Hydro Jetting"
        highlight="Services"
        subtitle="High-pressure jetting removes grease, scale, and heavy buildup to restore full pipe flow with lasting results."
        icon={Zap}
        callLabel="Emergency Service:"
        secondary={{ href: '/contact', label: 'Schedule Jetting' }}
        showBook
        image="/images/redesign/hydro-hero.webp"
        imageAlt="Hydro jetting service cleaning a drain line"
      />

      {/* Alert Banner */}
      <section className="py-4 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-4">
            <AlertTriangle className="h-5 w-5 text-brand" />
            <p className="font-medium">Fast response for severe clogs, grease backups, and slow drains.</p>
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
                  src="/images/redesign/hydro-detail.webp"
                  alt="Hydro jetting equipment and hose setup"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="eyebrow">Why jetting</span>
              <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-6 text-navy">Deep Clean for Tough Clogs</h2>
              <p className="text-gray-700 mb-6">
                Hydro jetting uses specialized equipment to scour pipe walls clean. It eliminates heavy buildup that standard snaking leaves behind.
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

      {/* Best For */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">When to jet</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">When Hydro Jetting Is the Best Solution</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bestFor.map((item, index) => (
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
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Our Hydro Jetting Process</h2>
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

      {/* Ideal For */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center"><span className="eyebrow">Ideal for</span></div>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Hydro Jetting Works Best For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {idealFor.map((item, index) => (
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
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-center mb-12 text-navy">Hydro Jetting FAQs</h2>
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
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">Backed-Up Line? We Can Clear It Fast.</h2>
          <p className="text-xl text-gray-300 mb-8">
            We dispatch quickly for severe blockages to protect your property and restore flow.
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
              Schedule Jetting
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
