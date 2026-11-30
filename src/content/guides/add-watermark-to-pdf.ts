import type { GuideContent } from "./types";

export const addWatermarkToPdfGuide: GuideContent = {
  slug: "add-watermark-to-pdf",
  title: "How to Add a Watermark to a PDF",
  description:
    "Add a text or logo watermark to PDF pages in the browser, choose a readable opacity and position, and check the result before sharing.",
  intro:
    "A watermark is a faint mark laid over a page. People use it to label a draft, show that a document belongs to a team, or make a sample less likely to be passed off as final. It sits on top of the existing content rather than replacing it. A good watermark is noticeable without making the page hard to read, and it is applied only to the pages that need it. This guide covers the choices that matter: what the mark says, how strong it looks, where it sits, and what it can and cannot protect.",
  sections: [
    {
      heading: "Decide what the mark should say",
      paragraphs: [
        "Start with the shortest label that does the job. DRAFT, SAMPLE and CONFIDENTIAL are common because they are understood at a glance. A logo works when the document represents your business, but a small image can become blurred if it is stretched across a large page.",
        "Write the mark as you want readers to see it, including capital letters and spacing. The tool will place the same text on every page you select, so a long sentence repeated across a report quickly becomes noise. If the document will be translated, check that the word still makes sense in the language of the reader.",
      ],
    },
    {
      heading: "Keep the page readable",
      paragraphs: [
        "Opacity is the setting that matters most. A low value leaves the mark in the background and keeps body text easy to follow. A higher value makes the label obvious but can compete with small print or a dark photograph. If you are unsure, choose a softer value and look at a page with dense text before increasing it.",
        "Position is the second choice. The centre of the page is hard to miss and suits a short draft label. A corner is quieter and suits a logo or a date. A tiled pattern covers more of the page and is useful for samples, but it can be distracting on tables. Font size, colour and rotation work together with opacity, so change one setting at a time and preview the result.",
      ],
    },
    {
      heading: "Choose which pages receive the mark",
      paragraphs: [
        "You do not have to watermark every page. Use all pages when the whole document is a draft. Use odd or even pages when you want a lighter touch on a long file, and a custom range when only an appendix or a set of samples should carry the label. A range such as 1, 4-6 means the first, fourth, fifth and sixth pages of the PDF, counting from the beginning of the file.",
        "Think about blank pages and cover sheets. A mark on a cover can look deliberate, while the same mark on an empty back page may look like a mistake. Check the page count before you apply the change, especially if the document was assembled from several sources.",
      ],
    },
    {
      heading: "Preview, then check the download",
      paragraphs: [
        "The tool creates a preview of the first page after the settings are applied. Use it to confirm the mark is present and facing the right way, then download the PDF and open it fully. Look at one page with paragraphs, one with an image, and one with a table. A setting that looks fine on a cover can overwhelm a busy page.",
        "If the PDF will be printed, check a black-and-white print preview too. Light colours can disappear on paper, and dark ones can obscure text. Links underneath the mark should still be clickable, because a watermark is a separate layer over the page rather than a replacement for its contents.",
      ],
    },
    {
      heading: "What a watermark does not do",
      paragraphs: [
        "A watermark is a visual label, not encryption. It does not stop someone from copying the text, taking a screenshot, or removing the mark from a copy they control. For access control, use a password-protected PDF as well. For sensitive information, think carefully about whether the document should be shared at all.",
        "Adding a mark does not change the words beneath it, and it is not a claim of ownership over copyrighted material. Only label documents you are allowed to edit. The file is marked inside your browser tab and is not uploaded to our servers, so the document stays on your device throughout.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do I add a watermark to a PDF for free?",
      answer:
        "Open the Add Watermark to PDF tool, choose text or an image, set the size, colour and opacity, pick the pages, then preview and download. The work happens in your browser with no sign-up.",
    },
    {
      question: "What opacity should I use?",
      answer:
        "Start low, around a light background mark, and increase it only if the label is hard to notice. Check a text-heavy page before you settle on a value.",
    },
    {
      question: "Can I use my own logo?",
      answer:
        "Yes. Image mode accepts a PNG or JPG logo. Use a simple, high-contrast image so it stays clear at the size you choose.",
    },
    {
      question: "Can I watermark only some pages?",
      answer:
        "Yes. Choose all pages, odd pages, even pages, or a custom range such as 2, 5-7. Page numbers start at 1 for the PDF you selected.",
    },
    {
      question: "Does a watermark stop people copying my PDF?",
      answer:
        "No. It is a visible label, not security. Use password protection if you need to restrict opening or printing, and remember that no digital control can prevent every screenshot.",
    },
    {
      question: "Will the watermark change the text underneath?",
      answer:
        "No. It is placed over the existing page. The original words, images and links remain in place.",
    },
    {
      question: "Are my files uploaded?",
      answer:
        "No. The PDF and any logo you add are processed in your browser tab and are not sent to our servers.",
    },
  ],
  relatedTools: ["watermark-pdf", "remove-watermark-pdf", "protect-pdf", "page-numbers-pdf", "compress-pdf"],
  updated: "2026-11-29",
};
