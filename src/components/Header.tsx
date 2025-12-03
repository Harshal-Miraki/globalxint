import { Phone, Mail, Facebook, Twitter, Linkedin, Instagram, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "figma:asset/f3672477e45599ee15c9f0e2f8eac15e5f9c4636.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-4 md:gap-6">
            <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-green-400 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm">+91 8291886819</span>
            </a>
            <a href="mailto:info@logistics.com" className="flex items-center gap-2 hover:text-green-400 transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm"> www.globexint.in</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-green-400 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-green-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-green-400 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="hover:text-green-400 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
           <img src={logo} alt="GlobeXInternational" style={{ width: 220, height: 'auto' }} />


            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 md:w-20">
              <button
                onClick={() => scrollToSection("hero")}
                className="w-[150px] px-2 py-1 text-slate-700 hover:text-[#0066b2] transition-colors"
              >
                Home
              </button>

              
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors"
              >
                Our Services
              </button>
              <button
                onClick={() => scrollToSection("why-choose-us")}
               className="text-slate-700 hover:text-[#0066b2] transition-colors min-w-[30px]"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-[#0066b2] to-[#7cb342] text-white px-6 py-2 rounded hover:from-[#0052a3] hover:to-[#6a9e36] transition-all"
              >
                Contact / Quote
              </button>

             

            </nav>
            

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-[#0066b2]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200">
            <nav className="flex flex-col p-4 gap-3">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors py-2 text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors py-2 text-left"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors py-2 text-left"
              >
                Our Services
              </button>
              <button
                onClick={() => scrollToSection("why-choose-us")}
                className="text-slate-700 hover:text-[#0066b2] transition-colors py-2 text-left"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-[#0066b2] to-[#7cb342] text-white px-6 py-3 rounded hover:from-[#0052a3] hover:to-[#6a9e36] transition-all text-left"
              >
                Contact / Quote
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}