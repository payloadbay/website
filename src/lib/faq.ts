/* Plain data so it can be tested. Answers may link with [label](href). */
export type FaqEntry = { question: string; answer: string };
export type FaqGroup = { title: string; items: FaqEntry[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "The basics",
    items: [
      {
        question: "What is Payload Bay?",
        answer:
          "A webhook gateway. It gives each provider a stable URL, stores the original request, delivers it to a healthy target and keeps every attempt so you can inspect and replay it.",
      },
      {
        question: "Is it open source?",
        answer:
          "Yes. Payload Bay is licensed AGPL-3.0-only. See the [license page](/license/) for what that means in practice.",
      },
    ],
  },
  {
    title: "Hosted and self-hosted",
    items: [
      {
        question: "What is the difference between hosted and self-hosted?",
        answer:
          "Both run the same software. Hosted means we run it and nothing needs installing. Access is by invitation during the alpha. Self-hosted means you run it on your own server and look after your own data, backups and updates. The [self-hosting guide](https://docs.payloadbay.dev/self-hosting) covers the setup.",
      },
      {
        question: "Is there a free tier, and what will hosting cost?",
        answer:
          "Self-hosting is free, you only pay for your own server. Hosted pricing is coming soon and has not been decided, see the [pricing page](/pricing/).",
      },
    ],
  },
  {
    title: "Deliveries and replay",
    items: [
      {
        question: "How do replays work?",
        answer:
          "Every event keeps its original request. A replay sends that stored request to your targets again and records a new attempt next to the earlier ones, so you can fix a receiver first and replay afterwards.",
      },
      {
        question: "What delivery guarantee does it give?",
        answer:
          "At-least-once. In rare cases a receiver can see the same event twice, so make it handle repeats.",
      },
    ],
  },
  {
    title: "Security",
    items: [
      {
        question: "What are the security basics?",
        answer:
          "Administrators of the hosted service do not automatically see your events or secrets, access needs an explicit grant. When you self-host, you control access to everything. Report vulnerabilities through the [security policy](https://github.com/payloadbay/.github/security/policy).",
      },
      {
        question: "Where can I ask something that is not listed here?",
        answer:
          "In the [project discussions](https://github.com/orgs/payloadbay/discussions), or read the [documentation](https://docs.payloadbay.dev).",
      },
    ],
  },
];
