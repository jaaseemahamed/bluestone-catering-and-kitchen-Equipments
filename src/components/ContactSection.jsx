import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/contact';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    requirement: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Bluestone Catering and Bakery Equipments,\n\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${
      form.email || 'Not provided'
    }\nRequirement:\n${form.requirement}`;
    const url = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section className="py-16 sm:py-20 bg-bs-greyLight border-t border-bs-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-2">
            Get In Touch With Us
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
            Request Equipment Consultation or Quote
          </h2>
          <p className="text-sm text-bs-textSecondary mt-2">
            Reach our Chennai manufacturing headquarters or Madurai branch office for custom sizing, bakery machinery pricing, and AMC servicing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Branches Info */}
          <div className="lg:col-span-6 space-y-6">
            {COMPANY_INFO.branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white rounded-xl border border-bs-border shadow-bs-card p-6"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-bs-cyanLight text-bs-navy mb-1.5">
                      {branch.type}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-bs-navy">
                      {branch.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-bs-textSecondary mt-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-bs-cyan shrink-0 mt-0.5" />
                    <div>
                      <p className="text-bs-textDark font-medium">{branch.address}</p>
                      {branch.landmark && (
                        <p className="text-xs text-slate-500">({branch.landmark})</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-bs-cyan shrink-0 mt-0.5" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {branch.phones.map((phone, idx) => (
                        <a
                          key={phone}
                          href={branch.phoneLinks[idx]}
                          className="font-semibold text-bs-navy hover:text-bs-cyan transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-bs-cyan shrink-0 mt-0.5" />
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-1">
                      <a
                        href={`mailto:${branch.email}`}
                        className="text-bs-blue hover:text-bs-cyan font-medium transition-colors"
                      >
                        {branch.email}
                      </a>
                      {branch.secondaryEmail && (
                        <a
                          href={`mailto:${branch.secondaryEmail}`}
                          className="text-bs-textSecondary hover:text-bs-cyan transition-colors"
                        >
                          {branch.secondaryEmail}
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-bs-cyan shrink-0" />
                    <span>{branch.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-bs-border shadow-bs-card p-6 sm:p-8">
            <h3 className="text-lg font-bold text-bs-navy mb-1">Send a Quick Enquiry</h3>
            <p className="text-xs text-bs-textSecondary mb-6">
              Submit your contact details and equipment requirement to start a direct WhatsApp conversation with our engineering desk.
            </p>

            {submitted && (
              <div className="mb-5 p-3.5 rounded-lg bg-teal-50 border border-teal-200 flex items-center gap-2.5 text-xs text-teal-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>WhatsApp window opened with your message. Our team responds promptly during business hours.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="home-name" className="block text-xs font-semibold text-bs-navy mb-1.5">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="home-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="home-mobile" className="block text-xs font-semibold text-bs-navy mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="home-mobile"
                    name="mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                  />
                </div>
                <div>
                  <label htmlFor="home-email" className="block text-xs font-semibold text-bs-navy mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="home-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="home-req" className="block text-xs font-semibold text-bs-navy mb-1.5">
                  Equipment Requirement / Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="home-req"
                  name="requirement"
                  rows={4}
                  required
                  value={form.requirement}
                  onChange={handleChange}
                  placeholder="e.g., Curved Glass Bakery Display Counter (5 ft), 3-Deck Electric Oven, SS 304 Work Tables..."
                  className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm py-3 px-5 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <a
                  href={`mailto:${COMPANY_INFO.emails.primary}?subject=${encodeURIComponent(
                    'Equipment Enquiry - Bluestone Catering and Bakery Equipments'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 border border-bs-border hover:border-bs-cyan text-bs-navy font-semibold text-sm py-3 px-5 rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4 text-bs-cyan" />
                  <span>Email Us</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-bs-textSecondary">
                <span>Prefer instant chat?</span>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
                    COMPANY_INFO.whatsapp.defaultMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#178a44] font-bold hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.whatsapp.number}</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
