import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import ImageCard from '@/components/ImageCard';
import Button from '@/components/Button';
import { Sparkles, ShieldCheck, HeartPulse, Clock, FileText, CheckCircle } from 'lucide-react';

export default function UnaniPage() {
  const treatments = [
    {
      id: 'wet-cupping',
      name: 'Wet Cupping (Hijama)',
      category: 'Bloodletting & Regimental Detoxification',
      description:
        'A clinically controlled procedure involving superficial vacuum suction followed by micro-incisions to facilitate systemic toxin clearance and microvascular stimulation.',
      image: '/assets/unani/stock-images/wet-cupping-hijama.jpg',
      aspect: 'landscape' as const,
      indications: ['Chronic back stiffness', 'Migraines & tension', 'Microvascular circulation'],
    },
    {
      id: 'dry-cupping',
      name: 'Dry & Gliding Cupping',
      category: 'Myofascial Decompression',
      description:
        'Negative pressure suction cups applied over muscle meridians without skin piercing, inducing deep tissue relaxation, lymphatic movement, and myofascial release.',
      image: '/assets/unani/stock-images/dry-cupping-therapy.jpg',
      aspect: 'landscape' as const,
      indications: ['Musculoskeletal fatigue', 'Lymphatic stagnation', 'Post-workout tension'],
    },
    {
      id: 'fire-cupping',
      name: 'Fire Cupping Therapy',
      category: 'Thermal Vacuum Technique',
      description:
        'Traditional glass cups pre-heated with an open flame to create instantaneous warm vacuum suction, drawing pathogenic cold and dampness from deeper muscular layers.',
      image: '/assets/unani/stock-images/fire-cupping-technique.jpg',
      aspect: 'landscape' as const,
      indications: ['Deep-seated cold syndromes', 'Joint stiffness', 'Bronchial congestion support'],
    },
    {
      id: 'therapeutic-massage',
      name: 'Therapeutic Massage (Dalk)',
      category: 'Humoral Bodywork & Soft Tissue Manipulation',
      description:
        'Customised therapeutic friction, effleurage, and joint mobility work using traditional botanical-infused medicinal oils tailored to the individual’s humoral temperament.',
      image: '/assets/unani/stock-images/therapeutic-massage-dalk.jpg',
      aspect: 'landscape' as const,
      indications: ['Muscular contracture', 'Rheumatic discomfort', 'Nervous fatigue & stress'],
    },
    {
      id: 'hammam',
      name: 'Hammam & Hydrotherapy',
      category: 'Thermal & Sudorific Cleansing',
      description:
        'Cedar wood sauna cabin sessions and hydrotherapy Jacuzzi baths engineered to induce therapeutic sweating, dilate dermal pores, and eliminate metabolic waste products.',
      image: '/assets/unani/stock-images/turkish-bath-hammam.jpg',
      aspect: 'landscape' as const,
      indications: ['Systemic detoxification', 'Metabolic sluggishness', 'Dermal revitalization'],
    },
    {
      id: 'leech-therapy',
      name: 'Leech Therapy (Hirudotherapy)',
      category: 'Enzymatic Micro-Circulatory Therapy',
      description:
        'Application of medically reared medicinal leeches (Hirudo medicinalis) whose salivary secretions introduce bioactive enzymes, hirudin, and natural vasodilators.',
      image: '/assets/unani/stock-images/leech-therapy-hirudotherapy.jpg',
      aspect: 'landscape' as const,
      indications: ['Localized venous congestion', 'Varicose discomfort', 'Dermatological relief'],
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="ROOH &bull; Ilaj Bit Tadbeer"
        tagline="Nature Inspired Wellness"
        title="Unani Medicine &amp; Regimental Therapy"
        description="Classical Greco-Arabic healing traditions refined for modern wellness. Combining humoral constitutional balance (Mizaj) with time-tested physical detoxification procedures."
        theme="unani"
        asideNote="Royapettah, Chennai &bull; Clinical Oversight"
      />

      {/* Regimental Introduction & Mizaj Philosophy */}
      <section className="py-16 sm:py-24 bg-stone-warm border-b border-olive-muted/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-olive-muted mb-3 block">
                The Science of Temperament
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ink tracking-tight mb-6 leading-tight">
                Restoring Equilibrium Through <br />
                <span className="italic font-normal">Ilaj Bit Tadbeer</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal font-sans leading-relaxed mb-6">
                Unani medicine posits that human health relies on the optimal balance of four bodily humours (Akhlat)—Dam (Blood), Balgham (Phlegm), Safra (Yellow Bile), and Sauda (Black Bile)—and the natural self-regulating power of the body (Tabiyat).
              </p>
              <p className="text-sm text-charcoal/90 font-sans leading-relaxed mb-8">
                When morbid matter accumulates or temperamental balance is disrupted, Regimental Therapy (Ilaj Bit Tadbeer) offers gentle yet powerful non-pharmacological methods to purge impurities, restore microcirculation, and stimulate vitality.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-ink">
                <div className="flex items-start gap-2.5 bg-chalk/60 p-4 border border-olive-muted/15">
                  <CheckCircle size={16} className="text-olive-muted shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Physician Assessment</strong>
                    <span className="text-charcoal text-[11px]">Individual pulse, tongue &amp; Mizaj evaluation</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 bg-chalk/60 p-4 border border-olive-muted/15">
                  <ShieldCheck size={16} className="text-olive-muted shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-medium">Medical Grade Sterility</strong>
                    <span className="text-charcoal text-[11px]">Single-use vacuum cups &amp; surgical protocols</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-olive-muted/30 shadow-sm">
                <Image
                  src="/assets/unani/stock-images/unani-botanicals-mortar-pestle.jpg"
                  alt="Traditional Unani herbal botanicals, roots and mortar pestle"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-ink/90 p-3 text-chalk text-[11px] backdrop-blur-sm">
                  <span className="uppercase tracking-widest text-olive-light block text-[10px]">
                    Botanical Formulations
                  </span>
                  Classical pharmacopoeia prepared to individual temperaments.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regimental Treatments Grid */}
      <section className="py-20 sm:py-28 bg-chalk border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Clinical Offerings"
            title="Therapeutic Regimens at ROOH"
            subtitle="Every procedure is administered in sterile, private therapy suites by trained practitioners under direct clinical guidance."
            theme="unani"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {treatments.map((t) => (
              <div
                key={t.id}
                className="bg-stone-warm/40 border border-ink/10 flex flex-col justify-between overflow-hidden group hover:border-olive-muted transition-colors duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-ink/80 text-chalk text-[10px] uppercase tracking-wider px-2.5 py-1 backdrop-blur-sm">
                      {t.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-light text-ink tracking-tight mb-2">
                      {t.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed mb-6">
                      {t.description}
                    </p>

                    <div className="pt-4 border-t border-ink/10">
                      <div className="text-[10px] uppercase tracking-widest font-medium text-olive-muted mb-2">
                        Common Clinical Applications:
                      </div>
                      <ul className="space-y-1 text-xs text-charcoal/90">
                        {t.indications.map((ind, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-olive-muted" />
                            <span>{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="sm"
                    className="w-full text-center hover:bg-olive-muted hover:text-chalk hover:border-olive-muted"
                  >
                    Consultation &amp; Booking
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Tariff & Pricing Reference Section */}
      <section className="py-20 sm:py-24 bg-stone-warm border-b border-ink/10">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <SectionHeading
            eyebrow="Transparent Care"
            title="Approved Therapies &amp; Tariff Reference"
            subtitle="ROOH maintains transparent, standardized pricing across all clinical consultations, Hijama procedures, massage modalities, and sauna packages."
            theme="unani"
            align="center"
            className="mb-12"
          />

          <div className="bg-chalk border border-olive-muted/20 p-8 sm:p-12 text-left shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-ink/10 gap-4">
              <div>
                <h4 className="font-serif text-xl sm:text-2xl text-ink font-light">
                  Official Clinic Tariff Card
                </h4>
                <p className="text-xs text-charcoal font-sans mt-1">
                  SK&apos;s Hospital, Royapettah, Chennai &bull; Direct Clinic Rates
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-olive-muted">
                <FileText size={18} />
                <span>Authorized Schedule</span>
              </div>
            </div>

            <div className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-charcoal">
              <div className="border-l-2 border-olive-muted pl-4">
                <strong className="block text-ink font-medium">Hijama Cupping</strong>
                <span className="text-xs text-charcoal/80 block mt-1">
                  Wet cupping, dry suction, and fire cupping sessions conducted with single-use sterile cups.
                </span>
              </div>
              <div className="border-l-2 border-olive-muted pl-4">
                <strong className="block text-ink font-medium">Therapeutic Dalk</strong>
                <span className="text-xs text-charcoal/80 block mt-1">
                  Full body and localized therapeutic massage sessions using specialized herbal oils.
                </span>
              </div>
              <div className="border-l-2 border-olive-muted pl-4">
                <strong className="block text-ink font-medium">Sauna &amp; Jacuzzi</strong>
                <span className="text-xs text-charcoal/80 block mt-1">
                  Hydrotherapy sessions, cedar sauna baths, and bundled wellness regimens.
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-ink/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-charcoal italic">
                * Complete multi-session treatment packages and individual procedural tariffs will be populated from the official tariff card.
              </span>
              <Button href="/contact" variant="olive" size="sm">
                Enquire About Current Tariff
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Consultation Requirement Notice */}
      <section className="py-14 bg-chalk">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-charcoal/70 mb-2">
            Safety &bull; Patient Protocols
          </p>
          <p className="text-sm sm:text-base text-charcoal font-sans max-w-2xl mx-auto leading-relaxed">
            All regimental procedures (including Hijama and Hirudotherapy) require a prior clinical assessment by Dr. Omme Salma to ensure procedural suitability and evaluate personal vitals.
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
