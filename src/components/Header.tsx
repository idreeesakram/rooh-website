'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import { WhatsAppIcon } from './SocialLinks';

const navLinks = [
  { href: '/', label: 'About' },
  { href: '/unani', label: 'Unani' },
  { href: '/genomics', label: 'Genomics' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-warm/95 backdrop-blur-md shadow-sm border-b border-ink/10 py-3.5'
          : 'bg-stone-warm/80 backdrop-blur-sm border-b border-ink/5 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo Lockup */}
        <Link href="/" className="group flex items-center gap-3.5">
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/assets/brand/rooh-emblem-circle.png"
              alt="ROOH Emblem"
              width={48}
              height={48}
              className="w-full h-full object-contain"
              priority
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

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-xs uppercase font-sans tracking-[0.15em] transition-colors py-1 ${
                  isActive
                    ? 'text-ink font-semibold'
                    : 'text-charcoal hover:text-ink font-normal'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-ink" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Menu Trigger */}
        <div className="flex items-center gap-4">
          <Button
            href="https://wa.me/message/EQJE2OGUSFBPE1"
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex items-center gap-2"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Book a Session</span>
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-ink hover:text-charcoal focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer / Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-chalk border-t border-ink/10 flex flex-col justify-between px-8 py-10 z-40 overflow-y-auto">
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-2xl font-serif tracking-wide transition-colors ${
                    isActive ? 'text-ink font-semibold' : 'text-charcoal hover:text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 border-t border-ink/10 flex flex-col gap-4">
            <Button
              href="https://wa.me/message/EQJE2OGUSFBPE1"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              className="w-full flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Book a Session on WhatsApp</span>
            </Button>
            <div className="text-xs text-charcoal text-center tracking-wide">
              ROOH Health &amp; Wellness Centre &bull; #36, Jani Jehan Khan Road, Royapettah, Chennai &ndash; 600014.
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
