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
    intro="This notice explains what information Eifer Store handles when you visit our website, use your shopping cart, or begin checkout."
  >
    <section>
      <h2 className="text-xl font-semibold text-neutral-950">Who we are</h2>
      <p className="mt-2">
        The store is operated by Eifer Store, located at KN 7 Ave, Kigali,
        Rwanda. For privacy questions or requests, contact us at{" "}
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
        Information this website handles
      </h2>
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
          session. If you continue to a hosted payment page, information you
          enter there is handled by that checkout provider under its own privacy
          notice.
        </li>
        <li>
          <strong>Messages:</strong> If you email us, we receive the email
          address and any information you choose to include in your message.
        </li>
      </ul>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        How we use information
      </h2>
      <p className="mt-2">
        We use information to operate and improve the store, keep your cart
        available in your browser, initiate checkout, understand site usage,
        respond to messages, protect the service, and meet legal obligations.
        We do not use this website to collect payment card numbers directly.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Cookies and analytics choices
      </h2>
      <p className="mt-2">
        Google Analytics is loaded when the site is used and may set analytics
        cookies. You can manage or block cookies through your browser settings.
        You can also use Google&apos;s Analytics opt-out browser add-on. Blocking
        browser storage or cookies may affect some site features.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        When information is shared
      </h2>
      <p className="mt-2">
        We use service providers to run the website, commerce API, and
        analytics. A checkout provider may separately process information you
        provide on its hosted page. These providers handle information under
        their own terms and privacy notices. We may also disclose information
        when required by law or when necessary to protect the store, our
        customers, or others.
      </p>
      <p className="mt-2">
        Some service providers may process information outside Rwanda. Where
        applicable law requires safeguards for an international transfer, we
        will use the safeguards required by that law.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Retention and your choices
      </h2>
      <p className="mt-2">
        Cart information remains in your browser until you remove it or clear
        browser storage. Analytics information is retained according to the
        settings of the analytics service. We keep email correspondence and
        transaction-related information for as long as needed for the purposes
        described above or as required by law.
      </p>
      <p className="mt-2">
        Depending on the law that applies to you, you may have rights to request
        access to, correction of, or deletion of personal information, or to
        object to or restrict certain processing. Contact us using the details
        above and describe your request. We may need to verify your identity
        before responding.
      </p>
    </section>

    <section>
      <h2 className="text-xl font-semibold text-neutral-950">
        Security, children, and updates
      </h2>
      <p className="mt-2">
        We use reasonable measures to protect information, but no internet
        transmission or storage method can be guaranteed completely secure.
        This store is not directed to children, and we do not knowingly seek to
        collect children&apos;s personal information.
      </p>
      <p className="mt-2">
        We may update this notice as the store or its services change. The
        updated date at the top of this page shows when the latest version was
        published.
      </p>
    </section>
  </ContentPage>
);

export default PrivacyPolicyPage;
