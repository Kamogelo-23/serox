import type { Metadata } from "next";
import Button from "@/components/common/Button";
import { FeatureCard } from "@/components/common/Cards";
import { TEAM_MEMBERS, COMPANY_INFO } from "@/utils/constants";

export const metadata: Metadata = {
  title: "About Us - Serox Tradings | Professional Electrical Services",
  description:
    "Learn about Serox Tradings, our mission, values, and expert team dedicated to delivering exceptional electrical and solar solutions.",
};

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-b border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center animate-slideInUp">
          <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
            Our Story
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-text-light mb-6">
            About <span className="text-accent">Serox Tradings</span>
          </h1>
          <p className="text-xl text-text-light/70">
            Specialized electrical and solar support services with industrial and renewable energy expertise.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left side */}
            <div className="space-y-6 animate-slideInUp">
              <h2 className="text-4xl font-bold text-text-light">
                <span className="text-accent">Serox Tradings (Pty) Ltd</span>
              </h2>

              <div className="space-y-4 text-text-light/70">
                <p>
                  {COMPANY_INFO.description}
                </p>

                <p>
                  With over 20 years of hands-on expertise in electrical installations, solar systems, and power distribution, we have become a trusted partner for industrial facilities, renewable energy projects, and commercial enterprises.
                </p>

                <p>
                  Our commitment to technical excellence, safety compliance, and customer satisfaction has established us as industry leaders in our field.
                </p>
              </div>

              <div>
                <Button href="/services" variant="primary" size="lg">
                  Explore Our Services
                </Button>
              </div>
            </div>

            {/* Right side - Visual */}
            <div className="relative h-96 bg-gradient-to-br from-secondary to-primary rounded-lg border border-accent-light/20 flex items-center justify-center p-8">
              <div className="space-y-4 text-center">
                <div className="text-6xl mb-4">🏢</div>
                <h3 className="text-2xl font-bold text-accent">Our Company</h3>
                <p className="text-text-light/70">
                  Established and trusted by leading companies across South Africa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-secondary to-primary border-y border-accent-light/10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
              Our Values
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-text-light mb-4">
              What We Stand For
            </h2>
            <p className="text-text-light/60 max-w-2xl mx-auto">
              Our core values guide every decision and project execution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🛡️"
              title="Safety First"
              description="SANS compliance and international safety standards are non-negotiable in everything we do."
            />
            <FeatureCard
              icon="🎯"
              title="Technical Excellence"
              description="We leverage the latest equipment and techniques for optimal system performance."
            />
            <FeatureCard
              icon="🤝"
              title="Client Focus"
              description="Your project success is our priority. We deliver results beyond expectations."
            />
            <FeatureCard
              icon="🔍"
              title="Expertise"
              description="Our team brings hands-on experience across all electrical and solar domains."
            />
            <FeatureCard
              icon="✅"
              title="Compliance"
              description="Full certification and documentation for peace of mind on every project."
            />
            <FeatureCard
              icon="🚨"
              title="Reliability"
              description="24/7 availability for emergency support when you need it most."
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
              Leadership
            </span>
            <h2 className="text-4xl font-bold text-text-light mb-4">
              Our <span className="text-accent">Team</span>
            </h2>
            <p className="text-text-light/60">
              Expert professionals dedicated to delivering exceptional results
            </p>
          </div>

          <div className="space-y-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8 hover:border-accent-light/50 transition-all duration-300"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  <div className="relative h-48 md:h-64 bg-gradient-to-br from-accent/20 to-accent-light/10 rounded-lg flex items-center justify-center">
                    <div className="text-6xl">👤</div>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-3xl font-bold text-accent mb-2">{member.name}</h3>
                    <p className="text-lg text-accent-light mb-4 font-semibold">{member.role}</p>
                    <p className="text-text-light/70 mb-6">{member.bio}</p>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-accent mb-3">Technical Strengths</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.strengths.map((strength, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full border border-accent/30"
                          >
                            {strength}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-secondary to-primary border-y border-accent-light/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "20+", label: "Years of Experience" },
              { number: "500+", label: "Projects Completed" },
              { number: "100+", label: "Enterprise Clients" },
              { number: "24/7", label: "Support Available" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-text-light/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-text-light mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-text-light/70 mb-8 text-lg">
            Let&apos;s discuss how we can support your electrical or solar project with expert technical solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Get in Touch
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              View Our Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
