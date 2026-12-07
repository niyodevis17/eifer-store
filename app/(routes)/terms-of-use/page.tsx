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
    intro="Eifer Store (“Eifer,” “we,” “us,” or “our”) operates this website. These Terms of Use apply when you access or use the store. If you do not agree to them, do not use the website."
  >
    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Who we are
      </h2>
      <p className="mt-2">
        Eifer Store operates this online store and is based at KN 7 Ave, Kigali,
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
        accurately, but screens and devices may display colors differently, and
        occasional errors or omissions may occur. If we discover a material
        error affecting an order, we will take reasonable steps to contact you
        before fulfilling it.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Orders and checkout
      </h2>
      <p className="mt-2">
        Adding an item to your cart does not place an order. When you proceed to
        checkout, the store sends the product IDs in your cart to its commerce
        API to start a checkout session. An order is not complete until it is
        accepted or confirmed through checkout. The checkout or payment
        provider may require you to accept its separate terms before completing
        payment.
      </p>
      <p className="mt-2">
        Before confirming a purchase, review the final price, currency,
        delivery charges, taxes, delivery information, and any other order
        details shown at checkout. If material information you need is missing
        or unclear, contact us before proceeding.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Delivery, returns, and refunds
      </h2>
      <p className="mt-2">
        Delivery options and estimates, along with any return or refund
        conditions for an order, will be provided at checkout or with the order
        information. Review those details before placing your order. Contact us
        at{" "}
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
        You may use the site for lawful shopping and information. You must not
        misuse it, interfere with its operation, attempt unauthorized access,
        introduce malicious code, or use it to violate another person&apos;s
        rights. The site and its content are owned by or licensed to Eifer
        Store and protected by applicable intellectual property laws. You may
        not reproduce, distribute, or commercially exploit site content
        without permission, except where the law allows.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Third-party services and availability
      </h2>
      <p className="mt-2">
        The site may link to or rely on third-party services, including
        analytics and checkout services. Those services are governed by their
        own terms and policies, and we are not responsible for their
        independent operation. We work to keep the site available and accurate,
        but do not guarantee uninterrupted access or that every feature will
        always be error-free.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Liability and changes
      </h2>
      <p className="mt-2">
        To the extent permitted by applicable law, Eifer Store is not liable
        for indirect or consequential loss arising from use of the site. These
        terms do not exclude or limit liability, rights, or remedies that
        cannot lawfully be excluded or limited. We may update the site or these
        terms; the “Last updated” date at the top of this page indicates when
        this version was published. Changes apply from publication or any
        later effective date we specify, subject to any notice required by law.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Governing law
      </h2>
      <p className="mt-2">
        These terms are governed by the laws of Rwanda, subject to any
        mandatory consumer protections that apply to you. Any dispute is
        subject to the jurisdiction of the competent courts in Rwanda, unless
        applicable law provides otherwise.
      </p>
      <p className="mt-2">
        For information about how we handle personal information when you use
        the store, please read our{" "}
        <a
          className="font-medium text-neutral-950 underline underline-offset-4"
          href="/privacy-policy"
        >
          Privacy Policy
        </a>
        .
      </p>
    </section>
  </ContentPage>
);

export default TermsOfUsePage;
