"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_LOADED_EVENT, adConfig } from "@/config/ads";
import { t } from "@/i18n/translations";
import { useConsent } from "@/lib/consent";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdVariant = "leaderboard" | "sidebar" | "content";

const variants: Record<AdVariant, { slotId: string; configured: boolean; size: string }> = {
  leaderboard: {
    slotId: adConfig.leaderboardSlotId,
    configured: adConfig.leaderboardConfigured,
    size: "min-h-[100px] w-full",
  },
  sidebar: {
    slotId: adConfig.sidebarSlotId,
    configured: adConfig.sidebarConfigured,
    size: "min-h-[250px] w-[300px] max-w-full",
  },
  content: {
    slotId: adConfig.slotId,
    configured: adConfig.slotConfigured,
    size: "min-h-[250px] w-full",
  },
};

export function AdBanner({
  variant = "content",
  className = "",
}: {
  variant?: AdVariant;
  className?: string;
}) {
  const consent = useConsent();
  const pushed = useRef(false);
  const settings = variants[variant];
  const visible = adConfig.enabled && adConfig.publisherConfigured && settings.configured && Boolean(consent?.ads);

  useEffect(() => {
    if (!visible || pushed.current) return;

    const push = () => {
      if (pushed.current) return;
      try {
        (window.adsbygoogle ??= []).push({});
        pushed.current = true;
      } catch {
        return;
      }
    };

    if (window.adsbygoogle) {
      push();
      return;
    }

    window.addEventListener(ADSENSE_LOADED_EVENT, push);
    return () => window.removeEventListener(ADSENSE_LOADED_EVENT, push);
  }, [visible]);

  if (!visible) return null;

  return (
    <aside
      aria-label={t("ads.label")}
      className={`flex flex-col overflow-hidden rounded-xl border border-border bg-surface-muted ${settings.size} ${className}`}
    >
      <span className="px-3 pt-2 text-[10px] uppercase tracking-wide text-muted">
        {t("ads.label")}
      </span>
      <ins
        className="adsbygoogle block w-full flex-1"
        data-ad-client={adConfig.publisherId}
        data-ad-slot={settings.slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
