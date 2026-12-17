// Public case notes summarize the linked sources. Exercises and interview practice are original.
export const fieldPlaybooks = [
  {
    id: "workday",
    name: "Workday",
    roleName: "Principal Forward Deployed Engineer",
    logoBadge: "WD",
    accentColor: "#174A91",
    tagline: "Investigate a Workday-to-Entra identity rollout and prove it handles rehires and effective dates safely.",
    overview: "Workday describes principal FDE work as hands-on delivery with customers, informed by how their tenants, permissions, integrations, and business processes are configured. Use this playbook to practice debugging a cross-system HR deployment and turning the findings into a rollout decision.",
    compensationTier: "Use the specific Workday posting for the location and level. Confirm the compensation range and travel expectations with the recruiter.",
    products: ["Workday HCM", "Workday Web Services", "Microsoft Entra provisioning"],
    publicCase: "Workday published a first-party account of its internal HR team building several Sana workflows, including one to improve performance check-ins. Microsoft separately documents the Workday-to-Entra provisioning integration, including its handling of effective-dated changes. The exercise below uses that integration pattern.",
    exercise: {
      title: "The rehire that created a second account",
      briefing: "HR is piloting one region. A returning worker has two directory accounts, and a future-dated departure is scheduled to lose access early. HR wants to expand tomorrow. You have synthetic Workday worker records, mapping settings, and directory provisioning logs.",
      deliverable: "Produce an annotated event timeline, a source-to-target identity mapping, a test matrix, and a one-paragraph go/no-go recommendation to HR and IT.",
      runbook: [
        "Align HR and IT on the identity owner, durable identifier, and effective-time rules. Scope the pilot to a test group.",
        "Follow the two symptoms back through Workday records, provisioning mappings and target account logs. Write a hypothesis and a disconfirming test for each.",
        "Run hire, rehire, future departure and ambiguous-match fixtures first. Compare the resulting directory changes with the approved policy.",
        "Keep the pilot gated until identities reconcile and both teams can explain each exception. Write down how to pause and who communicates the decision."
      ],
      acceptance: [
        "Replaying the rehire fixture preserves a single directory identity. Mark any ambiguous match for manual review.",
        "Future-dated changes apply according to the agreed policy and time zone. Validate both sides of the effective-time boundary.",
        "Run the same fixtures twice. Correlate each result with a provisioning log and describe how to pause the rollout without making bulk changes to production identities."
      ]
    },
    interviewStages: [
      { stage: "Discovery rehearsal", details: "Clarify the system of record, worker identifiers, effective-time policy, and who approves provisioning changes." },
      { stage: "Integration debugging", details: "Trace one synthetic worker through extraction, mapping, matching, and the target account update. Explain where the duplicate first became possible." },
      { stage: "Rollout decision", details: "Present the pilot scope, a cutoff for pausing, and the evidence HR and IT need to approve expansion." }
    ],
    redFlags: ["Using email as the sole match key without checking whether it can change or be reused.", "Treating the time an event is received as its effective date.", "Expanding the pilot before the worker lifecycle and reversal cases pass."],
    sampleQuestions: [
      { q: "A rehire has a different email but the same durable worker ID. What determines whether you update an existing account?", tip: "Review identity policy and existing links first. Show one unambiguous match, one ambiguous match, and the audit output for each." },
      { q: "Engineering wants to broaden the pilot while IT is still checking an early deactivation. What do you recommend?", tip: "State the evidence gap, the affected population, the condition that blocks expansion, and the next verified update." }
    ],
    sources: [
      { kind: "Role description", label: "Workday principal FDE role", url: "https://workday.wd5.myworkdayjobs.com/en-US/Workday/job/Prinicipal-Forward-Deployed-Engineer_JR-0111290" },
      { kind: "Public deployment", label: "Workday’s internal HR workflows with Sana", url: "https://blog.workday.com/en-us/how-workdays-hr-team-is-reimagining-workflows-with-sana.html" },
      { kind: "Technical documentation", label: "Microsoft’s Workday–Entra integration reference", url: "https://learn.microsoft.com/en-us/entra/identity/app-provisioning/workday-integration-reference" },
      { kind: "GitHub examples", label: "Microsoft Entra inbound provisioning samples for a separate API-driven integration pattern", url: "https://github.com/AzureAD/entra-id-inbound-provisioning" }
    ]
  },
  {
    id: "stripe",
    name: "Stripe",
    roleName: "Integration Engineer, Professional Services",
    logoBadge: "STR",
    accentColor: "#5043C2",
    tagline: "Trace a payout mismatch to its source and demonstrate that replaying payment events leaves the ledger consistent.",
    overview: "Stripe’s Professional Services role describes customer discovery, hands-on integration work, debugging unfamiliar code, and improving production readiness. This exercise combines those skills with a settlement problem that requires engineering and finance to agree on what actually reconciles.",
    compensationTier: "Use Stripe’s posting for the location and level. Confirm the base range and whether variable compensation or equity applies.",
    products: ["Stripe Checkout", "Stripe webhooks", "Payout reconciliation reports"],
    publicCase: "Stripe published how its own finance team migrated vendor payments to Global Payouts in waves and improved payment traceability by tying outbound payments to invoices. The practice case is a separate incoming-settlement reconciliation problem using automatic payout batches.",
    exercise: {
      title: "The payout that missed month-end",
      briefing: "The controller’s bank statement and internal ledger disagree. The fixtures mix delayed settlement, a refund, fees and a duplicate webhook delivery. You have a bank CSV, an itemized Stripe payout report and a test-mode event log.",
      deliverable: "Build a reconciliation script and exception report. Show the finance owner how each bank deposit maps to an automatic payout batch and which discrepancies need investigation.",
      runbook: [
        "Agree with finance on the payout type, currency, bank posting window and ledger cutoff before joining records.",
        "Link an itemized report to the payout batch, then reconcile its charges, refunds and fees to the bank deposit. Keep timing differences distinct from genuine drift.",
        "Test a missed event, duplicated events and out-of-order delivery. Produce a dry-run correction report for finance to review before any write.",
        "Pilot against a narrow date range and establish an owner for unresolved exceptions. Compare daily exception counts and hours spent on manual reconciliation."
      ],
      acceptance: [
        "Every line is classified as matched, a timing difference, or an owned exception. Differences remain visible with payout and transaction identifiers.",
        "The reconciliation accounts for refunds and fees with integer minor units and separate currency totals.",
        "Deliver duplicate and out-of-order events in a test run. Replaying them produces no duplicate ledger entries or state regression."
      ]
    },
    interviewStages: [
      { stage: "Finance discovery", details: "Agree on the reporting cutoffs, source of truth and what counts as a resolved exception." },
      { stage: "Coding rehearsal", details: "Join payout rows to the ledger, handle duplicate deliveries and make one discrepancy traceable to its source." },
      { stage: "Rollout review", details: "Show the controller a dry-run report, explain the approval gate for any correction, and define a daily check." }
    ],
    redFlags: ["Equating a successful payment with cash arriving in the bank.", "Replaying events without guarding the business write against duplicates.", "Balancing across currencies or quietly suppressing exceptions to make totals match."],
    sampleQuestions: [
      { q: "An automatic payout affects the Stripe balance on Friday and arrives at the bank on Monday. How do you explain the difference?", tip: "Separate settlement and bank posting dates. Keep the item visible in transit and attach the payout identifier." },
      { q: "Event processing succeeds but the response times out. What makes retrying safe?", tip: "Show the transactional guard for the ledger write and demonstrate replay using the same event and a second event for the same business operation." }
    ],
    sources: [
      { kind: "Role description", label: "Stripe Professional Services Integration Engineer", url: "https://stripe.com/careers/listing/integration-engineer-professional-services/8203975" },
      { kind: "Public deployment", label: "Stripe’s own Global Payouts migration", url: "https://stripe.com/blog/stripe-on-stripe-what-we-learned-moving-1b-in-vendor-payments-to-global-payouts" },
      { kind: "Technical documentation", label: "Stripe payout reconciliation report and batch rules", url: "https://docs.stripe.com/reports/payout-reconciliation" },
      { kind: "Technical documentation", label: "Stripe webhook delivery and duplicate handling", url: "https://docs.stripe.com/webhooks" },
      { kind: "GitHub example", label: "Stripe Checkout sample with a test integration", url: "https://github.com/stripe-samples/checkout-one-time-payments" }
    ]
  },
  {
    id: "salesforce",
    name: "Salesforce",
    roleName: "Forward Deployed Engineer, Agentforce",
    logoBadge: "SF",
    accentColor: "#14679E",
    tagline: "Deploy a support agent with scoped actions, reliable human handoff, and a testable release gate.",
    overview: "Salesforce describes its FDE role as building and deploying agentic solutions with enterprise customers. This playbook focuses on the customer support decisions that sit across Service Cloud, the agent’s knowledge, the action layer, and the service team that owns escalations.",
    compensationTier: "Use the Salesforce posting for the specific geography and level. Confirm role scope and compensation with the recruiter.",
    products: ["Agentforce", "Service Cloud", "Agentforce Testing API"],
    publicCase: "Salesforce reports that Wiley uses Agentforce for common service requests during seasonal spikes, alongside Service Cloud and AI support for human representatives. The exercise uses a fictional support team and a separate set of policies.",
    exercise: {
      title: "A support handoff that loses the case",
      briefing: "A retailer’s agent answers routine order questions, but sends refund disputes into a human queue without the case ID or context. The support lead wants to launch before a promotion. Work with synthetic conversations, knowledge articles and Service Cloud-style case records.",
      deliverable: "Create a supported-intent list, action permissions, a handoff payload contract, and a scorecard that separates resolution quality from escalation and repeat contact.",
      runbook: [
        "Pick supported intents with the service owner. Assign a knowledge owner and define which cases always go to a person.",
        "Keep lookups in the user’s authorized scope. Create a handoff contract and test it with the team that receives the case.",
        "Use single-turn tests for actions and full conversations for handoffs. Include an unrelated order, stale policy, and a failed tool call in regression fixtures.",
        "Pilot one intent or channel. Watch case reopens and failed handoffs as well as containment. Revert to assisted service if the support team cannot recover cases."
      ],
      acceptance: [
        "Authorized routine questions return grounded answers. An unresolved or sensitive case reaches a human with the case ID, reason and relevant conversation context.",
        "Regression tests cover a stale article, a tool timeout and an unauthorized write. Those failures leave customer records intact.",
        "The pilot has a defined fallback to human service and a named owner for failed handoffs."
      ]
    },
    interviewStages: [
      { stage: "Service discovery", details: "Define which requests the service owner considers safe to automate, who owns knowledge freshness and which queue owns escalations." },
      { stage: "Agent integration", details: "Design a read-only lookup and a typed handoff action. Explain how identity, case permissions and context travel through the call." },
      { stage: "Evaluation review", details: "Show both single-turn and multi-turn test scenarios, then explain which results would halt the rollout." }
    ],
    redFlags: ["Optimizing containment while customers reopen the same cases.", "Giving the agent unrestricted write access for a read-only pilot.", "Testing only answers and skipping the handoff path under failure."],
    sampleQuestions: [
      { q: "How can fewer escalations be a bad outcome?", tip: "Check repeat contacts, abandoned conversations and correctness alongside containment. A broken escalation path can produce an attractive but misleading metric." },
      { q: "The agent has a case summary but its handoff call fails. What should the customer experience?", tip: "Return an accurate status, capture a traceable failed handoff, and provide an approved fallback channel. Give the service team a way to recover the case." }
    ],
    sources: [
      { kind: "Role description", label: "Salesforce Forward Deployed Engineer role", url: "https://www.salesforce.com/company/careers/teams/tech-and-product/" },
      { kind: "Public customer story", label: "Salesforce’s Wiley service deployment", url: "https://www.salesforce.com/customer-stories/wiley/" },
      { kind: "Technical documentation", label: "Agentforce Testing API for individual turns and conversations", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.html" },
      { kind: "GitHub example", label: "Salesforce Pronto sample with Agentforce actions", url: "https://github.com/trailheadapps/pronto" }
    ]
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    roleName: "Senior Forward Deployed Engineer",
    logoBadge: "CF",
    accentColor: "#AD431B",
    tagline: "Recover an asynchronous import when the destination slows down and duplicate deliveries threaten correctness.",
    overview: "Cloudflare’s senior FDE posting describes working as a technical build partner across customer engagements. This exercise uses Workers and Queues to rehearse diagnosing backpressure, preserving safe retry behavior, and handing an asynchronous workload over to operators.",
    compensationTier: "Use Cloudflare’s role listing for location-specific compensation. Ask about the customer portfolio, travel, and any support expectations.",
    products: ["Cloudflare Workers", "Cloudflare Queues", "R2", "Durable Objects"],
    publicCase: "Cloudflare Engineering describes rebuilding R2 Super Slurper with Workers, Durable Objects, and separate listing and transfer queues. Its write-up explains why the system throttles new work during dependency failures and coordinates transfers to prevent concurrent processing.",
    exercise: {
      title: "An object import that keeps retrying",
      briefing: "A customer’s object migration makes progress until the destination starts rejecting requests. The queue backlog grows, several objects are attempted repeatedly, and unsupported files keep failing. Work with synthetic job and object identifiers in a local or test environment.",
      deliverable: "Build a small producer/consumer proof of concept. Submit a retry and dead-letter policy, an operator replay checklist, and a dashboard sketch for backlog, oldest message age, and error categories.",
      runbook: [
        "Establish whether the bottleneck is intake, processing, object size, or destination limits. Inspect queue age and failure classes before changing concurrency.",
        "Reproduce transient errors and crash-after-write behavior with a small fixture. Confirm what durable state allows a retry to resume safely.",
        "Cap load on the failing dependency, isolate permanently failing objects, and validate one bounded replay before resuming the full import.",
        "Show the customer how to pause producers, confirm migration progress and hand off the recovery procedure with owners and thresholds."
      ],
      acceptance: [
        "A repeated or overlapping delivery yields one logical object transfer within the exercise, backed by a durable record or an idempotent destination operation.",
        "Temporary errors back off and permanent errors become diagnosable dead-letter entries. A bounded replay does not restart the whole migration.",
        "The operator can pause expansion, recover a sample failed object and distinguish queued, complete and failed work from the run logs."
      ]
    },
    interviewStages: [
      { stage: "Workload discovery", details: "Ask about object sizes, acceptable delay, destination limits, and what the customer considers a complete migration." },
      { stage: "Failure rehearsal", details: "Model duplicate deliveries and interrupted writes. Show where acknowledgments, retries, and idempotency belong." },
      { stage: "Operational handoff", details: "Explain how to stop adding load during an outage and how operators can resume with bounded replay." }
    ],
    redFlags: ["Assuming a queue delivers every message exactly once.", "Acknowledging work before its durable result is recorded.", "Making replay automatic for permanent failures without a limit or operator visibility."],
    sampleQuestions: [
      { q: "A worker copies an object, then crashes before acknowledging the message. How do you avoid applying the transfer twice?", tip: "Use an operation key and a durable result or destination check that survives the crash. Test the exact interruption point before approval." },
      { q: "Backlog rises quickly while the destination starts throttling requests. What do you change first?", tip: "Measure the failure rate and oldest message, bound concurrency, back off, and set a threshold to pause the producer before expanding capacity." }
    ],
    sources: [
      { kind: "Role description", label: "Cloudflare Senior Forward Deployed Engineer posting", url: "https://job-boards.greenhouse.io/cloudflare/jobs/8385867" },
      { kind: "Public engineering case", label: "Cloudflare’s Super Slurper architecture and throttling", url: "https://blog.cloudflare.com/making-super-slurper-five-times-faster/" },
      { kind: "Technical documentation", label: "Cloudflare Queues delivery guarantees", url: "https://developers.cloudflare.com/queues/reference/delivery-guarantees/" },
      { kind: "Technical documentation", label: "Cloudflare dead-letter queues", url: "https://developers.cloudflare.com/queues/configuration/dead-letter-queues/" },
      { kind: "GitHub walkthrough", label: "Cloudflare’s producer and consumer example source", url: "https://github.com/cloudflare/cloudflare-docs/blob/production/src/content/docs/queues/get-started.mdx" }
    ]
  },
  {
    id: "retool",
    name: "Retool",
    roleName: "Solutions engineering practice · internal tools",
    logoBadge: "RT",
    accentColor: "#315D51",
    tagline: "Replace a dispatcher’s spreadsheets and scattered admin screens with an auditable exception workflow.",
    overview: "This platform-focused playbook rehearses the work of deploying an internal operations tool with a customer team. It draws on a public Retool implementation. The exercise covers data freshness, permission boundaries, change review, and adoption by the people who will use the tool each shift.",
    compensationTier: "This is a platform practice profile. Use the actual employer posting for a specific role and compensation range.",
    products: ["Retool Apps", "Retool Workflows", "Retool audit logs", "REST APIs / SQL"],
    publicCase: "Retool’s Tripplo case study describes a logistics operation that needed shared visibility into driver availability, truck capacity and delivery status across several tools. Tripplo moved internal workflows onto Retool so the operations team could work from a more unified interface.",
    exercise: {
      title: "The dispatcher’s exception queue",
      briefing: "Dispatchers use spreadsheets and separate panels to handle delayed deliveries. Two agents can claim the same issue, and a stale status can cause a second reassignment. Work with fictional shipments, drivers, events and operator roles.",
      deliverable: "Build a read-only queue first, then prototype one controlled status change. Submit a role matrix, an audit trace and a pilot plan for one shift team.",
      runbook: [
        "Observe a dispatch shift and pick one costly exception to solve. Document who owns the shipment record and which fields can be modified.",
        "Build the read-only queue with source timestamps and compare its results to the current workflow using synthetic data.",
        "Add one audited write with server-side authorization and version checks. Demonstrate competing edits, a stale record and the read-only fallback.",
        "Pilot with one shift. Compare decision time, assignment conflicts and task completion against the existing baseline before expanding."
      ],
      acceptance: [
        "Show the latest data timestamp and flag stale shipments, with a safe read-only state if the source is unavailable.",
        "Two dispatchers updating one shipment cannot silently overwrite each other. Record who made the approved change and when.",
        "Operators can complete a priority dispatch task using synthetic data. Measure task time against the spreadsheet baseline and capture exceptions for follow-up."
      ]
    },
    interviewStages: [
      { stage: "Field workflow discovery", details: "Shadow one dispatch decision and list which systems contain status, capacity and the authoritative write." },
      { stage: "Prototype review", details: "Demonstrate a single exception from arrival through resolution. Explain how ownership, stale data, and competing edits are handled." },
      { stage: "Adoption and rollout", details: "Agree on a pilot team, operational success measures, a fallback and the handoff owner." }
    ],
    redFlags: ["Starting with a dashboard before understanding the decision dispatchers need to make.", "Treating application edit permissions as the only safeguard for the source-system write.", "Measuring deployment success without checking whether operators actually use the workflow."],
    sampleQuestions: [
      { q: "Two dispatchers race to reassign the same driver. Where do you enforce the rule that only one update can win?", tip: "Use a compare-and-set or transaction in the authoritative backend, return the conflict to the UI, and show both users the latest state." },
      { q: "The operations team wants approvals, alerts, and analytics at launch. What goes into the first pilot?", tip: "Choose a repeated decision with measurable cost. Include only the necessary read, one audited action, and a clear exception path." }
    ],
    sources: [
      { kind: "Public customer story", label: "Tripplo’s internal logistics work at Retool", url: "https://retool.com/blog/tripplo-customer-story" },
      { kind: "Technical documentation", label: "Retool Workflows quickstart and run logs", url: "https://docs.retool.com/workflows/quickstart" },
      { kind: "Technical documentation", label: "Retool user audit logs", url: "https://docs.retool.com/org-users/guides/monitoring/audit-logs" },
      { kind: "GitHub examples", label: "Retool App Exchange sample apps", url: "https://github.com/tryretool/retool-app-exchange" }
    ]
  }
];
