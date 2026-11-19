import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/services";
import ServicePageTemplate from "@/components/service-page/ServicePageTemplate";

export const metadata: Metadata = pageMetadata({
  path: "/proposal-writing/",
  title: "Proposal Writing Services | CPA-DMV",
  description:
    "Professional RFP, RFI, and RFQ proposal writing support for businesses and government contractors, including proposal development, editing, and compliance reviews.",
});

export default function ProposalWritingPage() {
  const service = getServiceBySlug("proposal-writing")!;
  return <ServicePageTemplate service={service} />;
}
