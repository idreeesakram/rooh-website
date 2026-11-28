import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import {
  ShieldCheck,
  CheckCircle,
  FileText,
  Activity,
  Flame,
  Droplets,
  Wind,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import TherapySection from '@/components/TherapySection';

export const metadata: Metadata = {
  title: 'Unani Medicine & Regimental Therapy (Ilaj Bit Tadbeer) | ROOH Chennai',
  description:
    'Experience authentic Unani regimental therapies in Royapettah, Chennai. Hijama cupping, therapeutic Dalak massage, Hammam hydrotherapy, and botanicals under the clinical guidance of Dr. Omme Salma.',
};

export default function UnaniPage() {
  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="ROOH • Ilaj Bit Tadbeer"
        tagline="Nature Inspired Wellness"
        title="Unani Medicine & Regimental Therapy"
        description="Classical Greco-Arabic healing traditions refined for modern wellness. Combining humoral constitutional balance (Mizaj) with time-tested physical detoxification procedures."
        theme="unani"
        asideNote="#36, Jani Jehan Khan Road, Royapettah • Clinical Oversight"
      />

      {/* Regimental Introduction & Mizaj Philosophy (Warm Linen Panel) */}
      <section className="py-20 sm:py-28 bg-[#F0ECE1] border-b border-olive-muted/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-olive-muted mb-3 block">
                The Science of Temperament
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ink tracking-tight mb-6 leading-tight">
                Restoring Equilibrium Through <br />
                <span className="italic font-normal">Ilaj Bit Tadbeer</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal font-sans leading-relaxed mb-6">
                Unani medicine posits that human vitality relies on the optimal balance of four bodily humours (Akhlat)—Dam (Blood), Balgham (Phlegm), Safra (Yellow Bile), and Sauda (Black Bile)—and the natural self-regulating power of the body (Tabiyat).
              </p>
              <p className="text-sm text-charcoal/90 font-sans leading-relaxed mb-8">
                When morbid matter accumulates or temperamental balance is disrupted, Regimental Therapy (Ilaj Bit Tadbeer) offers gentle yet powerful non-pharmacological methods to purge impurities, restore microcirculation, and stimulate innate vitality.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-ink">
                <div className="flex items-start gap-2.5 bg-chalk/80 p-4 border border-olive-muted/25 shadow-2xs">
                  <CheckCircle size={16} className="text-olive-muted shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Physician Assessment</strong>
                    <span className="text-charcoal text-[11px]">Individual pulse, tongue &amp; Mizaj evaluation</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 bg-chalk/80 p-4 border border-olive-muted/25 shadow-2xs">
                  <ShieldCheck size={16} className="text-olive-muted shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Medical Grade Sterility</strong>
                    <span className="text-charcoal text-[11px]">Single-use vacuum cups &amp; surgical protocols</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-olive-muted/30 shadow-sm bg-stone-warm">
                <Image
                  src="/assets/unani/stock-images/unani-botanicals-mortar-pestle.jpg"
                  alt="Traditional Unani herbal botanicals, roots and mortar pestle"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-ink/90 p-3.5 text-chalk text-[11px] backdrop-blur-sm border border-white/10">
                  <span className="uppercase tracking-widest text-olive-light block text-[10px] mb-0.5">
                    Botanical Formulations
                  </span>
                  Classical pharmacopoeia prepared to individual temperaments.
                </div>
              </div>
            </div>
          </div>

          {/* The Four Humours (Akhlat) Color Block Grid */}
          <div className="pt-10 border-t border-olive-muted/20">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-olive-deep block mb-1">
                Foundational Unani Physiology
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-ink">
                The Four Bodily Humours (Akhlat)
              </h3>
              <p className="text-xs text-charcoal mt-2">
                Every individual carries a unique constitutional balance. Regimental therapy adjusts and balances these four vital fluids.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Dam / Blood */}
              <div className="bg-[#FAF8F5] border-t-4 border-[#A34343] p-6 border-x border-b border-ink/10 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#A34343]">
                    Hot &amp; Moist
                  </span>
                  <Activity size={16} className="text-[#A34343]" />
                </div>
                <h4 className="font-serif text-xl text-ink font-light mb-1">Dam (Blood)</h4>
                <p className="text-xs text-charcoal font-sans leading-relaxed">
                  Carries vital heat and nutritional essence. Restored via wet cupping (Hijama) when congested or hyperemic.
                </p>
              </div>

              {/* Balgham / Phlegm */}
              <div className="bg-[#FAF8F5] border-t-4 border-[#65798A] p-6 border-x border-b border-ink/10 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#65798A]">
                    Cold &amp; Moist
                  </span>
                  <Droplets size={16} className="text-[#65798A]" />
                </div>
                <h4 className="font-serif text-xl text-ink font-light mb-1">Balgham (Phlegm)</h4>
                <p className="text-xs text-charcoal font-sans leading-relaxed">
                  Lubricates joints, tissues, and brain. Mobilized through thermal fire cupping, Hammam, and dry cupping.
                </p>
              </div>

              {/* Safra / Yellow Bile */}
              <div className="bg-[#FAF8F5] border-t-4 border-[#C49A45] p-6 border-x border-b border-ink/10 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#C49A45]">
                    Hot &amp; Dry
                  </span>
                  <Flame size={16} className="text-[#C49A45]" />
                </div>
                <h4 className="font-serif text-xl text-ink font-light mb-1">Safra (Yellow Bile)</h4>
                <p className="text-xs text-charcoal font-sans leading-relaxed">
                  Aids digestive transit and vascular permeability. Tempered through cooling botanical regimens and Dalak massage.
                </p>
              </div>

              {/* Sauda / Black Bile */}
              <div className="bg-[#FAF8F5] border-t-4 border-[#4D533F] p-6 border-x border-b border-ink/10 shadow-2xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#4D533F]">
                    Cold &amp; Dry
                  </span>
                  <Wind size={16} className="text-[#4D533F]" />
                </div>
                <h4 className="font-serif text-xl text-ink font-light mb-1">Sauda (Black Bile)</h4>
                <p className="text-xs text-charcoal font-sans leading-relaxed">
                  Provides structural density to bones and connective tissue. Cleansed through gentle detoxification and hydropathy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regimental Treatments Section with Scroll Down Animation for Details */}
      <TherapySection />

      {/* Official Tariff & Pricing Reference Section (Deep Forest Obsidian Panel) */}
      <section className="py-20 sm:py-24 bg-[#262D23] text-chalk border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <SectionHeading
            eyebrow="Transparent Care"
            title="Approved Therapies & Tariff Reference"
            subtitle="ROOH maintains transparent, standardized pricing across all clinical consultations, Hijama procedures, Dalak massage modalities, and sauna packages."
            theme="unani"
            align="center"
            className="mb-12 text-chalk [&_h2]:text-chalk [&_p]:text-chalk/80"
          />

          <div className="bg-[#1C221A] border border-bronze-antique/30 p-8 sm:p-12 text-left shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/15 gap-4">
              <div>
                <h4 className="font-serif text-xl sm:text-2xl text-chalk font-light">
                  Official Clinic Tariff Card
                </h4>
                <p className="text-xs text-chalk/70 font-sans mt-1">
                  ROOH Health &amp; Wellness Centre &bull; #36, Jani Jehan Khan Road, Royapettah, Chennai, Tamil Nadu &ndash; 600014.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-bronze-light">
                <FileText size={18} />
                <span>Authorized Schedule</span>
              </div>
            </div>

            <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-chalk/85">
              <div className="border-l-2 border-bronze-antique pl-4">
                <strong className="block text-chalk font-medium">Hijama Cupping</strong>
                <span className="text-xs text-chalk/70 block mt-1 leading-relaxed">
                  Wet cupping, dry suction, and fire cupping sessions conducted with single-use sterile cups.
                </span>
              </div>
              <div className="border-l-2 border-bronze-antique pl-4">
                <strong className="block text-chalk font-medium">Therapeutic Dalak</strong>
                <span className="text-xs text-chalk/70 block mt-1 leading-relaxed">
                  Full body and localized therapeutic massage sessions using specialized herbal oils.
                </span>
              </div>
              <div className="border-l-2 border-bronze-antique pl-4">
                <strong className="block text-chalk font-medium">Sauna &amp; Jacuzzi</strong>
                <span className="text-xs text-chalk/70 block mt-1 leading-relaxed">
                  Hydrotherapy sessions, cedar sauna baths, and bundled wellness regimens.
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-chalk/60 italic">
                * Complete multi-session treatment packages and individual procedural tariffs will be populated from the official tariff card.
              </span>
              <a
                href="https://wa.me/91753901962?text=Hello%20Dr.%20Salma%2C%20I%20would%20like%20to%20enquire%20about%20the%20current%20Unani%20therapies%20and%20tariff%20schedule%20at%20ROOH%20Royapettah."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest font-semibold px-5 py-2.5 bg-bronze-antique text-chalk hover:bg-bronze-deep transition-colors shrink-0"
              >
                <span>Enquire About Current Tariff</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Consultation Requirement Notice (Warm Parchment Block) */}
      <section className="py-16 bg-[#F4F1EA]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-olive-deep font-semibold mb-2">
            Safety • Patient Protocols
          </p>
          <p className="text-sm sm:text-base text-charcoal font-sans max-w-2xl mx-auto leading-relaxed">
            All regimental procedures (including Hijama, Dalak massage, and Hirudotherapy) require a prior clinical assessment by Dr. Omme Salma to ensure procedural suitability and evaluate personal vitals.
          </p>
          <div className="mt-6">
            <Button href="/contact" variant="primary" size="md">
              Schedule Preliminary Clinical Evaluation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
