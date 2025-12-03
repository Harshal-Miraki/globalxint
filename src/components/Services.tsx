import { Ship, Anchor, Package, Truck, Settings, Plane } from "lucide-react";

const services = [
  {
    icon: Ship,
    image: "https://images.unsplash.com/photo-1673902219551-6e6de00d2e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJnbyUyMHNoaXAlMjBvY2VhbnxlbnwxfHx8fDE3NjQ2Mzg0NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Shipping Agency & Freight Forwarding",
    description: "Complete shipping agency services and international freight forwarding solutions tailored to your needs. As a shipping agent, the company offers a full range of port agency services and has tailored services to ensure that customers experience top level shipping agency services. Our experienced operations team is fully accurate handing different types of vessels and we guarantee to provide unique services and support that exceed your expectation. We are dedicated and trusted shipping agents in India",
  },
  {
    icon: Anchor,
    image: "https://images.unsplash.com/photo-1672870152741-e526cfe5419b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwcGluZyUyMGNvbnRhaW5lcnMlMjBwb3J0fGVufDF8fHx8MTc2NDY1MjMxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Port Clearance & Coordination",
    description: "Efficient port clearance services and port-state coordination to ensure smooth operations.We help Ship owners with the standard Port State Control Clearance requirements and help them to easily get the necessary clearances related to inspections at various ports & ensure compliance with rule requirements as regards safety, maintenance, manning, et",
  },
  {
    icon: Package,
    image: "https://images.unsplash.com/photo-1644079446600-219068676743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJlaG91c2UlMjBsb2dpc3RpY3N8ZW58MXx8fHwxNzY0NjE0MzUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Cargo Handling & Warehousing",
    description: "Professional cargo handling, secure storage, and comprehensive warehousing solutions.We offer services related to even cruise passenger ships, Navy ships as well as help with consulate searches. For Container ship we act as cargo forwarding agents where as for Bulk Ships which may have heavy bulk material such as coal, iron ore in the ship hatch & even for tankers carrying liquid cargo, gas, we help them with the necessary requirements with our prompt and up to date services",
  },
 
];
export function Services() {
  return (
    <>
      <style>
        {`
          .service-title {
            @apply text-slate-950 font-extrabold tracking-tight;
          }
        `}
      </style>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4 text-slate-900">Our Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive logistics solutions designed to meet your global shipping and transportation needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-200"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#0066b2] to-[#7cb342] rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="service-title text-xl mb-3">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
