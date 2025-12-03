import { CheckCircle } from "lucide-react";

const values = [
  "Customer-Focused Approach",
  "Timely & Reliable Delivery",
  "Global Industry Standards",
  "Transparent Communication",
  "Safety & Security First",
  "Continuous Innovation",
];

export function About() {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1760346546771-a81d986459ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NjQ1NTQyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Professional team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl mb-6 text-slate-900">About Our Company</h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              We are a leading shipping and logistics company committed to delivering excellence in every aspect of our service. With decades of combined experience, our team ensures your cargo reaches its destination safely, efficiently, and on time.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Our mission is to provide world-class logistics solutions built on trust, reliability, and innovation. We understand the critical importance of your shipments and work tirelessly to exceed your expectations through professional service and ethical business practices.
            </p>

            <div className="space-y-3">
              <h3 className="text-xl mb-4 text-slate-900">Our Core Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#7cb342] flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}