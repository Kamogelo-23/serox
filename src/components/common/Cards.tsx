"use client";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon?: string;
}

export function ServiceCard({ title, description, features, icon }: ServiceCardProps) {
  return (
    <div className="h-full bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8 hover:border-accent-light/50 transition-all duration-300 group hover:shadow-lg hover:shadow-accent-light/20 hover:scale-105">
      {icon && (
        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-bold text-accent mb-3">{title}</h3>
      <p className="text-text-light/70 mb-4 text-sm">{description}</p>
      <ul className="space-y-2">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-text-light/60 text-sm">
            <span className="text-accent-light mt-1">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  services: string[];
  year: number;
  image?: string;
}

export function ProjectCard({
  title,
  description,
  category,
  services,
  year,
  image,
}: ProjectCardProps) {
  return (
    <div className="bg-gradient-to-br from-secondary to-primary rounded-lg overflow-hidden border border-accent-light/20 hover:border-accent-light/50 transition-all duration-300 group hover:shadow-lg hover:shadow-accent-light/20">
      {image && (
        <div className="w-full h-48 bg-gradient-to-br from-accent-light/20 to-accent/20 overflow-hidden group-hover:scale-110 transition-transform duration-300">
          <div className="w-full h-full flex items-center justify-center text-accent text-4xl font-bold">
            {image ? "📁" : "🖼️"}
          </div>
        </div>
      )}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-semibold text-accent-light bg-accent-light/10 px-3 py-1 rounded-full">
            {category}
          </span>
          <span className="text-xs text-text-light/50">{year}</span>
        </div>
        <h3 className="text-lg font-bold text-accent mb-2">{title}</h3>
        <p className="text-text-light/70 text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {services.map((service, idx) => (
            <span
              key={idx}
              className="text-xs bg-accent/10 text-accent px-2 py-1 rounded border border-accent/30"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: string;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="text-center p-6 rounded-lg border border-accent-light/20 hover:border-accent-light/50 transition-all duration-300 group hover:bg-accent-light/5">
      {icon && <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>}
      <h3 className="font-bold text-lg text-accent mb-2">{title}</h3>
      <p className="text-text-light/70 text-sm">{description}</p>
    </div>
  );
}
