/* Fake, client-side behaviour for the homepage demo. No network, no clock:
   times advance by a fixed step so server and browser render the same. */

export type Attempt = {
  n: number;
  target: string;
  status: number;
  ms: number;
};

export type DemoEvent = {
  id: string;
  method: string;
  path: string;
  source: string;
  time: string;
  target: string;
  attempts: Attempt[];
};

export type DemoState = {
  events: DemoEvent[];
  selected: string;
  receiverOffline: boolean;
  seq: number;
  seconds: number;
  message: string;
};

export const MAX_ATTEMPTS = 3;
const TIME_STEP = 9;
const START_SECONDS = 12 * 3600 + 4 * 60 + 40;

export function formatTime(total: number): string {
  const h = Math.floor(total / 3600) % 24;
  const m = Math.floor(total / 60) % 60;
  const s = total % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

export function isDelivered(event: DemoEvent): boolean {
  const last = event.attempts[event.attempts.length - 1];
  return Boolean(last) && last.status >= 200 && last.status < 300;
}

export function isFailed(event: DemoEvent): boolean {
  return !isDelivered(event) && event.attempts.length >= MAX_ATTEMPTS;
}

/** Plain-language outcome shown in the list and the inspector. */
export function outcome(event: DemoEvent): string {
  const last = event.attempts[event.attempts.length - 1];
  if (isDelivered(event)) {
    return `Delivered to ${last.target} in ${last.ms} ms`;
  }
  if (isFailed(event)) {
    return `Gave up after ${event.attempts.length} attempts, receiver unavailable`;
  }
  return "Receiver unavailable, retrying in 30 s";
}

export function outcomeKind(event: DemoEvent): "ok" | "wait" | "fail" {
  if (isDelivered(event)) return "ok";
  return isFailed(event) ? "fail" : "wait";
}

export function payload(event: DemoEvent): string {
  return JSON.stringify(
    { id: event.id, source: event.source, received: event.time },
    null,
    2,
  );
}

function makeAttempt(n: number, target: string, offline: boolean): Attempt {
  return offline
    ? { n, target, status: 503, ms: 180 + n * 23 }
    : { n, target, status: 200, ms: 84 + n * 17 };
}

export function initialState(): DemoState {
  return {
    events: [
      {
        id: "evt_1004",
        method: "POST",
        path: "/hooks/payments",
        source: "Payments",
        time: "12:04:18",
        target: "Laptop (Runner)",
        attempts: [{ n: 1, target: "Laptop (Runner)", status: 200, ms: 120 }],
      },
      {
        id: "evt_1003",
        method: "POST",
        path: "/hooks/billing",
        source: "Billing",
        time: "12:03:51",
        target: "api.example.test",
        attempts: [{ n: 1, target: "api.example.test", status: 503, ms: 214 }],
      },
      {
        id: "evt_1002",
        method: "POST",
        path: "/hooks/payments",
        source: "Payments",
        time: "12:02:40",
        target: "Laptop (Runner)",
        attempts: [{ n: 1, target: "Laptop (Runner)", status: 200, ms: 96 }],
      },
      {
        id: "evt_1001",
        method: "POST",
        path: "/hooks/shop",
        source: "Shop",
        time: "12:01:07",
        target: "api.example.test",
        attempts: [
          { n: 1, target: "api.example.test", status: 503, ms: 201 },
          { n: 2, target: "api.example.test", status: 503, ms: 233 },
          { n: 3, target: "api.example.test", status: 503, ms: 187 },
        ],
      },
    ],
    selected: "evt_1003",
    /* Matches the selected event, which is retrying because its receiver is down. */
    receiverOffline: true,
    seq: 1005,
    seconds: START_SECONDS,
    message: "",
  };
}

export function select(state: DemoState, id: string): DemoState {
  if (!state.events.some((e) => e.id === id)) return state;
  return { ...state, selected: id, message: "" };
}

export function toggleReceiver(state: DemoState): DemoState {
  const receiverOffline = !state.receiverOffline;
  return {
    ...state,
    receiverOffline,
    message: receiverOffline
      ? "Receiver set to offline. New deliveries will fail."
      : "Receiver set to online. New deliveries will succeed.",
  };
}

export function sendTest(state: DemoState): DemoState {
  const seconds = state.seconds + TIME_STEP;
  const id = `evt_${state.seq}`;
  const target = "Laptop (Runner)";
  const event: DemoEvent = {
    id,
    method: "POST",
    path: "/hooks/test",
    source: "Dashboard",
    time: formatTime(seconds),
    target,
    attempts: [makeAttempt(1, target, state.receiverOffline)],
  };
  return {
    ...state,
    events: [event, ...state.events],
    selected: id,
    seq: state.seq + 1,
    seconds,
    message: `Test event ${id} sent. ${outcome(event)}.`,
  };
}

export function replay(state: DemoState): DemoState {
  const event = state.events.find((e) => e.id === state.selected);
  if (!event) return state;
  const attempt = makeAttempt(
    event.attempts.length + 1,
    event.target,
    state.receiverOffline,
  );
  const updated = { ...event, attempts: [...event.attempts, attempt] };
  return {
    ...state,
    events: state.events.map((e) => (e.id === event.id ? updated : e)),
    seconds: state.seconds + TIME_STEP,
    message: `Replayed ${event.id}: attempt ${attempt.n} answered ${attempt.status} in ${attempt.ms} ms. ${outcome(updated)}.`,
  };
}
