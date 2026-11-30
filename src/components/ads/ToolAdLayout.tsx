"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AdBanner } from "@/components/ads/AdBanner";
import { adConfig } from "@/config/ads";
import { t } from "@/i18n/translations";
import { useConsent } from "@/lib/consent";

export function ToolAdLayout({ children }: { children: ReactNode }) {
  const consent = useConsent();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const showSidebar =
    isDesktop &&
    adConfig.enabled &&
    adConfig.publisherConfigured &&
    adConfig.sidebarConfigured &&
    Boolean(consent?.ads);

  return (
    <>
      <AdBanner variant="leaderboard" className="mt-6 mb-12" />
      <div
        className={showSidebar ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]" : undefined}
      >
        {children}
        {showSidebar && (
          <aside className="hidden lg:block" aria-label={t("ads.label")}>
            <div className="sticky top-24">
              <AdBanner variant="sidebar" />
            </div>
          </aside>
        )}
      </div>
    </>
  );
}
