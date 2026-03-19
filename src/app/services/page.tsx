import type { Metadata } from "next";
import Button from "@/components/common/Button";
import { ServiceCard } from "@/components/common/Cards";
import { SERVICES, SERVICE_CATEGORIES } from "@/utils/constants";

export const metadata: Metadata = {
  title: "Services - Serox Tradings | Electrical & Solar Solutions",
  description:
    "Comprehensive electrical and solar services including inverter termination, cable jointing, transformer maintenance, and more.",
};

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-b border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center animate-slideInUp">
          <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
            What We Offer
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-text-light mb-6">
            Our <span className="text-accent">Services</span>
          </h1>
          <p className="text-xl text-text-light/70">
            Complete electrical, solar, and power system solutions for industrial and renewable energy needs.
          </p>
        </div>
      </section>

      {/* Services by Category */}
      {SERVICE_CATEGORIES.map((category, idx) => (
        <section
          key={category.name}
          className={`py-20 px-4 ${idx % 2 === 0 ? "bg-primary" : "bg-gradient-to-b from-secondary to-primary"} border-b border-accent-light/10`}
        >
          <div className="container mx-auto max-w-6xl">
            <div className="mb-16 animate-slideInUp">
              <h2 className="text-4xl font-bold text-text-light mb-4">
                <span className="text-accent">{category.name}</span>
              </h2>
              <p className="text-text-light/70 text-lg max-w-2xl">{category.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVICES.filter((service) => category.services.includes(service.id)).map((service) => (
                <ServiceCard
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  icon={service.icon}
                />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Service Process */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-secondary to-primary border-y border-accent-light/10">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-light mb-4">
              Our <span className="text-accent">Process</span>
            </h2>
            <p className="text-text-light/70">
              How we deliver exceptional results for every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "01", title: "Consultation", desc: "Understand your needs and requirements" },
              { number: "02", title: "Assessment", desc: "Detailed site evaluation and planning" },
              { number: "03", title: "Execution", desc: "Professional implementation with safety first" },
              { number: "04", title: "Verification", desc: "Testing, compliance, and handover" },
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-gradient-to-br from-secondary/50 to-primary/50 border border-accent-light/20 rounded-lg p-6 text-center">
                  <div className="text-4xl font-bold text-accent mb-3">{step.number}</div>
                  <h3 className="font-bold text-lg text-text-light mb-2">{step.title}</h3>
                  <p className="text-text-light/60 text-sm">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-accent to-transparent transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                icon: "⚡",
                title: "Industrial Expertise",
                desc: "Experience with large-scale industrial electrical systems and power distribution networks.",
              },
              {
                icon: "☀️",
                title: "Renewable Energy Focus",
                desc: "Specialized in solar installations and renewable energy system support.",
              },
              {
                icon: "🛡️",
                title: "Safety Certified",
                desc: "SANS certified work with complete compliance documentation on all projects.",
              },
              {
                icon: "🚨",
                title: "Emergency Response",
                desc: "24/7 available for critical power failures and urgent electrical issues.",
              },
            ].map((highlight, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8 hover:border-accent-light/50 transition-all duration-300 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{highlight.icon}</div>
                <h3 className="text-xl font-bold text-accent mb-3">{highlight.title}</h3>
                <p className="text-text-light/70">{highlight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-t border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-text-light mb-6">
            Need a Service For Your Project?
          </h2>
          <p className="text-text-light/70 mb-8 text-lg">
            Contact our team for a detailed consultation and competitive quote.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Request a Quote
          </Button>
        </div>
      </section>
    </>
  );
}
