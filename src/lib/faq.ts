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
          "Yes, under AGPL-3.0-only. The code for the paid editions is public too, but has its own license and needs a license key to use. See the [license page](/license/) for what that means in practice.",
      },
    ],
  },
  {
    title: "Hosted and self-hosted",
    items: [
      {
        question: "What is the difference between hosted and self-hosted?",
        answer:
          "Both run the same software. Hosted means we run it and nothing needs installing. Access is by invitation during the beta. Self-hosted means you run it on your own server and look after your own data, backups and updates. The [self-hosting guide](https://docs.payloadbay.dev/self-hosting) covers the setup.",
      },
      {
        question: "Is there a free tier, and what will hosting cost?",
        answer:
          "Self-hosting is free, you only pay for your own server. The paid editions Business and Enterprise add features for companies. Business costs 49 euros a month or 490 euros a year for each installation, plus tax, and Enterprise is priced on request. Paid plans for the hosted app are not on sale yet. See the [pricing page](/pricing/).",
      },
    ],
  },
  {
    title: "Editions",
    items: [
      {
        question: "Which features need a paid edition?",
        answer:
          "From v0.2.0, Business adds the roles Admin, Operator and Viewer, the audit log and required passkeys. Enterprise adds custom permissions. Everything about receiving, delivering and replaying events stays free, without limits. The [editions guide](https://docs.payloadbay.dev/self-hosting/editions) has the full list.",
      },
      {
        question: "What happens when a license expires?",
        answer:
          "Events keep flowing, and everyone keeps their role and permissions. Only giving out new paid roles and viewing the audit log pause until you enter a new license.",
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
          "Write to [support@payloadbay.dev](mailto:support@payloadbay.dev). We answer within three business days. You can also ask in the [project discussions](https://github.com/orgs/payloadbay/discussions), or read the [documentation](https://docs.payloadbay.dev).",
      },
    ],
  },
];
