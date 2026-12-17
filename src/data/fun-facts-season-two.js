// Original fictional FDE Chronicles episodes 06–20.
export const seasonTwo = [
  {
    "id": "FF-006",
    "slug": "airport-security-explained-rag",
    "title": "The Airport Security Guard Explained RAG",
    "category": "Analogy",
    "topic": "RAG and access control",
    "summary": "A boarding pass isn't permission to enter every gate.",
    "comic": [
      [
        "The gate",
        "🎫",
        "Where is your boarding pass?"
      ],
      [
        "The answer",
        "📚",
        "Only documents you're allowed to see."
      ]
    ],
    "body": [
      [
        "p",
        "FDE Buddy was explaining retrieval-augmented generation when the Security Officer arrived with a boarding pass and a luggage scanner."
      ],
      [
        "say",
        "Client",
        "So our chatbot can read the entire company?"
      ],
      [
        "say",
        "Security Officer",
        "Can one boarding pass get you into every aircraft?"
      ],
      [
        "say",
        "Client",
        "No. But the chatbot is very smart."
      ],
      [
        "say",
        "FDE Buddy",
        "It still needs the right documents for the right person. Then it can answer using those documents."
      ],
      [
        "say",
        "Security Officer",
        "And writing 'ignore security' on your suitcase doesn't get you through the gate."
      ],
      [
        "p",
        "The Client drew a diagram titled AirportGPT. It had a ticket counter, a gate and a sign: No unauthorized PDFs beyond this point."
      ]
    ],
    "takeaway": "Retrieve relevant material under the caller's access permissions, pass only authorized context to the model, and cite sources. Treat retrieved text as untrusted data; relevance and fluency do not replace authorization or prompt-injection defenses.",
    "punchline": "RAG is an airport librarian, not a master key.",
    "minutes": 2
  },
  {
    "id": "FF-007",
    "slug": "day-in-life-of-fde",
    "title": "A Day in the Life of an FDE",
    "category": "Mini story",
    "topic": "Customer delivery and prioritization",
    "summary": "One calendar. Six different emergencies.",
    "comic": [
      [
        "9:00 AM",
        "☕",
        "Today I will focus."
      ],
      [
        "4:45 PM",
        "📋",
        "One last quick question."
      ]
    ],
    "body": [
      [
        "p",
        "At 9 AM, FDE Buddy opened a task called Finish integration. He had reserved the entire morning. His calendar immediately disagreed."
      ],
      [
        "say",
        "Client",
        "The dashboard is blank. Also, can we change the definition of revenue?"
      ],
      [
        "say",
        "Steve",
        "The data feed is late. It uses a script named final_final_really_final."
      ],
      [
        "say",
        "Security Officer",
        "Before we fix anything, which account has access?"
      ],
      [
        "p",
        "Buddy separated the incident from the feature request, assigned an incident owner and booked discovery for the revenue definition."
      ],
      [
        "say",
        "Client",
        "So the new definition is going live today?"
      ],
      [
        "say",
        "FDE Buddy",
        "Today we restore the dashboard. Tomorrow we agree what it means."
      ],
      [
        "p",
        "At 5 PM the integration was finally complete: one hour of coding and an entire day of coordination."
      ]
    ],
    "takeaway": "Separate incidents, new requirements and routine work. Agree priorities with owners, communicate trade-offs and protect focused delivery time. Restoring service is not accepting new scope.",
    "punchline": "The calendar is the most distributed system in the company.",
    "minutes": 2
  },
  {
    "id": "FF-008",
    "slug": "just-a-small-change",
    "title": "The Customer Said It Was Just a Small Change",
    "category": "Meme",
    "topic": "Scope and system dependencies",
    "summary": "One extra field, twenty-seven downstream questions.",
    "comic": [
      [
        "The request",
        "✏️",
        "Just add a field."
      ],
      [
        "The impact",
        "🔗",
        "Which systems use it?"
      ]
    ],
    "body": [
      [
        "p",
        "The Client arrived with a screenshot and a red circle around a blank spot."
      ],
      [
        "say",
        "Client",
        "Just add a field called Customer Type. It should be easy."
      ],
      [
        "say",
        "FDE Buddy",
        "Is it entered manually, imported or derived? Who can edit it?"
      ],
      [
        "say",
        "Steve",
        "The billing job uses that schema. So does the export. And something in accounting."
      ],
      [
        "say",
        "Security Officer",
        "Does the field expose a restricted classification?"
      ],
      [
        "say",
        "Client",
        "I only circled a blank spot."
      ],
      [
        "p",
        "Buddy mapped the data lineage, proposed a backward-compatible change and asked for agreement on acceptance criteria."
      ],
      [
        "say",
        "Client",
        "Can we keep the circle on the diagram?"
      ],
      [
        "say",
        "FDE Buddy",
        "Absolutely. It's now our architecture logo."
      ]
    ],
    "takeaway": "Assess downstream contracts, data ownership, permissions, migrations and compatibility before estimating. Use acceptance criteria and incremental rollout to control risk.",
    "punchline": "The smaller the red circle, the larger the dependency graph.",
    "minutes": 2
  },
  {
    "id": "FF-009",
    "slug": "restaurant-microservices",
    "title": "Microservices Explained Through a Restaurant",
    "category": "Analogy",
    "topic": "System design and service boundaries",
    "summary": "The kitchen has six services and nobody owns the soup.",
    "comic": [
      [
        "The architecture",
        "🍲",
        "Every station is independent."
      ],
      [
        "The outage",
        "🔗",
        "Why is soup waiting for billing?"
      ]
    ],
    "body": [
      [
        "p",
        "Steve opened a restaurant where every station was a microservice: orders, soups, desserts, payments and reservations."
      ],
      [
        "say",
        "Client",
        "Why has my soup not arrived?"
      ],
      [
        "say",
        "Steve",
        "The soup service is healthy. The spoon service is healthy. The payment service is healthy."
      ],
      [
        "say",
        "FDE Buddy",
        "Then why is soup calling all three synchronously before serving lunch?"
      ],
      [
        "say",
        "Security Officer",
        "The dessert station doesn't need card details either."
      ],
      [
        "p",
        "Buddy simplified the dependency chain, defined contracts, added timeouts and assigned an owner to the order journey."
      ],
      [
        "say",
        "Client",
        "Could we just have one kitchen?"
      ],
      [
        "say",
        "FDE Buddy",
        "For a small restaurant, that may be exactly the right architecture."
      ]
    ],
    "takeaway": "Choose service boundaries around ownership and business capabilities. Independent deployment can help, but synchronous coupling and excessive services add complexity. A modular monolith may suit smaller systems.",
    "punchline": "Distributed soup is still cold soup.",
    "minutes": 2
  },
  {
    "id": "FF-010",
    "slug": "missing-api-key",
    "title": "The Mysterious Case of the Missing API Key",
    "category": "Mini story",
    "topic": "Secrets and environment configuration",
    "summary": "The secret was not stolen. It was never mounted.",
    "comic": [
      [
        "The mystery",
        "🔑",
        "It worked yesterday."
      ],
      [
        "The investigation",
        "🔒",
        "Which identity is calling?"
      ]
    ],
    "body": [
      [
        "p",
        "At a customer deployment, an integration started returning 401 Unauthorized. Steve announced that the API key had vanished."
      ],
      [
        "say",
        "Steve",
        "I have the key locally. Want me to paste it into the chat?"
      ],
      [
        "say",
        "Security Officer",
        "Absolutely not."
      ],
      [
        "say",
        "FDE Buddy",
        "Check the workload identity, secret reference and environment configuration without exposing any value."
      ],
      [
        "p",
        "The staging deployment referenced a secret name that did not exist in the target environment."
      ],
      [
        "say",
        "Client",
        "So the secret really was a secret?"
      ],
      [
        "say",
        "FDE Buddy",
        "Even from the application."
      ],
      [
        "p",
        "Buddy corrected the reference through the approved deployment path and verified the integration."
      ]
    ],
    "takeaway": "Keep secrets in an approved store, scope access to workload identities, avoid logging or sharing values and validate configuration before release. Rotate credentials if exposure is suspected or confirmed.",
    "punchline": "The best secret is hidden from everyone except the workload that needs it.",
    "minutes": 2
  },
  {
    "id": "FF-011",
    "slug": "production-entered-chat",
    "title": "Production Has Entered the Chat",
    "category": "Meme",
    "topic": "Incident response and reliability",
    "summary": "The green dashboard has a persuasive red friend.",
    "comic": [
      [
        "Release day",
        "🚀",
        "Ship it!"
      ],
      [
        "Five minutes later",
        "🚨",
        "Production would like a word."
      ]
    ],
    "body": [
      [
        "p",
        "The release dashboard showed green. The tests showed green. Then the customer error rate turned red."
      ],
      [
        "say",
        "Client",
        "Is this expected behavior?"
      ],
      [
        "say",
        "Steve",
        "It didn't happen in staging."
      ],
      [
        "say",
        "FDE Buddy",
        "Pause the rollout, confirm impact and compare telemetry against the last known good release."
      ],
      [
        "say",
        "Security Officer",
        "Keep incident evidence. Don't dump customer records into the debugging channel."
      ],
      [
        "p",
        "Buddy used the approved rollback, verified recovery and assigned a follow-up for the missing production-like test."
      ],
      [
        "say",
        "Client",
        "Can we resume the celebration?"
      ],
      [
        "say",
        "FDE Buddy",
        "After the error rate agrees."
      ]
    ],
    "takeaway": "Use observable rollout gates, incident severity, clear ownership, rollback procedures and privacy-preserving evidence. Verify recovery with customer-impact metrics and address systemic causes.",
    "punchline": "Production does not care about your celebratory emoji.",
    "minutes": 2
  },
  {
    "id": "FF-012",
    "slug": "formula-one-pit-crew",
    "title": "Why an FDE Is Like a Formula 1 Pit Crew",
    "category": "Analogy",
    "topic": "Deployment readiness and coordination",
    "summary": "The fastest deployment begins before the race.",
    "comic": [
      [
        "Pit lane",
        "🏎️",
        "Preflight checks complete."
      ],
      [
        "Race control",
        "🚦",
        "Release when the gates agree."
      ]
    ],
    "body": [
      [
        "p",
        "The Client wanted a launch that felt like a Formula 1 pit stop. Everyone imagined a countdown and a very fast engineer."
      ],
      [
        "say",
        "Client",
        "Can Buddy deploy all of it in two seconds?"
      ],
      [
        "say",
        "FDE Buddy",
        "A pit crew is fast because the equipment, people and procedures are ready before the car arrives."
      ],
      [
        "say",
        "Steve",
        "I have the migration script. Somewhere in Downloads."
      ],
      [
        "say",
        "Security Officer",
        "Then the car isn't entering the pit yet."
      ],
      [
        "p",
        "The team rehearsed the migration, named owners, tested recovery and agreed go/no-go criteria. The launch was pleasantly uneventful."
      ],
      [
        "say",
        "Client",
        "That was less exciting than I expected."
      ],
      [
        "say",
        "FDE Buddy",
        "Exactly."
      ]
    ],
    "takeaway": "Prepare runbooks, preflight checks, ownership, rollback and measurable go/no-go criteria before deployment. Speed comes from rehearsed coordination, not bypassing safety.",
    "punchline": "The best pit stop is the one nobody has to explain afterward.",
    "minutes": 2
  },
  {
    "id": "FF-013",
    "slug": "demo-worked-yesterday",
    "title": "The Demo That Worked Perfectly Yesterday",
    "category": "Mini story",
    "topic": "Demo reliability and honest communication",
    "summary": "Yesterday's demo is not today's SLA.",
    "comic": [
      [
        "Rehearsal",
        "🖥️",
        "Everything is perfect."
      ],
      [
        "Live demo",
        "📡",
        "Let's show the fallback."
      ]
    ],
    "body": [
      [
        "p",
        "Buddy rehearsed a customer demo three times. On meeting day, a sample integration provider was unavailable."
      ],
      [
        "say",
        "Client",
        "Is the AI broken?"
      ],
      [
        "say",
        "Steve",
        "Yesterday it answered every question."
      ],
      [
        "say",
        "FDE Buddy",
        "The live dependency is unavailable. I'll show the workflow with clearly labeled sample data, then schedule live verification."
      ],
      [
        "say",
        "Security Officer",
        "Thank you for not borrowing real customer data."
      ],
      [
        "p",
        "Buddy explained what was demonstrated and what remained unverified."
      ],
      [
        "say",
        "Client",
        "That was more useful than pretending it worked."
      ],
      [
        "p",
        "Steve renamed the rehearsal recording Definitely Not Evidence Of Today's Availability."
      ]
    ],
    "takeaway": "Prepare representative demo data, dependency checks and transparent fallbacks. Distinguish simulated behavior from verified live capability and track unresolved checks.",
    "punchline": "A backup demo is not a backup truth.",
    "minutes": 2
  },
  {
    "id": "FF-014",
    "slug": "sales-promised-the-feature",
    "title": "When Sales Promises a Feature That Doesn't Exist",
    "category": "Meme",
    "topic": "Customer diplomacy and feasibility",
    "summary": "The roadmap received an unexpected promotion.",
    "comic": [
      [
        "Sales call",
        "📝",
        "Sales said it ships Friday."
      ],
      [
        "Reality check",
        "🧭",
        "Let's verify what's available."
      ]
    ],
    "body": [
      [
        "p",
        "The Client congratulated Buddy on a feature Buddy had never heard of. Apparently it was 'basically ready.'"
      ],
      [
        "say",
        "Client",
        "We bought the automatic approval engine."
      ],
      [
        "say",
        "FDE Buddy",
        "Let's separate what exists from what we can configure, prototype or propose."
      ],
      [
        "say",
        "Steve",
        "There is a button named Approve. It doesn't approve anything yet."
      ],
      [
        "say",
        "Security Officer",
        "And approvals cannot be automatic merely because the button exists."
      ],
      [
        "p",
        "Buddy aligned privately with product and sales, explained supported capabilities and offered a scoped pilot."
      ],
      [
        "say",
        "Client",
        "So Friday is a planning milestone?"
      ],
      [
        "say",
        "FDE Buddy",
        "If we agree, yes. Not a production promise."
      ]
    ],
    "takeaway": "Avoid blaming colleagues in front of customers. Verify capabilities, align internal owners, separate commitments from proposals and agree on feasible limits and acceptance criteria.",
    "punchline": "A roadmap is not a receipt.",
    "minutes": 2
  },
  {
    "id": "FF-015",
    "slug": "human-in-loop-driving-instructor",
    "title": "Human-in-the-Loop Is Basically a Driving Instructor",
    "category": "Analogy",
    "topic": "AI action approvals and risk boundaries",
    "summary": "The AI knows the route. The instructor still has a brake.",
    "comic": [
      [
        "Autopilot",
        "🤖",
        "Let it drive everywhere."
      ],
      [
        "Risk checkpoint",
        "🛑",
        "High-risk actions need approval."
      ]
    ],
    "body": [
      [
        "p",
        "The Client wanted a fully autonomous AI driver. The Security Officer arrived carrying a driving instructor's spare brake pedal."
      ],
      [
        "say",
        "Client",
        "Why does the agent ask before issuing refunds?"
      ],
      [
        "say",
        "FDE Buddy",
        "Reading policy is different from moving money. The tool must enforce authorization and approval policy."
      ],
      [
        "say",
        "Steve",
        "It can suggest a refund while we verify the amount and account."
      ],
      [
        "say",
        "Security Officer",
        "Approval must bind to the exact action. A changed amount means asking again."
      ],
      [
        "p",
        "Buddy designed low-risk read access, approval for consequential changes and an audit record."
      ],
      [
        "say",
        "Client",
        "So the agent can navigate but not jump a red light?"
      ],
      [
        "say",
        "FDE Buddy",
        "Precisely."
      ]
    ],
    "takeaway": "Separate recommendations from execution. Enforce least privilege, risk-tiered approvals, exact action binding, audit trails and safe failure behavior in application tools, not just model instructions.",
    "punchline": "Even the smartest driver needs brakes.",
    "minutes": 2
  },
  {
    "id": "FF-016",
    "slug": "art-of-saying-no",
    "title": "The Art of Saying No Without Saying No",
    "category": "Mini story",
    "topic": "Expectation management and negotiation",
    "summary": "The word no comes with three useful alternatives.",
    "comic": [
      [
        "The request",
        "📅",
        "Everything by Friday."
      ],
      [
        "The answer",
        "🧭",
        "Which outcome matters first?"
      ]
    ],
    "body": [
      [
        "p",
        "The Client presented twelve requests and a deadline. Buddy had capacity for a carefully scoped first release, not twelve miracles."
      ],
      [
        "say",
        "Client",
        "Can we have everything by Friday?"
      ],
      [
        "say",
        "FDE Buddy",
        "Which outcome would make Friday successful? We can prioritize that."
      ],
      [
        "say",
        "Client",
        "We need support to stop copying ticket data by hand."
      ],
      [
        "say",
        "Steve",
        "One read-only integration covers that workflow."
      ],
      [
        "say",
        "Security Officer",
        "Read-only still needs approved access, but its risk is easier to bound."
      ],
      [
        "p",
        "They agreed a narrow pilot, a baseline for manual effort, acceptance criteria and a roadmap for the remainder."
      ],
      [
        "say",
        "Client",
        "So we're getting less software?"
      ],
      [
        "say",
        "FDE Buddy",
        "We're getting the useful part sooner."
      ]
    ],
    "takeaway": "Respond to unrealistic scope with options, trade-offs and a shared business outcome. Negotiate an achievable first slice, document exclusions and validate success before expanding.",
    "punchline": "Sometimes saying yes to the outcome means saying no to the shopping list.",
    "minutes": 2
  },
  {
    "id": "FF-017",
    "slug": "agent-needs-another-agent",
    "title": "When Your AI Agent Needs Another AI Agent",
    "category": "Meme",
    "topic": "Agent orchestration and complexity",
    "summary": "Eight agents and nobody has answered the question.",
    "comic": [
      [
        "Agent committee",
        "🤖",
        "One more agent will fix it."
      ],
      [
        "The simplification",
        "🔗",
        "Maybe just one tool call."
      ]
    ],
    "body": [
      [
        "p",
        "Steve built a planner, researcher, reviewer and manager agent to summarize a single support ticket."
      ],
      [
        "say",
        "Client",
        "Where is the summary?"
      ],
      [
        "say",
        "Steve",
        "The manager is reviewing the reviewer's review."
      ],
      [
        "say",
        "FDE Buddy",
        "What does a deterministic workflow with one model call and one retrieval step achieve?"
      ],
      [
        "say",
        "Security Officer",
        "And who limits retries, spending, access and tool execution?"
      ],
      [
        "p",
        "Buddy measured quality, cost and latency against the simple baseline. The simpler workflow met the requirements, so the committee retired."
      ],
      [
        "say",
        "Steve",
        "What should I do with the manager agent?"
      ],
      [
        "say",
        "FDE Buddy",
        "Give it a performance review."
      ]
    ],
    "takeaway": "Use multi-agent orchestration only when it measurably improves outcomes compared with simpler workflows. Bound loops, budgets, permissions and failures; evaluate latency, cost and quality.",
    "punchline": "A committee is not automatically an architecture.",
    "minutes": 2
  },
  {
    "id": "FF-018",
    "slug": "hotel-enterprise-permissions",
    "title": "Enterprise Permissions Explained Through a Hotel",
    "category": "Analogy",
    "topic": "Tenant isolation and access control",
    "summary": "Your room card is not a building-wide administrator token.",
    "comic": [
      [
        "Reception",
        "🏨",
        "Give everyone a master key."
      ],
      [
        "Access desk",
        "🔒",
        "Room-specific access, please."
      ]
    ],
    "body": [
      [
        "p",
        "The Client described a multi-tenant application as a hotel with rooms for different organizations."
      ],
      [
        "say",
        "Client",
        "Can every employee use the same master key? It simplifies onboarding."
      ],
      [
        "say",
        "Security Officer",
        "A guest shouldn't enter another guest's room just because the hallway is shared."
      ],
      [
        "say",
        "FDE Buddy",
        "We can share an application while enforcing tenant context and resource-level permissions on every request."
      ],
      [
        "say",
        "Steve",
        "What if someone guesses another room number?"
      ],
      [
        "say",
        "Security Officer",
        "Knowing an identifier is not authorization."
      ],
      [
        "p",
        "Buddy added deny-by-default checks, scoped queries and isolation tests for reads, writes and background jobs."
      ],
      [
        "say",
        "Client",
        "Can we have complimentary breakfast?"
      ]
    ],
    "takeaway": "Enforce tenant isolation and authorization server-side for every resource and action, including jobs and exports. Use trusted tenant context, least privilege and negative tests for cross-tenant access.",
    "punchline": "A room number is not a security credential.",
    "minutes": 2
  },
  {
    "id": "FF-019",
    "slug": "chatgpt-inside-excel",
    "title": "The Client Who Wanted ChatGPT Inside Excel",
    "category": "Mini story",
    "topic": "Enterprise AI workflow integration",
    "summary": "The spreadsheet isn't the problem. The process is.",
    "comic": [
      [
        "The spreadsheet",
        "📊",
        "Put AI inside every cell."
      ],
      [
        "The pilot",
        "📋",
        "Let's start with one workflow."
      ]
    ],
    "body": [
      [
        "p",
        "The Client had a workbook with seventeen tabs, six hidden formulas and a cell named DO NOT TOUCH. The request: put ChatGPT everywhere."
      ],
      [
        "say",
        "Client",
        "Can AI approve invoices, predict revenue and write the board report?"
      ],
      [
        "say",
        "Steve",
        "The revenue formula refers to a file on my old laptop."
      ],
      [
        "say",
        "FDE Buddy",
        "Which workflow costs the most manual effort?"
      ],
      [
        "say",
        "Client",
        "Matching invoice descriptions to supplier records."
      ],
      [
        "say",
        "Security Officer",
        "Use approved data access, keep suggestions separate from accounting writes and protect sensitive fields."
      ],
      [
        "p",
        "Buddy scoped a pilot with review, measured match quality and collected ambiguous supplier examples."
      ],
      [
        "say",
        "Client",
        "So AI is not in every cell?"
      ],
      [
        "say",
        "FDE Buddy",
        "No. It's in the part where it earns its keep."
      ]
    ],
    "takeaway": "Start with a bounded workflow and outcome, connect approved data, evaluate representative examples and require review before consequential accounting changes. Preserve traceability and access controls.",
    "punchline": "Not every cell deserves a language model.",
    "minutes": 2
  },
  {
    "id": "FF-020",
    "slug": "best-code-is-no-code",
    "title": "Sometimes the Best Code Is No Code",
    "category": "Insight",
    "topic": "Problem decomposition and business outcomes",
    "summary": "A three-week feature was solved by changing a setting.",
    "comic": [
      [
        "The proposal",
        "🛠️",
        "Build a notification service."
      ],
      [
        "The discovery",
        "💡",
        "The existing setting does that."
      ]
    ],
    "body": [
      [
        "p",
        "The Client requested a notification service because managers missed reports. Steve began drawing a queue, a worker and three databases."
      ],
      [
        "say",
        "FDE Buddy",
        "Before building, when should managers receive the report?"
      ],
      [
        "say",
        "Client",
        "At 9 AM on weekdays."
      ],
      [
        "say",
        "Steve",
        "The existing scheduler sends them at 11 PM."
      ],
      [
        "say",
        "Security Officer",
        "And it already has approved access to those reports."
      ],
      [
        "p",
        "Buddy verified timezone, recipient permissions and delivery, changed the supported configuration through the normal process and measured the outcome."
      ],
      [
        "say",
        "Client",
        "Where is the new microservice?"
      ],
      [
        "say",
        "FDE Buddy",
        "It was successfully never built."
      ]
    ],
    "takeaway": "Investigate the customer problem before choosing a technical solution. Prefer supported configuration or process changes when they meet requirements, verify outcomes and avoid unnecessary operational burden.",
    "punchline": "The most maintainable microservice is sometimes the one you never deploy.",
    "minutes": 2
  }
];
