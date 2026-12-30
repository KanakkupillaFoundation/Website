import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { PrimaryNavigation } from "@/components/PrimaryNavigation";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header-bar innvt-glass">
        <div className="site-header">
          <Link className="brand" href="/" aria-label={`${siteConfig.name} home`}>
            <BrandMark />
            {siteConfig.name}
          </Link>
          <PrimaryNavigation />
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <span>{siteConfig.name}</span>
        <Link className="text-link" href="/privacy">Privacy policy — draft</Link>
      </footer>
    </div>
  );
}
