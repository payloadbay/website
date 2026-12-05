import type { Metadata } from "next";
import { IconArrowLeft } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { appUrl, docsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container page-head">
      <p className="eyebrow">Error 404</p>
      <h1 className="h1">This page does not exist</h1>
      <p className="lead">
        The address may be mistyped or the page may have moved. Use one of
        these links instead.
      </p>
      <div className="actions">
        <ButtonLink href="/" size="lg">
          <IconArrowLeft size={20} aria-hidden="true" />
          Back to the home page
        </ButtonLink>
        <ButtonLink href={docsUrl} size="lg" variant="secondary">
          Documentation
        </ButtonLink>
        <ButtonLink href={appUrl} size="lg" variant="tertiary">
          Sign in
        </ButtonLink>
      </div>
    </div>
  );
}
