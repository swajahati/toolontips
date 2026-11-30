import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getNextSteps } from "@/config/nextSteps";
import { t } from "@/i18n/translations";
import type { Tool } from "@/types";

export function NextSteps({ tool }: { tool: Tool }) {
  const nextTools = getNextSteps(tool);

  if (nextTools.length === 0) return null;

  return (
    <section
      aria-labelledby="next-steps-title"
      className="mt-10 rounded-2xl border border-border bg-surface p-5 shadow-sm"
    >
      <h2 id="next-steps-title" className="text-lg font-bold tracking-tight">
        {t("nextSteps.title")}
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">{t("nextSteps.body")}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {nextTools.map((nextTool) => (
          <Link
            key={nextTool.slug}
            href={`/${nextTool.slug}`}
            className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted px-4 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={t("nextSteps.open", { name: nextTool.name })}
          >
            <span>{nextTool.name}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
