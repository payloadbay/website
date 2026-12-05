"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { Button } from "@heroui/react";
import {
  IconCheck,
  IconCopy,
  IconPlayerPlay,
  IconSend,
} from "@tabler/icons-react";
import {
  type DemoState,
  initialState,
  outcome,
  outcomeKind,
  payload,
  replay,
  select,
  sendTest,
  toggleReceiver,
} from "@/lib/demo";

type Action =
  | { type: "select"; id: string }
  | { type: "replay" }
  | { type: "send" }
  | { type: "receiver" };

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case "select":
      return select(state, action.id);
    case "replay":
      return replay(state);
    case "send":
      return sendTest(state);
    case "receiver":
      return toggleReceiver(state);
  }
}

/* Interactive demo with example data. Everything runs in the browser, there
   are no network calls. */
export function Demo() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const event = state.events.find((e) => e.id === state.selected)!;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard?.writeText(payload(event));
    } catch {
      /* The copied state is still shown, the demo data is not sensitive. */
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="demo" aria-label="Interactive demo with example data">
      <div className="demo__bar">
        <span className="demo__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="demo__title">Incoming requests</span>
        <div className="demo__tools">
          <Button size="sm" variant="secondary" onPress={() => dispatch({ type: "send" })}>
            <IconSend size={16} aria-hidden="true" />
            Send test event
          </Button>
          <Button
            size="sm"
            variant="tertiary"
            aria-pressed={state.receiverOffline}
            onPress={() => dispatch({ type: "receiver" })}
          >
            Receiver: {state.receiverOffline ? "offline" : "online"}
          </Button>
        </div>
      </div>

      <div className="demo__body">
        <div className="demo__list">
          <h3 className="demo__heading">Requests received</h3>
          <ul>
            {state.events.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  className="demo__row"
                  aria-pressed={e.id === state.selected}
                  onClick={() => dispatch({ type: "select", id: e.id })}
                >
                  <span className="demo__line">
                    <strong>
                      {e.method} {e.path}
                    </strong>
                    <time>{e.time}</time>
                  </span>
                  <span className="demo__muted">From {e.source}</span>
                  <span className="demo__outcome" data-kind={outcomeKind(e)}>
                    {outcome(e)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="demo__detail">
          <h3 className="demo__heading">
            {event.method} {event.path}
          </h3>
          <p className="demo__muted">
            Received {event.time} from {event.source}
          </p>
          <p className="demo__outcome demo__outcome--big" data-kind={outcomeKind(event)}>
            {outcome(event)}
          </p>
          <div className="demo__actions">
            <Button size="sm" onPress={() => dispatch({ type: "replay" })}>
              <IconPlayerPlay size={16} aria-hidden="true" />
              Replay
            </Button>
            <Button size="sm" variant="secondary" onPress={copy}>
              {copied ? (
                <IconCheck size={16} aria-hidden="true" />
              ) : (
                <IconCopy size={16} aria-hidden="true" />
              )}
              {copied ? "Copied" : "Copy payload"}
            </Button>
          </div>

          <h4 className="demo__sub">Original request</h4>
          <pre className="demo__code">{payload(event)}</pre>

          <h4 className="demo__sub">Delivery attempts</h4>
          <ol className="demo__attempts">
            {event.attempts.map((a) => (
              <li key={a.n} data-ok={a.status < 300}>
                <span>
                  Attempt {a.n} to {a.target}
                </span>
                <span>
                  {a.status < 300 ? "Answered" : "Failed with"} {a.status}, {a.ms} ms
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {copied ? "Payload copied. " : ""}
        {state.message}
      </p>
    </section>
  );
}
