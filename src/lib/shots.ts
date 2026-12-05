import sizes from "./shots.json";

export type Shot = { src: string; width: number; height: number; alt: string };

type Name = keyof typeof sizes;

function shot(name: Name, alt: string): Shot {
  const { width, height } = sizes[name];

  return { src: `shots/${name}.webp`, width, height, alt };
}

// Real screenshots of the running application with example data.
export const shots = {
  dashboardDesktop: shot(
    "dashboard-desktop",
    "Payload Bay overview page with request, execution and outgoing attempt counts and a 24 hour traffic chart",
  ),
  eventDesktop: shot(
    "event-desktop",
    "Event inspection dialog showing the stored original request body of a payment event",
  ),
  attemptsDesktop: shot(
    "attempts-desktop",
    "Event inspection dialog showing a delivery attempt that received HTTP 503 and a replay button",
  ),
  routesDesktop: shot(
    "routes-desktop",
    "Project page listing destinations and ingress routes with their published or draft status",
  ),
  healthDesktop: shot(
    "health-desktop",
    "Jobs and queues page with due deliveries, successful and failed attempts and a delivery activity chart",
  ),
  dashboardMobile: shot(
    "dashboard-mobile",
    "Overview page on a phone screen",
  ),
  eventMobile: shot(
    "event-mobile",
    "Event inspection dialog on a phone screen",
  ),
  attemptsMobile: shot(
    "attempts-mobile",
    "Delivery attempt with HTTP 503 on a phone screen",
  ),
} satisfies Record<string, Shot>;
