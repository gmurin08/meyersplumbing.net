'use client'
import { DollarSign, Calendar, Users, Wrench, Car, Shield, CheckCircle, Phone, Upload } from 'lucide-react';
import Link from 'next/link';
import { useState, useRef } from 'react';
import globals from '/globals.json';
import Turnstile from '@/components/forms/turnstile';
import PageHero from '@/components/sections/PageHero';

export default function CareersPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    experience: '',
    message: '',
  });
  const [resumeFile, setResumeFile] = useState(null);
  const fileInputRef = useRef(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf' && file.size <= 5 * 1024 * 1024) {
      setResumeFile(file);
    } else if (file) {
      setStatus({ type: 'error', message: 'Please upload a PDF file under 5MB.' });
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const body = new FormData();
      body.append('name', formData.name);
      body.append('phone', formData.phone);
      body.append('email', formData.email);
      body.append('experience', formData.experience);
      body.append('message', formData.message);
      body.append('cf-turnstile-response', turnstileToken);
      if (resumeFile) {
        body.append('resume', resumeFile);
      }

      const res = await fetch('/api/careers', {
        method: 'POST',
        body,
      });

      if (res.ok) {
        setStatus({ type: 'success', message: 'Application submitted! We\'ll be in touch soon.' });
        setFormData({ name: '', phone: '', email: '', experience: '', message: '' });
        setResumeFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        turnstileRef.current?.reset();
      } else {
        turnstileRef.current?.reset();
        setStatus({ type: 'error', message: 'Something went wrong. Please try again or email us directly.' });
      }
    } catch {
      turnstileRef.current?.reset();
      setStatus({ type: 'error', message: 'Something went wrong. Please try again or email us directly.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <PageHero
        eyebrow="Careers at M. Meyers Plumbing"
        title="Join Our Team"
        subtitle="We're growing and looking for skilled plumbers to join the M. Meyers Plumbing family."
        image="/images/redesign/tech-carrying-bag-2.webp"
        imageAlt="M. Meyers Plumbing technician carrying a tool bag"
        callLabel="Call"
        showBook={false}
      />

      {/* Why Work With Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="eyebrow">Working here</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">Why Work With Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Competitive Pay</h3>
              <p className="text-gray-600">
                We offer competitive wages that reflect your skills and experience, along with opportunities for growth.
              </p>
            </div>
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Steady, Year-Round Work</h3>
              <p className="text-gray-600">
                Enjoy consistent work throughout the year with a growing company that has a strong reputation in the Pittsburgh area.
              </p>
            </div>
            <div className="text-center rounded-2xl bg-white p-8 ring-1 ring-gray-200 shadow-sm">
              <div className="bg-blue-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-extrabold mb-3 text-navy">Supportive Team Environment</h3>
              <p className="text-gray-600">
                Join a team that values collaboration, mutual respect, and professional development. We invest in our people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We're Looking For */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="eyebrow">Requirements</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">What We're Looking For</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-start space-x-4 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <div className="bg-blue-100 p-2 rounded-full flex-shrink-0 mt-1">
                  <Wrench className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy">Experienced Plumbers</h3>
                  <p className="text-gray-600">Light commercial and residential plumbing experience required.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <div className="bg-blue-100 p-2 rounded-full flex-shrink-0 mt-1">
                  <Car className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy">Reliable Transportation</h3>
                  <p className="text-gray-600">Must have dependable transportation to get to job sites on time.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <div className="bg-blue-100 p-2 rounded-full flex-shrink-0 mt-1">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy">Strong Work Ethic & Professionalism</h3>
                  <p className="text-gray-600">We pride ourselves on quality work and treating every customer with respect.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <div className="bg-blue-100 p-2 rounded-full flex-shrink-0 mt-1">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy">Valid Driver's License</h3>
                  <p className="text-gray-600">A valid driver's license is required for all field positions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-4">
            <span className="eyebrow">Apply now</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold text-navy">How to Apply</h2>
          </div>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Fill out the form below and we'll get back to you as soon as possible. You can also send your resume directly to{' '}
            <a href={`mailto:${globals.business_email}`} className="font-semibold text-brand-dark hover:underline">
              {globals.business_email}
            </a>.
          </p>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-white p-6 md:p-8 shadow-lg ring-1 ring-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-transparent text-gray-900"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-transparent text-gray-900"
                    placeholder="(412) 555-1234"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-transparent text-gray-900"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                    Years of Experience *
                  </label>
                  <input
                    type="text"
                    id="experience"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-transparent text-gray-900"
                    placeholder="e.g. 5 years"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Tell Us About Yourself
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 bg-gray-50 rounded-lg focus:bg-white focus:ring-2 focus:ring-brand focus:border-transparent text-gray-900"
                  placeholder="Briefly describe your plumbing experience, specialties, certifications, etc."
                />
              </div>

              <div>
                <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-1">
                  Upload Resume (PDF, max 5MB)
                </label>
                <div className="flex items-center space-x-3">
                  <label
                    htmlFor="resume"
                    className="cursor-pointer inline-flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <Upload className="h-4 w-4" />
                    <span>{resumeFile ? resumeFile.name : 'Choose file...'}</span>
                  </label>
                  <input
                    type="file"
                    id="resume"
                    name="resume"
                    accept=".pdf"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {resumeFile && (
                    <button
                      type="button"
                      onClick={() => { setResumeFile(null); if (fileInputRef.current) fileInputRef.current.value = ''; }}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <Turnstile ref={turnstileRef} onVerify={setTurnstileToken} className="flex justify-center" />

              {status.message && (
                <div
                  className={`p-4 rounded-lg text-sm ${
                    status.type === 'success'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !turnstileToken}
                className="btn btn-brand w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="eyebrow eyebrow-light">Talk to us</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-extrabold mb-4">Have Questions? Give Us a Call</h2>
          <p className="text-xl mb-8">
            We'd love to chat about opportunities at M. Meyers Plumbing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${globals.business_phone}`}
              className="btn btn-call text-lg"
            >
              <Phone className="h-5 w-5" />
              <span>Call: {globals.business_phone}</span>
            </a>
            <Link
              href="/contact"
              className="btn btn-ghost text-lg"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
