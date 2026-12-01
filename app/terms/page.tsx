import type { Metadata } from "next"
import type { ReactNode } from "react"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TermsToc } from "@/components/site/terms-toc"

export const metadata: Metadata = {
  title: { absolute: "Terms of Service — ION GROUP" },
  description: "Terms of Service for ION GROUP, a Web3 SMM agency.",
  alternates: { canonical: "/terms" },
}

const LAST_UPDATED = "9 October 2026"

type Section = { title: string; body: ReactNode }

const P = ({ children }: { children: ReactNode }) => <p>{children}</p>

const UL = ({ items }: { items: ReactNode[] }) => (
  <ul>
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
)

const OL = ({ items }: { items: ReactNode[] }) => (
  <ol>
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ol>
)

const B = ({ children }: { children: ReactNode }) => <b>{children}</b>

const sections: Section[] = [
  {
    title: "About these Terms",
    body: (
      <>
        <P>
          These Terms govern all services provided by ION GROUP to its clients. They apply together with the
          Order Form signed for each engagement.
        </P>
        <P>
          <B>Provider.</B>{" "}ION GROUP, iongroup.agency (&quot;ION GROUP&quot;, &quot;we&quot;, &quot;us&quot;).
        </P>
        <P>
          <B>Client.</B>{" "}The company, project, DAO or individual named in the Order Form (&quot;Client&quot;,
          &quot;you&quot;).
        </P>
      </>
    ),
  },
  {
    title: "Definitions",
    body: (
      <UL
        items={[
          <><B>Order Form</B> — the document signed for each engagement that sets out the package, scope, fee, start date and Initial Term.</>,
          <><B>Services</B> — the social media, content and community management services described in the Order Form.</>,
          <><B>Deliverables</B> — posts, copy, visuals, content plans, reports and other materials we create for you under the Order Form.</>,
          <><B>Billing Period</B> — one calendar month starting on the start date in the Order Form.</>,
          <><B>Initial Term</B> — the minimum engagement period, 1 Billing Period unless the Order Form states otherwise.</>,
        ]}
      />
    ),
  },
  {
    title: "Acceptance and order of precedence",
    body: (
      <>
        <P>
          These Terms are accepted when you sign the Order Form, confirm it in writing (including by email or
          Telegram), or pay the first invoice, whichever happens first.
        </P>
        <P>
          If the Order Form and these Terms conflict, the Order Form prevails. Your own terms of purchase do not
          apply unless we agree to them in writing.
        </P>
        <P>
          We may update these Terms. Changes apply to your engagement from the next Billing Period after we
          notify you, and you may terminate under Section 9 if you do not accept them.
        </P>
      </>
    ),
  },
  {
    title: "Services and scope",
    body: (
      <>
        <P>
          We provide the Services exactly as listed in the Order Form: platforms, number of posts per month,
          content types, community management hours and reporting frequency.
        </P>
        <P>
          Anything not listed in the Order Form is out of scope. This includes paid advertising, KOL and
          influencer fees, giveaway prizes, paid placements, bots and third-party tools. Out-of-scope work is
          quoted separately and starts only after written agreement.
        </P>
        <P>Advertising budgets, prizes and third-party costs are always paid by the Client, separately from our fee.</P>
      </>
    ),
  },
  {
    title: "Onboarding and start",
    body: (
      <P>
        Work starts after we receive the first installment and the account access and information listed in
        Section 6. We deliver the first content plan within 5 business days of that point.
      </P>
    ),
  },
  {
    title: "Client obligations",
    body: (
      <>
        <P>You agree to:</P>
        <OL
          items={[
            "Provide account access, brand assets, roadmap, tone of voice and any required information within 3 business days of our request.",
            "Name one contact person who can approve content and answer urgent questions.",
            "Tell us in advance about announcements, launches, listings, partnerships and any information we must not publish.",
            "Make sure all materials you provide do not infringe third-party rights and are accurate.",
            "Remain responsible for your project, token, smart contracts and compliance with laws that apply to it, including securities, financial promotion and advertising rules in your target markets.",
          ]}
        />
        <P>If you delay any of the above, our deadlines move by the same period. The fee for the Billing Period remains due.</P>
      </>
    ),
  },
  {
    title: "Approvals and revisions",
    body: (
      <>
        <P>
          We send content for approval according to the content plan. You have 48 hours to approve or request
          changes. Content not commented on within 48 hours is considered approved and may be published.
        </P>
        <P>
          Each Deliverable includes 2 rounds of revisions. Further revisions, or changes to an already approved
          brief, are charged separately at a price agreed in writing beforehand.
        </P>
        <P>
          We may refuse to publish content that we reasonably believe is misleading, unlawful, or harmful to our
          reputation, including guaranteed-return claims and price predictions.
        </P>
      </>
    ),
  },
  {
    title: "Term and renewal",
    body: (
      <P>
        The engagement runs for the Initial Term stated in the Order Form, 1 Billing Period by default. After
        that it renews automatically month to month until either party terminates.
      </P>
    ),
  },
  {
    title: "Termination",
    body: (
      <>
        <UL
          items={[
            <><B>No mid-month exit:</B> termination always takes effect at the end of a Billing Period. Once a Billing Period has started, its full monthly fee is due, including both installments.</>,
            <><B>After the Initial Term:</B> either party may terminate with 7 days&apos; written notice before the end of the current Billing Period. Notice given later takes effect at the end of the following Billing Period.</>,
            <><B>During the Initial Term:</B> you may stop the work, but the full fee for the Initial Term remains due.</>,
            <><B>For cause:</B> either party may terminate immediately if the other materially breaches these Terms and does not fix it within 7 days of written notice.</>,
            <><B>Non-payment:</B> we may terminate immediately if an installment remains unpaid 7 days after its due date. The rest of the fee for the current Billing Period then becomes due at once.</>,
          ]}
        />
        <P>
          On termination, we hand back account access and deliver all paid Deliverables. You pay the full fee for
          the Billing Period in which termination takes effect.
        </P>
      </>
    ),
  },
  {
    title: "Fees and invoicing",
    body: (
      <>
        <P>
          Fees are set in US dollars (USD) in the Order Form. The monthly fee is paid in advance in two equal
          installments.
        </P>
        <div className="fee-table">
          {[
            ["Installment 1", "50%", "Before the Billing Period starts. For the first month, before work starts"],
            ["Installment 2", "50%", "On the 15th day of the Billing Period"],
          ].map(([name, share, due]) => (
            <div key={name} className="fee-row">
              <b>{name}</b>
              <span>{share}</span>
              <span>{due}</span>
            </div>
          ))}
        </div>
        <UL
          items={[
            "Both installments are one monthly obligation. Paying the first installment commits you to paying the second, including if you give notice of termination.",
            "Invoices are issued 7 days before each due date.",
            "Prices do not include taxes, duties or fees that may apply in the Client's jurisdiction. These are paid by the Client.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Payment methods",
    body: (
      <>
        <P>We accept USDT and USDC on the networks listed in the invoice, and bank transfer in EUR or USD on request.</P>
        <UL
          items={[
            "Crypto payments are calculated 1:1 for stablecoins against the USD amount on the invoice.",
            "Network fees and bank charges are paid by the Client. The invoice is paid only when the full amount arrives.",
            "Payment is valid only to the wallet address or bank account stated in the invoice. We never change payment details by message. Confirm any change with us through a second channel.",
          ]}
        />
      </>
    ),
  },
  {
    title: "Late payment",
    body: (
      <P>
        If an installment is not paid within 3 days of its due date, we may pause all Services until payment
        arrives. The pause does not extend the Billing Period or reduce the fee.
      </P>
    ),
  },
  {
    title: "No refunds",
    body: (
      <P>
        Fees for a Billing Period that has started are non-refundable and due in full, including the second
        installment, even if you terminate early or pause the work. If we terminate without cause, we refund the
        unused part of the current Billing Period.
      </P>
    ),
  },
  {
    title: "Payment in tokens",
    body: (
      <>
        <P>
          Token compensation is accepted only in addition to the USD fee, never instead of it, and only if agreed
          in the Order Form. The Order Form must state the token, amount, vesting schedule, unlock dates and
          delivery wallet.
        </P>
        <P>
          Tokens are delivered at the Client&apos;s risk of listing and price. Failure to list, delays, or loss of
          value do not reduce the USD fee or create any obligation for us.
        </P>
      </>
    ),
  },
  {
    title: "Intellectual property",
    body: (
      <>
        <P>
          Once the relevant Billing Period is paid in full, you receive an exclusive, worldwide, perpetual right
          to use the Deliverables created in it. Until payment, all rights stay with us.
        </P>
        <P>We keep the rights to our methods, templates, frameworks and know-how, and may reuse them for other clients.</P>
      </>
    ),
  },
  {
    title: "Portfolio",
    body: (
      <P>
        We may name you as a client and show published Deliverables and public results in our portfolio, website
        and social media. If you need confidentiality, state it in the Order Form and we will not do so.
      </P>
    ),
  },
  {
    title: "No guarantee of results",
    body: (
      <>
        <P>
          We commit to the agreed scope and quality of work, not to specific outcomes. We do not guarantee
          follower growth, reach, engagement, token price, listings, funding or sales.
        </P>
        <P>
          Results depend on factors outside our control, including market conditions, platform algorithms,
          account restrictions, and your product and announcements. Platform bans, shadowbans or algorithm changes
          are not a breach by us.
        </P>
      </>
    ),
  },
  {
    title: "Confidentiality",
    body: (
      <P>
        Each party keeps the other&apos;s non-public information confidential and uses it only for the engagement.
        This includes unannounced partnerships, listings, tokenomics, fundraising and internal metrics. The
        obligation lasts 2 years after the engagement ends.
      </P>
    ),
  },
  {
    title: "Account access and security",
    body: (
      <P>
        We use account access only for the Services and store credentials securely. You remain the owner of all
        accounts. You should change passwords and remove our access when the engagement ends.
      </P>
    ),
  },
  {
    title: "Limitation of liability",
    body: (
      <>
        <P>
          Our total liability under any engagement is limited to the fees you paid for the last Billing Period. We
          are not liable for indirect damages, lost profits, lost tokens or market losses.
        </P>
        <P>
          These limits do not apply to fraud, wilful misconduct, death or personal injury caused by negligence,
          or any liability that cannot be limited under applicable law.
        </P>
      </>
    ),
  },
  {
    title: "Independent contractor",
    body: (
      <P>
        We act as an independent contractor. Nothing in these Terms creates employment, partnership or agency. We
        do not act as your financial, legal or investment adviser.
      </P>
    ),
  },
  {
    title: "Governing law and disputes",
    body: (
      <>
        <P>
          These Terms and any dispute arising from them are governed by the laws of England and Wales. The courts
          of England and Wales have exclusive jurisdiction.
        </P>
        <P>Before going to court, both parties will try to resolve any dispute in good faith within 30 days.</P>
      </>
    ),
  },
  {
    title: "Final provisions",
    body: (
      <UL
        items={[
          "Notices must be in writing. Email to the addresses in the Order Form is sufficient.",
          "If any provision is invalid, the rest of these Terms stays in force.",
          "These Terms are written in English. Translations are for convenience only.",
        ]}
      />
    ),
  },
]

export default function TermsPage() {
  return (
    <>
      <SiteHeader variant="terms" />
      <main>
        <div className="container terms-head">
          <h1 className="t-h1">Terms of Service</h1>
          <p className="upd t-small">Last updated: {LAST_UPDATED}</p>
        </div>
        <div className="container terms">
          <div className="grid">
            <TermsToc items={sections.map((section, index) => ({ id: `s${index + 1}`, title: section.title }))} />
            <article className="article">
              {sections.map((section, index) => (
                <section key={section.title} id={`s${index + 1}`}>
                  <h2>
                    <span className="n">{index + 1}.</span>
                    {section.title}
                  </h2>
                  {section.body}
                </section>
              ))}
              <p>
                Questions about these Terms:{" "}
                <a href="https://t.me/ion_contact" target="_blank" rel="noopener">
                  Telegram @ion_contact
                </a>
              </p>
            </article>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
