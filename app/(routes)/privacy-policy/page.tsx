import type { Metadata } from "next";

import ContentPage from "@/components/content-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Eifer Store",
  description:
    "Learn how Eifer Store handles information when you browse the store or start checkout.",
};

const PrivacyPolicyPage = () => (
  <ContentPage
    eyebrow="Eifer Store"
    title="Privacy Policy"
    intro="Eifer Store (“Eifer,” “we,” “us,” or “our”) operates this website. This Privacy Policy explains what information we handle when you browse the store, use your cart, contact us, or begin checkout."
  >
    <section>
      <h2 className="text-xl font-semibold text-neutral-950">Who we are</h2>
      <p className="mt-2">
        Eifer Store operates this online store and is based at KN 7 Ave, Kigali,
        Rwanda. For questions about this policy or requests concerning your
        information, contact us at{" "}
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
        Information we handle
      </h2>
      <p className="mt-2">
        The information involved depends on how you use the store. We do not
        ask you to create an account to browse products.
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>
          <strong>Shopping cart:</strong> Products you add to your cart are
          saved in local storage in your browser so the cart remains available
          when you return. You can clear this information through your browser
          settings or by clearing your cart.
        </li>
        <li>
          <strong>Analytics and device information:</strong> We use Google
          Analytics to understand how visitors use the site. Google Analytics
          may use cookies or similar identifiers and process information such as
          pages viewed, interactions, browser and device details, and
          approximate location.
        </li>
        <li>
          <strong>Checkout:</strong> When you start checkout, this website sends
          the product IDs in your cart to our commerce API to create a checkout
          session. If you continue to a hosted checkout or payment page, the
          information you provide there is handled by the relevant provider
          under its own privacy notice.
        </li>
        <li>
          <strong>Messages:</strong> If you contact us, we receive your email
          address and the information you choose to include so we can respond.
        </li>
      </ul>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        How we use information
      </h2>
      <p className="mt-2">
        We use information to operate and maintain the store, keep your cart
        available in your browser, initiate checkout when you ask us to, measure
        how the site is used, reply to your messages, protect the service, and
        meet applicable legal obligations. This website does not directly
        request your payment card details; any details entered on a hosted
        checkout page are handled by that provider.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Cookies and analytics choices
      </h2>
      <p className="mt-2">
        We use Google Analytics to understand site traffic and interactions.
        Google Analytics is loaded when you use the site and may use cookies or
        similar technologies. You can manage or block cookies through your
        browser settings, or use Google&apos;s Analytics opt-out browser
        add-on. Blocking browser storage or cookies may affect some site
        features, including keeping your cart available.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        When information is shared
      </h2>
      <p className="mt-2">
        We rely on service providers to host and operate the website, provide
        the commerce API, and deliver analytics. A checkout provider may
        separately process information you enter on its hosted page. Those
        providers process information under their own terms and privacy notices.
        We may also disclose information when required by law or when
        reasonably necessary to protect the store, our customers, or others.
      </p>
      <p className="mt-2">
        Our service providers may process information in countries other than
        Rwanda. Where applicable law requires safeguards for an international
        transfer, we will use the safeguards required by that law.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Retention and your choices
      </h2>
      <p className="mt-2">
        Cart information remains in your browser until you remove it or clear
        browser storage. Google Analytics information is retained according to
        the settings of that service. We keep correspondence and any
        transaction-related information we receive only for as long as
        reasonably needed for the purposes described in this policy or as
        required by law.
      </p>
      <p className="mt-2">
        Depending on the law that applies to you, you may have rights to
        request access to, correction of, or deletion of your personal
        information, or to object to or restrict certain processing. Contact us
        using the details above and describe your request. We may need to
        verify your identity before responding, and some rights may be subject
        to legal exceptions.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Security, children, and updates
      </h2>
      <p className="mt-2">
        We take reasonable measures to protect information, but no internet
        transmission or electronic storage method can be guaranteed completely
        secure. This store is not directed to children, and we do not knowingly
        seek to collect children&apos;s personal information.
      </p>
      <p className="mt-2">
        We may update this policy as the store or its services change. The
        “Last updated” date at the top of this page shows when this version was
        published.
      </p>
    </section>
  </ContentPage>
);

export default PrivacyPolicyPage;
