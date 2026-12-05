import { asset } from "@/lib/site";
import type { Shot } from "@/lib/shots";

export function Screenshot({
  shot,
  priority = false,
  sizes,
}: {
  shot: Shot;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(shot.src)}
      width={shot.width}
      height={shot.height}
      alt={shot.alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className="block h-auto w-full"
    />
  );
}

export function BrowserFrame({
  shot,
  address = "app.payloadbay.dev",
  priority,
  sizes,
}: {
  shot: Shot;
  address?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="browser-frame">
      <div className="browser-frame__bar" aria-hidden="true">
        <span className="browser-frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-frame__address">{address}</span>
      </div>
      <Screenshot shot={shot} priority={priority} sizes={sizes} />
    </figure>
  );
}

export function PhoneFrame({ shot }: { shot: Shot }) {
  return (
    <figure className="phone-frame">
      <div className="phone-frame__screen">
        <Screenshot shot={shot} sizes="(min-width: 768px) 260px, 70vw" />
      </div>
    </figure>
  );
}
