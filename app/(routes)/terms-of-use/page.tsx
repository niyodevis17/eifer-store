import type { Metadata } from "next";

import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "Terms of Use | Eifer Store",
  description:
    "Read the terms that apply when you browse Eifer Store or place an order.",
};

const TermsOfUsePage = () => (
  <ContentPage
    eyebrow="Eifer Store"
    title="Terms of Use"
    intro="These terms apply when you visit or use the Eifer Store website. By using the site, you agree to these terms."
  >
    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Store operator and contact
      </h2>
      <p className="mt-2">
        The store is operated by Eifer Store, located at KN 7 Ave, Kigali,
        Rwanda. Questions about these terms can be sent to{" "}
        <a
          className="font-medium text-neutral-950 underline underline-offset-4"
          href="mailto:david@eifer.corp"
        >
          david@eifer.corp
        </a>
        .
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Products, prices, and availability
      </h2>
      <p className="mt-2">
        Product descriptions, images, prices, and availability are provided for
        general information and may change. We try to display products
        accurately, but screens may show colors differently and occasional
        errors may occur. If we discover an error affecting an order, we will
        contact you where reasonably possible before fulfilling it.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Orders and checkout
      </h2>
      <p className="mt-2">
        Adding an item to your cart does not place an order. When you proceed to
        checkout, the store sends the product IDs in your cart to its commerce
        API to start a checkout session. An order is subject to confirmation
        through the checkout process. The payment or checkout provider may
        require you to accept its separate terms before completing payment.
      </p>
      <p className="mt-2">
        Any applicable delivery charges, taxes, payment details, and order
        information should be reviewed in checkout before you confirm a
        purchase. If information needed to complete a purchase is not shown,
        contact us before proceeding.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Delivery, returns, and refunds
      </h2>
      <p className="mt-2">
        Delivery options, estimates, and any return or refund conditions
        applicable to an order will be provided at checkout or with the order
        information. Contact us at{" "}
        <a
          className="font-medium text-neutral-950 underline underline-offset-4"
          href="mailto:david@eifer.corp"
        >
          david@eifer.corp
        </a>{" "}
        if you need clarification before ordering. Nothing in these terms
        excludes consumer rights that cannot lawfully be excluded.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Acceptable use and intellectual property
      </h2>
      <p className="mt-2">
        You may use the site for lawful personal shopping and information. You
        must not misuse the site, interfere with its operation, attempt
        unauthorized access, or use it to violate another person&apos;s rights.
        The site and its content are owned by or licensed to Eifer Store and
        protected by applicable intellectual property laws. You may not copy,
        distribute, or commercially exploit site content without permission,
        except where the law allows.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Third-party services and availability
      </h2>
      <p className="mt-2">
        The site may link to or rely on third-party services, including
        analytics and checkout services. Those services are governed by their
        own terms. We work to keep the site available and accurate, but do not
        guarantee uninterrupted access or that every feature will always be
        error-free.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Liability and changes
      </h2>
      <p className="mt-2">
        To the extent permitted by applicable law, Eifer Store is not
        responsible for indirect or consequential loss arising from use of the
        site. These terms do not limit liability or remedies that cannot
        lawfully be limited. We may update the site or these terms; the date at
        the top of this page indicates when this version was published.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Governing law
      </h2>
      <p className="mt-2">
        These terms are governed by the laws of Rwanda, subject to any
        mandatory consumer protections that apply to you. Disputes are subject
        to the jurisdiction of the competent courts in Rwanda, unless
        applicable law provides otherwise.
      </p>
    </section>
  </ContentPage>
);

export default TermsOfUsePage;
