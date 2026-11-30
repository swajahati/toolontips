import { tools } from "@/config/tools";
import type { Tool } from "@/types";

const curated: Record<string, string[]> = {
  "merge-pdf": ["compress-pdf", "organize-pdf", "sign-pdf"],
  "compress-pdf": ["merge-pdf", "organize-pdf", "protect-pdf"],
  "split-pdf": ["merge-pdf", "organize-pdf", "compress-pdf"],
  "jpg-to-pdf": ["compress-pdf", "merge-pdf", "organize-pdf"],
  "pdf-to-jpg": ["jpg-to-pdf", "compress-image", "convert-image"],
  "watermark-pdf": ["protect-pdf", "compress-pdf", "sign-pdf"],
  "remove-watermark-pdf": ["watermark-pdf", "compress-pdf", "protect-pdf"],
  "organize-pdf": ["rotate-pdf", "split-pdf", "compress-pdf"],
  "sign-pdf": ["compress-pdf", "protect-pdf", "page-numbers-pdf"],
  "compare-pdf": ["merge-pdf", "split-pdf", "compress-pdf"],
  "ocr-pdf": ["pdf-to-excel", "compress-pdf", "split-pdf"],
  "word-to-pdf": ["compress-pdf", "sign-pdf", "protect-pdf"],
  "pdf-to-excel": ["ocr-pdf", "compress-pdf", "split-pdf"],
  "unlock-pdf": ["protect-pdf", "sign-pdf", "compress-pdf"],
  "protect-pdf": ["sign-pdf", "compress-pdf", "watermark-pdf"],
  "page-numbers-pdf": ["organize-pdf", "sign-pdf", "compress-pdf"],
  "rotate-pdf": ["organize-pdf", "compress-pdf", "split-pdf"],
  "compress-image": ["resize-image", "convert-image", "crop-image"],
  "resize-image": ["compress-image", "crop-image", "convert-image"],
  "convert-image": ["compress-image", "resize-image", "jpg-to-pdf"],
  "crop-image": ["resize-image", "compress-image", "convert-image"],
  "photo-editor": ["compress-image", "resize-image", "convert-image"],
  "passport-photo-maker": ["resize-image", "compress-image", "convert-image"],
  "qr-code-generator": ["password-generator", "base64-url-encoder", "json-formatter"],
  "invoice-generator": ["vat-gst-calculator", "compound-interest-calculator", "password-generator"],
};

function fallback(tool: Tool): string[] {
  return tools
    .filter(
      (candidate) =>
        candidate.categorySlug === tool.categorySlug && candidate.slug !== tool.slug,
    )
    .slice(0, 3)
    .map((candidate) => candidate.slug);
}

export function getNextSteps(tool: Tool): Tool[] {
  const slugs = curated[tool.slug] ?? fallback(tool);
  return slugs
    .map((slug) => tools.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is Tool => Boolean(candidate))
    .slice(0, 3);
}
