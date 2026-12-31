import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { asset, siteUrl, tagline } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../../public/assets/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter",
});

const title = "Payload Bay | A safe landing place for every event";
const description =
  "Payload Bay receives webhooks, stores the original request, forwards it to a healthy target and lets you inspect and replay every delivery. Open source and self-hostable. The hosted app is in beta and open to everyone.";
const socialImage = new URL("assets/social.png", siteUrl).href;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s | Payload Bay" },
  description,
  applicationName: "Payload Bay",
  icons: { icon: asset("favicon.svg") },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Payload Bay",
    title,
    description,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: `Payload Bay dashboard showing received events. ${tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`} data-theme="dark">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
