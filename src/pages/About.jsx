import React from 'react';
import { Link } from 'react-router-dom';
import {
  Eye,
  Rocket,
  BarChart3,
  CheckCircle2,
  Factory,
  Award,
  Wrench,
  Headphones,
  ArrowRight,
  Compass,
} from 'lucide-react';
import SocialConnectSection from '../components/SocialConnectSection';
import { COMPANY_INFO, VERIFIED_CLIENTS } from '../data/contact';

export default function About() {
  return (
    <div>
      {/* Page Banner */}
      <section
        className="relative h-56 sm:h-72 bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://www.bluestonecateringequipments.com/wp-content/uploads/2026/01/Bluestone-Counter-Display-4.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-bs-navy/75" />
        <div className="relative z-10 text-center px-4">
          <div className="text-xs font-bold uppercase tracking-widest text-bs-cyan mb-2">
            Company Profile
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            About Us
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-xl mx-auto">
            {COMPANY_INFO.name} — ISO 9001:2015 Certified Since 2009
          </p>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-16 bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-bs-cyan text-white flex items-center justify-center mb-5 shadow-md">
                <Eye className="w-9 h-9" />
              </div>
              <h2 className="text-xl font-bold text-bs-navy mb-2.5">Our Vision</h2>
              <p className="text-sm text-bs-textSecondary leading-relaxed max-w-sm">
                To be a trusted leader in innovative and sustainable commercial kitchen solutions, empowering the hospitality industry to achieve excellence through design, efficiency, and reliability.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-bs-cyan text-white flex items-center justify-center mb-5 shadow-md">
                <Rocket className="w-9 h-9" />
              </div>
              <h2 className="text-xl font-bold text-bs-navy mb-2.5">Our Mission</h2>
              <p className="text-sm text-bs-textSecondary leading-relaxed max-w-sm">
                To deliver high-quality, customized catering and bakery equipment that combines functionality with elegance, ensuring customer satisfaction through innovation, integrity, and dependable service.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-bs-cyan text-white flex items-center justify-center mb-5 shadow-md">
                <BarChart3 className="w-9 h-9" />
              </div>
              <h2 className="text-xl font-bold text-bs-navy mb-2.5">Our Values</h2>
              <p className="text-sm text-bs-textSecondary leading-relaxed max-w-sm">
                We are guided by a commitment to quality, innovation, and sustainability. Integrity, teamwork, and customer focus drive us to continuously improve and build lasting partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Company Profile */}
      <section className="py-16 sm:py-20 bg-bs-greyLight border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image Collage with 15+ Years Badge */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 rounded-xl overflow-hidden shadow-lg border border-bs-border bg-white">
                  <img
                    src="https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/About.jpg"
                    alt="Bluestone Chennai Manufacturing Workshop"
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-md border border-bs-border bg-white">
                  <img
                    src="https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/About2.jpg"
                    alt="Equipment Frame Assembly at Bluestone"
                    className="w-full h-44 object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-md border border-bs-border bg-white">
                  <img
                    src="https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-7.jpeg"
                    alt="Stainless Steel Kitchen Fabrication"
                    className="w-full h-44 object-cover"
                  />
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-bs-navy text-white flex flex-col items-center justify-center text-center border-4 border-dashed border-white shadow-2xl">
                <span className="text-3xl sm:text-4xl font-extrabold">15+</span>
                <span className="text-xs font-bold uppercase tracking-wider mt-0.5">
                  Years Of
                </span>
                <span className="text-xs font-bold uppercase tracking-wider">
                  Experience
                </span>
              </div>
            </div>

            {/* Company Narrative */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-bs-border text-xs font-bold text-bs-blue uppercase tracking-wider mb-3">
                <Award className="w-3.5 h-3.5 text-bs-cyan" />
                <span>Est. 2009 &bull; ISO 9001:2015</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy tracking-tight mb-5">
                {COMPANY_INFO.name}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-bs-textSecondary leading-relaxed">
                <p>
                  Founded in <strong>2009 by {COMPANY_INFO.founder}</strong>, {COMPANY_INFO.name} ({COMPANY_INFO.shortName}) has grown into a trusted partner for commercial kitchens, bakeries, sweet shops, restaurants, and hospitality businesses across South India.
                </p>
                <p>
                  We believe a well-designed kitchen is the heart of every successful food business. Every product manufactured in our Korattur, Chennai facility adheres to <strong>ISO 9001:2015</strong> quality procedures and utilizes food-grade <strong>AISI 304 stainless steel</strong> for hygiene and durability.
                </p>
                <p>
                  Alongside in-house fabrication, we operate as an <strong>authorised dealer</strong> for heavy commercial bakery machinery — supplying electric &amp; gas baking deck ovens, spiral mixers, planetary mixers, bread slicers, and dough sheeters backed by full installation and servicing.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-bs-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-bs-navy">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>Chennai Manufacturing Headquarters</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>Madurai Regional Branch Office</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>SS 304 Custom Fabrication</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-bs-cyan shrink-0" />
                  <span>Authorised Bakery Equipment Dealership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Breakdown: Manufacturing, Dealership, Support, Installation */}
      <section className="py-16 bg-white border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-2">
              End-to-End Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy">
              How We Support Your Commercial Kitchen Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-bs-border bg-bs-greyLight">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-bs-navy text-bs-cyan flex items-center justify-center">
                  <Factory className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-bs-navy">Manufacturing Capabilities</h3>
              </div>
              <p className="text-xs sm:text-sm text-bs-textSecondary leading-relaxed">
                Our Chennai workshop manufactures AISI SS 304 commercial gas burner ranges, dosa &amp; idly stations, prep worktables, pot wash sinks, storage racks, bakery/sweet display counters, reach-in chillers, refrigerated undercounters, and cash &amp; delivery desks in standard and custom dimensions.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-bs-border bg-bs-greyLight">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-bs-navy text-bs-cyan flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-bs-navy">Authorised Product Dealership</h3>
              </div>
              <p className="text-xs sm:text-sm text-bs-textSecondary leading-relaxed">
                For specialized baking production machinery, we supply gas &amp; electric baking deck ovens, spiral dough mixers, planetary mixers, bread slicers, and floor/tabletop dough sheeters through authorised dealership channels — transparently sourced and supported.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-bs-border bg-bs-greyLight">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-bs-navy text-bs-cyan flex items-center justify-center">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-bs-navy">Installation &amp; Maintenance Services</h3>
              </div>
              <p className="text-xs sm:text-sm text-bs-textSecondary leading-relaxed">
                We manage on-site delivery, positioning, commissioning, temperature calibration, and preventive Annual Maintenance Contracts (AMC) for both Bluestone equipment and third-party kitchen machinery.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-bs-border bg-bs-greyLight">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-bs-navy text-bs-cyan flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-bs-navy">Customer Consultation &amp; Support</h3>
              </div>
              <p className="text-xs sm:text-sm text-bs-textSecondary leading-relaxed">
                From new bakery entrepreneurs to established hospitality groups, our Chennai and Madurai sales and service teams assist with workflow consultation, technical selection, and prompt post-sale response.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-16 bg-bs-greyLight border-b border-bs-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-bs-cyan mb-1.5">
              Our Clients
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-bs-navy">
              Trusted Client Relationships
            </h2>
            <p className="text-sm text-bs-textSecondary mt-1.5">
              Proud equipment supplier to established bakeries, patisseries, and sweet brands.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VERIFIED_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="bg-white rounded-xl border border-bs-border p-5 shadow-bs-card"
              >
                <div className="text-[11px] font-bold uppercase text-bs-blue mb-1">
                  {client.segment}
                </div>
                <h3 className="text-base font-bold text-bs-navy">{client.name}</h3>
                <div className="text-xs text-slate-500 mb-3">{client.location}</div>
                <p className="text-xs text-bs-textSecondary leading-relaxed">
                  <strong>Equipment:</strong> {client.equipmentSupplied}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-bs-cyan hover:bg-bs-cyanHover text-bs-navy font-bold text-sm px-6 py-3 rounded transition-colors"
            >
              <span>Discuss Your Project With Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <SocialConnectSection />
    </div>
  );
}
