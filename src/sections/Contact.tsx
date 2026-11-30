import React, { useState } from 'react';
import { Phone, MapPin, Github, Send, Copy, Check, ExternalLink, AlertCircle, ArrowUpRight } from 'lucide-react';
import { personalData } from '../data/personal';

interface ContactProps {
  onShowToast: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please provide your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = 'Please enter a subject (at least 3 characters).';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please enter a descriptive message (at least 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.contact.email);
    setCopiedEmail(true);
    onShowToast('Email copied to clipboard: ' + personalData.contact.email);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Prepare real email mailto link
    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject} - from ${formData.name}`);
    const mailBody = encodeURIComponent(
      `Hello Tanush,\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}\n\nSent via Tanush Sai Portfolio`
    );

    const mailtoUrl = `mailto:${personalData.contact.email}?subject=${mailSubject}&body=${mailBody}`;

    // Trigger user's mail client
    window.location.href = mailtoUrl;

    // Save submitted state for the direct webmail launcher
    setSubmittedData({ ...formData });
    setIsSubmitting(false);
    onShowToast('Opening email client with your message...');
  };

  const gmailComposeUrl = submittedData
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        personalData.contact.email
      )}&su=${encodeURIComponent(
        `[Portfolio] ${submittedData.subject}`
      )}&body=${encodeURIComponent(
        `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
      )}`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        personalData.contact.email
      )}`;

  return (
    <section id="contact" className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto border-b border-[#222222]">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-2 text-xs font-mono text-[#B8A27C] mb-3">
          <span>07</span>
          <span className="text-[#3E3E3E]">/</span>
          <span className="text-[#A3A3A3] uppercase tracking-wider">Initiate Dialogue</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#F5F3EF] max-w-3xl leading-tight">
          Have an idea? Let&apos;s build something meaningful.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#A3A3A3] max-w-2xl">
          Whether you are looking for an AI/ML developer for an internship, want to collaborate on open-source systems, or have questions about my work—my inbox is open.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Direct Contact Information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#262626] bg-[#151515] p-6 sm:p-8 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#B8A27C]">
              Direct Coordinates
            </h3>

            {/* Email Card with Copy button */}
            <div className="p-4 rounded-xl border border-[#242424] bg-[#1A1A1A] space-y-2">
              <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
                <span className="font-mono text-[11px] text-[#737373]">Primary Email</span>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 font-mono text-[10px] text-[#B8A27C] hover:text-[#F5F3EF] transition-colors"
                >
                  {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${personalData.contact.email}`}
                className="text-sm sm:text-base font-semibold text-[#F5F3EF] hover:text-[#B8A27C] transition-colors block break-all"
              >
                {personalData.contact.email}
              </a>
            </div>

            {/* Phone Card */}
            <div className="p-4 rounded-xl border border-[#242424] bg-[#1A1A1A] space-y-1">
              <span className="font-mono text-[11px] text-[#737373] block">Phone / Mobile</span>
              <a
                href={`tel:${personalData.contact.phone.replace(/\s+/g, '')}`}
                className="text-sm sm:text-base font-semibold text-[#F5F3EF] hover:text-[#B8A27C] transition-colors flex items-center gap-2"
              >
                <Phone size={14} className="text-[#B8A27C]" />
                <span>{personalData.contact.phone}</span>
              </a>
            </div>

            {/* GitHub Card */}
            <div className="p-4 rounded-xl border border-[#242424] bg-[#1A1A1A] space-y-1">
              <span className="font-mono text-[11px] text-[#737373] block">Code Repositories</span>
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#F5F3EF] hover:text-[#B8A27C] transition-colors flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Github size={14} className="text-[#B8A27C]" />
                  <span>github.com/kanna-tan</span>
                </span>
                <ArrowUpRight size={14} className="text-[#A3A3A3]" />
              </a>
            </div>

            {/* Location & Timezone Card */}
            <div className="p-4 rounded-xl border border-[#242424] bg-[#1A1A1A] space-y-1 text-xs">
              <span className="font-mono text-[11px] text-[#737373] block">Base & Availability</span>
              <div className="text-sm font-semibold text-[#F5F3EF] flex items-center gap-1.5">
                <MapPin size={14} className="text-[#B8A27C]" />
                <span>{personalData.contact.location}</span>
              </div>
              <p className="text-[11px] text-[#A3A3A3] font-mono mt-1">
                Timezone: {personalData.contact.timezone}
              </p>
            </div>

            {/* LinkedIn Verification Note */}
            <div className="p-4 rounded-xl border border-dashed border-[#2E2E2E] bg-[#141414] text-xs space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                LinkedIn Profile
              </span>
              <p className="text-xs text-[#737373] leading-relaxed">
                LinkedIn profile provided upon direct request or connection via email.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Functional Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#262626] bg-[#151515] p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-[#222222] mb-6">
              <div>
                <h3 className="text-lg font-semibold text-[#F5F3EF]">Send a Message</h3>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Validates inputs and dispatches via your preferred email handler.
                </p>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-800/30 px-2 py-1 rounded">
                Verified Route
              </span>
            </div>

            {/* Submitted Notice */}
            {submittedData && (
              <div className="mb-6 rounded-xl border border-[#B8A27C]/40 bg-[#1D1914] p-4 text-xs text-[#F5F3EF] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#B8A27C]">
                  <Check size={14} />
                  <span>Email client link prepared</span>
                </div>
                <p className="text-[#A3A3A3]">
                  If your system email client did not automatically launch, you can open directly in web Gmail:
                </p>
                <div className="pt-1 flex flex-wrap gap-2">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B8A27C] text-[#101010] font-semibold text-xs hover:bg-[#C8B695] transition-colors"
                  >
                    <span>Open in Web Gmail</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    onClick={() => setSubmittedData(null)}
                    className="px-3 py-1.5 rounded-lg border border-[#333333] text-[#A3A3A3] hover:text-[#F5F3EF] text-xs transition-colors"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono uppercase text-[#A3A3A3] mb-2">
                    Your Name <span className="text-[#B8A27C]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Maya Sharma"
                    className={`w-full rounded-xl border bg-[#1A1A1A] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#555555] transition-all focus:outline-none focus:ring-1 focus:ring-[#B8A27C] ${
                      errors.name ? 'border-red-500/70' : 'border-[#2A2A2A] focus:border-[#B8A27C]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400 font-mono">
                      <AlertCircle size={11} /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono uppercase text-[#A3A3A3] mb-2">
                    Your Email <span className="text-[#B8A27C]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="maya@example.com"
                    className={`w-full rounded-xl border bg-[#1A1A1A] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#555555] transition-all focus:outline-none focus:ring-1 focus:ring-[#B8A27C] ${
                      errors.email ? 'border-red-500/70' : 'border-[#2A2A2A] focus:border-[#B8A27C]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400 font-mono">
                      <AlertCircle size={11} /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs font-mono uppercase text-[#A3A3A3] mb-2">
                  Subject <span className="text-[#B8A27C]">*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Internship opportunity / Project collaboration"
                  className={`w-full rounded-xl border bg-[#1A1A1A] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#555555] transition-all focus:outline-none focus:ring-1 focus:ring-[#B8A27C] ${
                    errors.subject ? 'border-red-500/70' : 'border-[#2A2A2A] focus:border-[#B8A27C]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400 font-mono">
                    <AlertCircle size={11} /> {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-mono uppercase text-[#A3A3A3] mb-2">
                  Message <span className="text-[#B8A27C]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about your project, timeline, or question..."
                  className={`w-full rounded-xl border bg-[#1A1A1A] px-4 py-3 text-sm text-[#F5F3EF] placeholder-[#555555] transition-all focus:outline-none focus:ring-1 focus:ring-[#B8A27C] resize-y ${
                    errors.message ? 'border-red-500/70' : 'border-[#2A2A2A] focus:border-[#B8A27C]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] text-red-400 font-mono">
                    <AlertCircle size={11} /> {errors.message}
                  </p>
                )}
              </div>

              {/* Send Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F3EF] px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#101010] transition-all hover:bg-[#B8A27C] hover:text-[#101010] disabled:opacity-50"
                >
                  <Send size={14} />
                  <span>Send Message Directly</span>
                </button>

                <span className="text-[11px] font-mono text-[#737373]">
                  Direct delivery to tanushnekkanti24@gmail.com
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
