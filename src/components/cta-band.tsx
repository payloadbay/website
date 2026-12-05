import { IconBrandGithub, IconLogin2 } from "@tabler/icons-react";
import { ButtonLink } from "./button-link";
import { appUrl, sourceUrl } from "@/lib/site";

export function CtaBand({
  title = "Send your first webhook to Payload Bay",
  text = "The hosted alpha is invitation only. If you have an invitation, sign in with an emailed one-time code. You can also run the same software yourself.",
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
              Sign in or get started
            </ButtonLink>
            <ButtonLink href="/self-hosting/" size="lg" variant="secondary">
              Self-host guide
            </ButtonLink>
            <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
              <IconBrandGithub size={20} aria-hidden="true" />
              View source
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
