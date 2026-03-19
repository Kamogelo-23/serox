"use client";

export default function LocationMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-accent-light/20 shadow-xl shadow-black/30 bg-primary/70">
      <iframe
        title="Serox Tradings Location Map"
        src="https://www.google.com/maps?q=-26.8521,26.6667(Serox%20Tradings%20(Pty)%20Ltd)&z=13&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[380px] w-full md:h-[440px]"
      />
    </div>
  );
}
