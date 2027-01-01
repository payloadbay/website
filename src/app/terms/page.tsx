import type { Metadata } from "next";
import { LegalPage, OperatorAddress, type LegalSection } from "@/components/legal-page";
import { supportEmail } from "@/lib/operator";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms for the hosted Payload Bay app and for the paid licenses Business and Enterprise.",
  alternates: { canonical: "./" },
};

const sections: LegalSection[] = [
  {
    title: "What these terms cover",
    content: [
      "They apply to the hosted app at app.payloadbay.dev and to paid licenses for installations you run yourself.",
      "The open source software has its own license, the AGPL-3.0-only, and these terms do not limit your rights under it. The code of the paid editions has a separate license. Both are on the [license page](/license/).",
      "If you act for a company, you confirm that you may agree to these terms for it. A written contract with us takes precedence.",
    ],
  },
  {
    title: "The hosted app",
    content: [
      "We run Payload Bay for you. It is in beta and open to everyone. Features can change, and we do not promise a certain availability. We announce planned interruptions on the [status page](https://status.payloadbay.dev) when we can.",
      "Deliveries are made at least once. A receiver can get the same event twice and has to handle that.",
      "Your plan decides how many events you can receive in a month and how long completed events are kept. On the free plan, new events are not accepted once the monthly limit is reached, until the next month or a bigger plan. On a paid plan, events beyond the limit are accepted and charged at the price for extra events shown on the [pricing page](/pricing/) and in the app. You can set a limit for them or turn them off at any time. Keep your own copy of data you need for longer.",
    ],
  },
  {
    title: "Licenses for your own installation",
    content: [
      "A paid license unlocks the features of its edition for one installation, for as long as it is paid. You may use the key on a second installation for testing or for moving to another server. The free Registered license does not end. You may not pass the license key on or publish it.",
      "You run the installation yourself and are responsible for the server, backups and updates.",
      "When a license ends, events keep flowing and everyone keeps their role and permissions. The paid features pause until there is a new license.",
    ],
  },
  {
    title: "Your account and your data",
    content: [
      "Keep your sign-in methods and API keys safe, and tell us if someone else could have used them.",
      "Your data stays yours. We use it only to provide and protect the service. The [privacy policy](/privacy/) has the details.",
    ],
  },
  {
    title: "What is not allowed",
    content: [
      [
        "breaking the law or the rights of others",
        "attacking the service or accessing data of others",
        "sending malware or spam through the service",
        "getting around the limits of a plan or an edition",
        "putting so much load on the service that others are affected",
      ],
      "Good-faith security research is welcome. Please follow the [security policy](https://github.com/payloadbay/.github/security/policy).",
    ],
  },
  {
    title: "Prices and payment",
    content: [
      "Current prices are on the [pricing page](/pricing/) and are shown again before you pay. Tax is added where it applies.",
      "Purchases and free registrations are handled by Creem as merchant of record. Creem is the seller, charges you and issues the invoice, and its terms apply to the payment.",
      "Subscriptions renew at the end of each period, monthly or yearly, until you cancel. Extra events are charged separately after the end of each period, also when you cancel. We announce a price change at least 30 days ahead. It applies from the next period, and you can cancel before then.",
      "If a payment fails, Creem tries again. If it stays unpaid, the subscription ends.",
    ],
  },
  {
    title: "Canceling and refunds",
    content: [
      "You can cancel at any time to the end of the paid period, in the app under Plan and billing or in the customer portal of Creem. You keep what you paid for until then.",
      `Periods that have already started are not refunded unless the law requires it. If something went wrong, write to [${supportEmail}](mailto:${supportEmail}) and we look at it together. Statutory rights of consumers, including withdrawal, stay unaffected.`,
    ],
  },
  {
    title: "Ending or blocking access",
    content: [
      "You can delete your account at any time. We can block or end access after a serious breach of these terms or when it is needed to protect the service or others. Unless it is urgent, we tell you first and give you time to fix the problem.",
      "If we stop offering the hosted app, we tell you at least 60 days ahead and refund what you paid for the time after that.",
    ],
  },
  {
    title: "Liability",
    content: [
      "We are liable without limit for intent and gross negligence, for injury to life, body or health, for guarantees we gave, and where the law does not allow a limit.",
      "For slight negligence we are liable only if we breach an essential duty, meaning one that makes the contract possible and that you may rely on. In that case liability is limited to the damage that is typical for this kind of contract and could be foreseen.",
    ],
  },
  {
    title: "Changes to these terms",
    content: [
      "We can change these terms for good reason, for example new features or new law. We tell customers at least 30 days ahead by email. If you do not agree, you can cancel before the change applies.",
    ],
  },
  {
    title: "Law",
    content: [
      "German law applies, without the UN Convention on Contracts for the International Sale of Goods. Consumers keep the protection of the mandatory law of the country they live in.",
      "If one of these terms is invalid, the others stay in force.",
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage title="Terms of service" lead="The rules for the hosted app and for paid licenses, in plain words." sections={sections}>
      <h2 className="h3" style={{ marginTop: 0 }}>
        Who you make the agreement with
      </h2>
      <OperatorAddress />
    </LegalPage>
  );
}
