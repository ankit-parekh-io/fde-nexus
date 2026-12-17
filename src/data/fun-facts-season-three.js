// Original everyday engineering analogies, episodes 21–25.
export const seasonThree = [
  {
    "id": "FF-021",
    "slug": "api-contract-restaurant-menu",
    "title": "An API Contract Is Like a Restaurant Menu",
    "topic": "API contracts and backward compatibility",
    "summary": "The waiter ordered pizza. The kitchen suddenly returned a bicycle.",
    "comic": [
      [
        "The order",
        "📋",
        "I ordered pizza!"
      ],
      [
        "The contract",
        "🍕",
        "Keep the menu compatible."
      ]
    ],
    "body": [
      [
        "p",
        "The Client opened a restaurant app that let customers order pizza by selecting item number 42. Steve decided to improve the menu without telling anyone."
      ],
      [
        "say",
        "Client",
        "I ordered a pizza. Why did a bicycle arrive?"
      ],
      [
        "say",
        "Steve",
        "We renamed item 42 and changed the response shape. The new menu is cleaner."
      ],
      [
        "say",
        "FDE Buddy",
        "The delivery app still expects the old contract. Did we test existing consumers?"
      ],
      [
        "say",
        "Security Officer",
        "And does the order API still check who owns the order?"
      ],
      [
        "p",
        "Buddy restored the compatible response, agreed a documented migration and added contract tests for the old and new consumers."
      ],
      [
        "say",
        "Steve",
        "Can I at least rename the pizza?"
      ],
      [
        "say",
        "FDE Buddy",
        "Sure. Just don't rename the customer's dinner without warning."
      ]
    ],
    "takeaway": "An API contract specifies inputs, outputs, errors and behavior. Prefer backward-compatible changes, test real consumer expectations, and communicate breaking changes with a versioned migration plan. Authorization is still enforced on the server.",
    "punchline": "A breaking API change is a surprise tasting menu nobody ordered.",
    "category": "Analogy",
    "minutes": 2
  },
  {
    "id": "FF-022",
    "slug": "idempotency-elevator-button",
    "title": "Idempotency Explained Through an Elevator Button",
    "topic": "Idempotency, retries and duplicate effects",
    "summary": "Pressing the elevator button 47 times should not summon 47 elevators.",
    "comic": [
      [
        "The impatient passenger",
        "🛗",
        "I pressed it 47 times."
      ],
      [
        "The backend",
        "🔁",
        "One request. One outcome."
      ]
    ],
    "body": [
      [
        "p",
        "The Client was waiting for an elevator and pressed the call button repeatedly. Steve watched with the expression of a man discovering a new load test."
      ],
      [
        "say",
        "Client",
        "If I press it again, will another elevator come?"
      ],
      [
        "say",
        "Steve",
        "Our payment integration used to work exactly like that."
      ],
      [
        "say",
        "FDE Buddy",
        "A repeated request with the same idempotency key must not create another charge."
      ],
      [
        "say",
        "Security Officer",
        "Scope the key to the caller and operation, and reject a different payload using that key."
      ],
      [
        "p",
        "Buddy designed atomic duplicate detection and stored the result so a retry after a timeout could return the original outcome. He also explained that two genuinely distinct requests still need separate keys."
      ],
      [
        "say",
        "Client",
        "So I can keep pressing the button?"
      ],
      [
        "say",
        "FDE Buddy",
        "Technically yes. Socially, the lobby has other opinions."
      ]
    ],
    "takeaway": "Use idempotency keys and atomic deduplication for retryable operations with side effects. Bind keys to the request and caller, define retention and in-progress handling, and test concurrent duplicates. A timeout does not prove the first operation failed.",
    "punchline": "An elevator button is not a subscription to more elevators.",
    "category": "Analogy",
    "minutes": 2
  },
  {
    "id": "FF-023",
    "slug": "cache-refrigerator",
    "title": "Caching Explained Through a Refrigerator",
    "topic": "Caching, freshness and invalidation",
    "summary": "A fast answer is not useful if the milk expired last Tuesday.",
    "comic": [
      [
        "The cache",
        "🧊",
        "Everything is ready!"
      ],
      [
        "The freshness check",
        "🥛",
        "Check the expiry date."
      ]
    ],
    "body": [
      [
        "p",
        "Steve kept breakfast in a refrigerator next to his desk so he would never need to visit the supermarket. The Client praised its excellent latency."
      ],
      [
        "say",
        "Client",
        "Breakfast arrived in under a millisecond. Can we cache everything?"
      ],
      [
        "say",
        "FDE Buddy",
        "When did you buy that milk?"
      ],
      [
        "say",
        "Steve",
        "Last Tuesday. Possibly a different Tuesday."
      ],
      [
        "say",
        "Security Officer",
        "And whose lunch is in that shared refrigerator?"
      ],
      [
        "p",
        "Buddy introduced expiry times, invalidation when important records changed, and separate cache keys for different permission contexts. Sensitive operations could bypass the cache when fresh data was required."
      ],
      [
        "say",
        "Client",
        "But that makes some requests slower."
      ],
      [
        "say",
        "FDE Buddy",
        "Yes. Freshness is a requirement, not a performance bug."
      ]
    ],
    "takeaway": "Caching reduces repeated work and latency, but introduces freshness and consistency trade-offs. Choose TTLs and invalidation based on business requirements, isolate cache keys appropriately, and measure hit rate, latency and stale responses. Do not cache across authorization boundaries without a safe design.",
    "punchline": "A cache hit is not a food safety certificate.",
    "category": "Analogy",
    "minutes": 2
  },
  {
    "id": "FF-024",
    "slug": "observability-car-dashboard",
    "title": "Observability Is Like a Car Dashboard",
    "topic": "Observability, metrics, logs and traces",
    "summary": "The engine light says something is wrong. It doesn't say which microservice owes you money.",
    "comic": [
      [
        "The dashboard",
        "🚗",
        "The light is red!"
      ],
      [
        "The diagnosis",
        "📈",
        "Follow the evidence."
      ]
    ],
    "body": [
      [
        "p",
        "The Client called FDE Buddy because the application felt slow. Steve had already built a dashboard containing eighty-seven green indicators."
      ],
      [
        "say",
        "Client",
        "The car is making a strange noise."
      ],
      [
        "say",
        "Steve",
        "According to the dashboard, all wheels are healthy."
      ],
      [
        "say",
        "FDE Buddy",
        "Metrics tell us how often and how badly. Logs explain events. Traces follow an individual request across services."
      ],
      [
        "say",
        "Security Officer",
        "And none of those need to expose customer secrets."
      ],
      [
        "p",
        "Buddy followed a slow request through the services and found a delayed downstream dependency. The team added a customer-facing latency objective, correlated signals and a useful alert."
      ],
      [
        "say",
        "Client",
        "Can we replace the red warning light with green?"
      ],
      [
        "say",
        "FDE Buddy",
        "Only after we fix the engine."
      ]
    ],
    "takeaway": "Combine meaningful metrics, structured logs and distributed traces to investigate customer-impacting behavior. Correlate signals, set actionable alerts against service objectives, and redact sensitive data. A dashboard is evidence, not a substitute for diagnosis.",
    "punchline": "Painting the engine light green is not incident resolution.",
    "category": "Analogy",
    "minutes": 2
  },
  {
    "id": "FF-025",
    "slug": "vector-search-librarian",
    "title": "Vector Search Explained Through a Librarian",
    "topic": "Semantic search and retrieval quality",
    "summary": "Finding books about heartbreak is easy. Finding ISBN 978-0000000000 needs a different trick.",
    "comic": [
      [
        "Meaning search",
        "📚",
        "Books about broken hearts?"
      ],
      [
        "Exact lookup",
        "🔎",
        "Use the exact reference."
      ]
    ],
    "body": [
      [
        "p",
        "The Client entered a library and asked for books about recovering from a broken heart. Steve searched for the exact phrase and returned a cardiology textbook."
      ],
      [
        "say",
        "Client",
        "I meant emotional heartbreak."
      ],
      [
        "say",
        "FDE Buddy",
        "Semantic search can retrieve material with similar meaning, even if the words differ."
      ],
      [
        "say",
        "Client",
        "Great! Now find the book with this exact catalogue number."
      ],
      [
        "say",
        "Steve",
        "The nearest vector seems to be a cookbook."
      ],
      [
        "say",
        "FDE Buddy",
        "That's an exact identifier. Use exact or keyword retrieval, then combine methods where useful."
      ],
      [
        "say",
        "Security Officer",
        "And the restricted archive still requires access permission."
      ],
      [
        "p",
        "Buddy built hybrid retrieval with metadata filters and evaluation queries covering both meaning-based questions and precise lookups."
      ]
    ],
    "takeaway": "Embeddings support similarity-based retrieval, not guaranteed exact matching or correctness. Combine lexical and vector retrieval where appropriate, enforce access filters, and evaluate relevance using representative queries and expected documents.",
    "punchline": "Even a brilliant librarian needs a catalogue number sometimes.",
    "category": "Analogy",
    "minutes": 2
  }
];
