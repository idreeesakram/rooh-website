'use client';

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'unani' | 'genomics' | 'pricing';
}

const faqs: FAQItem[] = [
  // General & Appointments
  {
    category: 'general',
    question: 'Where is ROOH Health and Wellness located in Chennai?',
    answer:
      'ROOH is located inside SK’s Hospital on Royapettah High Road, Royapettah, Chennai, Tamil Nadu. The clinic features dedicated private consultation rooms, regimental therapy suites, a cedar wood sauna cabin, and hydrotherapy facilities.',
  },
  {
    category: 'general',
    question: 'How do I book an initial consultation or therapy session?',
    answer:
      'Appointments are booked in advance by calling our clinic reception at 044 2848 1343, messaging our official WhatsApp Business line at +91 75399 01962, or by submitting an enquiry on our Contact page. Because every treatment is tailored to individual constitution, all regimental therapies are preceded by a clinical evaluation by Dr. Omme Salma.',
  },
  {
    category: 'general',
    question: 'What are the clinic operating hours?',
    answer:
      'Our clinic operates Monday through Saturday by scheduled appointment. We recommend booking at least 24 hours in advance to secure your preferred consultation suite and physician schedule.',
  },

  // Unani & Regimental Therapies
  {
    category: 'unani',
    question: 'What is Ilaj Bit Tadbeer (Regimental Therapy)?',
    answer:
      'Ilaj Bit Tadbeer is the Unani medical branch of non-pharmacological detoxification and restorative physical therapies. It encompasses procedures like Hijama (cupping), Dalk (therapeutic massage), Hammam (bath and sauna), and Riyazat (exercise regimens) designed to eliminate morbid humours and stimulate the body’s innate self-healing vitality (Tabiyat).',
  },
  {
    category: 'unani',
    question: 'Is Hijama (wet cupping) painful, and how is hygiene maintained?',
    answer:
      'Hijama causes minimal discomfort, often described as a light pinch or scratch. At ROOH, patient safety is paramount: we strictly utilize single-use, pre-sterilized disposable vacuum cups, sterile disposable surgical blades, and clinical-grade antiseptic dressings. Equipment is never reused.',
  },
  {
    category: 'unani',
    question: 'Are there any contraindications for cupping or sauna treatments?',
    answer:
      'Yes. Patients who are pregnant, experiencing active hemorrhagic disorders, taking high-dose blood thinners, or presenting with acute cardiovascular instability are evaluated carefully. Our physicians perform a vital-sign check and constitutional assessment before clearing any patient for regimental therapy.',
  },

  // Genomic Wellness
  {
    category: 'genomics',
    question: 'How is the DNA sample collected for Genomic Wellness testing?',
    answer:
      'Sample collection is completely painless and non-invasive, requiring only a small saliva sample provided in a sterile stabilization vial. This can be conducted comfortably at our Royapettah clinic during your consultation or collected at home with our authorized test kit.',
  },
  {
    category: 'genomics',
    question: 'How does genomic testing differ from standard clinical pathology blood tests?',
    answer:
      'Standard blood tests capture a real-time snapshot of circulating biomarkers (such as glucose or lipids). Genomic testing analyzes inherited DNA sequences that remain constant throughout your life, uncovering predispositions in nutrient absorption, detoxification pathways, and athletic recovery that guide preventive lifestyle choices.',
  },
  {
    category: 'genomics',
    question: 'Are my genetic records kept confidential?',
    answer:
      'Yes. ROOH adheres to strict data privacy standards. Genomic samples are de-identified with unique alphanumeric bar codes before laboratory processing. Your report and consultation records remain entirely private and are never shared with third parties or insurers without your explicit consent.',
  },

  // Pricing & Tariff
  {
    category: 'pricing',
    question: 'Where can I find the official treatment tariffs and pricing?',
    answer:
      'ROOH maintains transparent, standardized tariffs for all consultations, individual Hijama sessions, massage regimens, and sauna packages based on our approved clinical tariff card. Detailed pricing can be confirmed with our reception desk or during your clinical assessment.',
  },
];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'general', label: 'Clinic & Appointments' },
    { id: 'unani', label: 'Unani & Regimental Therapies' },
    { id: 'genomics', label: 'Genomics & DNA Testing' },
    { id: 'pricing', label: 'Tariffs & Pricing' },
  ];

  const filteredFaqs =
    selectedCategory === 'all'
      ? faqs
      : faqs.filter((faq) => faq.category === selectedCategory);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="Patient Clarity"
        title="Frequently Asked Questions"
        description="Clear answers regarding clinical appointments, Unani regimental procedures, hygiene protocols, and DNA wellness testing at our Chennai clinic."
        theme="stone"
        asideNote="Royapettah, Chennai &bull; Transparent Guidance"
      />

      {/* Main FAQ Section */}
      <section className="py-16 sm:py-24 bg-chalk">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenIndex(0);
                }}
                className={`whitespace-nowrap px-4 py-2 text-xs uppercase tracking-widest font-sans transition-all duration-300 border ${
                  selectedCategory === cat.id
                    ? 'bg-ink text-chalk border-ink font-semibold'
                    : 'bg-transparent text-charcoal border-ink/20 hover:border-ink hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="border border-ink/10 bg-stone-warm/30 transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
                  >
                    <span className="font-serif text-lg sm:text-xl text-ink font-medium tracking-tight">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-charcoal shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-ink' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-charcoal font-sans leading-relaxed border-t border-ink/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Support Callout */}
          <div className="mt-16 p-8 bg-stone-warm/70 border border-ink/15 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-ink/10 flex items-center justify-center text-ink shrink-0">
                <PhoneCall size={20} />
              </div>
              <div>
                <h4 className="font-serif text-xl font-light text-ink">
                  Have a specific medical or procedural question?
                </h4>
                <p className="text-xs text-charcoal font-sans mt-1">
                  Our clinical coordinators in Royapettah are available to guide you through consultation requirements.
                </p>
              </div>
            </div>
            <Button href="/contact" variant="primary" size="sm" className="shrink-0">
              Contact Reception
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
