// Original fictional educational humor. Add new episodes here; slugs are permanent share links.
import { seasonTwo } from './fun-facts-season-two.js';
import { seasonThree } from './fun-facts-season-three.js';

export const funFacts = [
  {
    "id": "FF-001",
    "slug": "the-chef-who-became-a-waiter",
    "title": "From SDE to FDE — The Chef Who Became a Waiter",
    "category": "Analogy",
    "minutes": 2,
    "topic": "FDE fundamentals",
    "summary": "What happens when the engineer leaves the kitchen and starts serving customers?",
    "comic": [
      [
        "SDE · Behind the scenes",
        "👨‍🍳",
        "Order complete. My work here is done."
      ],
      [
        "FDE · At the customer table",
        "🍽️",
        "I cooked it. I'll serve it, too!"
      ]
    ],
    "body": [
      [
        "p",
        "Once upon a time, there was a software engineer who lived happily inside his engineering kitchen."
      ],
      [
        "p",
        "His responsibilities were simple: write code, fix bugs, build features and occasionally complain about Jira tickets. Life was good."
      ],
      [
        "p",
        "Then he became a Forward Deployed Engineer. Suddenly, the chef wasn't just cooking anymore. He was taking orders, recommending dishes, serving food and asking customers whether they enjoyed their meals."
      ],
      [
        "say",
        "Customer",
        "Can you make this pizza without bread, cheese or tomatoes?"
      ],
      [
        "say",
        "FDE Buddy",
        "So… a salad?"
      ],
      [
        "say",
        "Customer",
        "No. We need an AI-powered pizza."
      ],
      [
        "say",
        "FDE Buddy",
        "Understood. Let me schedule a discovery session."
      ],
      [
        "p",
        "The chef returned to the kitchen with three new requirements, two integration challenges and a production deadline. Congratulations. He was now an FDE."
      ]
    ],
    "takeaway": "An FDE doesn't simply build and deliver software. They understand customer problems, adapt solutions, manage integrations and help customers achieve meaningful business outcomes. The distinction is one of emphasis; SDEs can also work directly with customers.",
    "punchline": "SDE = Chef. FDE = Chef + Waiter + Restaurant Consultant."
  },
  {
    "id": "FF-002",
    "slug": "can-we-ship-your-machine",
    "title": "It Works on My Machine. Can We Ship Your Machine?",
    "category": "Meme",
    "minutes": 1,
    "topic": "Deployment and integration",
    "summary": "Unfortunately, the customer didn't purchase your laptop.",
    "comic": [
      [
        "Engineering",
        "💻",
        "It works on my machine!"
      ],
      [
        "Customer deployment",
        "🧱",
        "Can we ship your machine?"
      ]
    ],
    "body": [
      [
        "p",
        "An engineer and an FDE walk into a customer deployment meeting."
      ],
      [
        "say",
        "Customer",
        "The application isn't working."
      ],
      [
        "say",
        "SDE",
        "That's strange. It works on my machine."
      ],
      [
        "say",
        "Customer",
        "But we need it to work on our machines."
      ],
      [
        "say",
        "SDE",
        "Have you tried restarting? Clearing the cache?"
      ],
      [
        "say",
        "Customer",
        "Yes. And yes."
      ],
      [
        "p",
        "Everyone looks at FDE Buddy."
      ],
      [
        "say",
        "FDE Buddy",
        "What operating system are you using? What permissions do you have? Are you behind a corporate proxy? Which authentication provider are you using?"
      ],
      [
        "p",
        "Two hours later, the mystery is solved. The customer's corporate firewall was blocking an external service."
      ],
      [
        "p",
        "The engineer celebrates because there was no bug in the code. The FDE celebrates because the customer can finally use the product. Different victories. Same team."
      ]
    ],
    "takeaway": "Working software isn't necessarily deployable software. FDEs must understand networking, authentication, permissions, infrastructure, dependencies and customer-specific environments. Success is measured by whether the solution works where the customer needs it.",
    "punchline": "Unfortunately, the customer didn't purchase your laptop."
  },
  {
    "id": "FF-003",
    "slug": "five-minute-customer-request",
    "title": "The Five-Minute Customer Request",
    "category": "Mini story",
    "minutes": 2,
    "topic": "Discovery and scope management",
    "summary": "Three APIs, two meetings and one architectural redesign later…",
    "comic": [
      [
        "Monday · 9 AM",
        "⏱️",
        "Just a five-minute change."
      ],
      [
        "Friday · 6 PM",
        "🗂️",
        "Three integrations and a security review later…"
      ]
    ],
    "body": [
      [
        "p",
        "Monday, 9:00 AM. A customer joins a meeting with FDE Buddy."
      ],
      [
        "say",
        "Customer",
        "We just need a small change. Should take five minutes."
      ],
      [
        "say",
        "FDE Buddy",
        "Sure. What do you need?"
      ],
      [
        "say",
        "Customer",
        "Can the AI assistant also access our internal HR system?"
      ],
      [
        "say",
        "FDE Buddy",
        "Okay. Which HR system?"
      ],
      [
        "say",
        "Customer",
        "Three different ones."
      ],
      [
        "say",
        "FDE Buddy",
        "Do they have APIs?"
      ],
      [
        "say",
        "Customer",
        "We think so."
      ],
      [
        "say",
        "FDE Buddy",
        "What about authentication?"
      ],
      [
        "say",
        "Customer",
        "Our security team will explain that."
      ],
      [
        "say",
        "FDE Buddy",
        "And data access permissions?"
      ],
      [
        "say",
        "Customer",
        "Every employee should only see what they're allowed to see."
      ],
      [
        "say",
        "FDE Buddy",
        "Any other requirements?"
      ],
      [
        "say",
        "Customer",
        "It should work across all 27 countries. And we need it by Friday."
      ],
      [
        "p",
        "Friday, 6:00 PM. The original five-minute request has evolved into:"
      ],
      [
        "list",
        "Three enterprise integrations.",
        "A security architecture review.",
        "A role-based authorization system.",
        "A data privacy assessment.",
        "An AI evaluation framework.",
        "Eight meetings and fourteen cups of coffee."
      ],
      [
        "p",
        "The FDE opens the original ticket. Estimated effort: 5 minutes."
      ]
    ],
    "takeaway": "Customer requests often describe desired outcomes without exposing their technical complexity. Discovery, feasibility assessment, security requirements, scope definition and expectation management are essential before committing to delivery timelines.",
    "punchline": "Five minutes is not an estimate. It's a customer emotion."
  },
  {
    "id": "FF-004",
    "slug": "engineer-detective-therapist",
    "title": "FDE — Part Engineer, Part Detective, Part Therapist",
    "category": "Expectation vs reality",
    "minutes": 2,
    "topic": "FDE responsibilities",
    "summary": "One job title. Seven professions. One salary.",
    "comic": [
      [
        "Expectation",
        "👨‍💻",
        "I will write elegant code all day."
      ],
      [
        "Reality",
        "🕵️",
        "Detective. Diplomat. Firefighter. Engineer."
      ]
    ],
    "body": [
      [
        "p",
        "You applied for a Forward Deployed Engineering role because you love writing code. Here's what your Tuesday looks like."
      ],
      [
        "list",
        "9:00 AM — Software engineer: implement a new API integration.",
        "10:30 AM — Detective: investigate why 47 records mysteriously disappeared.",
        "12:00 PM — Translator: explain vector databases to a finance director without using the word vector.",
        "2:00 PM — Diplomat: convince two departments that they're asking for the same thing.",
        "3:30 PM — Unofficial therapist: listen patiently while the customer describes their legacy system.",
        "5:00 PM — Firefighter: investigate a production incident.",
        "6:30 PM — Software engineer: finally finish the API integration."
      ],
      [
        "p",
        "Your friend asks how your day went."
      ],
      [
        "say",
        "Friend",
        "How much code did you write today?"
      ],
      [
        "say",
        "FDE Buddy",
        "Not much."
      ],
      [
        "say",
        "Friend",
        "So you weren't productive?"
      ],
      [
        "say",
        "FDE Buddy",
        "I unblocked a deployment, prevented a security incident, resolved a customer issue and aligned three teams."
      ],
      [
        "say",
        "Friend",
        "But how many GitHub commits?"
      ],
      [
        "p",
        "The FDE silently drinks his coffee."
      ]
    ],
    "takeaway": "FDE productivity extends beyond lines of code and pull requests. Customer adoption, deployment success, reduced operational friction and business outcomes are equally important measures of impact.",
    "punchline": "One job title. Seven professions. One salary."
  },
  {
    "id": "FF-005",
    "slug": "ai-can-do-everything",
    "title": "When the Client Says AI Can Do Everything",
    "category": "AI humor",
    "minutes": 2,
    "topic": "Enterprise AI readiness",
    "summary": "Before artificial intelligence, you need organizational intelligence.",
    "comic": [
      [
        "Customer vision",
        "🤖",
        "Automate everything!"
      ],
      [
        "FDE reality",
        "🗃️",
        "First, let's find out what everything means."
      ]
    ],
    "body": [
      [
        "p",
        "A customer walks into a meeting with an AI Forward Deployed Engineer."
      ],
      [
        "say",
        "Customer",
        "We want an AI agent that can automate everything."
      ],
      [
        "say",
        "FDE Buddy",
        "Great. What would you like to automate first?"
      ],
      [
        "say",
        "Customer",
        "Everything."
      ],
      [
        "say",
        "FDE Buddy",
        "Where is your data stored?"
      ],
      [
        "say",
        "Customer",
        "Everywhere."
      ],
      [
        "say",
        "FDE Buddy",
        "Is the data structured?"
      ],
      [
        "say",
        "Customer",
        "Sometimes."
      ],
      [
        "say",
        "FDE Buddy",
        "Do your internal systems have APIs?"
      ],
      [
        "say",
        "Customer",
        "What's an API?"
      ],
      [
        "say",
        "FDE Buddy",
        "Do you have documented business processes?"
      ],
      [
        "say",
        "Customer",
        "Ask Steve."
      ],
      [
        "say",
        "FDE Buddy",
        "Who's Steve?"
      ],
      [
        "say",
        "Customer",
        "Steve knows everything."
      ],
      [
        "say",
        "FDE Buddy",
        "Can I speak with Steve?"
      ],
      [
        "say",
        "Customer",
        "He retired last month."
      ],
      [
        "p",
        "Awkward silence."
      ],
      [
        "say",
        "Customer",
        "Can't we just connect ChatGPT to everything?"
      ],
      [
        "p",
        "The FDE opens a new document titled: Phase 1 — Finding Out What Everything Actually Means."
      ]
    ],
    "takeaway": "Enterprise AI requires much more than connecting a large language model to an application. Successful implementations require reliable data, integrations, clearly defined processes, authorization boundaries, evaluations, observability and appropriate human oversight. AI cannot magically fix an organization that doesn't understand its own workflows.",
    "punchline": "Before Artificial Intelligence, you need Organizational Intelligence."
  },
  ...seasonTwo,
  ...seasonThree
];

export const funCategories = [...new Set(funFacts.map((article) => article.category))];

export function filterFunFacts(category = 'all', query = '', savedOnly = false, saved = []) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return funFacts.filter((article) => (category === 'all' || article.category === category) && (!savedOnly || saved.includes(article.slug)) && words.every((word) => [article.title, article.summary, article.topic, article.category, article.takeaway].join(' ').toLowerCase().includes(word)));
}

export const FUN_FACT_PAGE_SIZE = 6;

// Category totals reflect search and bookmark mode, not the selected category or page.
export function funFactCounts(category = 'all', query = '', savedOnly = false, saved = []) {
  const categories = Object.fromEntries(['all', ...funCategories].map((key) => [key, filterFunFacts(key, query, savedOnly, saved).length]));
  return { categories, bookmarks: filterFunFacts(category, query, true, saved).length };
}
