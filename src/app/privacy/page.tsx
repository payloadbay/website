import type { Metadata } from "next";
import { LegalPage, OperatorAddress, type LegalSection } from "@/components/legal-page";
import { supportEmail } from "@/lib/operator";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Which personal data Payload Bay processes on this website, in the hosted app and when you buy a plan or a license.",
  alternates: { canonical: "./" },
};

const sections: LegalSection[] = [
  {
    title: "What this policy covers",
    content: [
      "This website, the hosted app at app.payloadbay.dev, purchases and messages to us.",
      "It does not cover installations that someone else runs. If you use Payload Bay on a server of your employer or another provider, they decide how your data is handled.",
    ],
  },
  {
    title: "This website",
    content: [
      "The website sets no cookies and uses no analytics or advertising. Fonts and images come from the site itself.",
      "It is hosted on GitHub Pages. GitHub receives your IP address and technical request data to deliver the pages and keep the service secure. The legal basis is our interest in a reliable website (Article 6(1)(f) GDPR).",
    ],
  },
  {
    title: "Your account in the hosted app",
    content: [
      "We process this data to provide the app to you (Article 6(1)(b) GDPR) and to keep it secure (Article 6(1)(f) GDPR):",
      [
        "your name and email address, and passkeys or sign-in providers you connect",
        "your devices with an active session, with browser, system and network address",
        "your organizations, roles and notification settings",
        "a record of who changed what in an organization",
      ],
      "Before we send a sign-in code, a security check runs in your browser to keep out automated sign-ups. It runs on our own server and processes your network address and technical details of your browser (Article 6(1)(f) GDPR). We also count requests per network address to prevent abuse.",
      "We send you emails that belong to the service, such as sign-in codes, invitations and alerts you turned on.",
      "The app uses only the cookies and browser storage it needs, for your session, sign-in and display settings.",
    ],
  },
  {
    title: "Events you receive through the hosted app",
    content: [
      "Webhooks can contain personal data of other people. You decide which events you send and what happens with them, so you are responsible for that data and we process it only for you. We store the original request, deliver it to your targets and record the attempts.",
      "Completed events are deleted after the time your plan states. Without a plan they stay until you or we delete them.",
      `If you need a data processing agreement under Article 28 GDPR, write to [${supportEmail}](mailto:${supportEmail}).`,
    ],
  },
  {
    title: "Purchases",
    content: [
      "Paid plans and all licenses, including the free Registered license, are sold by Creem as merchant of record. Creem handles checkout, payment, tax, invoices and refunds under its own [privacy policy](https://www.creem.io/privacy). We never receive your card details.",
      "From the app we send Creem your email address and the ID of your organization, so that the purchase can be assigned. From Creem we receive the plan, its status, the billing dates and customer and subscription references. We need them to provide what you paid for and to keep legally required records (Article 6(1)(b) and (c) GDPR).",
      "When you get a license, we also see your name and email address at Creem. We write to you only about your license and about important security updates of Payload Bay (Article 6(1)(b) and (f) GDPR). You can object to the security messages at any time.",
      "If you leave a checkout before paying, Creem can send you a reminder by email. You can unsubscribe in that email.",
    ],
  },
  {
    title: "License checks of your own installation",
    content: [
      "An installation with a license sends the license key and a random ID of the installation to licenses.payloadbay.dev when you activate the license, once an hour after that and when you remove it. It sends no events, no names and no usage numbers. An installation without a license never contacts this server.",
      "Our server passes the key and the ID on to Creem to check that the license is valid and paid (Article 6(1)(b) GDPR). It keeps neither of them. It counts requests per network address for up to five minutes to prevent abuse (Article 6(1)(f) GDPR).",
    ],
  },
  {
    title: "Messages to us",
    content: [
      "When you write to us, we use your address and message to answer you (Article 6(1)(b) or (f) GDPR). Our mailbox is hosted by Purelymail.",
    ],
  },
  {
    title: "Who receives data",
    content: [
      "We do not sell personal data. Besides the companies named above, the hosted app runs on servers of Hetzner in Finland, and a mail delivery service sends its emails.",
      "GitHub, Creem and Purelymail can process data outside the European Union, for example in the United States. Such transfers rely on an adequacy decision or on standard contractual clauses.",
    ],
  },
  {
    title: "How long we keep data",
    content: [
      "Account data stays until you delete your account, which you can do yourself on the Account page. Entries in change records stay without your name. Backups can hold older data until they are replaced. Billing records stay as long as tax law requires.",
    ],
  },
  {
    title: "Your rights",
    content: [
      "You can ask for access to your data, a copy of it, its correction or deletion, or a restriction of its use. You can object to processing that is based on our interests, and withdraw a consent at any time for the future.",
      `Write to [${supportEmail}](mailto:${supportEmail}). You can also complain to a data protection authority, for example the one where you live.`,
    ],
  },
  {
    title: "Changes",
    content: [
      "We update this policy when the service or the law changes. The date at the top shows the current version.",
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" lead="Which personal data we process, why, and what you can do about it." sections={sections}>
      <h2 className="h3" style={{ marginTop: 0 }}>
        Who is responsible
      </h2>
      <OperatorAddress />
    </LegalPage>
  );
}
