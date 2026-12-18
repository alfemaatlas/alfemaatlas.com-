import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";

export const metadata: Metadata = { alternates: { canonical: "/privacy" }, title: "Privacy notice", description: "How Alfema Atlas Ltd uses your information." };

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy notice" title="How we use your information." lead="Last updated 17 December 2026." />
      <section className="bg-white py-16 md:py-24">
        <div className="wrap">
          <article className="prose-legal max-w-[72ch]">
            <h2>Who we are</h2>
            <p>Alfema Atlas Ltd (company number 17283287, registered in England and Wales, registered office 108 Sawmill Court, 3 Murray Street, Manchester, M4 6LQ) is the controller of the personal information described here. Contact us about privacy at <a href="mailto:support@alfemaatlas.com">support@alfemaatlas.com</a>.</p>
            <h2>What we collect</h2>
            <ul>
              <li>Enquiries and quote requests: your name, email, phone number and company (if given), collection and delivery locations, timing, details of the goods, and your message.</li>
              <li>Driver interest: your name, contact details, the area you are based in, licence type, driving experience, whether you have the right to work in the UK, and anything else you tell us.</li>
              <li>Customers and jobs: contact details, collection and delivery addresses, job details, and invoicing and payment records.</li>
              <li>Technical information: when you submit a form we record your browser type and a one-way scrambled (hashed) version of your IP address, to stop spam and abuse.</li>
            </ul>
            <h2>Why we use it, and our lawful basis</h2>
            <ul>
              <li>To reply to enquiries, prepare quotes and carry out deliveries: to take steps at your request before a contract, and to perform the contract (UK GDPR Article 6(1)(b)).</li>
              <li>To consider you for driver roles: to take steps at your request before a contract with you as a driver (Article 6(1)(b)), and our legitimate interest in recruiting (Article 6(1)(f)).</li>
              <li>To keep accounts and records the law requires: legal obligation (Article 6(1)(c)).</li>
              <li>To protect our website and systems from spam and misuse: legitimate interests (Article 6(1)(f)).</li>
            </ul>
            <p>We do not sell your information or use it for advertising, and we do not send marketing emails unless you ask us to.</p>
            <h2>Who we share it with</h2>
            <p>Only service providers that help us run the business, under contracts that protect your information:</p>
            <ul>
              <li>Vercel (website hosting)</li>
              <li>Supabase (our database and staff logins, hosted in the EU)</li>
              <li>Resend (sending staff account emails and enquiry alerts, EU region)</li>
              <li>Microsoft 365 (business email)</li>
              <li>TomTom and Geoapify (route and mileage calculations, which use postcodes or place names only)</li>
            </ul>
            <p>We may also share information with drivers carrying out your job, and where the law requires it. Some providers may process data outside the UK; where they do, it is protected by UK adequacy regulations or approved contract clauses.</p>
            <h2>How long we keep it</h2>
            <ul>
              <li>Website enquiries and driver interest forms: up to 24 months, then deleted automatically.</li>
              <li>Customer job, invoice and payment records: 6 years after the end of the financial year they relate to, as tax law requires.</li>
            </ul>
            <h2>Cookies</h2>
            <p>The public website does not use advertising or tracking cookies. Our staff login uses essential cookies only, to keep staff signed in securely.</p>
            <h2>Your rights</h2>
            <p>You can ask us for a copy of your information, or ask us to correct it, delete it, restrict how we use it, or object to our use of it. Email <a href="mailto:support@alfemaatlas.com">support@alfemaatlas.com</a> and we will respond within one month.</p>
            <p>If you are unhappy with how we handle your information, please contact us first. You can also complain to the Information Commissioner’s Office (ICO) at <a href="https://ico.org.uk/make-a-complaint/" rel="noopener">ico.org.uk</a> or on 0303 123 1113.</p>
          </article>
        </div>
      </section>
    </>
  );
}
