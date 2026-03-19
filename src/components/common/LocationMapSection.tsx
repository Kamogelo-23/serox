"use client";

import dynamic from "next/dynamic";

const LocationMap = dynamic(() => import("./LocationMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[380px] md:h-[440px] w-full rounded-2xl border border-accent-light/20 bg-primary/80 animate-pulse" />
  ),
});

export default function LocationMapSection() {
  return <LocationMap />;
}
