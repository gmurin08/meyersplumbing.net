'use client'
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import data from '/globals.json'
import { trackFormConversion } from '@/lib/gtag'
import Turnstile from './turnstile'

export default function ContactForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        await trackFormConversion();
        router.push('/thank-you');
      } else {
        turnstileRef.current?.reset();
        alert('There was an error sending your message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      turnstileRef.current?.reset();
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (<>
    <div className="relative overflow-hidden rounded-t-2xl bg-navy px-8 py-7 text-white">
        <div aria-hidden="true" className="wrap-stripes absolute -right-16 top-0 h-full w-40 opacity-20" />
        <div className="relative">
          <span className="eyebrow eyebrow-light">We&apos;re Available 24/7</span>
          <h2 className="mt-3 text-2xl md:text-3xl font-extrabold">Get in Touch</h2>
          <p className="mt-2 text-gray-200">
            Emergency plumbing service when you need it most. Call now or send us a message below.
          </p>
        </div>
    </div>
    <div className="bg-white p-8 rounded-b-2xl shadow-lg ring-1 ring-gray-200">
      {/* <div className="flex items-center space-x-3 mb-6">
        <MessageSquare className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
      </div> */}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name *
            </label>
            <input 
              type="text" 
              name="firstName"
              required
              disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-colors disabled:opacity-50"
              placeholder="Your first name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name *
            </label>
            <input 
              type="text" 
              name="lastName"
              required
              disabled={isLoading}
              className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-colors disabled:opacity-50"
              placeholder="Your last name"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input 
            type="tel" 
            name="phone"
            required
            disabled={isLoading}
            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-colors disabled:opacity-50"
            placeholder="(555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input 
            type="email"
            name="email"
            disabled={isLoading}
            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-colors disabled:opacity-50"
            placeholder="your.email@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message *
          </label>
          <textarea 
            name="message"
            required
            disabled={isLoading}
            rows={5}
            className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-brand outline-none transition-colors resize-vertical disabled:opacity-50"
            placeholder="Please describe your plumbing issue or what service you need..."
          ></textarea>
        </div>

        <Turnstile ref={turnstileRef} onVerify={setTurnstileToken} className="flex justify-center" />

        <button 
          type="submit"
          disabled={isLoading || !turnstileToken}
          className="btn btn-brand w-full text-lg focus:ring-2 focus:ring-brand focus:ring-offset-2 outline-none disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Sending...' : 'Send Message'}
        </button>

        <p className="text-sm text-gray-600 text-center">
          * Required fields. For emergencies, please call us directly at{' '}
          <a href={`tel:${data.business_phone}`} className="text-brand-dark font-bold">
            {data.business_phone}
          </a>
        </p>
      </form>
    </div>
  </>);
}