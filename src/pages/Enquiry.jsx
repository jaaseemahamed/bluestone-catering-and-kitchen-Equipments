import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Send, CheckCircle, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/contact';
import { CATEGORIES } from '../data/products';
import SocialConnectSection from '../components/SocialConnectSection';

export default function Enquiry() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';

  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    email: '',
    city: '',
    categoryInterest: '',
    message: initialProduct
      ? `Interested in receiving quotation & specifications for: ${initialProduct}`
      : '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialProduct) {
      setForm((prev) => ({
        ...prev,
        message: `Interested in receiving quotation & specifications for: ${initialProduct}`,
      }));
    }
  }, [initialProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const whatsappText = `Hello ${COMPANY_INFO.name},\n\nFormal Equipment Enquiry:\nName: ${form.name}\nBusiness: ${form.business}\nPhone: ${form.phone}\nEmail: ${form.email || 'N/A'}\nCity: ${form.city}\nCategory: ${form.categoryInterest || 'General Equipment'}\n\nRequirements:\n${form.message}`;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    whatsappText
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Banner */}
      <section className="bg-bs-navy text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-3">
            <Link to="/" className="hover:text-bs-cyan transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Enquire Now</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            Request Equipment Quotation (RFQ)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Share your commercial kitchen, display counter, or bakery machinery requirement. Our Chennai and Madurai teams respond promptly with custom sizing options and pricing.
          </p>
        </div>
      </section>

      <section className="py-12 bg-bs-greyLight min-h-[65vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="max-w-lg mx-auto bg-white rounded-xl border border-bs-border shadow-bs-card p-8 text-center">
              <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-extrabold text-bs-navy mb-2">Enquiry Prepared</h2>
              <p className="text-sm text-bs-textSecondary mb-6 leading-relaxed">
                Your enquiry message has been opened in WhatsApp for direct submission to our sales team. You may also call {COMPANY_INFO.phones.primary} for urgent requests.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/products"
                  className="flex-1 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm py-2.5 px-4 rounded-lg transition-colors"
                >
                  Browse Catalogue
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="flex-1 border border-bs-border hover:border-bs-cyan text-bs-navy font-bold text-sm py-2.5 px-4 rounded-lg transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form */}
              <div className="lg:col-span-8 bg-white rounded-xl border border-bs-border shadow-bs-card p-6 sm:p-8">
                <h2 className="text-xl font-extrabold text-bs-navy mb-6">
                  Project &amp; Equipment Requirement Form
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-bold text-bs-navy mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-business" className="block text-xs font-bold text-bs-navy mb-1.5">
                        Business / Outlet Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-business"
                        name="business"
                        type="text"
                        required
                        value={form.business}
                        onChange={handleChange}
                        placeholder="Bakery, sweet shop, restaurant, hotel..."
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-bold text-bs-navy mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-bold text-bs-navy mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="rfq-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rfq-city" className="block text-xs font-bold text-bs-navy mb-1.5">
                        City / Delivery Location <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="rfq-city"
                        name="city"
                        type="text"
                        required
                        value={form.city}
                        onChange={handleChange}
                        placeholder="e.g., Chennai, Madurai, Coimbatore..."
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-cat" className="block text-xs font-bold text-bs-navy mb-1.5">
                        Equipment Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="rfq-cat"
                        name="categoryInterest"
                        required
                        value={form.categoryInterest}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg bg-white text-bs-navy focus:outline-none focus:ring-2 focus:ring-bs-cyan"
                      >
                        <option value="">Select equipment category...</option>
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name} {c.isDealership ? '(Authorised Dealership)' : '(In-House SS 304)'}
                          </option>
                        ))}
                        <option value="Full Commercial Kitchen / Bakery Turnkey">
                          Full Commercial Kitchen / Bakery Setup
                        </option>
                        <option value="Installation & AMC Servicing">
                          Installation / Maintenance / AMC Service
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-msg" className="block text-xs font-bold text-bs-navy mb-1.5">
                      Specifications, Dimensions &amp; Quantity
                    </label>
                    <textarea
                      id="rfq-msg"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describe sizes, tray capacities, voltage requirements, or custom fabrication notes..."
                      className="w-full px-3.5 py-2.5 text-sm border border-bs-border rounded-lg focus:outline-none focus:ring-2 focus:ring-bs-cyan resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm py-3.5 px-6 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Enquiry via WhatsApp</span>
                  </button>
                </form>
              </div>

              {/* Direct Contact Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                <div className="bg-bs-navy text-white rounded-xl p-6">
                  <h3 className="text-base font-bold mb-4">Direct Contact Desk</h3>
                  <div className="space-y-3 text-xs sm:text-sm">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
                        COMPANY_INFO.whatsapp.defaultMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold py-2.5 px-4 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Instant WhatsApp Chat</span>
                    </a>

                    <div className="pt-2 space-y-2.5">
                      <a
                        href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                        className="flex items-center gap-2.5 text-slate-200 hover:text-bs-cyan transition-colors"
                      >
                        <Phone className="w-4 h-4 text-bs-cyan shrink-0" />
                        <span>{COMPANY_INFO.phones.primary}</span>
                      </a>
                      <a
                        href={`tel:${COMPANY_INFO.phones.secondaryRaw}`}
                        className="flex items-center gap-2.5 text-slate-200 hover:text-bs-cyan transition-colors"
                      >
                        <Phone className="w-4 h-4 text-bs-cyan shrink-0" />
                        <span>{COMPANY_INFO.phones.secondary}</span>
                      </a>
                      <a
                        href={`tel:${COMPANY_INFO.phones.maduraiRaw}`}
                        className="flex items-center gap-2.5 text-slate-200 hover:text-bs-cyan transition-colors"
                      >
                        <Phone className="w-4 h-4 text-bs-cyan shrink-0" />
                        <span>Madurai: {COMPANY_INFO.phones.madurai}</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.primary}`}
                        className="flex items-center gap-2.5 text-slate-200 hover:text-bs-cyan transition-colors break-all"
                      >
                        <Mail className="w-4 h-4 text-bs-cyan shrink-0" />
                        <span>{COMPANY_INFO.emails.primary}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-bs-border p-6 space-y-4">
                  <h3 className="text-sm font-bold text-bs-navy">Showroom &amp; Factory Locations</h3>
                  {COMPANY_INFO.branches.map((branch) => (
                    <div key={branch.id} className="text-xs space-y-1 border-t border-slate-100 pt-3 first:border-t-0 first:pt-0">
                      <div className="font-bold text-bs-blue flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-bs-cyan shrink-0" />
                        <span>{branch.name}</span>
                      </div>
                      <p className="text-bs-textSecondary pl-5 leading-relaxed">{branch.address}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
