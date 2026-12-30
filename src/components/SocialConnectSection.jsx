import React from 'react';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/contact';
import phoneIcon from '../assets/phone-out-svgrepo-com.svg';
import facebookIcon from '../assets/facebook-svgrepo-com.svg';
import whatsappIcon from '../assets/whatsapp-svgrepo-com.svg';
import instagramIcon from '../assets/instagram-1-svgrepo-com.svg';

export default function SocialConnectSection() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp.raw}?text=${encodeURIComponent(
    COMPANY_INFO.whatsapp.defaultMessage
  )}`;

  const links = [
    {
      id: 'phone',
      name: 'Call Bluestone',
      href: `tel:${COMPANY_INFO.phones.primaryRaw}`,
      badgeBg: 'bg-white',
      icon: phoneIcon,
      ariaLabel: `Call Bluestone at ${COMPANY_INFO.phones.primary}`,
      external: false,
    },
    {
      id: 'facebook',
      name: 'Facebook',
      href: COMPANY_INFO.social.facebook,
      badgeBg: 'bg-white',
      icon: facebookIcon,
      ariaLabel: 'Visit Bluestone on Facebook',
      external: true,
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      href: whatsappUrl,
      badgeBg: 'bg-[#25D366]',
      icon: whatsappIcon,
      ariaLabel: 'Chat with Bluestone on WhatsApp',
      external: true,
    },
    {
      id: 'instagram',
      name: 'Instagram',
      href: COMPANY_INFO.social.instagram,
      badgeBg: 'bg-white',
      icon: instagramIcon,
      ariaLabel: 'Visit Bluestone on Instagram',
      external: true,
    },
    {
      id: 'google',
      name: 'Google Business Profile',
      href: COMPANY_INFO.social.googleBusiness,
      badgeBg: 'bg-[#4285F4]',
      icon: <MapPin className="w-5 h-5 text-white" aria-hidden="true" />,
      ariaLabel: 'View Bluestone on Google Business Profile',
      external: true,
    },
  ].filter((link) => Boolean(link.href));

  return (
    <section className="bg-bs-navy text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-5">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase">
            CONNECT WITH BLUESTONE
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5">
            Stay connected with us for product updates, business enquiries and the latest information.
          </p>
        </div>

        <div
          className="flex justify-center items-center gap-3 mb-7"
          role="group"
          aria-label="Verified social and contact links"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              aria-label={link.ariaLabel}
              title={link.name}
              className={`w-12 h-12 rounded-xl ${link.badgeBg} flex items-center justify-center shrink-0 shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bs-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bs-navy`}
            >
              {typeof link.icon === 'string' ? (
                <img
                  src={link.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-8 h-8 object-contain"
                />
              ) : (
                React.cloneElement(link.icon, {
                  className: 'w-6 h-6 text-white',
                  'aria-hidden': true,
                })
              )}
            </a>
          ))}
        </div>

        <div className="h-[2px] w-full bg-bs-cyan/80 rounded-full" />
      </div>
    </section>
  );
}
