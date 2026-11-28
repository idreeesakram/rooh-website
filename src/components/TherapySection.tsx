'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import Button from '@/components/Button';
import SectionHeading from '@/components/SectionHeading';

interface TherapyDetail {
  id: string;
  name: string;
  arabicName: string;
  shortCategory: string;
  categoryTag: 'cupping' | 'dalak' | 'thermal' | 'hirudo';
  shortDesc: string;
  image: string;
  duration: string;
  sterility: string;
  indications: string[];
  humoralMechanism: string;
  steps: {
    title: string;
    detail: string;
  }[];
  preCare: string;
  postCare: string;
}

const THERAPIES: TherapyDetail[] = [
  {
    id: 'wet-cupping',
    name: 'Wet Cupping Therapy (Hijama Bil Shart)',
    arabicName: 'الحجامة بالشرط',
    shortCategory: 'Bloodletting & Detox',
    categoryTag: 'cupping',
    shortDesc:
      'A clinically controlled regimental procedure combining gentle vacuum suction and microscopic epidermal scratches to eliminate cellular waste and stagnant capillary blood.',
    image: '/assets/unani/stock-images/wet-cupping-hijama.jpg',
    duration: '40 – 50 Minutes',
    sterility: 'Single-use sterilized vacuum cups & surgical micro-lancets',
    indications: [
      'Chronic upper & lower back stiffness',
      'Tension headaches & migraine support',
      'Microvascular & capillary stagnation',
      'Localized inflammatory congestion',
      'Systemic lethargy & heaviness',
    ],
    humoralMechanism:
      'Directly evacuates morbid, oxidized blood (Dam Fasid) and localized inflammatory metabolites from superficial micro-vessels, relieving vascular hypertension and activating innate Tabiyat healing.',
    steps: [
      {
        title: 'Step 1: Clinical Vitals & Mizaj Assessment',
        detail:
          'Comprehensive pre-procedure evaluation of pulse, blood pressure, tongue, and individual temperamental state by Dr. Omme Salma to map precise meridian points (e.g., Al-Kahal, lumbar, or thoracic).',
      },
      {
        title: 'Step 2: Primary Aseptic Vacuum Suction',
        detail:
          'Sterile single-use polycarbonate cups are affixed with calibrated negative pressure for 3–5 minutes, drawing stagnant interstitial fluid and pooling hyperemic blood directly under the epidermal zone.',
      },
      {
        title: 'Step 3: Superficial Micro-Incisions',
        detail:
          'Microscopic epidermal grazes (< 0.5 mm in depth) are made with surgical precision along tension lines, safely bypassing deeper dermis and avoiding scar tissue formation.',
      },
      {
        title: 'Step 4: Regulated Extraction & Botanical Dressing',
        detail:
          'Secondary controlled vacuum draws morbid capillary filtrate into the sealed cup. The site is thoroughly sanitized and dressed with soothing black seed (Habbat al-Barakah) and olive botanical oil.',
      },
    ],
    preCare:
      'Consume a light meal 2–3 hours prior. Maintain proper hydration; avoid heavy dairy or caffeine immediately before the session.',
    postCare:
      'Rest for 2–4 hours. Avoid cold showers, intense exercise, and heavy meals for 24 hours to support vascular equilibrium.',
  },
  {
    id: 'dry-cupping',
    name: 'Dry & Gliding Cupping (Hijama Bila Shart)',
    arabicName: 'الحجامة الجافة والمنزلقة',
    shortCategory: 'Myofascial Decompression',
    categoryTag: 'cupping',
    shortDesc:
      'Continuous negative pressure suction without skin puncture, combined with rhythmic sliding along muscle planes to stretch taut fascia and stimulate venous return.',
    image: '/assets/unani/stock-images/dry-cupping-therapy.jpg',
    duration: '30 – 40 Minutes',
    sterility: 'Medical-grade sterilized cups with botanical carrier oils',
    indications: [
      'Post-workout lactic acid accumulation',
      'Deep myofascial adhesions & trigger knots',
      'Lymphatic sluggishness & water retention',
      'Sedentary postural strain & neck tightness',
    ],
    humoralMechanism:
      'Disperses thick phlegmatic coldness (Balgham) settled in musculoskeletal tissues, enhancing oxygenated arterial flow and promoting rapid lymphatic drainage without piercing the skin.',
    steps: [
      {
        title: 'Step 1: Botanical Oil Application',
        detail:
          'Warmed herbal-infused medicinal oil (Roghan Zaitoon or Chamomile) is smoothed over back and shoulder musculature to create a smooth, frictionless gliding surface.',
      },
      {
        title: 'Step 2: Calibrated Vacuum Attachment',
        detail:
          'Negative pressure suction cups are engaged over dense myofascial zones, immediately lifting restricted connective tissue away from underlying muscle fibers.',
      },
      {
        title: 'Step 3: Rhythmic Gliding Manipulation',
        detail:
          'The practitioner glides the pressurized cups along kinetic muscle lines and lymphatic channels, gently breaking stubborn adhesions and stimulating localized microcirculation.',
      },
      {
        title: 'Step 4: Soothing Warm Towel Compress',
        detail:
          'Therapy concludes with warm herbal towel compresses to encourage deep muscular relaxation and restore comfortable spinal range of motion.',
      },
    ],
    preCare:
      'Wear loose, comfortable clothing. Ensure adequate hydration before arrival.',
    postCare:
      'Keep the treated areas warm and shielded from direct air conditioning for the remainder of the day.',
  },
  {
    id: 'fire-cupping',
    name: 'Fire Cupping Therapy (Hijama Nariya)',
    arabicName: 'الحجامة النارية',
    shortCategory: 'Thermal Vacuum Regimen',
    categoryTag: 'thermal',
    shortDesc:
      'Traditional heavy glass cups pre-heated with an open flame to create instantaneous warm vacuum suction, expelling entrenched cold humours from deep joints and muscles.',
    image: '/assets/unani/stock-images/fire-cupping-technique.jpg',
    duration: '35 – 45 Minutes',
    sterility: 'Heavy artisan glass cups with specialized flame protocols',
    indications: [
      'Chronic cold weather joint aches & arthritis',
      'Deep lumbar chill & severe lower back stiffness',
      'Bronchial congestion & chest phlegm support',
      'Sluggish circulation with cold extremities',
    ],
    humoralMechanism:
      'Penetrates deep tissues to dissolve cold and damp morbid humours (Barudat wa Rutubat), actively rekindling innate metabolic heat (Hararat Ghariziya) and dispelling stubborn rheumatic congestion.',
    steps: [
      {
        title: 'Step 1: Muscular Palpation & Cold Mapping',
        detail:
          'Targeted palpation identifies cold-induced spasm nodes along the spine, sacrum, and shoulder blades.',
      },
      {
        title: 'Step 2: Controlled Thermal Deoxygenation',
        detail:
          'A surgical cotton wand soaked in ethanol is ignited; the flame is briefly introduced inside the thick glass cup to instantly consume air without heating the cup rim.',
      },
      {
        title: 'Step 3: Instantaneous Vacuum Placement',
        detail:
          'The glass cup is swiftly placed on the target area, creating an immediate, comforting vacuum seal that draws deeply on constricted tissue with radiant warmth.',
      },
      {
        title: 'Step 4: Stationary Retention & Heat Dispersion',
        detail:
          'Cups are retained for 10–15 minutes while radiant thermal energy gently eases muscular spasming, followed by gentle unsealing and restorative herbal balm.',
      },
    ],
    preCare:
      'Avoid entering immediately after extreme sun exposure or vigorous cardio workout.',
    postCare:
      'Drink warm herbal teas (ginger or cinnamon infusion). Avoid chilled beverages and swimming for 24 hours.',
  },
  {
    id: 'therapeutic-massage',
    name: 'Therapeutic Massage (Dalak / Dalak Mu’tadil)',
    arabicName: 'الدلك المعتدل',
    shortCategory: 'Humoral Bodywork',
    categoryTag: 'dalak',
    shortDesc:
      'Physician-curated manual bodywork combining effleurage, friction, and joint mobilization using botanical medicinal oils matched to your constitutional temperament (Mizaj).',
    image: '/assets/unani/stock-images/therapeutic-massage-dalk.jpg',
    duration: '45 – 60 Minutes',
    sterility: 'Fresh sanitized linens in private chromotherapy therapy suites',
    indications: [
      'Chronic muscular contractures & neck spasm',
      'Rheumatic discomfort & stiff joint capsules',
      'Mental overexhaustion & autonomic nervous tension',
      'Metabolic sluggishness & poor circulation',
    ],
    humoralMechanism:
      'Fosters balanced humoral movement (Istifragh) by dilating micro-capillaries, soothing hypersensitive sensory nerve endings, and restoring physiological symmetry through systematic manual touch.',
    steps: [
      {
        title: 'Step 1: Temperament Oil Selection',
        detail:
          'Custom botanical oils (such as Roghan Baboona for inflammation, Roghan Banafsha for nervous tension, or Roghan Zaitoon for deep nourishment) are warmed to body temperature.',
      },
      {
        title: 'Step 2: Rhythmic Superficial Effleurage',
        detail:
          'Broad, calming strokes relax the superficial fascia, accustoming the neuromuscular system to therapeutic contact and warming the dermal tissues.',
      },
      {
        title: 'Step 3: Deep Tissue Friction (Dalak-e-Sulb)',
        detail:
          'Targeted petrissage and thumb friction break down fibrotic knots and disperse accumulated metabolic debris around the paraspinal muscles and shoulder girdle.',
      },
      {
        title: 'Step 4: Passive Joint Mobilization (Dalak-e-Layeel)',
        detail:
          'Gentle stretching and passive range-of-motion rotations encourage synovial fluid production, relieving chronic articular compression.',
      },
    ],
    preCare:
      'Allow at least 90 minutes after eating before the treatment starts.',
    postCare:
      'Rest quietly for 15 minutes. Pair with a warm herbal shower or sauna session to wash away released toxins.',
  },
  {
    id: 'hammam',
    name: 'Hammam & Hydrotherapy (Hammam & Abzan)',
    arabicName: 'الحمام والأبزن',
    shortCategory: 'Sudorific Cleansing',
    categoryTag: 'thermal',
    shortDesc:
      'Private cedar wood sauna cabin sessions and hydrotherapy Jacuzzi baths engineered to induce therapeutic sweating, dilate pores, and eliminate water-soluble metabolic waste.',
    image: '/assets/unani/stock-images/turkish-bath-hammam.jpg',
    duration: '45 – 60 Minutes',
    sterility: 'Private sanitized cedar cabin and filtered water Jacuzzi suites',
    indications: [
      'Sluggish metabolic clearance & toxic build-up',
      'Pore blockage & lack of natural perspiration',
      'Deep articular stiffness & fibromyalgia aches',
      'Nervous tension & chronic stress overload',
    ],
    humoralMechanism:
      'Induces profound therapeutic sweating (Ta’reeq), dilating systemic dermal micro-pores and drawing morbid water-soluble waste products out of circulation, lightening physical and mental heaviness.',
    steps: [
      {
        title: 'Step 1: Hydration & Vital Check',
        detail:
          'Patient receives an electrolyte-rich warm herbal decoction and blood pressure check before entering the private spa suite.',
      },
      {
        title: 'Step 2: Cedar Sauna Warm-Up (15–20 Mins)',
        detail:
          'Dry and moist aromatic sauna heat penetrates deep tissues, elevating skin temperature and initiating copious therapeutic perspiration.',
      },
      {
        title: 'Step 3: Hydrotherapy Jacuzzi Immersion',
        detail:
          'Warm whirlpool hydrotherapy jets rhythmically massage the spine, hips, and calves, softening fibrous connective tissue.',
      },
      {
        title: 'Step 4: Cool Rest & Thermal Stabilization',
        detail:
          'Gradual relaxation wrapped in pure cotton towels in the calm waiting lounge until core body temperature smoothly normalizes.',
      },
    ],
    preCare:
      'Drink plenty of fluids throughout the day. Avoid alcohol and heavy food before entry.',
    postCare:
      'Sip room-temperature water. Avoid cold drafts and resting directly beneath blowing AC vents.',
  },
  {
    id: 'leech-therapy',
    name: 'Leech Therapy (Irsal-e-Alaq / Hirudotherapy)',
    arabicName: 'إرسال العلق',
    shortCategory: 'Hirudotherapy',
    categoryTag: 'hirudo',
    shortDesc:
      'Controlled application of certified medicinal leeches whose salivary secretions release hirudin, natural vasodilators, and anti-inflammatory enzymes directly into micro-vascular beds.',
    image: '/assets/unani/stock-images/leech-therapy-hirudotherapy.jpg',
    duration: '45 – 60 Minutes',
    sterility: 'Certified laboratory-bred medicinal leeches used once and safely retired',
    indications: [
      'Localized venous congestion & thrombophlebitis',
      'Varicose discomfort & lower limb heaviness',
      'Chronic dermatological flare-ups & eczema spots',
      'Stubborn joint swelling & peri-articular edema',
    ],
    humoralMechanism:
      'Leech salivary secretions contain over 100 bio-active compounds (including hirudin, calin, and hyaluronidase) that inhibit coagulation, dissolve micro-thrombi, and restore arterial-venous capillary balance.',
    steps: [
      {
        title: 'Step 1: Strict Doctor Clearance & Lab Review',
        detail:
          'Dr. Omme Salma reviews clotting parameters and hemoglobin levels to confirm candidacy before any leech placement.',
      },
      {
        title: 'Step 2: Site Preparation & Leech Attachment',
        detail:
          'Skin is gently washed with pure distilled water (free of perfumes). Certified medicinal leeches (Hirudo medicinalis) are carefully guided to the designated congestive zone.',
      },
      {
        title: 'Step 3: Monitored Enzymatic Feeding (30–45 Mins)',
        detail:
          'Leeches attach painlessly (injecting natural analgesics) and extract 5–15 ml of stagnant venous blood while transferring bioactive enzymes into surrounding tissues.',
      },
      {
        title: 'Step 4: Spontaneous Detachment & Sterile Dressing',
        detail:
          'Leeches detach naturally without force. An absorbent sterile compression dressing is applied to manage beneficial prolonged oozing for 8–12 hours.',
      },
    ],
    preCare:
      'Clean the skin with fragrance-free soap. Do not apply perfumes, creams, or oils on the treatment day.',
    postCare:
      'Keep dressing dry and intact. Change bandage after 12 hours as instructed. Avoid scratching the healing site.',
  },
];

export default function TherapySection() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalId, setActiveModalId] = useState<string | null>(null);

  const filteredTherapies =
    activeFilter === 'all'
      ? THERAPIES
      : THERAPIES.filter((t) => t.categoryTag === activeFilter);

  const selectedTherapy = THERAPIES.find((t) => t.id === activeModalId) || null;

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModalId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeModalId]);

  // Navigate between therapies inside modal
  const handleNextTherapy = () => {
    if (!selectedTherapy) return;
    const currentIndex = THERAPIES.findIndex((t) => t.id === selectedTherapy.id);
    const nextIndex = (currentIndex + 1) % THERAPIES.length;
    setActiveModalId(THERAPIES[nextIndex].id);
  };

  const handlePrevTherapy = () => {
    if (!selectedTherapy) return;
    const currentIndex = THERAPIES.findIndex((t) => t.id === selectedTherapy.id);
    const prevIndex = (currentIndex - 1 + THERAPIES.length) % THERAPIES.length;
    setActiveModalId(THERAPIES[prevIndex].id);
  };

  return (
    <section className="py-20 sm:py-28 bg-[#EDE8DF] border-b border-ink/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Clinical Offerings"
          title="Therapeutic Regimens at ROOH"
          subtitle="Every procedure is administered in sterile, private therapy suites by trained practitioners under the direct clinical oversight of Dr. Omme Salma."
          theme="unani"
          className="mb-10"
        />

        {/* Filter Pills Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12 pb-4 border-b border-olive-muted/20">
          <span className="text-[11px] font-sans uppercase tracking-[0.2em] font-semibold text-charcoal mr-2 hidden sm:inline-block">
            Filter Regimen:
          </span>
          {[
            { id: 'all', label: 'All Regimens (6)' },
            { id: 'cupping', label: 'Cupping / Hijama' },
            { id: 'dalak', label: 'Dalak Massage' },
            { id: 'thermal', label: 'Thermal & Hammam' },
            { id: 'hirudo', label: 'Hirudotherapy' },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`text-xs font-sans tracking-wider uppercase px-4 py-2 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#3A4333] text-chalk border-[#3A4333] shadow-sm'
                    : 'bg-[#FAF8F5] text-ink hover:bg-chalk border-ink/15 hover:border-olive-muted'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Rock-Solid 3-Column Grid (Structure Never Jumbles or Shifts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredTherapies.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAF9F5] border border-ink/15 flex flex-col justify-between overflow-hidden shadow-sm hover:border-olive-muted hover:shadow-md transition-all duration-300 group"
            >
              <div>
                {/* Image Container with Concise, Clean Header Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Clean Concise Category Badge (Single Line, Never Overwrapping) */}
                  <div className="absolute top-3 left-3 bg-[#171918]/85 text-chalk text-[10px] uppercase tracking-widest px-3 py-1 backdrop-blur-sm border border-white/10">
                    {t.shortCategory}
                  </div>

                  {/* Bottom Image Metadata */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-chalk text-[11px]">
                    <span className="font-mono text-olive-light uppercase tracking-wider">
                      {t.arabicName}
                    </span>
                    <span className="flex items-center gap-1 bg-black/60 px-2.5 py-0.5 border border-white/10 backdrop-blur-sm">
                      <Clock size={12} className="text-olive-light" />
                      <span>{t.duration}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-light text-ink tracking-tight mb-2.5 leading-snug">
                    {t.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed mb-5 line-clamp-3">
                    {t.shortDesc}
                  </p>

                  {/* Common Indications Badges */}
                  <div className="pt-4 border-t border-ink/10">
                    <div className="text-[10px] uppercase tracking-widest font-semibold text-olive-deep mb-2.5 flex items-center gap-1.5">
                      <Sparkles size={13} className="text-olive-muted" />
                      <span>Common Clinical Applications:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 min-h-[56px]">
                      {t.indications.slice(0, 3).map((ind, i) => (
                        <span
                          key={i}
                          className="text-[11px] bg-[#EFECE3] text-ink px-2.5 py-1 border border-ink/10 font-sans"
                        >
                          {ind}
                        </span>
                      ))}
                      {t.indications.length > 3 && (
                        <span className="text-[11px] text-charcoal/70 self-center px-1">
                          +{t.indications.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar: Two Perfectly Proportioned, Non-Wrapping Buttons */}
              <div className="p-6 pt-0 border-t border-ink/10 bg-[#FAF9F5] mt-auto">
                <div className="flex flex-col gap-2.5 pt-4">
                  <button
                    onClick={() => setActiveModalId(t.id)}
                    className="w-full inline-flex items-center justify-center gap-2 text-xs font-sans uppercase tracking-wider font-semibold py-3 px-4 bg-[#3A4333] hover:bg-[#2A3125] text-chalk transition-colors cursor-pointer shadow-2xs"
                  >
                    <span>View Clinical Protocol &amp; Details</span>
                    <ArrowRight size={14} className="text-olive-light" />
                  </button>

                  <Button
                    href="/contact"
                    variant="secondary"
                    size="sm"
                    className="w-full text-center hover:bg-olive-muted hover:text-chalk hover:border-olive-muted py-2.5 text-xs"
                  >
                    Book Evaluation
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CLINICAL PROTOCOL MODAL DIALOG (Sleek Presentation Layer - Zero Grid Disruption) */}
      {selectedTherapy && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/75 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
          onClick={() => setActiveModalId(null)}
        >
          <div
            className="bg-[#FAF9F5] border border-ink/20 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Bar */}
            <div className="sticky top-0 z-20 bg-[#FAF9F5] border-b border-ink/15 px-6 sm:px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase tracking-widest font-bold text-olive-deep bg-olive-muted/15 px-2.5 py-1 border border-olive-muted/30">
                  {selectedTherapy.shortCategory}
                </span>
                <span className="text-xs text-charcoal font-mono">
                  {selectedTherapy.arabicName}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1 border border-ink/15 text-xs">
                  <button
                    onClick={handlePrevTherapy}
                    aria-label="Previous Therapy"
                    className="p-1.5 hover:bg-stone-warm transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={handleNextTherapy}
                    aria-label="Next Therapy"
                    className="p-1.5 hover:bg-stone-warm transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <button
                  onClick={() => setActiveModalId(null)}
                  className="w-8 h-8 rounded-full bg-stone-warm hover:bg-ink hover:text-chalk flex items-center justify-center transition-colors text-ink cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-10 space-y-8">
              {/* Title & Overview Banner */}
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-light text-ink tracking-tight mb-3">
                  {selectedTherapy.name}
                </h3>
                <p className="text-sm sm:text-base text-charcoal font-sans leading-relaxed">
                  {selectedTherapy.shortDesc}
                </p>
              </div>

              {/* Humoral Mechanism Highlight Box */}
              <div className="bg-[#EFECE1] border-l-4 border-olive-deep p-6">
                <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-olive-deep mb-2 flex items-center gap-1.5">
                  <Sparkles size={14} />
                  <span>Humoral Mechanism (Mizaj &amp; Tabiyat):</span>
                </div>
                <p className="text-sm text-ink font-sans leading-relaxed">
                  {selectedTherapy.humoralMechanism}
                </p>
              </div>

              {/* Step-by-Step Procedure */}
              <div>
                <div className="text-xs font-sans font-bold uppercase tracking-widest text-ink mb-4 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-olive-deep text-chalk text-[11px] flex items-center justify-center font-bold">
                    ✓
                  </span>
                  <span>Step-by-Step Procedural Administration:</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedTherapy.steps.map((st, idx) => (
                    <div
                      key={idx}
                      className="bg-white p-4 sm:p-5 border border-ink/10 shadow-2xs"
                    >
                      <strong className="block text-xs font-sans font-semibold text-olive-deep mb-1.5">
                        {st.title}
                      </strong>
                      <p className="text-xs text-charcoal font-sans leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Target Indications Tags */}
              <div>
                <div className="text-xs font-sans font-semibold uppercase tracking-widest text-olive-deep mb-3">
                  Target Indications &amp; Clinical Applications:
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedTherapy.indications.map((ind, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white text-ink px-3 py-1.5 border border-ink/15 font-sans"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>

              {/* Session Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-4 border border-ink/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-olive-deep uppercase tracking-wider mb-1.5">
                    <Clock size={15} />
                    <span>Duration</span>
                  </div>
                  <span className="text-sm font-serif text-ink">{selectedTherapy.duration}</span>
                </div>

                <div className="bg-white p-4 border border-ink/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-olive-deep uppercase tracking-wider mb-1.5">
                    <ShieldCheck size={15} />
                    <span>Aseptic Standard</span>
                  </div>
                  <span className="text-xs text-charcoal block leading-snug">
                    {selectedTherapy.sterility}
                  </span>
                </div>

                <div className="bg-white p-4 border border-ink/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-olive-deep uppercase tracking-wider mb-1.5">
                    <CheckCircle2 size={15} />
                    <span>Tariff Guidance</span>
                  </div>
                  <span className="text-xs text-charcoal block leading-snug">
                    Standardized clinic rate per authorized schedule
                  </span>
                </div>
              </div>

              {/* Pre & Post Care Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                <div className="bg-[#FAF7EE] p-5 border border-olive-muted/30">
                  <strong className="block text-olive-deep font-semibold uppercase tracking-wider mb-1.5">
                    Preparation Prior to Session:
                  </strong>
                  <p className="text-charcoal leading-relaxed">{selectedTherapy.preCare}</p>
                </div>
                <div className="bg-[#FAF7EE] p-5 border border-olive-muted/30">
                  <strong className="block text-olive-deep font-semibold uppercase tracking-wider mb-1.5">
                    Post-Procedural Aftercare:
                  </strong>
                  <p className="text-charcoal leading-relaxed">{selectedTherapy.postCare}</p>
                </div>
              </div>
            </div>

            {/* Modal Bottom CTA Footer */}
            <div className="sticky bottom-0 bg-[#262D23] p-5 sm:p-6 text-chalk border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="font-serif text-lg text-chalk font-light">
                  Consultation with Dr. Omme Salma for {selectedTherapy.name}
                </div>
                <div className="text-xs text-chalk/75 font-sans mt-0.5">
                  ROOH Health &amp; Wellness Centre &bull; #36, Jani Jehan Khan Road, Royapettah
                </div>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`https://wa.me/91753901962?text=${encodeURIComponent(
                    `Hello Dr. Omme Salma, I would like to schedule a clinical consultation for ${selectedTherapy.name} at ROOH Royapettah.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-sans uppercase tracking-widest font-semibold px-5 py-3 bg-chalk text-ink hover:bg-stone-warm transition-colors shrink-0"
                >
                  <MessageCircle size={15} className="text-olive-deep" />
                  <span>Book via WhatsApp</span>
                </a>

                <button
                  onClick={() => setActiveModalId(null)}
                  className="hidden sm:inline-flex text-xs uppercase tracking-widest px-4 py-3 border border-white/30 text-chalk hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
