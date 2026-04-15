import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-navy-deep text-primary-foreground/75 pt-16 pb-8 px-4 md:px-8">
    <div className="container-narrow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {/* Column 1: Brand */}
        <div>
          <img src={logo} alt="Little Sunshine Daycare Center" className="logo-clean w-32 mb-5" />
          <p className="text-sm leading-relaxed text-primary-foreground/65 mb-6">
            Little Sunshine Daycare Center provides early education childcare through a bilingual program in English and Spanish.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a
              href="#"
              aria-label="Google"
              className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            </a>
            <a
              href="#"
              aria-label="Yelp"
              className="w-10 h-10 border border-primary-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-foreground transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.16 12.594l-4.995 1.433c-.96.276-1.74-.8-1.176-1.63l2.905-4.308a1.072 1.072 0 011.596-.206 7.696 7.696 0 012.103 3.2c.244.754-.433 1.51-1.433 1.51zM13.25 14.55l4.212 2.89c.814.558.378 1.878-.66 2.005a7.696 7.696 0 01-3.834-.742c-.706-.357-.68-1.316-.08-1.854l3.033-2.656c-.89.357-2.67.357-2.67.357z"/><path d="M11.22 13.168l-3.453 3.612c-.664.694-1.85.144-1.794-.834a7.696 7.696 0 01.924-3.744c.389-.684 1.344-.67 1.872-.052l2.45 2.95v-1.932z"/><path d="M10.8 10.83V5.282c0-1.137 1.474-1.534 2.015-.546a7.696 7.696 0 011.043 3.74c.037.796-.87 1.302-1.582.882L10.8 8.26v2.57z"/><path d="M9.382 12.2L4.92 10.366c-.86-.354-.676-1.69.28-2.023A7.696 7.696 0 019.083 8c.786.137 1.1 1.04.557 1.687L7.87 12.04l1.511.16z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-heading text-sm uppercase tracking-[0.15em] text-primary-foreground font-bold mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              { label: "Home", href: "#home" },
              { label: "About Us", href: "#solution" },
              { label: "Programs", href: "#services" },
              { label: "Our Facilities", href: "#testimonials" },
              { label: "About", href: "#faq" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm hover:text-primary-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h4 className="font-heading text-sm uppercase tracking-[0.15em] text-primary-foreground font-bold mb-5">
            Contact Us
          </h4>
          <ul className="space-y-4">
            <li>
              <a href="tel:+19782582675" className="flex items-start gap-3 group">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground/80 group-hover:text-primary-foreground transition-colors">(978) 258-2675</p>
                  <p className="text-xs text-primary-foreground/40">(978) 885-1134</p>
                </div>
              </a>
            </li>
            <li>
              <a href="mailto:info@littlesunshinedaycare.us" className="flex items-start gap-3 group">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-gold" />
                <div>
                  <p className="text-sm font-semibold text-primary-foreground/80 group-hover:text-primary-foreground transition-colors">info@littlesunshinedaycare.us</p>
                  <p className="text-xs text-primary-foreground/40">Email us anytime</p>
                </div>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-gold" />
                <div>
                  <p className="text-sm text-primary-foreground/80">Lawrence, MA</p>
                  <p className="text-xs text-primary-foreground/40">Serving Lawrence and surrounding communities</p>
                </div>
              </div>
            </li>
          </ul>
          <div className="mt-6">
            <p className="font-heading text-xs uppercase tracking-wider text-gold font-bold">Early Education Childcare</p>
            <p className="text-xs text-primary-foreground/40 mt-1">Bilingual program in English and Spanish</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-primary-foreground/40 text-center sm:text-left">
          © 2024 Little Sunshine Daycare Center. All Rights Reserved.
        </p>
        <p className="text-xs text-primary-foreground/30">
          info@littlesunshinedaycare.us
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
