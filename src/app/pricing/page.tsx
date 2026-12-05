import type { Metadata } from "next";
import { IconClockHour4, IconLogin2 } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { appUrl, selfHostUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Pricing for hosted Payload Bay is coming soon. Self-hosting is open source.",
  alternates: { canonical: "./" },
};

export default function Pricing() {
  return (
    <section className="soon" aria-labelledby="pricing-title">
      <div className="container soon__inner">
        <p className="eyebrow">
          <IconClockHour4 size={16} aria-hidden="true" />
          Pricing
        </p>
        <h1 className="h1" id="pricing-title">
          Pricing is coming soon
        </h1>
        <p className="lead">
          Payment and commercial licensing are not set up yet. Until then the
          hosted app is open by invitation, and self-hosting is free.
        </p>
        <div className="actions">
          <ButtonLink href={appUrl} size="lg">
            <IconLogin2 size={20} aria-hidden="true" />
            Sign in
          </ButtonLink>
          <ButtonLink href={selfHostUrl} size="lg" variant="secondary">
            Self-hosting guide
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
