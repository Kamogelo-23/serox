import type { Metadata } from "next";
import ContactForm from "@/components/common/ContactForm";
import LocationMapSection from "@/components/common/LocationMapSection";
import { COMPANY_INFO } from "@/utils/constants";

export const metadata: Metadata = {
  title: "Contact Us - Serox Tradings | Get in Touch",
  description:
    "Contact Serox Tradings for electrical and solar solutions. Available for consultations and emergency services 24/7.",
};

export default function Contact() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-primary to-secondary border-b border-accent-light/10">
        <div className="container mx-auto max-w-4xl text-center animate-slideInUp">
          <span className="inline-block px-4 py-2 bg-accent-light/10 border border-accent-light/30 rounded-full text-accent-light text-sm font-semibold mb-4">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-text-light mb-6">
            Contact <span className="text-accent">Us</span>
          </h1>
          <p className="text-xl text-text-light/70">
            Reach out for consultations, quotes, or emergency support. We&apos;re here to help.
          </p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              {/* Phone */}
              <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-6 hover:border-accent-light/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl text-accent">📞</div>
                  <div>
                    <h3 className="font-bold text-accent mb-2">Phone</h3>
                    <a
                      href={`tel:${COMPANY_INFO.phone}`}
                      className="text-text-light/70 hover:text-accent transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-6 hover:border-accent-light/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl text-accent">✉️</div>
                  <div>
                    <h3 className="font-bold text-accent mb-2">Email</h3>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-text-light/70 hover:text-accent transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-6 hover:border-accent-light/50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl text-accent">📍</div>
                  <div>
                    <h3 className="font-bold text-accent mb-2">Address</h3>
                    <p className="text-text-light/70">{COMPANY_INFO.address}</p>
                  </div>
                </div>
              </div>

              {/* Availability */}
              <div className="bg-gradient-to-br from-accent/10 to-accent-light/5 border border-accent-light/30 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">🕐</div>
                  <div>
                    <h3 className="font-bold text-accent-light mb-2">Availability</h3>
                    <p className="text-text-light/70 text-sm">
                      <strong>Emergency Services:</strong> 24/7
                    </p>
                    <p className="text-text-light/70 text-sm">
                      <strong>Office Hours:</strong> Mon - Fri, 8am - 5pm
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-20 px-4 bg-gradient-to-b from-secondary to-primary border-y border-accent-light/10">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-text-light mb-8 text-center">
            Find Us On The <span className="text-accent">Map</span>
          </h2>
          <div className="mb-6 text-center">
            <p className="text-lg font-semibold text-accent-light">Klerksdorp, North West, South Africa</p>
            <p className="text-text-light/60 text-sm mt-1">Latitude: -26.8521 | Longitude: 26.6667</p>
          </div>

          <LocationMapSection />

          <div className="mt-6 flex justify-center">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-26.8521,26.6667"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-accent to-accent-light text-primary font-semibold rounded-lg hover:shadow-lg hover:shadow-accent-light/40 transition-all duration-300"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-text-light mb-12 text-center">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>

          <div className="space-y-6">
            {[
              {
                question: "What is your response time for emergencies?",
                answer:
                  "Our emergency team is available 24/7 and typically responds within 30 minutes of your call.",
              },
              {
                question: "Do you provide quotes?",
                answer:
                  "Yes! We offer free consultations and detailed quotes. Submit the form above and we'll contact you within 24 hours.",
              },
              {
                question: "What areas do you service?",
                answer:
                  "We provide services throughout South Africa with a focus on industrial and renewable energy sectors.",
              },
              {
                question: "Are you insured and certified?",
                answer:
                  "Absolutely. All our work is SANS certified and fully insured for your peace of mind.",
              },
              {
                question: "Can you handle large projects?",
                answer:
                  "Yes! We have experience managing projects of all sizes, from small installations to large industrial systems.",
              },
              {
                question: "Do you offer maintenance contracts?",
                answer:
                  "Yes, we offer ongoing maintenance and support contracts tailored to your specific needs.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-6 hover:border-accent-light/50 transition-all duration-300"
              >
                <h3 className="font-bold text-accent text-lg mb-3">{item.question}</h3>
                <p className="text-text-light/70">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
