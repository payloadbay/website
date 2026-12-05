import type { Metadata } from "next";
import { IconBrandGithub, IconBook2 } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { discussionsUrl, doc, sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Self-hosting",
  description:
    "Run Payload Bay yourself with a single application container and PostgreSQL. Alpha setup, built from source with Docker Compose.",
  alternates: { canonical: "./" },
};

export default function SelfHosting() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Self-hosting</p>
        <h1 className="h1">Run Payload Bay on your own server</h1>
        <p className="lead">
          The single-container setup runs the web server and the worker in one
          container, next to PostgreSQL. It builds from source with public
          dependencies and needs no registry credentials. It is an alpha path,
          so read the limits below before you use it.
        </p>
        <div className="actions">
          <ButtonLink href={doc("deployment/single-container.md")} size="lg">
            <IconBook2 size={20} aria-hidden="true" />
            Full self-host guide
          </ButtonLink>
          <ButtonLink href={sourceUrl} size="lg" variant="secondary">
            <IconBrandGithub size={20} aria-hidden="true" />
            View source on GitHub
          </ButtonLink>
        </div>
      </div>

      <section className="section section--tight">
        <div className="container prose">
          <h2 className="h2">Quickstart</h2>
          <p>
            You need a Docker host, a domain with HTTPS in front of port 3000,
            and a way to send email, because sign-in uses one-time codes.
          </p>
          <ol>
            <li>
              Get the source.
              <pre className="code-block" tabIndex={0}>{`git clone https://github.com/payloadbay/payloadbay.git
cd payloadbay`}</pre>
            </li>
            <li>
              Create an environment file outside Git. Set <code>PUBLIC_URL</code>,{" "}
              <code>POSTGRES_PASSWORD</code>, three independent secrets
              (<code>BETTER_AUTH_SECRET</code>,{" "}
              <code>PAYLOADBAY_ENCRYPTION_KEY</code>,{" "}
              <code>PAYLOADBAY_BOOTSTRAP_SECRET</code>), a sender address and
              one email transport. Generate each secret with:
              <pre className="code-block" tabIndex={0}>{`openssl rand -hex 24`}</pre>
            </li>
            <li>
              Start the stack.
              <pre className="code-block" tabIndex={0}>{`docker compose --env-file /secure/payloadbay.env \\
  -f deploy/compose.single.yml up -d --build`}</pre>
            </li>
            <li>
              Put a TLS reverse proxy in front of port 3000 of the{" "}
              <code>payload-bay</code> service, then create the first owner
              with the one-time bootstrap secret.
            </li>
          </ol>
          <p>
            Registration is invitation only by default. Keep the encryption key
            with your backups, because stored target headers and secrets cannot
            be read without it.
          </p>

          <h2 className="h2">What works in the single container</h2>
          <div className="table-wrap" style={{ marginTop: 16 }} tabIndex={0} role="region" aria-label="Single-container feature support">
            <table className="compare" style={{ minWidth: 520 }}>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Single container</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Stable ingress URL, raw body and headers stored first</th>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Forwarding to health-checked targets, failover, queueing, replay</th>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Attempt inspection and manual replay</th>
                  <td>Yes</td>
                </tr>
                <tr>
                  <th scope="row">Scripted ingress and processing</th>
                  <td>No. The executor is not part of this image.</td>
                </tr>
                <tr>
                  <th scope="row">Outbound Runner and fan-out</th>
                  <td>Not available yet</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="h2">Limits of the alpha</h2>
          <ul>
            <li>
              No coordinated release images are published yet. The setup builds
              from source.
            </li>
            <li>
              Schema changes are not applied to an existing database. Before
              you upgrade across a schema change, take a backup and apply a
              reviewed migration, or start a fresh database.
            </li>
            <li>
              Scripts need the{" "}
              <a className="text-link" href={doc("deployment/README.md")} rel="noopener">
                full operator installation
              </a>
              , which adds the executor.
            </li>
            <li>There is no uptime guarantee. Expect breaking changes.</li>
          </ul>

          <h2 className="h2">More guides</h2>
          <ul>
            <li>
              <a className="text-link" href={doc("deployment/public-instance.md")} rel="noopener">
                Public instance checklist
              </a>
            </li>
            <li>
              <a className="text-link" href={doc("deployment/bootstrap.md")} rel="noopener">
                Bootstrap and first owner
              </a>
            </li>
            <li>
              <a className="text-link" href={doc("deployment/backup.md")} rel="noopener">
                Backup
              </a>
            </li>
            <li>
              <a className="text-link" href={discussionsUrl} rel="noopener">
                Ask a question in Discussions
              </a>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand title="Prefer not to run it yourself" text="The hosted alpha is invitation only. Sign in if you have an invitation." />
    </>
  );
}
