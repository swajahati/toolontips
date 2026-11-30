import type { GuideContent } from "./types";

export const rotatePdfPagesGuide: GuideContent = {
  slug: "rotate-pdf-pages",
  title: "How to Rotate PDF Pages",
  description:
    "Learn how to rotate PDF pages by 90, 180 or 270 degrees, fix sideways scans, and check the saved file before you share it.",
  intro:
    "A sideways page is easy to notice and surprisingly easy to leave unfixed. Someone scans a form in the wrong direction, or one appendix page is inserted as a landscape sheet. The rest of the document is fine, but the reader has to turn their head. Rotating pages is a small structural fix: it changes the direction the page is displayed, not the words or pictures on it. This guide explains how to choose the angle, when to rotate certain pages, and how to confirm the change survived the download.",
  sections: [
    {
      heading: "Work out what is actually wrong",
      paragraphs: [
        "Open the PDF on the device where it will be read most often. A page that looks upright on a monitor can appear sideways on a phone, because some readers ignore the rotation stored in the file. Decide whether the problem affects the whole document, one page, or a photograph taken at a slant.",
        "Page rotation only turns a page in fixed quarter turns. If a sheet was photographed from an angle, the text may run uphill even after you turn it upright. That is a skew problem and needs image correction, not rotation. Recognising the difference saves you from repeating a change that cannot fix the file.",
      ],
    },
    {
      heading: "Pick the angle with a simple test",
      paragraphs: [
        "Ninety and 270 degrees turn portrait into landscape and back again; they are the two directions of a quarter turn. One hundred and eighty degrees keeps the page shape but turns an upside-down page right way up. If you are unsure which quarter turn to choose, imagine turning a printed sheet clockwise or anticlockwise until the text reads normally, then match that direction in the tool.",
        "Avoid rotating the entire document to fix a single page. Applying a quarter turn to a long report can make every correct page sideways. When only one section came from a landscape source, handle those pages separately and leave the rest alone.",
      ],
    },
    {
      heading: "Rotate all pages or only the ones that need it",
      paragraphs: [
        "Use the all-pages setting when the source was fed through a scanner incorrectly and every page shares the same problem. Pick the angle once, run the tool, and download one consistent file. For a mixed document, switch to selected pages and tick the thumbnails that look wrong. The position numbers beside each preview help you find a page deep in the file.",
        "The tool shows previews for the first sixty pages to keep it quick on phones and older laptops. The complete PDF is still processed, including pages beyond the preview. If your document is longer, make your selection from the numbered thumbnails you can see, apply the change, and inspect the downloaded copy for the rest.",
      ],
    },
    {
      heading: "Check the file you downloaded",
      paragraphs: [
        "The preview inside the tool is a helpful first look, but it is not the final test. Download the PDF, open it in a different reader, and scroll through the pages you changed. Check a page with a wide table as well as a plain text page, because landscape pages often look correct in one viewer and cramped in another.",
        "If the document will be printed, open the print preview before sending it to the printer. A correctly rotated file uses the paper more sensibly and makes double-sided printing easier. If the result is still wrong, start again from the original file rather than stacking turn after turn on the downloaded copy.",
      ],
    },
    {
      heading: "Limits and privacy",
      paragraphs: [
        "Rotation writes the new orientation into the PDF, so it is visible wherever the file is opened. It does not edit text, remove margins, crop a page, or repair a skewed scan. Password-protected files need to be unlocked first, and you should only change documents you are allowed to modify.",
        "The file is read and rotated inside your browser tab. It is not uploaded, and nothing is stored by the site. Very large PDFs can take longer because each preview page must be drawn on your device, so keep the tab open until the download appears.",
      ],
    },
  ],
  faqs: [
    {
      question: "How do I rotate a PDF 90 degrees?",
      answer:
        "Choose Rotate all pages or Rotate selected pages, pick 90 degrees, then download the result. Ninety and 270 degrees are the two quarter-turn directions, so check the preview and use the other one if the text reads backwards.",
    },
    {
      question: "Why does my PDF look sideways on my phone but not on my computer?",
      answer:
        "Some readers ignore the rotation stored inside a PDF and display the raw page instead. Open the file in more than one viewer before you decide which angle to apply.",
    },
    {
      question: "Can I rotate only one page?",
      answer:
        "Yes. Choose Rotate selected pages, tick the thumbnail for that page, pick an angle, and run the tool. The other pages stay as they were.",
    },
    {
      question: "What is the difference between 90 and 270 degrees?",
      answer:
        "Both switch between portrait and landscape, but in opposite directions. One turns the page clockwise and the other anticlockwise, so only one will leave the text the right way up.",
    },
    {
      question: "Will rotating change the text or images?",
      answer:
        "No. The page itself is turned. Words, pictures, links and page order stay exactly where they were, and the new orientation is saved in the downloaded PDF.",
    },
    {
      question: "Can this straighten a crooked photo of a page?",
      answer:
        "No. Rotation uses fixed quarter turns. A page photographed at a slant needs image correction before it is placed in a PDF.",
    },
    {
      question: "Is my PDF uploaded?",
      answer:
        "No. Reading, previewing and rotating all happen in your browser tab. The file is never sent to our servers.",
    },
  ],
  relatedTools: ["rotate-pdf", "organize-pdf", "split-pdf", "compress-pdf", "watermark-pdf"],
  updated: "2026-11-29",
};
