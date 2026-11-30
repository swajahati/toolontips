import { t } from "@/i18n/translations";
import type { Tool } from "@/types";

export interface HowItWorksStep {
  title: string;
  body: string;
}

export function getHowItWorksSteps(tool: Tool): HowItWorksStep[] {
  const vars = { name: tool.name };

  switch (tool.categorySlug) {
    case "pdf-documents":
      return [
        {
          title: t("toolHow.pdf.oneTitle"),
          body: t("toolHow.pdf.oneBody", vars),
        },
        {
          title: t("toolHow.pdf.twoTitle"),
          body: t("toolHow.pdf.twoBody", vars),
        },
        {
          title: t("toolHow.pdf.threeTitle"),
          body: t("toolHow.pdf.threeBody"),
        },
      ];
    case "image":
      return [
        {
          title: t("toolHow.image.oneTitle"),
          body: t("toolHow.image.oneBody", vars),
        },
        {
          title: t("toolHow.image.twoTitle"),
          body: t("toolHow.image.twoBody", vars),
        },
        {
          title: t("toolHow.image.threeTitle"),
          body: t("toolHow.image.threeBody"),
        },
      ];
    case "finance-business":
      return [
        {
          title: t("toolHow.finance.oneTitle"),
          body: t("toolHow.finance.oneBody", vars),
        },
        {
          title: t("toolHow.finance.twoTitle"),
          body: t("toolHow.finance.twoBody", vars),
        },
        {
          title: t("toolHow.finance.threeTitle"),
          body: t("toolHow.finance.threeBody"),
        },
      ];
    case "health-fitness":
      return [
        {
          title: t("toolHow.health.oneTitle"),
          body: t("toolHow.health.oneBody", vars),
        },
        {
          title: t("toolHow.health.twoTitle"),
          body: t("toolHow.health.twoBody", vars),
        },
        {
          title: t("toolHow.health.threeTitle"),
          body: t("toolHow.health.threeBody"),
        },
      ];
    default:
      return [
        {
          title: t("toolHow.text.oneTitle"),
          body: t("toolHow.text.oneBody", vars),
        },
        {
          title: t("toolHow.text.twoTitle"),
          body: t("toolHow.text.twoBody", vars),
        },
        {
          title: t("toolHow.text.threeTitle"),
          body: t("toolHow.text.threeBody"),
        },
      ];
  }
}
