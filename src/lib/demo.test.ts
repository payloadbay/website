import { describe, expect, test } from "bun:test";
import {
  initialState,
  isDelivered,
  isFailed,
  outcome,
  replay,
  select,
  sendTest,
  toggleReceiver,
} from "./demo";

const current = (s: ReturnType<typeof initialState>) =>
  s.events.find((e) => e.id === s.selected)!;

describe("demo", () => {
  test("starts with a retrying event selected", () => {
    const s = initialState();
    expect(outcome(current(s))).toBe("Receiver unavailable, retrying in 30 s");
  });

  test("starts with the receiver offline, matching the retrying event", () => {
    const s = initialState();
    expect(s.receiverOffline).toBe(true);
    expect(isDelivered(current(s))).toBe(false);
  });

  test("replay adds a successful attempt once the receiver is online", () => {
    const s = replay(toggleReceiver(initialState()));
    const e = current(s);
    expect(e.attempts).toHaveLength(2);
    expect(e.attempts[1].status).toBe(200);
    expect(isDelivered(e)).toBe(true);
    expect(s.message).toContain("Replayed evt_1003");
  });

  test("replay fails and finally gives up while the receiver is offline", () => {
    const s = replay(replay(initialState()));
    const e = current(s);
    expect(e.attempts.map((a) => a.status)).toEqual([503, 503, 503]);
    expect(isFailed(e)).toBe(true);
  });

  test("send test event adds and selects a new row", () => {
    const s = sendTest(initialState());
    expect(s.events).toHaveLength(5);
    expect(s.selected).toBe("evt_1005");
    expect(s.events[0].path).toBe("/hooks/test");
    expect(sendTest(s).events[0].id).toBe("evt_1006");
  });

  test("select changes the inspector and ignores unknown ids", () => {
    const s = initialState();
    expect(select(s, "evt_1001").selected).toBe("evt_1001");
    expect(select(s, "nope")).toBe(s);
  });
});
