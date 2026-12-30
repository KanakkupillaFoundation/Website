import { describe, it } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFileSync(path.join(repoRoot, rel), "utf8");
const readBytes = (rel) => fs.readFileSync(path.join(repoRoot, rel));

describe("Website Innvt Web token & Frosted Blurred Glass alignment", () => {
  it("matches vendored Framework web token, surface, and metric hashes and byte sizes", () => {
    const manifest = JSON.parse(read("src/vendor/innvt/source-manifest.json"));
    assert.equal(manifest.files.length, 3);
    for (const entry of manifest.files) {
      const buf = readBytes(path.join("src/vendor/innvt", entry.path));
      const actualSha = crypto.createHash("sha256").update(buf).digest("hex");
      const actualLf = buf.toString("utf8").split("\n").length - 1;
      assert.equal(buf.length, entry.bytes, `${entry.path} byte size mismatch`);
      assert.equal(actualSha, entry.sha256, `${entry.path} SHA-256 mismatch`);
      assert.equal(actualLf, entry.LF, `${entry.path} LF count mismatch`);
    }
  });

  it("exposes Light/Dark Frosted Blurred Glass tokens, 24px blur radius, and accessible fallbacks", () => {
    const tokens = read("src/vendor/innvt/web/styles/design-tokens.css");
    const surfaces = read("src/vendor/innvt/web/styles/innvt-surfaces.css");
    const theme = read("src/styles/kanakkupilla-theme.css");

    assert.match(tokens, /--innvt-glass-blur-radius:\s*24px;/);
    assert.match(tokens, /--innvt-glass:\s*#ffffffa3;/);
    assert.match(tokens, /--innvt-glass:\s*#0f1117a3;/);
    assert.match(tokens, /--innvt-foldable-hinge-gap:\s*24px;/);
    assert.match(tokens, /--innvt-spatial-window-radius:\s*32px;/);
    assert.match(tokens, /--innvt-watch-min-touch-compact:\s*40px;/);
    assert.match(tokens, /\[data-material="solid"\]/);
    assert.match(tokens, /@media\s*\(prefers-reduced-transparency:\s*reduce\)/);
    assert.match(tokens, /\[data-contrast="high"\]/);
    assert.match(tokens, /@media\s*\(forced-colors:\s*active\)/);

    assert.match(surfaces, /\.innvt-glass\s*\{[^}]*backdrop-filter:\s*blur\(var\(--innvt-glass-blur-radius\)\)/s);
    assert.match(surfaces, /\[data-material="solid"\]\s*\.innvt-glass/);
    assert.match(surfaces, /prefers-reduced-transparency:\s*reduce/);
    assert.match(surfaces, /forced-colors:\s*active/);

    // Root product adapter must not overwrite --innvt-glass property definitions.
    assert.doesNotMatch(theme, /--innvt-glass\s*:/);
  });

  it("imports innvt-surfaces after design-tokens and wires innvt-glass without opaque overrides", () => {
    const layout = read("src/app/layout.tsx");
    const tokensIdx = layout.indexOf("@/vendor/innvt/web/styles/design-tokens.css");
    const surfacesIdx = layout.indexOf("@/vendor/innvt/web/styles/innvt-surfaces.css");
    const themeIdx = layout.indexOf("@/styles/kanakkupilla-theme.css");
    const globalsIdx = layout.indexOf("@/styles/globals.css");

    assert.ok(tokensIdx >= 0 && surfacesIdx > tokensIdx && themeIdx > surfacesIdx && globalsIdx > themeIdx);

    const shell = read("src/components/SiteShell.tsx");
    const home = read("src/app/(marketing)/page.tsx");
    const notFound = read("src/app/not-found.tsx");
    const globals = read("src/styles/globals.css");

    assert.match(shell, /className="site-header-bar innvt-glass"/);
    assert.match(shell, /Privacy policy — draft/);
    assert.match(home, /className="local-first-card innvt-glass ledger-preview"/);
    assert.match(home, /className="feature-card innvt-glass"/);
    assert.match(home, /className="development-panel innvt-glass stack"/);
    assert.match(home, /SYNTHETIC EXAMPLE/);
    assert.match(home, /In development/);
    assert.match(notFound, /recovery-page/);

    // Frosted card classes must inherit var(--innvt-glass) rather than forcing var(--innvt-surface).
    assert.doesNotMatch(globals, /\.local-first-card\s*\{[^}]*background:\s*var\(--innvt-surface\)/s);
    assert.doesNotMatch(globals, /\.feature-card\s*\{[^}]*background:\s*var\(--innvt-surface\)/s);
    assert.doesNotMatch(globals, /\.development-panel\s*\{[^}]*background:\s*var\(--innvt-surface\)/s);
  });

  it("enforces responsive reflow invariants across 320px, 390px, 768px, and 1440px viewports", () => {
    const tokens = read("src/vendor/innvt/web/styles/design-tokens.css");
    const globals = read("src/styles/globals.css");

    // Breakpoint and max-width token invariants anchoring 320/390/768/1440px adaptation.
    assert.match(tokens, /--innvt-compact-breakpoint:\s*600px;/);
    assert.match(tokens, /--innvt-expanded-breakpoint:\s*960px;/);
    assert.match(tokens, /--innvt-content-max-width:\s*1120px;/);

    // Viewport-safe container sizing and overflow guards preventing horizontal scroll at 320px/390px/768px/1440px.
    assert.match(globals, /\*\s*\{\s*box-sizing:\s*border-box;\s*\}/);
    assert.match(globals, /\.site-header,\s*\.site-footer,\s*\.page-section\s*\{[^}]*width:\s*min\(var\(--innvt-content-max-width\),\s*calc\(100%\s*-\s*32px\)\);/s);
    assert.match(globals, /\.product-page\s*\{\s*min-width:\s*0;\s*\}/);
    assert.match(globals, /\.product-hero\s*>\s*\*,\s*\.feature-card\s*\{\s*min-width:\s*0;\s*\}/);
    assert.match(globals, /h1,\s*h2,\s*h3,\s*p\s*\{\s*overflow-wrap:\s*anywhere;\s*\}/);
    assert.match(globals, /\.ledger-preview-table\s*\{[^}]*width:\s*100%;[^}]*table-layout:\s*fixed;/s);
    assert.match(globals, /\.ledger-preview-table\s+td\s*\{[^}]*font-variant-numeric:\s*tabular-nums;/s);
    assert.match(globals, /\.nav-links\s*\{[^}]*flex-wrap:\s*wrap;/s);
    assert.match(globals, /\.hero-actions\s*\{[^}]*flex-wrap:\s*wrap;/s);

    // 768px tablet reflow: below 960px collapses multi-column hero into single column with readable max-width.
    const tabletIdx = globals.indexOf("@media (max-width: 960px)");
    const mobileIdx = globals.indexOf("@media (max-width: 720px)");
    assert.ok(tabletIdx >= 0 && mobileIdx > tabletIdx);
    const tabletBlock = globals.slice(tabletIdx, mobileIdx);
    const mobileBlock = globals.slice(mobileIdx);

    assert.match(tabletBlock, /\.product-hero\s*\{\s*grid-template-columns:\s*1fr;/);
    assert.match(tabletBlock, /\.local-first-card\s*\{\s*max-width:\s*680px;\s*\}/);

    // 320px and 390px phone reflow: below 720px stacks header/footer, collapses feature grid to 1fr, clamps h1.
    assert.match(mobileBlock, /\.site-header,\s*\.site-footer\s*\{[^}]*flex-direction:\s*column;/s);
    assert.match(mobileBlock, /\.feature-grid\s*\{\s*grid-template-columns:\s*1fr;\s*\}/);
    assert.match(mobileBlock, /\.product-hero\s+h1\s*\{\s*font-size:\s*clamp\(2rem,\s*9\.25vw,\s*2\.25rem\);/);
  });

  it("enforces >=48px tap targets, focus indicators, reduced-motion, and aria-current cues", () => {
    const tokens = read("src/vendor/innvt/web/styles/design-tokens.css");
    const surfaces = read("src/vendor/innvt/web/styles/innvt-surfaces.css");
    const globals = read("src/styles/globals.css");

    assert.match(tokens, /--innvt-min-touch-size:\s*48px;/);
    for (const selector of [".brand", ".nav-links a", ".text-link", ".action-link"]) {
      const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.match(globals, new RegExp(`${escaped}\\s*\\{[^}]*min-height:\\s*var\\(--innvt-min-touch-size\\);`, "s"),
        `${selector} must enforce --innvt-min-touch-size (48px)`);
    }
    assert.match(surfaces, /\.innvt-button\s*\{[^}]*min-width:\s*var\(--innvt-min-touch-size\);[^}]*min-height:\s*var\(--innvt-min-touch-size\);/s);
    assert.match(surfaces, /\.innvt-input\s*\{[^}]*min-height:\s*var\(--innvt-min-touch-size\);/s);

    // Keyboard focus-visible and current-page high-contrast / forced-colors rules.
    assert.match(globals, /a:focus-visible,\s*\[tabindex="-1"\]:focus-visible\s*\{[^}]*outline:\s*3px solid var\(--innvt-focus\);[^}]*outline-offset:\s*4px;/s);
    assert.match(globals, /\.nav-links\s+a\[aria-current="page"\]:not\(\[aria-disabled="true"\]\)/);
    assert.match(globals, /:root\[data-contrast="high"\]\s+\.nav-links\s+a\[aria-current="page"\]::after/);
    assert.match(globals, /@media\s*\(forced-colors:\s*active\)\s*\{[^}]*\.nav-links\s+a\[aria-current="page"\]::after\s*\{\s*border-color:\s*CanvasText;\s*\}/s);
    assert.match(surfaces, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^}]*\.innvt-glass,\s*\.innvt-button,\s*\.innvt-progress-fill[^}]*\{\s*transition:\s*none;\s*animation:\s*none;\s*\}/s);
  });

  it("satisfies WCAG 2.1 AA contrast ratios across Light, Dark, Glass, and High-Contrast tokens", () => {
    const tokens = read("src/vendor/innvt/web/styles/design-tokens.css");
    const theme = read("src/styles/kanakkupilla-theme.css");

    const parseVars = (block) => {
      const map = new Map();
      for (const m of block.matchAll(/(--innvt-[a-z-]+):\s*(#[0-9a-fA-F]{6,8});/g)) {
        map.set(m[1], m[2].toLowerCase());
      }
      return map;
    };
    const hexToRgb = (hex) => {
      const clean = hex.replace("#", "");
      const r = parseInt(clean.slice(0, 2), 16);
      const g = parseInt(clean.slice(2, 4), 16);
      const b = parseInt(clean.slice(4, 6), 16);
      const a = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    };
    const compositeOver = (fgHex, bgHex) => {
      const fg = hexToRgb(fgHex);
      const bg = hexToRgb(bgHex);
      return {
        r: Math.round(fg.r * fg.a + bg.r * (1 - fg.a)),
        g: Math.round(fg.g * fg.a + bg.g * (1 - fg.a)),
        b: Math.round(fg.b * fg.a + bg.b * (1 - fg.a)),
      };
    };
    const luminance = ({ r, g, b }) => {
      const ch = [r, g, b].map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
    };
    const contrast = (fg, bg) => {
      const l1 = luminance(fg);
      const l2 = luminance(bg);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };

    const lightTheme = parseVars(theme.slice(theme.indexOf(":root:not([data-contrast=\"high\"])"), theme.indexOf("@media (prefers-color-scheme: dark)")));
    const darkTheme = parseVars(theme.slice(theme.indexOf(":root[data-appearance=\"dark\"]:not([data-contrast=\"high\"])")));
    const lightGlassHex = tokens.match(/:root,\s*\[data-appearance="light"\]\s*\{[^}]*--innvt-glass:\s*(#[0-9a-fA-F]{8});/s)[1];
    const darkGlassHex = tokens.match(/\[data-appearance="dark"\]\s*\{[^}]*--innvt-glass:\s*(#[0-9a-fA-F]{8});/s)[1];

    const lightGlassBg = compositeOver(lightGlassHex, lightTheme.get("--innvt-background"));
    const darkGlassBg = compositeOver(darkGlassHex, darkTheme.get("--innvt-background"));

    const textPairs = [
      ["Light text / background", hexToRgb(lightTheme.get("--innvt-text")), hexToRgb(lightTheme.get("--innvt-background"))],
      ["Light secondary / background", hexToRgb(lightTheme.get("--innvt-secondary-text")), hexToRgb(lightTheme.get("--innvt-background"))],
      ["Light muted / background", hexToRgb(lightTheme.get("--innvt-muted-text")), hexToRgb(lightTheme.get("--innvt-background"))],
      ["Light text / Frosted Glass", hexToRgb(lightTheme.get("--innvt-text")), lightGlassBg],
      ["Light secondary / Frosted Glass", hexToRgb(lightTheme.get("--innvt-secondary-text")), lightGlassBg],
      ["Light text / surface", hexToRgb(lightTheme.get("--innvt-text")), hexToRgb(lightTheme.get("--innvt-surface"))],
      ["Light on-accent / accent", hexToRgb(lightTheme.get("--innvt-on-accent")), hexToRgb(lightTheme.get("--innvt-accent"))],
      ["Dark text / background", hexToRgb(darkTheme.get("--innvt-text")), hexToRgb(darkTheme.get("--innvt-background"))],
      ["Dark secondary / background", hexToRgb(darkTheme.get("--innvt-secondary-text")), hexToRgb(darkTheme.get("--innvt-background"))],
      ["Dark muted / background", hexToRgb(darkTheme.get("--innvt-muted-text")), hexToRgb(darkTheme.get("--innvt-background"))],
      ["Dark text / Frosted Glass", hexToRgb(darkTheme.get("--innvt-text")), darkGlassBg],
      ["Dark secondary / Frosted Glass", hexToRgb(darkTheme.get("--innvt-secondary-text")), darkGlassBg],
      ["Dark text / surface", hexToRgb(darkTheme.get("--innvt-text")), hexToRgb(darkTheme.get("--innvt-surface"))],
      ["Dark on-accent / accent", hexToRgb(darkTheme.get("--innvt-on-accent")), hexToRgb(darkTheme.get("--innvt-accent"))],
    ];
    for (const [label, fg, bg] of textPairs) {
      const ratio = contrast(fg, bg);
      assert.ok(ratio >= 4.5, `${label} WCAG AA contrast ratio ${ratio.toFixed(2)} < 4.50`);
    }

    // Focus indicators require >= 3.0:1 against surrounding backgrounds (WCAG 2.1 1.4.11).
    assert.ok(contrast(hexToRgb(lightTheme.get("--innvt-focus")), hexToRgb(lightTheme.get("--innvt-background"))) >= 3.0);
    assert.ok(contrast(hexToRgb(lightTheme.get("--innvt-focus")), lightGlassBg) >= 3.0);
    assert.ok(contrast(hexToRgb(darkTheme.get("--innvt-focus")), hexToRgb(darkTheme.get("--innvt-background"))) >= 3.0);
    assert.ok(contrast(hexToRgb(darkTheme.get("--innvt-focus")), darkGlassBg) >= 3.0);
  });

  it("preserves landmark hierarchy, skip-link, synthetic/draft disclosures, and zero false capabilities", () => {
    const layout = read("src/app/layout.tsx");
    const shell = read("src/components/SiteShell.tsx");
    const nav = read("src/components/PrimaryNavigation.tsx");
    const home = read("src/app/(marketing)/page.tsx");
    const privacy = read("src/app/(legal)/privacy/page.tsx");
    const notFound = read("src/app/not-found.tsx");
    const site = read("src/config/site.ts");

    assert.match(layout, /<html lang="en">/);
    assert.match(shell, /<a className="skip-link" href="#main-content">Skip to content<\/a>/);
    assert.match(shell, /<header className="site-header-bar innvt-glass">/);
    assert.match(shell, /<footer className="site-footer">/);
    assert.match(nav, /<nav className="nav-links" aria-label="Primary">/);
    assert.match(nav, /aria-current=\{pathname === href \? "page" : undefined\}/);
    for (const href of ["\"/\"", "\"/#workflow\"", "\"/#local-data\"", "\"/privacy\""]) {
      assert.ok(nav.includes(href), `PrimaryNavigation must include ${href}`);
    }

    // Every page target provides the #main-content landmark with single-document h1.
    for (const [name, src] of [["home", home], ["privacy", privacy], ["notFound", notFound]]) {
      assert.match(src, /<main id="main-content" tabIndex=\{-1\}/, `${name} missing #main-content landmark`);
      assert.equal((src.match(/<h1[\s>]/g) ?? []).length, 1, `${name} must declare exactly one <h1>`);
    }

    // Table semantics & honest development/draft disclosures.
    assert.match(home, /<table className="ledger-preview-table" aria-labelledby="ledger-preview-title" aria-describedby="ledger-preview-note">/);
    assert.match(home, /<th scope="col">Example record<\/th>/);
    assert.match(home, /<th scope="col">Illustrative amount<\/th>/);
    assert.match(home, /<th scope="row">/);
    assert.match(home, /Synthetic entries, not your data or an App screenshot\./);
    assert.match(home, /no public download\s+offered here/s);
    assert.match(privacy, /Draft policy · In development/);
    assert.match(privacy, /This policy is unfinished/);
    assert.match(site, /Kanakkupilla is in development/);

    const allVisitorCopy = [shell, nav, home, privacy, notFound, site].join("\n");
    for (const forbidden of [
      /download now/i,
      /sign up now/i,
      /connect your bank/i,
      /cloud sync is live/i,
      /final legal privacy policy/i,
      /powered by ai assistant/i,
    ]) {
      assert.doesNotMatch(allVisitorCopy, forbidden, `Forbidden overclaim matched: ${forbidden}`);
    }
  });

  it("configures Next.js 16.5.3 standalone Showcase runtime, /api/health, Dockerfile, and Apache-2.0 governance", () => {
    const pkg = JSON.parse(read("package.json"));
    const nextConfig = read("next.config.ts");
    const health = read("src/app/api/health/route.ts");
    const dockerfile = read("Dockerfile");
    const license = read("LICENSE");
    const security = read("SECURITY.md");
    const codeowners = read(".github/CODEOWNERS");

    assert.equal(pkg.dependencies.next, "16.5.3");
    assert.equal(pkg.dependencies.react, "19.2.4");
    assert.equal(pkg.dependencies["react-dom"], "19.2.4");
    assert.equal(pkg.devDependencies["eslint-config-next"], "16.5.3");
    assert.equal(pkg.scripts.build, "next build --webpack");

    assert.match(nextConfig, /output:\s*"standalone"/);
    assert.match(nextConfig, /poweredByHeader:\s*false/);
    assert.match(nextConfig, /Content-Security-Policy/);

    assert.match(health, /service:\s*"kanakkupilla-website"/);
    assert.match(health, /ok:\s*true/);
    assert.match(health, /"Cache-Control":\s*"no-store"/);

    assert.match(dockerfile, /FROM node:22-alpine/);
    assert.match(dockerfile, /--gid 1001/);
    assert.match(dockerfile, /--uid 1001/);
    assert.match(dockerfile, /\/api\/health/);

    assert.match(license, /Apache License/);
    assert.match(license, /KanakkupillaFoundation/);
    assert.match(security, /NSA CNSA 2\.0/);
    assert.match(codeowners, /\*\s+@jirankurian/);
    assert.doesNotMatch(codeowners, /A0018-CYB/);
  });
});
