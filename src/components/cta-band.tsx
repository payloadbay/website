import { IconLogin2, IconServer } from "@tabler/icons-react";
import { ButtonLink } from "./button-link";
import { appUrl, selfHostUrl } from "@/lib/site";

export function CtaBand({
  title = "Send your first webhook",
  text = "Use the hosted app or run Payload Bay yourself.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta">
          <h2 className="h2" id="cta-title">
            {title}
          </h2>
          <p className="lead">{text}</p>
          <div className="actions">
            <ButtonLink href={appUrl} size="lg">
              <IconLogin2 size={20} aria-hidden="true" />
              Get started
            </ButtonLink>
            <ButtonLink href={selfHostUrl} size="lg" variant="secondary">
              <IconServer size={20} aria-hidden="true" />
              Self-hosting guide
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
