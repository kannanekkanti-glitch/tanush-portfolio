import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { personalData } from '../data/personal';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  // Update live Indian Standard Time (IST)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setIstTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track scroll position for backdrop blur and shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', href: '#projects', num: '01' },
    { label: 'About', href: '#about', num: '02' },
    { label: 'Skills', href: '#skills', num: '03' },
    { label: 'Experience', href: '#experience', num: '04' },
    { label: 'Milestones', href: '#achievements', num: '05' },
    { label: 'Contact', href: '#contact', num: '06' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#262626]/80 bg-[#101010]/90 backdrop-blur-md py-3.5 shadow-lg shadow-black/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8">
          {/* Logo / Identity */}
          <a
            href="#"
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Home - Nekkanti Tanush Sai"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded border border-[#262626] bg-[#151515] text-xs font-mono font-medium text-[#B8A27C] transition-colors group-hover:border-[#B8A27C]/60">
              TS
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-wider uppercase text-[#F5F3EF] group-hover:text-[#B8A27C] transition-colors">
                Nekkanti Tanush Sai
              </span>
              <div className="flex items-center gap-2 text-[10px] text-[#A3A3A3] font-mono">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>HYD, IN • {istTime || 'IST'}</span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center gap-1.5 text-xs text-[#A3A3A3] transition-colors hover:text-[#F5F3EF] py-1"
              >
                <span className="font-mono text-[10px] text-[#B8A27C]/70 group-hover:text-[#B8A27C]">
                  {link.num}
                </span>
                <span className="tracking-wide">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="group flex items-center gap-2 rounded border border-[#262626] bg-[#181818] px-3 py-1.5 text-xs font-medium text-[#F5F3EF] transition-all hover:border-[#B8A27C]/50 hover:bg-[#202020] hover:text-[#B8A27C]"
            >
              <FileText size={13} className="text-[#B8A27C]" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="group flex items-center gap-1.5 rounded bg-[#F5F3EF] px-3.5 py-1.5 text-xs font-semibold text-[#101010] transition-all hover:bg-[#B8A27C] hover:text-[#101010]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="rounded border border-[#262626] bg-[#181818] p-2 text-[#B8A27C] text-xs"
              aria-label="View Resume"
            >
              <FileText size={16} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded border border-[#262626] bg-[#181818] p-2 text-[#F5F3EF] transition-colors hover:text-[#B8A27C]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col bg-[#101010]/98 backdrop-blur-xl pt-24 px-6 sm:hidden border-b border-[#262626]">
          <div className="mb-6 flex items-center justify-between pb-4 border-b border-[#262626]">
            <div className="flex items-center gap-2 font-mono text-xs text-[#A3A3A3]">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Hyderabad, India • {istTime}</span>
            </div>
          </div>

          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2 text-base font-medium text-[#F5F3EF] hover:text-[#B8A27C] border-b border-[#1C1C1C]"
              >
                <span className="tracking-wide">{link.label}</span>
                <span className="font-mono text-xs text-[#B8A27C]">{link.num}</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 rounded border border-[#262626] bg-[#181818] py-3 text-sm font-medium text-[#F5F3EF]"
            >
              <FileText size={16} className="text-[#B8A27C]" />
              <span>View Full Resume</span>
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded bg-[#B8A27C] py-3 text-sm font-semibold text-[#101010]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-auto mb-8 pt-6 text-center text-xs text-[#737373]">
            <p>{personalData.contact.email}</p>
          </div>
        </div>
      )}
    </>
  );
};
