'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import SocialLinks, { WhatsAppIcon } from '@/components/SocialLinks';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    pillar: 'unani',
    preferredTime: 'morning',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="Appointments &amp; Location"
        title="Contact &amp; Session Enquiries"
        description="Schedule your clinical assessment or inquire about our Unani regimental therapies and DNA wellness consultations with Dr. Omme Salma at our Royapettah centre."
        theme="stone"
        asideNote="Royapettah, Chennai &bull; Direct Appointments"
      />

      {/* Main Content Area */}
      <section className="py-16 sm:py-24 bg-chalk">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Contact Information & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-bronze-antique mb-3 block">
                  Clinic Details
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-ink tracking-tight mb-6">
                  Visit Our Royapettah Sanctuary
                </h2>
                <p className="text-sm text-charcoal font-sans leading-relaxed mb-8">
                  Located at #36, Jani Jehan Khan Road in Royapettah, central Chennai, our facility features dedicated consultation suites, private therapy rooms, and specialized bath facilities.
                </p>

                {/* Direct WhatsApp Quick Booking Banner */}
                <div className="mb-6 p-5 bg-stone-warm/70 border border-ink/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-ink text-chalk flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-xs font-semibold uppercase tracking-wider text-ink">
                        WhatsApp Business
                      </strong>
                      <span className="text-xs text-charcoal font-sans">
                        Instant coordination &amp; session booking
                      </span>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/message/EQJE2OGUSFBPE1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 bg-ink text-chalk text-[11px] uppercase tracking-widest font-sans hover:bg-ink-muted transition-colors shrink-0"
                  >
                    <span>Message Now</span>
                    <span>&rarr;</span>
                  </a>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-5 bg-stone-warm/40 border border-ink/10">
                    <MapPin size={20} className="text-bronze-antique shrink-0 mt-1" />
                    <div>
                      <strong className="block text-sm font-medium text-ink">ROOH Health &amp; Wellness Centre</strong>
                      <p className="text-xs text-charcoal font-sans mt-1 leading-relaxed">
                        #36, Jani Jehan Khan Road, Royapettah, Chennai, Tamil Nadu &ndash; 600014.
                      </p>
                      <a
                        href="https://maps.app.goo.gl/16sY2DAWQcY9Jy3E8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 text-[11px] uppercase tracking-wider text-bronze-antique hover:text-ink font-medium underline"
                      >
                        View Exact Location on Google Maps &rarr;
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-stone-warm/40 border border-ink/10">
                    <Phone size={20} className="text-bronze-antique shrink-0 mt-1" />
                    <div>
                      <strong className="block text-sm font-medium text-ink">Telephone &amp; WhatsApp</strong>
                      <p className="text-xs text-charcoal font-sans mt-1 leading-relaxed">
                        Appointments &amp; Direct Desk:{' '}
                        <a
                          href="tel:+917539901962"
                          className="hover:text-ink underline font-medium text-ink"
                        >
                          +91 75399 01962
                        </a>{' '}
                        <br />
                        WhatsApp Business:{' '}
                        <a
                          href="https://wa.me/91753901962"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-ink underline font-medium text-ink"
                        >
                          +91 75399 01962
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-stone-warm/40 border border-ink/10">
                    <Clock size={20} className="text-bronze-antique shrink-0 mt-1" />
                    <div>
                      <strong className="block text-sm font-medium text-ink">Operating Hours</strong>
                      <p className="text-xs text-charcoal font-sans mt-1 leading-relaxed">
                        Monday &ndash; Saturday: 9:00 AM &ndash; 8:00 PM <br />
                        Sunday: By special clinical appointment only
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 bg-stone-warm/40 border border-ink/10">
                    <Mail size={20} className="text-bronze-antique shrink-0 mt-1" />
                    <div>
                      <strong className="block text-sm font-medium text-ink">Electronic Inquiries</strong>
                      <p className="text-xs text-charcoal font-sans mt-1 leading-relaxed">
                        General: info@roohwellness.in <br />
                        Consultations: appointments@roohwellness.in
                      </p>
                    </div>
                  </div>

                  {/* Official Social Media Channels */}
                  <div className="p-5 bg-stone-warm/40 border border-ink/10">
                    <strong className="block text-sm font-medium text-ink mb-1">
                      Official Channels &amp; Social Profiles
                    </strong>
                    <p className="text-xs text-charcoal font-sans mb-3">
                      Connect with Dr. Omme Salma and follow ROOH across official channels.
                    </p>
                    <SocialLinks variant="pill" />
                  </div>
                </div>
              </div>

              {/* Note on Medical Consultation */}
              <div className="mt-8 pt-6 border-t border-ink/10 text-xs text-charcoal">
                <span className="font-semibold text-ink uppercase tracking-wider block mb-1">
                  Appointment Protocol
                </span>
                All regimental procedures (Hijama, Dalak, Hammam) require an initial physician consultation with Dr. Omme Salma to determine constitutional readiness and clinical suitability.
              </div>
            </div>

            {/* Right Booking / Enquiry Form Scaffold */}
            <div className="lg:col-span-7">
              <div className="bg-stone-warm/40 border border-ink/15 p-8 sm:p-12 shadow-sm">
                <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-bronze-antique mb-2 block">
                  Direct Session Request
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-ink tracking-tight mb-2">
                  Request an Appointment
                </h3>
                <p className="text-xs sm:text-sm text-charcoal font-sans mb-8">
                  Please submit your preferred service and schedule. Our clinical reception coordinator will contact you via phone or WhatsApp to confirm your slot.
                </p>

                {formSubmitted ? (
                  <div className="bg-chalk border border-olive-muted/30 p-8 text-center my-6">
                    <div className="w-12 h-12 rounded-full bg-olive-muted/20 text-olive-muted mx-auto flex items-center justify-center mb-4">
                      <CheckCircle2 size={24} />
                    </div>
                    <h4 className="font-serif text-2xl font-light text-ink mb-2">
                      Request Received
                    </h4>
                    <p className="text-xs sm:text-sm text-charcoal font-sans max-w-md mx-auto mb-6">
                      Thank you, <strong className="text-ink">{formData.name || 'valued patient'}</strong>. Your request for a <strong className="text-ink">{formData.pillar === 'unani' ? 'Unani Regimental' : formData.pillar === 'genomics' ? 'Genomic Wellness' : 'Comprehensive'}</strong> consultation has been logged. Our coordinator will contact you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="text-xs uppercase tracking-widest font-semibold px-4 py-2 border border-ink text-ink hover:bg-ink hover:text-chalk transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Fatima Rahman"
                          className="w-full bg-chalk border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 focus:outline-none focus:border-ink font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                          Contact Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98400 12345"
                          className="w-full bg-chalk border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 focus:outline-none focus:border-ink font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full bg-chalk border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 focus:outline-none focus:border-ink font-sans"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                          Primary Area of Care *
                        </label>
                        <select
                          value={formData.pillar}
                          onChange={(e) => setFormData({ ...formData, pillar: e.target.value })}
                          className="w-full bg-chalk border border-ink/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink font-sans"
                        >
                          <option value="unani">Unani Regimental Therapy &amp; Hijama</option>
                          <option value="genomics">Genomic Wellness &amp; DNA Consultation</option>
                          <option value="both">Both Disciplines (Comprehensive Assessment)</option>
                          <option value="general">General Medical Enquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                        Preferred Time of Day
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {['Morning (9am - 1pm)', 'Afternoon (1pm - 5pm)', 'Evening (5pm - 8pm)'].map(
                          (timeSlot, idx) => {
                            const val = idx === 0 ? 'morning' : idx === 1 ? 'afternoon' : 'evening';
                            const isSelected = formData.preferredTime === val;
                            return (
                              <button
                                key={val}
                                type="button"
                                onClick={() => setFormData({ ...formData, preferredTime: val })}
                                className={`py-2.5 px-2 text-center text-xs font-sans border transition-all ${
                                  isSelected
                                    ? 'bg-ink text-chalk border-ink font-medium'
                                    : 'bg-chalk text-charcoal border-ink/15 hover:border-ink'
                                }`}
                              >
                                {timeSlot}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-charcoal font-medium mb-2">
                        Specific Health Inquiries or Notes
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please share any specific symptoms, previous treatments, or questions you wish to discuss during your consultation..."
                        className="w-full bg-chalk border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 focus:outline-none focus:border-ink font-sans"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                        Submit Appointment Request
                      </Button>
                      <a
                        href="https://wa.me/message/EQJE2OGUSFBPE1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 border border-ink text-xs uppercase tracking-widest font-sans text-ink hover:bg-ink hover:text-chalk transition-all"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Or Book Instantly on WhatsApp</span>
                      </a>
                    </div>
                    <p className="text-[11px] text-charcoal/70 mt-3">
                      * Submission requests an appointment slot. Our reception team will reach out via phone or WhatsApp (+91 75399 01962) to confirm clinical availability.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Location & Directions Map Card */}
          <div className="mt-20 border border-ink/15 bg-[#FAF9F5] p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-ink/10 gap-4 mb-8">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-bronze-antique font-semibold block mb-1">
                  Wayfinding &amp; Transit
                </span>
                <h4 className="font-serif text-2xl font-light text-ink">
                  Location &amp; Directions &bull; Royapettah
                </h4>
              </div>
              <div className="text-xs text-charcoal font-sans">
                #36, Jani Jehan Khan Road &bull; Chennai &bull; Valet &amp; Patient Parking Available
              </div>
            </div>

            <div className="relative aspect-[21/9] w-full bg-[#EAE5D9] border border-ink/10 flex items-center justify-center overflow-hidden">
              <div className="text-center p-6 max-w-md">
                <MapPin size={32} className="mx-auto text-bronze-antique mb-3" />
                <h5 className="font-serif text-xl text-ink font-light mb-1">
                  ROOH Health &amp; Wellness Centre
                </h5>
                <p className="text-xs text-charcoal font-sans leading-relaxed">
                  #36, Jani Jehan Khan Road, Royapettah, Chennai, Tamil Nadu &ndash; 600014. Easily accessible from Mylapore, Gopalapuram, and Anna Salai.
                </p>
                <div className="mt-4">
                  <a
                    href="https://maps.app.goo.gl/16sY2DAWQcY9Jy3E8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs uppercase tracking-widest font-semibold px-4 py-2 bg-ink text-chalk hover:bg-ink-muted transition-colors"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
