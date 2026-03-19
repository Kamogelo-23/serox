"use client";

import { FormEvent, useState } from "react";
import Button from "./Button";

interface ContactFormProps {
  onSuccess?: () => void;
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const apiBaseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: string; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage({
          type: "success",
          text: "Thank you! Your message has been sent. We'll contact you shortly.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
        if (onSuccess) {
          onSuccess();
        }
      } else {
        setMessage({
          type: "error",
          text: data.errors?.[0] || "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "An error occurred. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gradient-to-br from-secondary to-primary border border-accent-light/20 rounded-lg p-8">
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg text-sm ${
            message.type === "success"
              ? "bg-green-500/20 border border-green-500/50 text-green-200"
              : "bg-red-500/20 border border-red-500/50 text-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-light mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-primary border border-accent-light/30 rounded-lg text-text-light placeholder-text-light/50 focus:outline-none focus:border-accent-light/60 focus:shadow-lg focus:shadow-accent/20 transition-all"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-light mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-primary border border-accent-light/30 rounded-lg text-text-light placeholder-text-light/50 focus:outline-none focus:border-accent-light/60 focus:shadow-lg focus:shadow-accent/20 transition-all"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-text-light mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-primary border border-accent-light/30 rounded-lg text-text-light placeholder-text-light/50 focus:outline-none focus:border-accent-light/60 focus:shadow-lg focus:shadow-accent/20 transition-all"
            placeholder="0740575637"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-text-light mb-2">
            Service of Interest
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-primary border border-accent-light/30 rounded-lg text-text-light focus:outline-none focus:border-accent-light/60 focus:shadow-lg focus:shadow-accent/20 transition-all"
          >
            <option value="">Select a service...</option>
            <option value="Solar Solutions">Solar Solutions</option>
            <option value="Electrical Systems">Electrical Systems</option>
            <option value="Transformer Services">Transformer Services</option>
            <option value="Civil Support">Civil Support</option>
            <option value="Emergency Services">Emergency Services</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium text-text-light mb-2">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-2 bg-primary border border-accent-light/30 rounded-lg text-text-light placeholder-text-light/50 focus:outline-none focus:border-accent-light/60 focus:shadow-lg focus:shadow-accent/20 transition-all resize-none"
          placeholder="Tell us about your project or inquiry..."
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        variant="primary"
        size="lg"
        className="w-full"
      >
        {isLoading ? "Sending..." : "Send Message"}
      </Button>

      <p className="text-xs text-text-light/50 mt-4">
        * Required fields. We&apos;ll respond to your inquiry within 24 hours.
      </p>
    </form>
  );
}
