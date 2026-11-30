import { ToolCard } from "@/components/related/ToolCard";
import type { ToolContent } from "@/content/tools/types";
import { formatDate } from "@/i18n/format";
import { t } from "@/i18n/translations";
import { getHowItWorksSteps } from "@/lib/howItWorks";
import { getToolBySlug } from "@/lib/registry";
import type { Tool } from "@/types";

export function ToolContent({ content, tool }: { content: ToolContent; tool: Tool }) {
  const related = content.related
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));
  const steps = getHowItWorksSteps(tool);

  return (
    <article className="mx-auto mt-14 max-w-3xl">
      <p className="text-lg leading-8 text-muted">{content.intro}</p>
      <p className="mt-3 text-xs text-muted">
        {t("pages.lastUpdated")}: {formatDate(content.updated, "en-US")}
      </p>

      <section aria-labelledby="how-it-works" className="mt-10">
        <h2 id="how-it-works" className="text-xl font-bold tracking-tight">
          {t("toolHow.title")}
        </h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <span className="text-xs font-bold uppercase tracking-wide text-primary">
                {index + 1}
              </span>
              <h3 className="mt-2 text-base font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 space-y-10">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-bold tracking-tight">{section.heading}</h2>
            <div className="mt-3 space-y-4 text-sm leading-7 text-muted sm:text-base">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 ps-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section>
          <h2 className="text-xl font-bold tracking-tight">{t("toolFaq.title")}</h2>
          <div className="mt-4 space-y-3">
            {content.faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-border bg-surface p-4"
              >
                <summary className="cursor-pointer">
                  <h3 className="text-sm font-semibold">{faq.question}</h3>
                </summary>
                <p className="mt-3 text-sm leading-7 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <p className="mt-10 rounded-xl border border-border bg-surface-muted p-4 text-xs leading-6 text-muted">
        {content.privacyNote}
      </p>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold tracking-tight">{t("related.title")}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
