import type { Metadata } from "next";
import { MediaKit } from "@/components/MediaKit";
import { buildMetadata } from "@/lib/metadata";

// Unlisted page for the OCTA team: not in the menu, the sitemap or search engines.
export const metadata: Metadata = buildMetadata({
  path: "/media/",
  title: "Social Media Kit",
  description: "Pictures, captions and brochures for OCTA's Instagram and Facebook posts.",
  noindex: true,
});

export default function MediaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="kicker text-flare">For the OCTA team</p>
      <h1 className="mt-3 font-display text-[clamp(2.2rem,8vw,4rem)] leading-none">Social media kit</h1>
      <p className="mt-3 text-sm text-ink-soft">Everything for Instagram and Facebook in one place. Open this page on your phone.</p>
      <div className="mt-8"><MediaKit /></div>
    </div>
  );
}
