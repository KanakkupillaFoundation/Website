import Link from "next/link";

const plannedWorkflows = [
  {
    title: "Keep everyday records together",
    description:
      "Plan to record income, expenses and transfers, then review the amount, account, category and date before confirming a local record.",
  },
  {
    title: "Make room for what is coming",
    description:
      "Budgets, subscriptions, EMIs and savings goals belong to the planned household workflow.",
  },
  {
    title: "See the wider picture",
    description:
      "The intended scope brings records, assets and liabilities into reports and a reconciled view of net worth.",
  },
] as const;

const illustrativeRecords = [
  { name: "Salary", detail: "Income · 01 Aug 2026", amount: "+₹35,000.00" },
  { name: "Groceries", detail: "Expense · 02 Aug 2026", amount: "−₹1,250.00" },
  { name: "Electricity", detail: "Expense · 03 Aug 2026", amount: "−₹980.00" },
] as const;

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="product-page">
      <section className="product-hero page-section" aria-labelledby="product-title">
        <div className="stack">
          <div className="hero-metadata">
            <p className="development-label">In development</p>
            <p className="eyebrow">Local household finance for India</p>
          </div>
          <h1 id="product-title">Household money, easier to follow.</h1>
          <p className="lede">
            A clearer place for everyday records, upcoming bills and household
            plans — designed to stay on your device.
          </p>
          <div className="hero-actions">
            <a className="action-link" href="#workflow">See how it works</a>
            <a className="text-link" href="#development">Development status</a>
          </div>
        </div>
        <aside className="local-first-card innvt-glass ledger-preview" aria-labelledby="ledger-preview-title">
          <p className="eyebrow">Planned local ledger · SYNTHETIC EXAMPLE</p>
          <h2 id="ledger-preview-title">Everyday records, in one place.</h2>
          <table className="ledger-preview-table" aria-labelledby="ledger-preview-title" aria-describedby="ledger-preview-note">
            <thead>
              <tr>
                <th scope="col">Example record</th>
                <th scope="col">Illustrative amount</th>
              </tr>
            </thead>
            <tbody>
              {illustrativeRecords.map((record) => (
                <tr key={record.name}>
                  <th scope="row">
                    {record.name}
                    <span className="ledger-record-detail">{record.detail}</span>
                  </th>
                  <td>{record.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p id="ledger-preview-note" className="caption">
            Synthetic entries, not your data or an App screenshot.
          </p>
        </aside>
      </section>

      <section id="workflow" className="page-section product-section" aria-labelledby="workflow-title">
        <div className="section-heading stack">
          <p className="eyebrow">Planned workflows</p>
          <h2 id="workflow-title">From everyday records to bigger plans.</h2>
          <p className="section-intro">
            These describe the intended first version. Implementation and platform
            acceptance are still in progress.
          </p>
        </div>
        <div className="feature-grid">
          {plannedWorkflows.map((workflow, index) => (
            <article className="feature-card innvt-glass" key={workflow.title}>
              <span className="step-number" aria-hidden="true">0{index + 1}</span>
              <h3>{workflow.title}</h3>
              <p>{workflow.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="local-data" className="page-section product-section" aria-labelledby="local-data-title">
        <div className="section-heading stack">
          <p className="eyebrow">Local data & optional connections</p>
          <h2 id="local-data-title">An offline foundation, with clear boundaries.</h2>
          <p className="section-intro">
            Ordinary local workflows are intended to remain available without a
            network connection or a Kanakkupilla server.
          </p>
        </div>
        <dl className="boundary-list">
          <div>
            <dt>Local records come first</dt>
            <dd>
              The first version is designed to work independently, without a
              Kanakkupilla account or server. This website does not open an
              account, connect to a bank or move money.
            </dd>
          </div>
          <div>
            <dt>Exchange rates are optional</dt>
            <dd>
              Live updates are planned as an optional choice, off by default, with
              a replaceable user-owned provider key and one dated cache of
              indicative rates.
              Manual rates remain the offline fallback; provider updates do not
              rewrite recorded financial facts. These are estimates, not executable
              or historical deal prices. Platform acceptance remains pending.
            </dd>
          </div>
          <div>
            <dt>Connections stay a separate choice</dt>
            <dd>
              Optional service-connection settings are a foundation under development.
              They do not establish AI, cloud synchronization or a required server
              account. No provider request is made by this page.
            </dd>
          </div>
        </dl>
      </section>

      <section id="development" className="page-section product-section" aria-labelledby="development-title">
        <div className="development-panel innvt-glass stack">
          <p className="eyebrow">Development status</p>
          <h2 id="development-title">A work in progress, with a clear first step.</h2>
          <p>
            Implementation covers iOS 18+, iPadOS 18+, Android 12+, macOS 14+,
            and Windows 10+ (Linux desktop is excluded from v1, and extended
            wearable/foldable/spatial form factors follow the v2 roadmap), and
            there is no public download offered here. The workflows above are
            informational personal-finance tracking tools, not financial, tax,
            or investment advice.
          </p>
          <p>
            Our pre-release{" "}
            <Link className="text-link" href="/privacy">Privacy policy — draft</Link>{" "}
            documents encrypted local SQLCipher storage, optional connections,
            and our non-advice disclaimer, with final legal entity and
            effective-date stamping reserved for store publishing.
          </p>
        </div>
      </section>
    </main>
  );
}
