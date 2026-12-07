import type { Metadata } from "next";

import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "Invest in Eifer | Eifer Store",
  description:
    "Learn about Eifer Store and contact us about investor and strategic partnership inquiries.",
};

const InvestPage = () => (
  <ContentPage
    eyebrow="Investor relations"
    title="Build the next chapter with Eifer"
    intro="Eifer Store (“Eifer,” “we,” “us,” or “our”) operates this online store, offering a curated range of products. We welcome inquiries from prospective investors and strategic partners."
  >
    <section>
      <h2 className="text-xl font-semibold text-neutral-950">Who we are</h2>
      <p className="mt-2">
        Eifer Store is an online shopping destination where visitors can
        discover products, add items to a cart, and begin checkout. We are based
        at KN 7 Ave, Kigali, Rwanda. For company, investor, or partnership
        inquiries, contact us at{" "}
        <a
          className="font-medium text-neutral-950 underline underline-offset-4"
          href="mailto:david@eifer.corp"
        >
          david@eifer.corp
        </a>
        .
      </p>
    </section>

    <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        Company-reported audience
      </p>
      <p className="mt-3 text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
        5.45M
      </p>
      <p className="mt-1 text-base text-neutral-600">
        unique monthly visitors
      </p>
      <p className="mt-4 text-xs leading-5 text-neutral-500">
        This figure is supplied by Eifer and has not been independently
        verified or audited. Unique-visitor counts depend on the measurement
        period and methodology; no historical series or supporting methodology
        is provided on this page. This figure is not a forecast or a guarantee
        of future performance.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Start a conversation
      </h2>
      <p className="mt-2">
        To discuss Eifer, request company information, or explore a strategic
        partnership, email us with a short introduction, the nature of your
        inquiry, and the best way to reach you. Please do not send sensitive or
        confidential information in an initial inquiry.
      </p>
      <p className="mt-4">
        <a
          className="inline-flex rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
          href="mailto:david@eifer.corp?subject=Eifer%20investor%20inquiry"
        >
          Email Eifer
        </a>
      </p>
      <p className="mt-4">
        Eifer Store is located at KN 7 Ave, Kigali, Rwanda.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Important information
      </h2>
      <p className="mt-2">
        This page is for general information and business inquiries only. It is
        not an offer to sell or a solicitation to buy shares, securities, or
        any other investment; investment advice; or a promise of returns. Do
        not make an investment decision based on this page. Information may
        change and should be independently verified. Any investment
        opportunity, if offered, would be made only through separate formal
        documentation and in compliance with applicable law.
      </p>
    </section>
  </ContentPage>
);

export default InvestPage;
