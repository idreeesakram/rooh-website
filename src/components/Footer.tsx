import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Clock, ShieldAlert } from 'lucide-react';
import SocialLinks, { WhatsAppIcon } from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-chalk border-t border-ink/10 pt-16 pb-12 text-ink">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-ink/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 mb-6 group">
                <div className="relative w-12 h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/assets/brand/rooh-emblem-circle.png"
                    alt="ROOH Emblem"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="font-brand font-extrabold text-2xl sm:text-[28px] text-ink uppercase leading-none tracking-[-0.03em]">
                    ROOH
                  </span>
                  <span className="font-brand font-bold text-[8.5px] sm:text-[9.5px] tracking-tight text-charcoal uppercase mt-1 leading-none">
                    Health &amp; Wellness Centre
                  </span>
                </div>
              </Link>
              <p className="text-sm font-sans text-charcoal leading-relaxed max-w-sm">
                A sanctuary in Chennai bringing together traditional Unani regimental therapies (Ilaj Bit Tadbeer) and evidence-led contemporary genomic wellness insights.
              </p>
            </div>

            <div className="mt-8 text-xs text-charcoal/80 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-bronze-antique shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-ink font-medium">ROOH Health &amp; Wellness Centre</strong>
                  <a
                    href="https://maps.app.goo.gl/16sY2DAWQcY9Jy3E8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink hover:underline text-charcoal block mt-0.5"
                  >
                    #36, Jani Jehan Khan Road, Royapettah, Chennai, Tamil Nadu &ndash; 600014.
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-bronze-antique shrink-0" />
                <span>
                  Desk:{' '}
                  <a href="tel:+917539901962" className="hover:text-ink underline">
                    +91 75399 01962
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-3.5 h-3.5 text-bronze-antique shrink-0" />
                <span>
                  WhatsApp:{' '}
                  <a
                    href="https://wa.me/91753901962"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink underline font-medium"
                  >
                    +91 75399 01962
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-bronze-antique shrink-0" />
                <span>Monday – Saturday &bull; By Prior Appointment</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 pt-6 border-t border-ink/10">
              <div className="text-[11px] uppercase tracking-widest text-charcoal/70 mb-3 font-sans">
                Follow &amp; Connect
              </div>
              <SocialLinks />
            </div>
          </div>

          {/* Pillars Column */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium tracking-wide mb-5 text-ink">
              Clinical Pillars
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <Link
                  href="/unani"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-olive-muted font-medium mr-1.5">&bull;</span>
                  Unani Medicine &amp; Hijama
                </Link>
              </li>
              <li>
                <Link
                  href="/unani#regimental"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-olive-muted font-medium mr-1.5">&bull;</span>
                  Regimental Therapy (Ilaj Bit Tadbeer)
                </Link>
              </li>
              <li>
                <Link
                  href="/unani#hammam"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-olive-muted font-medium mr-1.5">&bull;</span>
                  Hammam &amp; Hydrotherapy
                </Link>
              </li>
              <li>
                <Link
                  href="/genomics"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-slate-cool font-medium mr-1.5">&bull;</span>
                  Genomic Wellness Testing
                </Link>
              </li>
              <li>
                <Link
                  href="/genomics#nutrigenomics"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-slate-cool font-medium mr-1.5">&bull;</span>
                  Nutrigenomics &amp; Dietetics
                </Link>
              </li>
              <li>
                <Link
                  href="/genomics#preventive"
                  className="text-charcoal hover:text-ink transition-colors block"
                >
                  <span className="text-slate-cool font-medium mr-1.5">&bull;</span>
                  Preventive DNA Action Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium tracking-wide mb-5 text-ink">
              Explore
            </h3>
            <ul className="space-y-3 text-sm font-sans">
              <li>
                <Link href="/" className="text-charcoal hover:text-ink transition-colors">
                  About Clinic
                </Link>
              </li>
              <li>
                <Link href="/unani" className="text-charcoal hover:text-ink transition-colors">
                  Unani Therapies
                </Link>
              </li>
              <li>
                <Link href="/genomics" className="text-charcoal hover:text-ink transition-colors">
                  Genomic Insights
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-charcoal hover:text-ink transition-colors">
                  Facility Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-charcoal hover:text-ink transition-colors">
                  Questions &amp; Answers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-charcoal hover:text-ink transition-colors">
                  Contact &amp; Bookings
                </Link>
              </li>
            </ul>
          </div>

          {/* Consultation Hours & Direct Action */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-lg font-medium tracking-wide mb-4 text-ink">
                Consultation Enquiries
              </h3>
              <p className="text-xs font-sans text-charcoal leading-relaxed mb-4">
                Personalized consultations are structured to understand systemic constitution (Mizaj) or preventive genomic targets prior to regimen scheduling.
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href="https://wa.me/message/EQJE2OGUSFBPE1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink font-semibold pb-1 border-b border-ink hover:text-olive-deep hover:border-olive-deep transition-all w-fit"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp Business &rarr;</span>
                </a>
                <Link
                  href="/contact"
                  className="text-xs uppercase tracking-widest text-charcoal hover:text-ink transition-all w-fit mt-1"
                >
                  View Contact &amp; Booking Form &rarr;
                </Link>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-ink/10 text-[11px] text-charcoal/70">
              Chennai, Tamil Nadu, India
            </div>
          </div>
        </div>

        {/* Medical Disclaimer Banner */}
        <div className="py-8 border-b border-ink/10">
          <div className="flex items-start gap-3 bg-stone-warm/50 border border-ink/10 p-4 sm:p-5">
            <ShieldAlert size={18} className="text-charcoal shrink-0 mt-0.5" />
            <p className="text-xs font-sans text-charcoal leading-relaxed">
              <strong className="font-medium text-ink">Clinical &amp; Regulatory Notice:</strong> ROOH Health &amp; Wellness provides traditional Unani regimental therapies (Ilaj Bit Tadbeer) and preventive wellness genomic consultations. Genomic consultations are oriented toward nutrition, fitness, and lifestyle optimization and do not constitute clinical genetic diagnoses. All regimental procedures (including Hijama) are administered following clinical assessment.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal/80 gap-4">
          <p>&copy; {new Date().getFullYear()} ROOH Health &amp; Wellness. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="hover:text-ink transition-colors">
              Patient Guidelines
            </Link>
            <Link href="/contact" className="hover:text-ink transition-colors">
              Appointments
            </Link>
            <Link href="/unani" className="hover:text-ink transition-colors">
              Tariff Information
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
