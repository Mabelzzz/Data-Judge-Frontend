import type { Restaurant, AnalysisResult, Review, TopicSentiment } from "@/data/reviews/reviews-data";

function topN<T>(arr: T[], n: number) {
  return [...arr].slice(0, n);
}

function uniqBy<T>(arr: T[], keyFn: (x: T) => string) {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const x of arr) {
    const k = keyFn(x);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(x);
  }
  return out;
}

export function buildEvidence(params: {
  restaurant: Restaurant;
  analysis: AnalysisResult;
  reviews: Review[];
}) {
  const { restaurant, analysis, reviews } = params;

  const totalReviews = analysis.totalReviews || 0;
  const pos = analysis.sentimentSummary.positive || 0;
  const neg = analysis.sentimentSummary.negative || 0;

  const positivePercent = totalReviews ? Math.round((pos / totalReviews) * 100) : 0;
  const negativePercent = totalReviews ? Math.round((neg / totalReviews) * 100) : 0;

  // top topics by priorityScore (5)
  const topTopics = topN(
    [...analysis.topicSentiments].sort((a, b) => b.priorityScore - a.priorityScore),
    5
  ).map((t: TopicSentiment) => ({
    id: t.topicId,
    nameTh: t.topicNameTh,
    freq: t.frequency,
    neg: t.negative,
    pos: t.positive,
    negPct: Math.round((t.negativeImpact || 0) * 100),
    keywords: (t.keywords || []).slice(0, 5),
  }));

  // sample reviews: 3 negative + 2 positive (unique by text)
  const negSamples = uniqBy(
    reviews.filter((r) => r.sentiment === "negative"),
    (r) => r.text || r.id
  ).slice(0, 3);

  const posSamples = uniqBy(
    reviews.filter((r) => r.sentiment === "positive"),
    (r) => r.text || r.id
  ).slice(0, 2);

  const sampleReviews = [...negSamples, ...posSamples].map((r) => ({
    sentiment: r.sentiment,
    text: (r.text || "").slice(0, 180),
    keywords: (r.keywords || []).slice(0, 6),
  }));

  return {
    restaurant: {
      id: restaurant.id,
      name: restaurant.name,
      location: restaurant.location,
      cuisine: restaurant.cuisine,
      score: restaurant.score ?? null,
    },
    kpi: {
      totalReviews,
      positivePercent,
      negativePercent,
    },
    topTopics,
    sampleReviews,
    constraints: {
      language: "Thai",
      useOnlyEvidence: true,
      maxBullets: { issues: 6, strengths: 4 },
    },
  };
}
