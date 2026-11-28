'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';
import { MapPin, Eye } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'reception' | 'consultation' | 'therapy' | 'facilities' | 'interiors';
  categoryLabel: string;
  image: string;
  description: string;
  location: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    title: 'Executive Clinic Reception & Front Desk',
    category: 'reception',
    categoryLabel: 'Reception & Entrance',
    image: '/assets/clinic/reception/reception.jpeg',
    description: 'Welcoming front desk reception with architectural lighting and comfortable patient greeting area.',
    location: 'Ground Floor, ROOH Royapettah',
  },
  {
    id: '2',
    title: 'Patient Waiting Lounge & Reception View',
    category: 'reception',
    categoryLabel: 'Reception & Entrance',
    image: '/assets/clinic/reception/reception 2.jpeg',
    description: 'Serene waiting lounge designed with warm acoustic tones and minimalist seating.',
    location: 'Main Entry Lobby',
  },
  {
    id: '3',
    title: 'Clinic Arrival & Main Entrance Signage',
    category: 'reception',
    categoryLabel: 'Reception & Entrance',
    image: '/assets/clinic/reception/rooh clinic entrance.jpeg',
    description: '3D architectural entrance sign showcasing the clinic emblem at ROOH Centre, Royapettah.',
    location: 'Main Clinic Entrance, Royapettah',
  },
  {
    id: '4',
    title: 'Dr. Salma\'s Consultation Suite Interior',
    category: 'consultation',
    categoryLabel: 'Consultation Suites',
    image: '/assets/clinic/consultation-rooms/Dr Salma\'s room.jpeg',
    description: 'Private consultation desk, clinical examination furnishings, and constitutional evaluation area overseen by Dr. Omme Salma.',
    location: 'Suite 01, Clinical Wing',
  },
  {
    id: '5',
    title: 'Chromotherapy Therapy Suite',
    category: 'therapy',
    categoryLabel: 'Therapy & Massage',
    image: '/assets/clinic/therapy-rooms/light therapy massage rooms.jpeg',
    description: 'Specialized therapy room with integrated circadian cove lighting for calming regimental bodywork.',
    location: 'Therapy Room 01',
  },
  {
    id: '6',
    title: 'Therapeutic Massage Suite Interior',
    category: 'therapy',
    categoryLabel: 'Therapy & Massage',
    image: '/assets/clinic/therapy-rooms/massage rooms 1.jpeg',
    description: 'Private massage and cupping bed arranged with clinical sterility and fresh linens.',
    location: 'Therapy Wing',
  },
  {
    id: '7',
    title: 'Deluxe Therapy Suite & Dual Beds',
    category: 'therapy',
    categoryLabel: 'Therapy & Massage',
    image: '/assets/clinic/therapy-rooms/massage rooms 2.jpeg',
    description: 'Spacious therapy suite tailored for deep-tissue Dalak massage and recovery regimens.',
    location: 'Therapy Wing',
  },
  {
    id: '8',
    title: 'Cedar Wood Sauna Bath Cabin',
    category: 'facilities',
    categoryLabel: 'Specialized Facilities',
    image: '/assets/clinic/facilities/sauna bath.jpeg',
    description: 'Natural aromatic cedar cabin engineered for therapeutic thermal sweating and sudorific cleansing.',
    location: 'Facility Suite 02',
  },
  {
    id: '9',
    title: 'Hydrotherapy Jacuzzi Bath',
    category: 'facilities',
    categoryLabel: 'Specialized Facilities',
    image: '/assets/clinic/facilities/jacuzzi .jpeg',
    description: 'Temperature-regulated hydrotherapy tub for joint decompression and aquatic muscle relaxation.',
    location: 'Facility Suite 02',
  },
  {
    id: '10',
    title: 'Spacious Patient Waiting Hall',
    category: 'facilities',
    categoryLabel: 'Specialized Facilities',
    image: '/assets/clinic/facilities/waiting hall.jpeg',
    description: 'Spacious interior waiting area accommodating patients and companions in tranquil comfort.',
    location: 'Central Atrium',
  },
  {
    id: '11',
    title: 'Architectural Hallway & Wayfinding',
    category: 'interiors',
    categoryLabel: 'Interiors & Walkways',
    image: '/assets/clinic/interiors/walkway.jpeg',
    description: 'Clean architectural corridors connecting consultation suites to therapy wings.',
    location: 'Main Corridor',
  },
  {
    id: '12',
    title: 'Modern Clinic Aesthetics & Design',
    category: 'interiors',
    categoryLabel: 'Interiors & Walkways',
    image: '/assets/clinic/interiors/rooh aesthetics 2.jpeg',
    description: 'Refined architectural details reflecting the quiet luxury and hygiene standards of ROOH.',
    location: 'Royapettah Clinic',
  },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Facilities' },
    { id: 'reception', label: 'Reception & Entrance' },
    { id: 'consultation', label: 'Consultation Suites' },
    { id: 'therapy', label: 'Therapy & Massage' },
    { id: 'facilities', label: 'Sauna & Jacuzzi' },
    { id: 'interiors', label: 'Interiors & Walkways' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <PageHeader
        eyebrow="Physical Spaces"
        title="Clinic Gallery &amp; Facilities"
        description="Explore the quiet architectural elegance of ROOH Health &amp; Wellness Centre, Royapettah. All photographs depict our genuine on-site treatment rooms, cedar sauna, and consultation suites."
        theme="stone"
        asideNote="Royapettah, Chennai &bull; Real Facility Photos"
      />

      {/* Gallery Filter & Grid Section (Contrasting Parchment Canvas) */}
      <section className="py-16 sm:py-24 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 text-xs uppercase tracking-widest font-sans transition-all duration-300 border ${
                  activeCategory === cat.id
                    ? 'bg-ink text-chalk border-ink font-semibold'
                    : 'bg-transparent text-charcoal border-ink/20 hover:border-ink hover:text-ink'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col bg-stone-warm/30 border border-ink/10 overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-warm">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 bg-ink/80 backdrop-blur-sm text-chalk text-[10px] uppercase tracking-wider px-2.5 py-1">
                    {item.categoryLabel}
                  </div>
                  <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-chalk/90 text-ink text-xs uppercase tracking-widest px-3 py-1.5 flex items-center gap-1.5 shadow-sm">
                      <Eye size={14} />
                      <span>Inspect Space</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="font-serif text-lg text-ink font-medium tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-charcoal font-sans leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-ink/10 flex items-center gap-1.5 text-[11px] text-charcoal/80">
                    <MapPin size={12} className="text-bronze-antique shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-chalk max-w-4xl w-full max-h-[90vh] overflow-hidden border border-white/20 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-ink">
              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-6 bg-chalk flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-bronze-antique block mb-1">
                  {selectedImage.categoryLabel} &bull; {selectedImage.location}
                </span>
                <h3 className="font-serif text-2xl font-light text-ink">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-charcoal font-sans mt-1">
                  {selectedImage.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="text-xs uppercase tracking-widest font-semibold px-4 py-2 border border-ink text-ink hover:bg-ink hover:text-chalk transition-colors shrink-0"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Visit Invitation (Warm Linen Block) */}
      <section className="py-16 bg-[#EAE4D7] border-t border-ink/10 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h3 className="font-serif text-2xl sm:text-3xl text-ink font-light mb-3">
            Experience the Clinic in Person
          </h3>
          <p className="text-sm text-charcoal font-sans mb-6">
            Private consultations and facility tours are available by appointment at ROOH Health &amp; Wellness Centre, #36, Jani Jehan Khan Road, Royapettah, Chennai, Tamil Nadu &ndash; 600014.
          </p>
          <Button href="/contact" variant="primary" size="md">
            Schedule a Clinic Visit
          </Button>
        </div>
      </section>
    </div>
  );
}
