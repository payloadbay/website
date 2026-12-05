import type { Metadata } from "next";
import { EventsWindow, Illustration } from "@/components/mockups";
import { asset } from "@/lib/site";

// Source for public/assets/social.png. Run `bun run og` after `bun run build`.
export const metadata: Metadata = {
  title: "Social image source",
  robots: { index: false, follow: false },
};

export default function OgSource() {
  return (
    <div className="container" style={{ padding: "24px 0" }}>
      <div id="og-card" className="og-card">
        <div className="og-card__copy">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("assets/logo.svg")} alt="Payload Bay" width={220} height={50} />
          <p className="og-card__title">A safe landing place for every event</p>
          <p className="og-card__text">
            Receive webhooks, forward to a healthy target, retry and replay.
          </p>
        </div>
        <div className="og-card__mock">
          <Illustration caption="Illustration of the event list and inspector with example data">
            <EventsWindow />
          </Illustration>
        </div>
      </div>
    </div>
  );
}
