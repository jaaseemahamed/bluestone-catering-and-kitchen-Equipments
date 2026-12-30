import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Factory,
  Compass,
  ShieldCheck,
  Wrench,
  Sliders,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  Cake,
  Candy,
  Hotel,
  Utensils,
  ShoppingCart,
  IceCream2,
  Zap,
  ChefHat,
  Star,
  Calendar,
  PhoneCall,
} from 'lucide-react';
import Hero from '../components/Hero';
import GalleryGrid from '../components/GalleryGrid';
import ContactSection from '../components/ContactSection';
import SocialConnectSection from '../components/SocialConnectSection';
import { CATEGORIES } from '../data/products';
import { VERIFIED_CLIENTS, VERIFIED_REVIEWS, COMPANY_INFO } from '../data/contact';

export default function Home() {
  const industries = [
    {
      title: 'Bakeries & Cafes',
      icon: Cake,
      desc: 'Deck ovens, spiral & planetary mixers, pastry showcases, and SS 304 prep tables.',
    },
    {
      title: 'Sweet & Mithai Shops',
      icon: Candy,
      desc: 'Illuminated mithai display counters, hot chips bays, and bulk milk boiling kettles.',
    },
    {
      title: 'Hotels & Resorts',
      icon: Hotel,
      desc: 'Commercial hot-line cooking ranges, reach-in cold cabinets, and banquet service counters.',
    },
    {
      title: 'Restaurants & Dining',
      icon: Utensils,
      desc: 'Multi-burner gas ranges, Chinese wok stations, tandoors, and undercounter chillers.',
    },
    {
      title: 'Supermarkets & Retail',
      icon: ShoppingCart,
      desc: 'Modular retail shelving racks, fish & meat cold displays, and POS checkout desks.',
    },
    {
      title: 'Ice Cream Parlours',
      icon: IceCream2,
      desc: 'Square glass and bend-glass scooping ice-cream display cabinets with GN pans.',
    },
    {
      title: 'Fast Food & QSRs',
      icon: Zap,
      desc: 'Chaat counters, Bain Marie hot food servers, salad stations, and juice bars.',
    },
    {
      title: 'Cloud Kitchens',
      icon: ChefHat,
      desc: 'Space-optimized cooking lines, multi-bowl pot wash sink units, and storage racks.',
    },
  ];

  const marqueeLabels = [
    'Display Cabinets',
    'Reach-in Refrigerators',
    'Refrigerated Undercounters',
    'Bakery Equipments',
    'Cash & Delivery Counters',
    'SS 304 Kitchen Equipments',
    'Ice Cream Displays',
    'Super Market Racks',
  ];

  return (
    <div>
      {/* 1. Automatic Hero Image Slider */}
      <Hero />

      {/* 2. Equipment Category Ticker Strip */}
      <div className="bg-bs-navy py-3 overflow-hidden border-y border-white/10">
        <div className="animate-bs-marquee flex items-center gap-8">
          {[...marqueeLabels, ...marqueeLabels].map((label, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-white/90 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-bs-cyan shrink-0" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. About Bluestone Summary */}
      <section className="py-16 sm:py-20 bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Collage + 15+ Years Badge */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-bs-border shadow-xl bg-bs-greyLight">
                <img
                  src="https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/About-us-New.jpg"
                  alt="Bluestone Catering and Bakery Equipments Manufacturing Facility"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>

              <div className="hidden sm:block absolute -bottom-6 -right-4 w-56 rounded-xl overflow-hidden border-4 border-white shadow-2xl">
                <img
                  src="https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Flora-ins.jpg"
                  alt="Installed Bakery Display Counter by Bluestone"
                  className="w-full h-36 object-cover"
                />
              </div>

              <div className="absolute top-4 left-4 bg-bs-navy text-white px-4 py-2.5 rounded-lg shadow-lg border border-bs-cyan/40 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-bs-cyan shrink-0" />
                <div className="leading-tight">
                  <div className="text-sm font-extrabold">15+ Years Experience</div>
                  <div className="text-[10px] text-slate-300 uppercase tracking-wider">
                    ISO 9001:2015 Certified
                  </div>
                </div>
              </div>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bs-cyanLight text-bs-navy text-xs font-bold uppercase tracking-wider mb-3">
                <span>About Bluestone</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight mb-4 leading-tight">
                {COMPANY_INFO.name}
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-bs-textSecondary leading-relaxed">
                <p>
                  Founded in <strong>2009 by {COMPANY_INFO.founder}</strong>, {COMPANY_INFO.name} ({COMPANY_INFO.shortName}) is an established commercial kitchen and bakery equipment manufacturer and authorised machinery dealer headquartered in <strong>Chennai</strong> with a regional branch in <strong>Madurai</strong>.
                </p>
                <p>
                  We fabricate heavy-duty <strong>AISI SS 304 commercial kitchens, refrigerated display counters, reach-in chillers, and undercounter worktops</strong> in-house, while supplying reliable <strong>deck ovens, spiral mixers, planetary mixers, bread slicers, and dough sheeters</strong> through authorised dealership partnerships.
                </p>
                <p>
                  Every project is backed by our engineering team — from layout consultation and custom fabrication to on-site installation, commissioning, and lifetime maintenance support.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7 pt-6 border-t border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-bs-cyanLight text-bs-blue shrink-0">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-bs-navy">In-House SS 304 Fabrication</h3>
                    <p className="text-xs text-bs-textSecondary mt-0.5">
                      Custom kitchen lines, counters, sinks &amp; refrigeration units built to size.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-bs-cyanLight text-bs-blue shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-bs-navy">Authorised Bakery Dealership</h3>
                    <p className="text-xs text-bs-textSecondary mt-0.5">
                      Commercial deck ovens, mixers, sheeters &amp; slicers with service backing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-bs-navy hover:bg-bs-blue text-white font-bold text-sm px-6 py-3 rounded transition-colors"
                >
                  <span>Read Full Company Profile</span>
                  <ArrowRight className="w-4 h-4 text-bs-cyan" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Equipment Categories (Links cleanly to dedicated Category Pages) */}
      <section className="py-16 sm:py-20 bg-bs-greyLight border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1.5">
                Our Core Categories
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
                Trusted Catering &amp; Bakery Equipment
              </h2>
              <p className="text-sm text-bs-textSecondary mt-1.5 max-w-2xl">
                Select any equipment category below or use the Products menu to browse specific models, images, and technical details.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-bs-blue hover:text-bs-cyan transition-colors shrink-0"
            >
              <span>Browse Complete Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group bg-white rounded-xl border-2 border-bs-cyan/70 hover:border-bs-cyan p-5 shadow-bs-card hover:shadow-bs-hover transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                        cat.isDealership
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-bs-cyanLight text-bs-navy border border-bs-cyan/30'
                      }`}
                    >
                      {cat.badgeText}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-bs-cyan group-hover:translate-x-1 transition-all" />
                  </div>

                  <div className="h-44 flex items-center justify-center bg-white rounded-lg overflow-hidden mb-4">
                    <img
                      src={cat.cardImage}
                      alt={cat.name}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="text-lg font-extrabold text-bs-navy group-hover:text-bs-cyan transition-colors mb-1.5">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-bs-textSecondary leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-bs-blue group-hover:text-bs-cyan">
                  <span>View {cat.subProducts.length} Product Lines</span>
                  <span>View More &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-2">
              Why Choose Us
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
              We Support Trust &amp; Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-bs-greyLight border border-bs-border hover:border-bs-cyan transition-colors">
              <div className="w-11 h-11 rounded-lg bg-white text-bs-blue flex items-center justify-center shadow-xs mb-4">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-bs-navy mb-2">Custom-Built Solutions</h3>
              <p className="text-xs text-bs-textSecondary leading-relaxed">
                Tailored kitchen dimensions, counter profiles, and layout configurations to match your operational workflow.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-bs-greyLight border border-bs-border hover:border-bs-cyan transition-colors">
              <div className="w-11 h-11 rounded-lg bg-white text-bs-blue flex items-center justify-center shadow-xs mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-bs-navy mb-2">Quality &amp; Durability</h3>
              <p className="text-xs text-bs-textSecondary leading-relaxed">
                Food-grade AISI 304 stainless steel fabrication built under ISO 9001:2015 quality controls.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-bs-greyLight border border-bs-border hover:border-bs-cyan transition-colors">
              <div className="w-11 h-11 rounded-lg bg-white text-bs-blue flex items-center justify-center shadow-xs mb-4">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-bs-navy mb-2">Authorised Dealership</h3>
              <p className="text-xs text-bs-textSecondary leading-relaxed">
                Verified supply of commercial baking deck ovens, spiral &amp; planetary mixers, bread slicers, and dough sheeters.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-bs-greyLight border border-bs-border hover:border-bs-cyan transition-colors">
              <div className="w-11 h-11 rounded-lg bg-white text-bs-blue flex items-center justify-center shadow-xs mb-4">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-bs-navy mb-2">Installation &amp; Maintenance</h3>
              <p className="text-xs text-bs-textSecondary leading-relaxed">
                On-site commissioning, operator guidance, spares support, and preventive AMC servicing from Chennai &amp; Madurai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Industries We Serve */}
      <section className="py-16 sm:py-20 bg-bs-greyLight border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1.5">
              Hospitality &amp; Foodservice
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-sm text-bs-textSecondary mt-1.5">
              Supporting independent retail outlets as well as multi-branch commercial brands across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.title}
                  className="bg-white p-5 rounded-xl border border-bs-border shadow-bs-card hover:shadow-bs-hover transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-bs-cyanLight text-bs-blue flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-bs-navy mb-1">{ind.title}</h3>
                  <p className="text-xs text-bs-textSecondary leading-relaxed">{ind.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Our Clients */}
      <section className="py-16 sm:py-20 bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1.5">
                Our Clients
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
                Trusted by Leading Bakeries &amp; Sweet Brands
              </h2>
              <p className="text-sm text-bs-textSecondary mt-1.5">
                Verified client partnerships built on consistent equipment performance and responsive after-sales care.
              </p>
            </div>
            <Link
              to="/about"
              className="text-sm font-bold text-bs-blue hover:text-bs-cyan inline-flex items-center gap-1.5 shrink-0"
            >
              <span>View Client Credentials</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="bg-bs-greyLight rounded-xl border border-bs-border p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-bs-blue mb-1">
                    {client.segment}
                  </div>
                  <h3 className="text-base font-extrabold text-bs-navy mb-1">{client.name}</h3>
                  <div className="text-xs text-slate-500 mb-3">{client.location}</div>

                  <div className="bg-white p-3 rounded-lg border border-bs-border text-xs mb-3">
                    <span className="font-bold text-bs-navy block mb-0.5">Supplied Scope:</span>
                    <span className="text-bs-textSecondary">{client.equipmentSupplied}</span>
                  </div>

                  <p className="text-xs text-bs-textSecondary leading-relaxed">{client.scope}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-bs-border flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Client Relationship</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Verified Google Reviews & After-Sales Service Highlight */}
      <section className="py-16 sm:py-20 bg-bs-navy text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-2">
                Installation &amp; Maintenance Support
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
                Complete After-Sales Servicing &amp; Customer Feedback
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                From initial layout planning and kitchen installation to preventive Annual Maintenance Contracts (AMC), genuine spare parts, and breakdown repairs, our technicians in Chennai and Madurai keep your kitchen operating smoothly.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-7">
                <div className="flex items-center gap-2.5 text-sm">
                  <Wrench className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>Preventive Maintenance (AMC)</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>On-Site Installation &amp; Commissioning</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <Calendar className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>Responsive Breakdown Assistance</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <ShieldCheck className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>All-Brand Commercial Equipment Care</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 bg-bs-cyan hover:bg-bs-cyanHover text-bs-navy font-bold text-sm px-6 py-3 rounded transition-colors"
                >
                  <span>Book Service or Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`tel:${COMPANY_INFO.phones.primaryRaw}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-bs-cyan transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-bs-cyan" />
                  <span>Helpline: {COMPANY_INFO.phones.primary}</span>
                </a>
              </div>
            </div>

            {/* Verified Google Reviews */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan">
                Verified Google Reviews
              </div>
              {VERIFIED_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white">{rev.author}</span>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">"{rev.text}"</p>
                  <div className="text-[10px] text-slate-400 mt-1.5">Posted on {rev.source}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Project & Manufacturing Gallery Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1.5">
                Gallery Showcase
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight">
                Manufacturing, Displays &amp; Client Installations
              </h2>
              <p className="text-sm text-bs-textSecondary mt-1.5">
                Real workshop fabrication, display setups, and completed commercial installations.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-bs-blue hover:text-bs-cyan shrink-0"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <GalleryGrid limit={4} showFilters={false} />
        </div>
      </section>

      {/* 10. Contact & Social Connect */}
      <ContactSection />
      <SocialConnectSection />
    </div>
  );
}
