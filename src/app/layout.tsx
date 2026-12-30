import type { Metadata, Viewport } from "next";
import "@/vendor/innvt/web/styles/design-tokens.css";
import "@/vendor/innvt/web/styles/innvt-surfaces.css";
import "@/styles/kanakkupilla-theme.css";
import "@/styles/globals.css";
import { SiteShell } from "@/components/SiteShell";
import { IS_PREVIEW_HOST, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  robots: IS_PREVIEW_HOST ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
