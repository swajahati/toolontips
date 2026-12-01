import type { Metadata } from "next";
import { ProsePage } from "@/components/content/ProsePage";
import { editorialPolicyContent } from "@/content/pages/editorial-policy";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: editorialPolicyContent.title,
  description: editorialPolicyContent.description,
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return <ProsePage content={editorialPolicyContent} path="/editorial-policy" />;
}
