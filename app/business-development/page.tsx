import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/services";
import ServicePageTemplate from "@/components/service-page/ServicePageTemplate";

export const metadata: Metadata = pageMetadata({
  path: "/business-development/",
  title: "Business Development Services | CPA-DMV",
  description:
    "Strategic business development, market research, opportunity identification, partnerships, and growth support for businesses and government contractors.",
});

export default function BusinessDevelopmentPage() {
  const service = getServiceBySlug("business-development")!;
  return <ServicePageTemplate service={service} />;
}
