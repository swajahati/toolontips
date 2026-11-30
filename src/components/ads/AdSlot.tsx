"use client";

import { AdBanner } from "@/components/ads/AdBanner";

export function AdSlot({ className = "" }: { className?: string }) {
  return <AdBanner variant="content" className={className} />;
}
