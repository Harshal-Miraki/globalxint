import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import logo from "figma:asset/f3672477e45599ee15c9f0e2f8eac15e5f9c4636.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
           <img src={logo} alt="GlobeXInternational" style={{ width: 90, height: 'auto' }} />
            <p className="text-slate-400 leading-relaxed mb-4">
              Your trusted partner in global shipping and logistics solutions. Delivering excellence, reliability, and safety.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-r hover:from-[#0066b2] hover:to-[#7cb342] rounded-lg flex items-center justify-center transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-r hover:from-[#0066b2] hover:to-[#7cb342] rounded-lg flex items-center justify-center transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-r hover:from-[#0066b2] hover:to-[#7cb342] rounded-lg flex items-center justify-center transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-gradient-to-r hover:from-[#0066b2] hover:to-[#7cb342] rounded-lg flex items-center justify-center transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-slate-400 hover:text-[#7cb342] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-slate-400 hover:text-[#7cb342] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-slate-400 hover:text-[#7cb342] transition-colors"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("why-choose-us")}
                  className="text-slate-400 hover:text-[#7cb342] transition-colors"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-slate-400 hover:text-[#7cb342] transition-colors"
                >
                  Contact / Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400">
              <li>Shipping Agency</li>
              <li>Port Clearance</li>
              <li>Cargo Handling</li>
              <li>Inland Transport</li>
              <li>Warehousing</li>
              <li>International Freight</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-4">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#7cb342] flex-shrink-0 mt-1" />
                <div className="text-slate-400">
                  Shop no 19 Om Rachna behind Kshir Sagar Hotel
                   Sector 17 Vashi Navi Mumbai 400703
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#7cb342] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-slate-400 hover:text-white transition-colors">
                 +91 8291886819
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#7cb342] flex-shrink-0" />
                <a href="mailto:info@logistics.com" className="text-slate-400 hover:text-white transition-colors">
                   www.globexint.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>© {currentYear} GlobeXInternational. All rights reserved. | Global Moves. Local Trust</p>
        </div>
      </div>
    </footer>
  );
}