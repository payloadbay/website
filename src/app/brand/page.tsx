import type { Metadata } from "next";
import { IconBrandGithub, IconCheck, IconX } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { asset, brandUrl, doc } from "@/lib/site";

export const metadata: Metadata = {
  title: "Brand",
  description:
    "Payload Bay logo, mark, colors and usage rules. The files come unchanged from the brand repository.",
  alternates: { canonical: "./" },
};

const logos = [
  { file: "brand/payloadbay-logo-dark-transparent.svg", name: "Logo, dark transparent", w: 400, h: 90, bg: "#0a0f1a" },
  { file: "brand/payloadbay-logo-dark-rounded.svg", name: "Logo, dark rounded", w: 320, h: 100, bg: "#0a0f1a" },
  { file: "brand/payloadbay-logo-light-rounded.svg", name: "Logo, light rounded", w: 320, h: 100, bg: "#ffffff" },
  { file: "brand/payloadbay-mark.svg", name: "Mark", w: 96, h: 96, bg: "#ffffff" },
  { file: "brand/payloadbay-icon-dark-rounded.svg", name: "Icon, dark rounded", w: 96, h: 96, bg: "#0a0f1a" },
  { file: "brand/payloadbay-icon-light-rounded.svg", name: "Icon, light rounded", w: 96, h: 96, bg: "#ffffff" },
];

const colors = [
  { name: "Logo navy", hex: "#09182B", text: "Primary logo artwork on light surfaces." },
  { name: "Accent blue", hex: "#156FDE", text: "Payload dots, bay outline and focused emphasis." },
  { name: "White", hex: "#FFFFFF", text: "Inverse artwork and light surface variants." },
];

const dos = [
  "Use the generated variant that matches the surface.",
  "Keep proportions, colors and clear space.",
  "Use the complete logo when there is room, and the mark for small square spaces.",
  "Call it Payload Bay, in two words.",
];
const donts = [
  "Redraw the wordmark with a font.",
  "Stretch, rotate, crop, outline or recolor the logo.",
  "Add shadows, gradients or effects to the mark.",
  "Write PayloadBay, Payloadbay or PB in public copy.",
];

export default function Brand() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Brand</p>
        <h1 className="h1">Logo, colors and usage</h1>
        <p className="lead">
          The files on this page are unchanged copies from the brand
          repository, which is the only source for Payload Bay brand assets.
          If anything differs, the brand guide wins. There is no separate
          trademark policy yet.
        </p>
        <div className="actions">
          <ButtonLink href={`${brandUrl}/tree/master/dist`} size="lg">
            <IconBrandGithub size={20} aria-hidden="true" />
            Get the files from GitHub
          </ButtonLink>
          <ButtonLink href={`${brandUrl}/blob/master/BRAND.md`} size="lg" variant="secondary">
            Brand guide
          </ButtonLink>
          <ButtonLink href={doc("brand-usage.md")} size="lg" variant="tertiary">
            Brand usage notes
          </ButtonLink>
        </div>
      </div>

      <section className="section section--tight" aria-labelledby="logos-title">
        <div className="container">
          <h2 className="h2" id="logos-title" style={{ fontSize: "1.5rem", marginBottom: 24 }}>
            Logo, mark and icons
          </h2>
          <ul className="grid grid--3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {logos.map((logo) => (
              <li key={logo.file}>
                <figure style={{ margin: 0 }}>
                  <div className="logo-tile" style={{ background: logo.bg }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(logo.file)} alt={logo.name} width={logo.w} height={logo.h} loading="lazy" />
                  </div>
                  <figcaption style={{ marginTop: 8, color: "var(--muted)", fontSize: "0.9rem" }}>
                    {logo.name}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="lead" style={{ fontSize: "0.95rem" }}>
            Keep the complete logo at least 160 pixels wide and the mark at
            least 24 by 24 pixels. Leave clear space equal to the diameter of
            one blue dot.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="colors-title">
        <div className="container">
          <h2 className="h2" id="colors-title" style={{ fontSize: "1.5rem", marginBottom: 24 }}>
            Colors
          </h2>
          <ul className="grid grid--3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {colors.map((color) => (
              <li key={color.hex} className="panel">
                <div className="swatch" style={{ background: color.hex }} role="img" aria-label={`${color.name} swatch`} />
                <h3 className="h3">{color.name}</h3>
                <p>
                  <code className="code-inline">{color.hex}</code>
                </p>
                <p>{color.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="rules-title">
        <div className="container">
          <h2 className="h2" id="rules-title" style={{ fontSize: "1.5rem", marginBottom: 24 }}>
            Usage rules
          </h2>
          <div className="grid grid--2">
            <div className="panel">
              <h3 className="h3">Do</h3>
              <ul className="check-list">
                {dos.map((item) => (
                  <li key={item}>
                    <IconCheck size={18} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <h3 className="h3">Do not</h3>
              <ul className="check-list">
                {donts.map((item) => (
                  <li key={item}>
                    <IconX size={18} aria-hidden="true" style={{ color: "var(--danger)" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="lead" style={{ fontSize: "0.95rem" }}>
            Typography is Inter. Approved claims: A safe landing place for
            every event. Receive instantly. Deliver reliably.
          </p>
        </div>
      </section>

      <CtaBand title="Building something with Payload Bay" />
    </>
  );
}
