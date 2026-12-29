import {useState, type FormEvent} from 'react';
import {ArrowRight, Check, Copy, ExternalLink, Mail, MapPin, Phone, User} from 'lucide-react';
import {BUSINESS_INFO, PRICING_PACKAGES, SERVICES} from '../data/portfolioData';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  openExternalLink,
} from '../utils/whatsapp';
import {InstagramIcon, WhatsAppIcon} from './Icons';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  phone: '',
  service: SERVICES[0].title,
  details: '',
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedDraft, setPreparedDraft] = useState<{url: string; message: string} | null>(null);
  const [copied, setCopied] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Anand, I visited Developer Anand and want to discuss a website project.',
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');
    setCopied(false);

    if (!form.fullName.trim() || !form.phone.trim() || !form.details.trim()) {
      setErrorMsg('Please enter your full name, phone number, and project details.');
      return;
    }

    const message = buildContactWhatsAppMessage({
      fullName: form.fullName.trim(),
      email: form.email.trim() || 'Not provided',
      phone: form.phone.trim(),
      service: form.service,
      details: form.details.trim(),
    });
    const url = buildWhatsAppUrl(message);

    setPreparedDraft({url, message});
    openExternalLink(url);
  };

  const handleCopy = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#070A12] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Business Info */}
          <div className="lg:col-span-5 space-y-8 reveal-item">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-white text-balance">
                Let&apos;s Build Your Digital Presence Together.
              </h2>
              <p className="mt-4 text-base text-[#A7AAB4] leading-relaxed">
                Have a business or website project in mind? Let&apos;s discuss your requirements and
                create something amazing.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="py-4 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25">
                  <User className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A7AAB4]">Developer &amp; Business</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                    {BUSINESS_INFO.ownerName} · {BUSINESS_INFO.brandTitle}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A7AAB4]">Location</p>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">
                    {BUSINESS_INFO.locationShort}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A7AAB4]">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${BUSINESS_INFO.whatsappDigits}`}
                    className="mt-0.5 inline-block text-sm sm:text-base font-semibold text-white hover:text-[#338BFF] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A7AAB4]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent('Website Project Inquiry - Developer Anand')}`}
                      className="mt-0.5 inline-block text-sm sm:text-base font-semibold text-white hover:text-[#338BFF] transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>
                <a
                  href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent('Website Project Inquiry - Developer Anand')}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#1769FF]/50 bg-[#1769FF]/12 hover:bg-[#1769FF] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>

              <div className="py-4 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25">
                  <InstagramIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A7AAB4]">Instagram</p>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-white hover:text-[#338BFF] transition-colors"
                  >
                    <span>{BUSINESS_INFO.instagramHandle}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#338BFF]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 btn-electric-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me on WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent('Website Project Inquiry - Developer Anand')}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#101522] hover:border-[#338BFF]/60 hover:bg-[#141C2E] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <Mail className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>Email Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form -> Prepares & Opens WhatsApp */}
          <div className="lg:col-span-7 reveal-item">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0B0F1A] p-6 sm:p-8 lg:p-9">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Start Your Project
              </h3>
              <p className="mt-1.5 text-sm text-[#A7AAB4]">
                Fill in your details below to prepare your inquiry message and continue directly on
                WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-medium text-[#D6DAE4] mb-2"
                    >
                      Full Name <span className="text-[#338BFF]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((prev) => ({...prev, fullName: e.target.value}))}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/12 bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#6A7080] transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#D6DAE4] mb-2"
                    >
                      Phone Number <span className="text-[#338BFF]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({...prev, phone: e.target.value}))}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-white/12 bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#6A7080] transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/30 tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D6DAE4] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({...prev, email: e.target.value}))}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/12 bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#6A7080] transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#D6DAE4] mb-2"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm((prev) => ({...prev, service: e.target.value}))}
                      className="w-full rounded-xl border border-white/12 bg-[#050609] px-4 py-3 text-sm text-white transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/30"
                    >
                      <optgroup label="Website Services">
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Pricing Packages">
                        {PRICING_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={`${pkg.name} Package (${pkg.price})`}>
                            {pkg.name} Package — {pkg.price}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-medium text-[#D6DAE4] mb-2"
                  >
                    Project Details <span className="text-[#338BFF]">*</span>
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    required
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm((prev) => ({...prev, details: e.target.value}))}
                    placeholder="Tell me about your business, number of pages needed, and preferred timeline..."
                    className="w-full rounded-xl border border-white/12 bg-[#050609] px-4 py-3 text-sm text-white placeholder-[#6A7080] transition-colors focus:border-[#1769FF] focus:outline-none focus:ring-2 focus:ring-[#1769FF]/30 resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm text-amber-300 font-medium">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-150 btn-electric-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message via WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              {/* Honest WhatsApp handoff panel after submission */}
              {preparedDraft && (
                <div className="mt-6 rounded-xl border border-[#1769FF]/45 bg-[#101A33]/75 p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        WhatsApp message ready to send
                      </p>
                      <p className="text-xs text-[#A7AAB4] mt-0.5">
                        If WhatsApp did not open automatically in a new tab, use the button below to
                        send your prepared message directly to {BUSINESS_INFO.phoneDisplay}.
                      </p>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-lg bg-[#050609]/80 border border-white/[0.08] p-3.5 text-xs text-[#D6DAE4] font-sans leading-relaxed">
                    {preparedDraft.message}
                  </pre>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedDraft.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1769FF] hover:bg-[#338BFF] px-4 py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <span>Open WhatsApp Chat</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(`Website Inquiry - ${form.service}`)}&body=${encodeURIComponent(preparedDraft.message)}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#1769FF]/50 bg-[#0B1221] hover:bg-[#1769FF] px-4 py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#050609] hover:border-white/30 px-4 py-2 text-xs font-medium text-white transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#338BFF]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
