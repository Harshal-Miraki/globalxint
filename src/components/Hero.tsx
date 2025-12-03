import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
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
    <section
      id="hero"
      className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://ik.imagekit.io/rdwxgbmgm/shipping-port-sunset-cargo-airplanes-trucks.jpg"
          alt="Shipping containers at port"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-slate-900/70 backdrop-blur-lg"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl text-center flex items-center justify-center px-4">
        <div className="max-w-3xl">
          <h1 className=" text-white font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-green-500 leading-tight" style={{fontWeight:'600'}} >
            We Deliver Your Products Anywhere, Safely & On Time
          </h1>

          <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed text-[#0066b2]">
            Reliable Shipping | Port Clearance | Cargo Handling | Global Reach
          </p>

          <button
            onClick={scrollToContact}
            className="bg-gradient-to-r from-[#0066b2] to-[#7cb342] hover:from-[#0052a3] hover:to-[#6a9e36] text-white px-8 py-4 rounded inline-flex items-center gap-2 transition-all transform hover:scale-105"
          >
            Request a Quote
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
