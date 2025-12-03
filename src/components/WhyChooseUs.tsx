import { Clock, TrendingUp, Headphones, Shield, Users, Award } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "24/7 Port Coordination",
    description: "Round-the-clock support and coordination for all your port operations and logistics needs.",
  },
  {
    icon: TrendingUp,
    title: "Timely Updates & Reporting",
    description: "Real-time tracking and detailed reporting to keep you informed every step of the way.",
  },
  {
    icon: Headphones,
    title: "Comprehensive Support",
    description: "Dedicated agent handling and support team ensuring smooth operations from start to finish.",
  },
  {
    icon: Shield,
    title: "Quality Control & Safety",
    description: "Rigorous safety standards and quality control measures to protect your valuable cargo.",
  },
  {
    icon: Users,
    title: "Customer Satisfaction",
    description: "Building lasting relationships through exceptional service and commitment to excellence.",
  },
  {
    icon: Award,
    title: "Industry Experience",
    description: "Years of proven expertise in international shipping and logistics solutions.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-slate-900">Why Choose Us</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We combine reliability, expertise, and customer-first approach to deliver exceptional logistics solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow border border-slate-200"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0066b2] to-[#7cb342] rounded-lg flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}