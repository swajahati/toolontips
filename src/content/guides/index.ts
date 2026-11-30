import { addWatermarkToPdfGuide } from "./add-watermark-to-pdf";
import { docxToPdfGuide } from "./docx-to-pdf-guide";
import { compareTwoPdfVersionsGuide } from "./compare-two-pdf-versions";
import { compressPdfWithoutLosingTextGuide } from "./compress-pdf-without-losing-text";
import { makeScannedPdfSearchableGuide } from "./make-scanned-pdf-searchable";
import { mergeAndSplitPdfsGuide } from "./merge-and-split-pdfs";
import { organizePdfPagesGuide } from "./organize-pdf-pages";
import { rotatePdfPagesGuide } from "./rotate-pdf-pages";
import { pdfPasswordSafetyGuide } from "./pdf-password-safety";
import { pdfTablesToExcelGuide } from "./pdf-tables-to-excel";
import { removeSimpleTextWatermarkGuide } from "./remove-simple-text-watermark";
import { signPdfInBrowserGuide } from "./sign-a-pdf-in-your-browser";
import type { GuideContent } from "./types";

export const guides: GuideContent[] = [
  pdfPasswordSafetyGuide,
  compressPdfWithoutLosingTextGuide,
  organizePdfPagesGuide,
  rotatePdfPagesGuide,
  mergeAndSplitPdfsGuide,
  signPdfInBrowserGuide,
  removeSimpleTextWatermarkGuide,
  addWatermarkToPdfGuide,
  compareTwoPdfVersionsGuide,
  makeScannedPdfSearchableGuide,
  pdfTablesToExcelGuide,
  docxToPdfGuide,
];

export function getGuideBySlug(slug: string): GuideContent | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function getOtherGuides(slug: string, limit = 3): GuideContent[] {
  const currentTools = new Set(getGuideBySlug(slug)?.relatedTools ?? []);

  return guides
    .filter((guide) => guide.slug !== slug)
    .map((guide) => ({
      guide,
      sharedTools: guide.relatedTools.filter((toolSlug) => currentTools.has(toolSlug)).length,
    }))
    .sort((a, b) => b.sharedTools - a.sharedTools)
    .slice(0, limit)
    .map(({ guide }) => guide);
}
