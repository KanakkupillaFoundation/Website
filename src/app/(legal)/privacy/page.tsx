import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy (draft)",
  description:
    "Pre-release privacy policy and personal-finance disclaimer for Kanakkupilla covering SQLCipher local storage, optional connections, and local AI.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-section">
      <article className="stack" aria-labelledby="privacy-title">
        <header className="stack">
          <p className="eyebrow">Draft policy · In development</p>
          <h1 id="privacy-title">Privacy policy &amp; financial disclaimer</h1>
          <p className="lede">Kanakkupilla is built around local, offline household finance on your own device — without a mandatory server account, analytics, advertising SDKs, or automatic bank scraping.</p>
        </header>

        <section className="stack" aria-labelledby="privacy-local-records">
          <h2 id="privacy-local-records">1. Data stored locally on your device</h2>
          <p>The App stores profile settings, accounts, ledger entries, income, recurring schedules, budgets, goals, alerts, assets, liabilities, and audit logs locally inside an encrypted SQLCipher database. Wrapping keys are protected by platform native key storage (Apple Keychain WhenUnlockedThisDeviceOnly, Android Keystore AES-GCM, or Windows per-user DPAPI).</p>
          <p>This website does not open an account, connect to a bank, or move money.</p>
        </section>

        <section className="stack" aria-labelledby="privacy-optional-connections">
          <h2 id="privacy-optional-connections">2. Optional connections stay separate</h2>
          <p>Live exchange rates are optional and off by default. If you enable them, the rate provider receives your user-owned API key, the requested base currency, and ordinary connection metadata such as your public IP address. That request includes no household financial records. Manual rates and dated cached estimates support offline use.</p>
          <p>An optional gateway check sends a separately configured access token and ordinary connection metadata to the configured HTTPS gateway (<code>GET /api/v1/capabilities</code>), with redirects and cookies disabled. Saving settings alone makes no request; capability discovery does not transmit financial records or activate cloud synchronization.</p>
        </section>

        <section className="stack" aria-labelledby="privacy-exports-recovery">
          <h2 id="privacy-exports-recovery">3. Encrypted backups, exports, &amp; user control</h2>
          <p>Personal-data JSON exports and PDF/XLSX/CSV reports leave the app sandbox only when you explicitly save them through a native system file picker. JSON exports exclude PIN hashes, SQLCipher keys, FX keys, and gateway tokens, cannot be imported, and are not recovery backups.</p>
          <p>Encrypted <code>.kpbackup</code> files are the separate portable recovery format protected by Argon2id and AES-GCM with a user-supplied recovery password. The project cannot reset a lost recovery password, and device-bound Keychain/Keystore/DPAPI state is not transferred.</p>
        </section>

        <section className="stack" aria-labelledby="privacy-local-ai">
          <h2 id="privacy-local-ai">4. Local intelligence (Ava Core) &amp; supported scope</h2>
          <p>On-device intelligence features are powered locally by Ava Core with strict financial PII masking (PAN, IFSC, Aadhaar, IBAN) and remain opt-in and fail-closed by default. Kanakkupilla v1 targets iOS 18+, iPadOS 18+, Android 12+ (API 31+), macOS 14+, Windows 10 22H2+, and Web; Linux desktop is excluded from v1, and extended wearable, foldable, and spatial form factors follow the v2 roadmap.</p>
        </section>

        <section className="stack" aria-labelledby="privacy-non-advice">
          <h2 id="privacy-non-advice">5. Personal-finance non-advice disclaimer</h2>
          <p>Kanakkupilla is an informational record-keeping and personal budgeting organizer. Nothing shown by the App, its local calculations, or indicative exchange-rate estimates constitutes regulated financial, investment, legal, or tax advice, nor does Kanakkupilla execute payments or banking transactions.</p>
        </section>

        <section className="stack" aria-labelledby="privacy-unfinished-policy">
          <h2 id="privacy-unfinished-policy">This policy is unfinished pending legal entity stamp</h2>
          <p>Under Decision D5, substantive local storage, export, optional network, AI, and non-advice terms are complete here for pre-release review; only the final legal entity registration name and store effective date remain reserved for stamp at store publish ([Legal Entity Name TBD · Effective Date TBD]).</p>
        </section>

        <div className="hero-actions">
          <Link className="action-link" href="/">Return home</Link>
        </div>
      </article>
    </main>
  );
}
