import React from 'react';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import { Dna, Activity, Apple, Dumbbell, ShieldCheck, FileCheck, ArrowRight, Microscope } from 'lucide-react';

export default function GenomicsPage() {
  const pillars = [
    {
      title: 'Nutrigenomics & Metabolic Health',
      subtitle: 'Cellular Nutritional Precision',
      description:
        'Understand how your unique DNA influences carbohydrate metabolism, lipid processing, micronutrient absorption (vitamins D, B12, folate), and predispositions toward dietary sensitivities such as lactose, gluten, and caffeine tolerance.',
      icon: Apple,
      image: '/assets/genomics/stock-images/nutrigenomics-whole-foods.jpg',
      points: [
        'Macronutrient ratio optimization',
        'Methylation & micronutrient pathways',
        'Food sensitivity & inflammatory triggers',
      ],
    },
    {
      title: 'Fitness & Physical Recovery',
      subtitle: 'Engineered Performance & Longevity',
      description:
        'Gain biological insights into muscle fibre composition (power vs. endurance ACTN3 predispositions), VO2 max potential, systemic tendon injury susceptibility, and optimal post-exertion recovery intervals.',
      icon: Dumbbell,
      image: '/assets/genomics/stock-images/fitness-genomics-training.jpg',
      points: [
        'Muscle fibre composition (Fast vs. Slow twitch)',
        'Connective tissue & tendon recovery profiling',
        'Aerobic adaptation & metabolic efficiency',
      ],
    },
    {
      title: 'Preventive Lifestyle & Circadian Rhythm',
      subtitle: 'Sleep, Stress & Cellular Aging',
      description:
        'Explore genetic variants governing sleep architecture, circadian rhythm alignment (chronotype), cortisol response patterns, and natural oxidative stress detoxification pathways for enduring longevity.',
      icon: Activity,
      image: '/assets/genomics/stock-images/genomic-wellness-consultation.jpg',
      points: [
        'Chronotype & circadian sleep quality',
        'Stress resilience & neuro-transmitter pathways',
        'Antioxidant enzyme activity (SOD2, GSTP1)',
      ],
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Simple Saliva Collection',
      description:
        'A quick, non-invasive saliva sample collected at the ROOH Royapettah clinic or via an authorized home collection kit.',
    },
    {
      step: '02',
      title: 'High-Throughput Sequencing',
      description:
        'Extracted DNA is processed via advanced laboratory microarray sequencing, analyzing thousands of actionable single-nucleotide polymorphisms (SNPs).',
    },
    {
      step: '03',
      title: 'Comprehensive Wellness Report',
      description:
        'A multi-chapter, plain-English genomic document synthesizing your unique biological traits into distinct dietary and lifestyle categories.',
    },
    {
      step: '04',
      title: 'Clinical Consultation & Roadmap',
      description:
        'A one-on-one session with our wellness team translating data points into a sustainable, tailored daily action plan.',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="ROOH &bull; Preventive Science"
        tagline="Wellness Begins Within"
        title="Genomic Wellness &amp; DNA Consultation"
        description="Decoding your genetic blueprint to illuminate individual metabolic pathways, nutritional requirements, and fitness responsiveness for proactive health management."
        theme="genomics"
        asideNote="Evidence-Led &bull; Preventive &bull; Actionable"
      />

      {/* Hero DNA Scientific Overview (Cool Slate Stone Panel) */}
      <section className="py-16 sm:py-24 bg-[#EAF0F4] border-b border-slate-cool/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-slate-cool mb-3 block">
                The Preventive Frontier
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ink tracking-tight mb-6 leading-tight">
                Your DNA is a Guidebook, <br />
                <span className="italic font-normal">Not a Destiny</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal font-sans leading-relaxed mb-6">
                While your genome remains constant, the expression of your genes is continually influenced by nutrition, physical activity, sleep, and environment.
              </p>
              <p className="text-sm text-charcoal/90 font-sans leading-relaxed mb-8">
                ROOH Genomic Wellness bridges cutting-edge molecular sequencing with practical daily habits. By identifying your specific genetic predispositions, we eliminate guesswork and replace generic wellness advice with personalized, evidence-informed guidance.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-sans">
                <div className="bg-white/90 border border-slate-cool/30 px-4 py-3 flex items-center gap-2 shadow-2xs">
                  <ShieldCheck size={16} className="text-slate-cool" />
                  <span className="text-ink font-medium">Strict Data Confidentiality &amp; Anonymity</span>
                </div>
                <div className="bg-white/90 border border-slate-cool/30 px-4 py-3 flex items-center gap-2 shadow-2xs">
                  <FileCheck size={16} className="text-slate-cool" />
                  <span className="text-ink font-medium">Certified High-Resolution Sequencing</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden border border-slate-cool/30 shadow-sm bg-white">
                <Image
                  src="/assets/genomics/stock-images/laboratory-sample-pipetting.jpg"
                  alt="Precision laboratory sample handling and scientific pipetting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-ink/90 p-3.5 text-chalk text-[11px] backdrop-blur-sm border border-white/10">
                  <span className="uppercase tracking-widest text-slate-light block text-[10px] mb-0.5">
                    Laboratory Rigour
                  </span>
                  High-throughput genomic sequencing with strict quality control.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas (Nutrigenomics, Fitness, Preventive) (Cool Mineral Canvas) */}
      <section className="py-20 sm:py-28 bg-[#DEE7ED] border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Key Disciplines"
            title="Actionable Genomic Domains"
            subtitle="Explore the specific biological areas analyzed during your ROOH genomic consultation."
            theme="genomics"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#FAFBFD] border border-slate-cool/25 shadow-sm flex flex-col justify-between overflow-hidden group hover:border-slate-deep hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-warm">
                      <Image
                        src={pillar.image}
                        alt={pillar.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-ink/80 text-chalk text-[10px] uppercase tracking-wider px-2.5 py-1 backdrop-blur-sm flex items-center gap-1.5 border border-white/10">
                        <Icon size={12} className="text-slate-light" />
                        <span>{pillar.subtitle}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <h3 className="font-serif text-2xl font-light text-ink tracking-tight mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed mb-6">
                        {pillar.description}
                      </p>

                      <div className="pt-4 border-t border-ink/10">
                        <ul className="space-y-1.5 text-xs text-charcoal/90">
                          {pillar.points.map((pt, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-cool shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0">
                    <Button
                      href="/contact"
                      variant="secondary"
                      size="sm"
                      className="w-full text-center hover:bg-slate-cool hover:text-chalk hover:border-slate-cool"
                    >
                      Enquire for This Test
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The 4-Step Patient Journey (Deep Navy Science Block) */}
      <section className="py-20 sm:py-26 bg-[#162029] text-chalk border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="The Protocol"
            title="The Patient Journey"
            subtitle="From painless sample collection to actionable lifestyle strategy, our process is clear, confidential, and physician-supported."
            theme="genomics"
            className="mb-16 text-chalk [&_h2]:text-chalk [&_p]:text-chalk/80"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-[#1D2B37] border border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-slate-light/40 transition-colors"
              >
                <div>
                  <span className="font-serif text-5xl text-slate-light/40 block mb-4 font-light">
                    {step.step}
                  </span>
                  <h4 className="font-serif text-xl font-light text-chalk tracking-tight mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-chalk/75 font-sans leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statutory Non-Diagnostic Notice (Warm Parchment Block) */}
      <section className="py-16 bg-[#F5F2EB]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-slate-deep font-semibold mb-2">
            Clinical Scope &amp; Transparency
          </p>
          <p className="text-sm sm:text-base text-charcoal font-sans max-w-2xl mx-auto leading-relaxed">
            Genomic wellness consultations at ROOH focus strictly on lifestyle optimization, nutrigenomics, and preventive physical health. These insights do not diagnose genetic diseases or predict clinical conditions. Consult our medical staff for personalized clinical questions.
          </p>
          <div className="mt-6">
            <Button href="/contact" variant="slate" size="md">
              Book a Genomic Wellness Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
