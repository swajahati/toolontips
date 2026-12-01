import type { PageContent } from "./types";

export const editorialPolicyContent: PageContent = {
  title: "Editorial Policy",
  description:
    "How Toolontips plans, writes, checks and corrects its tool pages and guides, including how sources are used and how advertising is kept separate from editorial decisions.",
  updated: "2026-12-01",
  intro:
    "Every page on Toolontips should answer a real question and be worth the time it takes to read. This page explains who is responsible for that content, how it is produced and reviewed, and how you can get something corrected.",
  sections: [
    {
      heading: "Who writes and publishes",
      paragraphs: [
        "Toolontips is written and maintained by its owner, working with a small set of editing and drafting tools. There is no anonymous content farm behind the site and no purchased article library. The owner decides which tools are built, writes the explanations, tests the results and publishes the page.",
        "We do not publish a named author profile with personal credentials because the site is run by a small independent team rather than a roster of specialists. Where a subject needs professional expertise, such as tax rates, mortgage assumptions or health screening thresholds, we point to the official body that sets the rule instead of asking you to trust us on it.",
      ],
    },
    {
      heading: "How a tool page is produced",
      paragraphs: [
        "Each tool starts with a working function, not a page. We build the tool, run it with normal inputs, empty inputs, very large inputs and invalid inputs, and confirm the result against a second method before the page goes live. A tool that does not work is not published, and a placeholder page is never left behind.",
        "The written content is then drafted around the finished tool. It explains what the tool does, the exact steps to use it, the assumptions behind any calculation, common mistakes, and where the tool stops being reliable. Drafting may use software assistance, including AI writing tools, but every paragraph is read, edited and checked by the owner before publication. Software assistance never gets the final say on a number or a claim.",
      ],
    },
    {
      heading: "Sources, dates and calculations",
      paragraphs: [
        "Country-dependent figures come from an identifiable official or primary source, such as a government tax authority, a central bank, a national health service or a recognised standards body. The page names the source, shows the tax year or version the figure applies to, and carries a last-updated date.",
        "Calculator formulas are described in plain language and usually with one worked example, so you can reproduce the result yourself. When two reasonable methods exist, we say which one the tool uses. If a rule changes and we have not verified the new figure yet, we would rather show an older, clearly dated number than invent a current one.",
      ],
    },
    {
      heading: "Accuracy, limits and health or money content",
      paragraphs: [
        "Finance, tax and health tools are the pages we check most carefully. They state their assumptions, avoid guaranteed outcomes, and carry a visible reminder that a result is an estimate rather than advice. They do not use fake testimonials, invented user counts or urgency tricks.",
        "We do not claim that a tool replaces a qualified professional, a filed return or a medical appointment. If a topic cannot be handled honestly in a browser-based tool, we do not publish a page for it.",
      ],
    },
    {
      heading: "Corrections and updates",
      paragraphs: [
        "When we find an error we fix the tool or the text and update the last-updated date on the page. Substantive corrections are noted in the page itself when they change a result someone may already have relied on.",
        "If something looks wrong, email contact@toolsontip.com with the page address and what you expected to see. Reports about incorrect numbers are treated as a priority. We aim to reply within a few working days and to correct confirmed errors as quickly as possible.",
      ],
    },
    {
      heading: "Advertising and editorial independence",
      paragraphs: [
        "Toolontips is free and funded by advertising. Advertising is sold and served by Google AdSense; we do not write content on behalf of an advertiser, and no payment changes a recommendation, a ranking or a result inside a tool.",
        "Ads are kept away from a tool's working area, from buttons and controls, and from error or empty states. They run only beside substantial written content, and they are labelled as advertising where a label is required. You can read more about data and consent in the Privacy Policy, and you can change your cookie choices from the footer at any time.",
      ],
    },
    {
      heading: "What we will not do",
      paragraphs: [
        "We will not publish scraped or spun articles, invented statistics, fake reviews or content that exists only to attract advertising. We will not copy a competitor's text or present a rewritten version of it as our own work. And we will not keep a page online after we learn that its central claim is wrong; it is corrected or removed.",
      ],
    },
  ],
};
