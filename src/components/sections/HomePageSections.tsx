"use client";

import Button from "@/components/common/Button";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-dark -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-light/10 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-accent/5 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto text-center max-w-4xl animate-fadeIn">
        <div className="mb-6 inline-block">
          <span className="px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold">
            ⚡ Leading Electrical & Solar Solutions
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-text-light mb-6 leading-tight">
          Reliable Electrical &{" "}
          <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
            Solar Solutions
          </span>
        </h1>

        <p className="text-xl text-text-light/70 mb-10 max-w-2xl mx-auto leading-relaxed">
          Serox Tradings delivers expert electrical, renewable energy, and power system services with uncompromising safety and technical excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button href="/contact" variant="primary" size="lg">
            Request Quote
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-accent-light/20">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">20+</div>
            <p className="text-text-light/60 text-sm">Years of Experience</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">500+</div>
            <p className="text-text-light/60 text-sm">Projects Completed</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">100%</div>
            <p className="text-text-light/60 text-sm">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPreviewSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-primary via-secondary to-primary border-y border-accent-light/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slideInUp">
          <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-4">
            Comprehensive <span className="text-accent">Services</span>
          </h2>
          <p className="text-text-light/60 max-w-2xl mx-auto">
            From solar installations to industrial electrical systems, we deliver complete solutions tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "☀️", title: "Solar & Renewable", desc: "Inverter termination and lightning protection" },
            { icon: "⚙️", title: "Electrical Systems", desc: "Industrial power systems and fault finding" },
            { icon: "🔧", title: "Transformer Services", desc: "Testing, maintenance, and refurbishment" },
            { icon: "🏗️", title: "Civil Support", desc: "Backfilling and site safety management" },
            { icon: "🚨", title: "Emergency Services", desc: "24/7 power failure response" },
            { icon: "💡", title: "Lighting Solutions", desc: "Complete lighting system installation" },
          ].map((service, idx) => (
            <div
              key={idx}
              className="p-6 bg-gradient-to-br from-secondary/50 to-primary/50 border border-accent-light/20 rounded-lg hover:border-accent-light/50 transition-all duration-300 group hover:shadow-lg hover:shadow-accent-light/10"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{service.icon}</div>
              <h3 className="font-bold text-lg text-accent mb-2">{service.title}</h3>
              <p className="text-text-light/60 text-sm mb-4">{service.desc}</p>
              <Link href="/services" className="text-accent-light text-sm font-semibold hover:translate-x-1 transition-transform inline-flex">
                Learn more →
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/services" variant="outline" size="lg">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="animate-slideInUp">
            <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
              Why Serox
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-6">
              Why Choose <span className="text-accent">Serox Tradings</span>
            </h2>
            <p className="text-text-light/70 mb-8 leading-relaxed">
              We combine technical expertise with an unwavering commitment to safety and compliance. Every project is executed with precision and attention to detail.
            </p>

            <div className="space-y-4">
              {[
                { icon: "✓", title: "SANS Certified", desc: "All work meets South African safety standards" },
                { icon: "✓", title: "Expert Team", desc: "Experienced professionals on every project" },
                { icon: "✓", title: "24/7 Support", desc: "Emergency services always available" },
                { icon: "✓", title: "Proven Track Record", desc: "500+ successful projects" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-accent-light text-xl font-bold">{item.icon}</span>
                  <div>
                    <h4 className="font-semibold text-accent">{item.title}</h4>
                    <p className="text-text-light/60 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary" size="lg">
                Learn About Us
              </Button>
            </div>
          </div>

          {/* Right side - Visual */}
          <div className="relative h-96 bg-gradient-to-br from-secondary to-primary rounded-lg border border-accent-light/20 flex items-center justify-center overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-light/10"></div>
            <div className="absolute top-10 right-10 w-40 h-40 bg-accent-light/20 rounded-full blur-2xl"></div>
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-2xl font-bold text-accent">Industry Leaders</h3>
              <p className="text-text-light/70 mt-2">Trusted by major industrial and renewable energy companies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-primary via-secondary to-primary border-y border-accent-light/10">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-text-light/70 mb-10">
          Contact us today for a consultation and quote on your electrical or solar project.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="primary" size="lg">
            Get a Quote
          </Button>
          <Button href="/services" variant="secondary" size="lg">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
