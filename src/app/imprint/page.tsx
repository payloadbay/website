import type { Metadata } from "next";
import { LegalPage, OperatorAddress, type LegalSection } from "@/components/legal-page";
import { operator, supportEmail } from "@/lib/operator";

export const metadata: Metadata = {
  title: "Imprint",
  description: "Who runs Payload Bay and how to reach us.",
  alternates: { canonical: "./" },
};

const sections: LegalSection[] = [
  {
    title: "Contact",
    content: [
      `Write to [${supportEmail}](mailto:${supportEmail}). We answer within three business days.`,
      "Report security problems through the [security policy](https://github.com/payloadbay/.github/security/policy), not by public issue.",
    ],
  },
  {
    title: "VAT identification number",
    content: [`${operator.vatId}, under Section 27a of the German VAT Act.`],
  },
  {
    title: "Responsible for the content",
    content: [`${operator.name}, address as above.`],
  },
  {
    title: "Consumer disputes",
    content: [
      "We are not obliged and not willing to take part in dispute resolution before a consumer arbitration board.",
    ],
  },
];

export default function Imprint() {
  return (
    <LegalPage title="Imprint" lead="Provider information under Section 5 of the German Digital Services Act (DDG)." sections={sections}>
      <OperatorAddress />
    </LegalPage>
  );
}
