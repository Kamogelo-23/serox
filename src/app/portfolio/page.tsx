import type { Metadata } from "next";
import Button from "@/components/common/Button";
import { ProjectCard } from "@/components/common/Cards";
import { PROJECTS } from "@/utils/constants";

export const metadata: Metadata = {
  title: "Portfolio - Serox Tradings | Project Showcase",
  description:
    "View our completed projects in electrical systems, solar installations, transformer services, and more.",
};

export default function Portfolio() {
  // Group projects by category
  const categories = Array.from(new Set(PROJECTS.map((p) => p.category)));
  const projectsByCategory = categories.map((cat) => ({
    category: cat,
    projects: PROJECTS.filter((p) => p.category === cat),
  }));

  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-b border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center animate-slideInUp">
          <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
            Our Work
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-text-light mb-6">
            Project <span className="text-accent">Portfolio</span>
          </h1>
          <p className="text-xl text-text-light/70">
            Showcasing our expertise across diverse electrical and renewable energy projects.
          </p>
        </div>
      </section>

      {/* Projects by Category */}
      {projectsByCategory.map((section, sectionIdx) => (
        <section
          key={section.category}
          className={`py-20 px-4 ${sectionIdx % 2 === 0 ? "bg-primary" : "bg-gradient-to-b from-secondary to-primary"} border-b border-accent-light/10`}
        >
          <div className="container mx-auto max-w-6xl">
            <div className="mb-16 animate-slideInUp">
              <h2 className="text-4xl font-bold text-text-light mb-4">
                <span className="text-accent">{section.category}</span>
              </h2>
              <p className="text-text-light/70 text-lg">
                {section.projects.length} successful project{section.projects.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.projects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Statistics */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-secondary to-primary border-y border-accent-light/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: PROJECTS.length, label: "Projects Completed" },
              { number: categories.length, label: "Service Categories" },
              { number: "100%", label: "Client Satisfaction" },
              { number: "500+", label: "Total Portfolio Value" },
            ].map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-text-light/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: "🎯",
                title: "Expert Execution",
                desc: "Each project handled by experienced professionals ensuring quality and safety.",
              },
              {
                icon: "⏱️",
                title: "Timely Delivery",
                desc: "Projects completed on schedule with minimal disruption to operations.",
              },
              {
                icon: "✅",
                title: "Full Compliance",
                desc: "All work certified and documented according to SANS and industry standards.",
              },
            ].map((detail, idx) => (
              <div key={idx} className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8">
                <div className="text-4xl mb-4">{detail.icon}</div>
                <h3 className="text-lg font-bold text-accent mb-3">{detail.title}</h3>
                <p className="text-text-light/70">{detail.desc}</p>
              </div>
            ))}
          </div>

          {/* Project Inquiry */}
          <div className="bg-gradient-to-br from-accent/10 to-accent-light/5 border border-accent-light/20 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-text-light mb-4">Want to Learn More About Our Projects?</h3>
            <p className="text-text-light/70 mb-6">
              Contact us for detailed case studies, project references, and technical specifications.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-t border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-text-light mb-6">
            Ready For Your Next Project?
          </h2>
          <p className="text-text-light/70 mb-8 text-lg">
            Let&apos;s discuss how we can deliver exceptional results for your electrical or solar initiative.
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
    </>
  );
}
