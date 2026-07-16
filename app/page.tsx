import type { Metadata } from "next";
import { SarahFernProposalPage } from "@/components/knox/sarah-fern-proposal-page";

export const metadata: Metadata = {
  title: "Knox Signature - Sarah & Fern Proposal",
  description:
    "A Knox Signature wedding proposal for Sarah and Fern at Clark Gardens.",
  openGraph: {
    title: "Knox Signature - Sarah & Fern Proposal",
    description: "A ceremony and reception experience designed for Sarah and Fern.",
    images: ["/ks-social-cover.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Knox Signature - Sarah & Fern Proposal",
    description: "A ceremony and reception experience designed for Sarah and Fern.",
    images: ["/ks-social-cover.png"],
  },
};

export default function Page() {
  return (
    <main>
      <SarahFernProposalPage />
    </main>
  );
}
