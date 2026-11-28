import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';
import ImageCard from '@/components/ImageCard';
import { WhatsAppIcon } from '@/components/SocialLinks';
import { ArrowUpRight, Sparkles, Dna, UserCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-28">
      {/* Editorial Hero Section */}
      <section className="relative min-h-[85vh] flex items-center border-b border-ink/10 overflow-hidden bg-stone-warm">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] px-3 py-1 border border-ink/20 rounded-full text-charcoal">
                  Healthcare &bull; Royapettah, Chennai
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-ink tracking-tight leading-[1.08] mb-8">
                Where Timeless <br />
                <span className="italic font-normal">Unani Regimen</span> Meets <br />
                Preventive <span className="text-slate-deep">Genomic Science</span>.
              </h1>

              <p className="text-base sm:text-lg text-charcoal font-sans font-normal leading-relaxed max-w-xl mb-10">
                ROOH brings together traditional Unani regimental therapies (Ilaj Bit Tadbeer) alongside contemporary DNA wellness consultations—delivering an intentional, clinical approach to individual constitution and longevity.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <Button href="/unani" variant="primary" size="md">
                  Explore Unani Therapies
                </Button>
                <Button href="/genomics" variant="secondary" size="md">
                  Genomic Insights
                </Button>
              </div>

              {/* Distinguishing Metadata */}
              <div className="mt-14 pt-8 border-t border-ink/10 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-charcoal">
                <div>
                  <div className="font-serif text-2xl font-light text-ink">Two Pillars</div>
                  <div className="mt-1 tracking-wider uppercase text-[10px]">Unani &amp; Genomics</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-light text-ink">Royapettah Centre</div>
                  <div className="mt-1 tracking-wider uppercase text-[10px]">#36, Jani Jehan Khan Rd</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-light text-ink">Regimental</div>
                  <div className="mt-1 tracking-wider uppercase text-[10px]">Hijama &bull; Hammam &bull; Dalak</div>
                </div>
              </div>
            </div>

            {/* Right Architectural Photographic Composition */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink/15 shadow-sm bg-chalk">
                  <Image
                    src="/assets/clinic/reception/reception.jpeg"
                    alt="ROOH Healthcare Centre Reception and Waiting Hall in Royapettah, Chennai"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-ink/85 backdrop-blur-sm p-4 text-chalk border border-white/10">
                    <div className="text-[10px] uppercase tracking-widest text-chalk/70 mb-1">
                      Authentic ROOH Facility
                    </div>
                    <div className="font-serif text-sm tracking-wide">
                      Reception &amp; Consultation Suite &bull; Royapettah
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Two Distinct Pillars Section (Color Blocked Panels) */}
      <section className="py-20 sm:py-28 bg-[#F2EFE8] border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="The Two Pillars"
            title="A Balanced Healthcare Philosophy"
            subtitle="Two specialized disciplines housed under one roof, providing a thoughtful continuum between ancient regimental care and modern cellular wellness."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {/* Pillar 1: Unani Medicine (Olive Color Block) */}
            <div className="group flex flex-col justify-between bg-[#EBF0E6] border border-[#737A62]/35 p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-olive-deep hover:shadow-md">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#737A62]/20 flex items-center justify-center text-olive-deep">
                    <Sparkles size={22} />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-olive-deep font-semibold border border-[#737A62]/40 bg-white/60 px-3 py-1">
                    Traditional Healing
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-light text-ink tracking-tight mb-4">
                  Unani Medicine &amp; Regimental Therapy
                </h3>

                <p className="text-sm sm:text-base text-charcoal font-sans leading-relaxed mb-6">
                  Grounded in centuries-old humoral balance (Mizaj) and regimental protocols (Ilaj Bit Tadbeer). We provide therapeutic Hijama (wet, dry, and fire cupping), restorative Dalak massage, traditional Hammam hydrotherapy, and personalized botanical care.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-charcoal font-sans mb-8">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive-muted" />
                    <span>Clinical Cupping (Hijama): Wet, Dry &amp; Fire techniques</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive-muted" />
                    <span>Therapeutic Bodywork: Dalak massage &amp; joint mobilization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-olive-muted" />
                    <span>Hammam &amp; Facilities: Cedar sauna &amp; hydrotherapy jacuzzi</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-olive-muted/20 flex items-center justify-between">
                <Link
                  href="/unani"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-olive-deep group-hover:text-ink transition-colors"
                >
                  <span>Explore Unani Regimens</span>
                  <ArrowUpRight size={16} />
                </Link>
                <span className="text-xs text-charcoal/70">Royapettah Clinic</span>
              </div>
            </div>

            {/* Pillar 2: Genomic Wellness (Slate Mineral Color Block) */}
            <div className="group flex flex-col justify-between bg-[#E8EEF3] border border-[#65798A]/35 p-8 sm:p-10 shadow-sm transition-all duration-300 hover:border-slate-deep hover:shadow-md">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#65798A]/20 flex items-center justify-center text-slate-deep">
                    <Dna size={22} />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-slate-deep font-semibold border border-[#65798A]/40 bg-white/60 px-3 py-1">
                    Contemporary Science
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-light text-ink tracking-tight mb-4">
                  Genomic Wellness &amp; DNA Consultation
                </h3>

                <p className="text-sm sm:text-base text-charcoal font-sans leading-relaxed mb-6">
                  Uncovering individual metabolic, nutrient, and fitness predispositions through saliva-based DNA profiling. We translate genetic variation into practical lifestyle modifications, personalized nutrition, and preventive longevity roadmaps.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-charcoal font-sans mb-8">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-cool" />
                    <span>Nutrigenomics: Micronutrient absorption &amp; food sensitivities</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-cool" />
                    <span>Fitness Profiling: Muscle fibre response &amp; injury recovery</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-cool" />
                    <span>Preventive Consultation: Non-diagnostic actionable wellness</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-cool/20 flex items-center justify-between">
                <Link
                  href="/genomics"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-slate-deep group-hover:text-ink transition-colors"
                >
                  <span>Explore Genomic Testing</span>
                  <ArrowUpRight size={16} />
                </Link>
                <span className="text-xs text-charcoal/70">Preventive Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Environment Preview Section (High Contrast Sanctuary Panel) */}
      <section className="py-20 sm:py-28 bg-[#181B19] text-chalk border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeading
              eyebrow="Clinical Environment"
              title="A Dedicated Sanctuary for Healing"
              subtitle="Tour the private consultation suites, specialized therapy beds with mood lighting, cedar sauna, and hydrotherapy amenities at ROOH Health & Wellness Centre, Royapettah."
              className="text-chalk [&_h2]:text-chalk [&_p]:text-chalk/80"
            />
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-chalk hover:text-bronze-light transition-colors self-start pb-1 border-b border-chalk/40"
            >
              <span>View Full Gallery</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ImageCard
              src="/assets/clinic/therapy-rooms/light therapy massage rooms.jpeg"
              alt="Light therapy massage suite with chromotherapy cove lighting"
              caption="Chromotherapy Massage Suite"
              location="Therapy Wing"
              tag="Actual Facility"
              aspectRatio="landscape"
            />
            <ImageCard
              src="/assets/clinic/facilities/sauna bath.jpeg"
              alt="Natural cedar wood sauna bath cabin at ROOH clinic"
              caption="Cedar Wood Sauna Bath"
              location="Regimental Facilities"
              tag="Actual Facility"
              aspectRatio="landscape"
            />
            <ImageCard
              src="/assets/clinic/facilities/jacuzzi .jpeg"
              alt="Hydrotherapy Jacuzzi bath for therapeutic relaxation"
              caption="Hydrotherapy Jacuzzi"
              location="Hammam Wing"
              tag="Actual Facility"
              aspectRatio="landscape"
            />
          </div>
        </div>
      </section>

      {/* Physician & Clinical Leadership Section - Dr. Omme Salma (Warm Linen Block) */}
      <section className="py-20 sm:py-28 bg-[#EAE4D7] border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Clinical Leadership"
            title="Physician-Guided Clinical Care"
            subtitle="ROOH Health and Wellness is directed by Dr. Omme Salma, upholding uncompromising standards of patient safety, clinical hygiene, and personalized holistic healing."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Dr. Omme Salma Profile Card */}
            <div className="border border-bronze-antique/30 p-8 sm:p-10 bg-[#FAF9F5] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-full bg-olive-muted/15 flex items-center justify-center text-olive-deep">
                    <UserCheck size={24} />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-charcoal/80 border border-ink/20 px-2.5 py-1 bg-white font-medium">
                    Clinical Director
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-light text-ink tracking-tight mb-1">
                  Dr. Omme Salma
                </h3>
                <p className="text-xs uppercase tracking-widest text-bronze-antique font-semibold mb-4">
                  Physician &amp; Head of Clinic &bull; ROOH Health &amp; Wellness
                </p>
                <p className="text-sm font-sans text-charcoal leading-relaxed mb-4">
                  Leading ROOH with a steadfast dedication to authentic Unani medicine and preventive wellness. Dr. Omme Salma personally oversees all patient constitutional assessments (Mizaj), preliminary evaluations for regimental procedures, and individualized longevity programs.
                </p>
                <p className="text-sm font-sans text-charcoal leading-relaxed">
                  Every regimental protocol—from Hijama (cupping) and therapeutic Dalak massage to hydrotherapy and genomic wellness consultations—is conducted under her clinical guidance and strict hygienic standards.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-ink/10 flex items-center justify-between text-xs text-charcoal">
                <span className="font-medium text-ink">#36, Jani Jehan Khan Road, Royapettah, Chennai &ndash; 600014.</span>
                <span className="font-medium text-olive-deep">Consultation by Appointment</span>
              </div>
            </div>

            {/* Dr. Salma's Consultation Suite Card */}
            <div className="border border-ink/15 p-8 sm:p-10 bg-[#FAF9F5] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-bronze-antique font-semibold">
                    Consultation Environment
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-charcoal/80 border border-ink/20 px-2.5 py-1 bg-white font-medium">
                    Authentic Facility
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink/10 mb-4 bg-chalk">
                  <Image
                    src="/assets/clinic/consultation-rooms/Dr Salma's room.jpeg"
                    alt="Dr. Omme Salma's Private Consultation Suite at ROOH"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <h4 className="font-serif text-xl font-light text-ink tracking-tight mb-2">
                  Private Consultation Suite
                </h4>
                <p className="text-xs sm:text-sm font-sans text-charcoal leading-relaxed">
                  A tranquil clinical space designed for thorough patient evaluations, vital health assessments, and confidential discussions regarding constitutional balance and preventive health goals.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-ink/10 text-xs text-charcoal/80 flex items-center justify-between">
                <span>Suite 01 &bull; Clinical Consultation Wing</span>
                <span className="font-mono text-ink">Royapettah, Chennai</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Call to Action (Deep Obsidian Block) */}
      <section className="py-20 sm:py-24 bg-[#181D17] text-chalk border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.25em] text-bronze-light mb-4 block">
            Begin Your Wellness Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-chalk tracking-tight mb-6">
            Consult With Dr. Omme Salma
          </h2>
          <p className="text-base sm:text-lg text-chalk/80 font-sans max-w-xl mx-auto mb-10 leading-relaxed">
            Whether seeking therapeutic regimental treatments for physical relief or preventive genomic insights for lifelong vitality, we welcome you to our Royapettah centre.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="https://wa.me/message/EQJE2OGUSFBPE1"
              target="_blank"
              rel="noopener noreferrer"
              variant="olive"
              size="lg"
              className="w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book a Session on WhatsApp</span>
            </Button>
            <Button
              href="/contact"
              variant="outline-chalk"
              size="lg"
              className="w-full sm:w-auto text-center"
            >
              Contact &amp; Location
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
