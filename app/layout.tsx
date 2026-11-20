
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActionButton from "@/components/shared/FloatingActionButton";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cpa-dmv.com"),

  title: {
    default: "CPA-DMV | Accounting, Tax & Whole Life Services",
    template: "%s | CPA-DMV",
  },
  description:
    "Accounting, tax, bookkeeping, payroll, business advisory, counselling, conflict resolution and mediation services for clients across the United States.",

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "CPA-DMV",
    title: "CPA-DMV | Accounting, Tax & Whole Life Services",
    description:
      "Accounting, tax, bookkeeping, payroll, business advisory, counselling, conflict resolution and mediation services for clients across the United States.",
    url: "https://cpa-dmv.com/",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body suppressHydrationWarning className="min-h-screen flex flex-col">

        {/* Google Tag Manager - noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KMRFFBLL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActionButton />

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event:'gtm.js'
              });
              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KMRFFBLL');
          `}
        </Script>

        <Script id="remove-extension-hydration-attributes" strategy="beforeInteractive">
          {`(() => {
            const isExtensionError = (event) => {
              const filename = typeof event?.filename === "string" ? event.filename : "";
              const errorStack = typeof event?.error?.stack === "string" ? event.error.stack : "";
              const reasonStack = typeof event?.reason?.stack === "string" ? event.reason.stack : "";
              return filename.startsWith("chrome-extension://") ||
                errorStack.includes("chrome-extension://") ||
                reasonStack.includes("chrome-extension://");
            };

            const ignoreExtensionError = (event) => {
              if (!isExtensionError(event)) return;
              event.preventDefault();
              event.stopImmediatePropagation();
            };

            window.addEventListener("error", ignoreExtensionError, true);
            window.addEventListener("unhandledrejection", ignoreExtensionError, true);

            const clean = (root) => {
              if (!(root instanceof Element)) return;
              const elements = [root, ...root.querySelectorAll("*")];
              for (const element of elements) {
                element.removeAttribute("bis_skin_checked");
                for (const attribute of [...element.attributes]) {
                  if (attribute.name.startsWith("__processed_")) {
                    element.removeAttribute(attribute.name);
                  }
                }
              }
            };

            clean(document.documentElement);
            const observer = new MutationObserver((mutations) => {
              for (const mutation of mutations) {
                if (mutation.type === "attributes") clean(mutation.target);
                for (const node of mutation.addedNodes) clean(node);
              }
            });
            observer.observe(document.documentElement, {
              attributes: true,
              childList: true,
              subtree: true,
            });
            window.addEventListener("load", () => {
              clean(document.documentElement);
              window.setTimeout(() => observer.disconnect(), 1500);
            }, { once: true });
          })();`}
        </Script>
      </body>
    </html>
  );
}
