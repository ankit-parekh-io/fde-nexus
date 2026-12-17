import { funFacts } from './fun-facts.js';

export const episodeTags = {
  "FF-001": [
    "delivery",
    "discovery",
    "customer"
  ],
  "FF-002": [
    "deployment",
    "integration",
    "reliability"
  ],
  "FF-003": [
    "discovery",
    "security",
    "integration",
    "enterprise-ai"
  ],
  "FF-004": [
    "delivery",
    "customer",
    "reliability"
  ],
  "FF-005": [
    "enterprise-ai",
    "discovery",
    "governance"
  ],
  "FF-006": [
    "rag",
    "security",
    "enterprise-ai"
  ],
  "FF-007": [
    "delivery",
    "discovery",
    "customer"
  ],
  "FF-008": [
    "architecture",
    "discovery",
    "integration"
  ],
  "FF-009": [
    "architecture",
    "reliability",
    "integration"
  ],
  "FF-010": [
    "security",
    "deployment",
    "integration"
  ],
  "FF-011": [
    "deployment",
    "reliability",
    "security"
  ],
  "FF-012": [
    "deployment",
    "reliability",
    "delivery"
  ],
  "FF-013": [
    "reliability",
    "customer",
    "enterprise-ai"
  ],
  "FF-014": [
    "customer",
    "discovery",
    "governance"
  ],
  "FF-015": [
    "enterprise-ai",
    "security",
    "governance"
  ],
  "FF-016": [
    "customer",
    "discovery",
    "delivery"
  ],
  "FF-017": [
    "rag",
    "enterprise-ai",
    "architecture",
    "reliability"
  ],
  "FF-018": [
    "security",
    "architecture",
    "governance"
  ],
  "FF-019": [
    "enterprise-ai",
    "integration",
    "discovery"
  ],
  "FF-020": [
    "discovery",
    "architecture",
    "delivery"
  ],
  "FF-021": [
    "integration",
    "architecture",
    "customer"
  ],
  "FF-022": [
    "integration",
    "reliability",
    "architecture"
  ],
  "FF-023": [
    "architecture",
    "reliability",
    "security"
  ],
  "FF-024": [
    "reliability",
    "deployment",
    "architecture"
  ],
  "FF-025": [
    "rag",
    "enterprise-ai",
    "architecture",
    "security"
  ]
};
export const topicLabels = { 'enterprise-ai': 'Enterprise AI', rag: 'RAG', security: 'Security', deployment: 'Deployment', customer: 'Customer diplomacy', architecture: 'System design', discovery: 'Discovery', delivery: 'Delivery', integration: 'Integration', reliability: 'Reliability', governance: 'Governance' };
export function relatedEpisodes(article, limit = 2) {
  const tags = episodeTags[article.id] || [];
  return funFacts.filter((item) => item.id !== article.id).map((item) => {
    const shared = (episodeTags[item.id] || []).filter((tag) => tags.includes(tag));
    return { item, shared, score: shared.length * 10 + Number(item.category === article.category) };
  }).sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id)).slice(0, Math.max(0, limit));
}
export function episodeNeighbors(article) {
  const index = funFacts.findIndex((item) => item.id === article.id);
  return index < 0 ? { previous: null, next: null } : { previous: funFacts[index - 1] || null, next: funFacts[index + 1] || null };
}
