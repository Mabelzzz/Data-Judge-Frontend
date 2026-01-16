// src/data/reviews/reviews-data.ts
import {
  Soup,
  UtensilsCrossed,
  BadgeDollarSign,
  Sparkles,
  Zap,
  Leaf,
} from "lucide-react";

import oishiReviews from "@/data/reviews/out_array_json/oishi_eaterium_mock_reviews.array.json";
import hotpotReviews from "@/data/reviews/out_array_json/hot_pot_man_mock_reviews.array.json";
import momoReviews from "@/data/reviews/out_array_json/momo_mock_reviews.array.json";
import bbqReviews from "@/data/reviews/out_array_json/bbq_plaza_mock_reviews.array.json";

/** ✅ keep this (you already use it) */
const REVIEWS_BY_NAME = {
  "Oishi Eaterium": oishiReviews,
  "Hot pot man Buffet": hotpotReviews,
  "Mo-Mo-Paradise (Megabangna)": momoReviews,
  "BBQ-Plaza": bbqReviews,
} as const;

export interface Restaurant {
  id: string;
  name: string;
  location: string;
  cuisine: string;
  createdAt: string;
  reviewCount: number;
  lastAnalysisAt?: string;
  overallSentiment?: {
    positive: number;
    negative: number;
    neutral: number;
  };

  // optional fields (safe)
  score?: number;
  externalName?: string;
}

export interface Review {
  id: string;
  restaurantId: string;
  text: string;
  createdAt: string;
  source?: string;
  rating?: number;
  sentiment?: "positive" | "negative" | "neutral";
  confidence?: number;
  topics?: string[];
  keywords?: string[];

  sourceScore?: number;
}

export interface TopicSentiment {
  topicId: string;
  topicName: string;
  topicNameTh: string;
  positive: number;
  negative: number;
  neutral: number;
  frequency: number;
  negativeImpact: number;
  priorityScore: number;
  bucket: "immediate" | "watchlist" | "strength";
  keywords: string[];
}

export interface AnalysisResult {
  runId: string;
  restaurantId: string;
  status: "completed" | "running" | "failed";
  startedAt: string;
  finishedAt?: string;
  totalReviews: number;
  sentimentSummary: {
    positive: number;
    negative: number;
    neutral: number;
  };
  topicSentiments: TopicSentiment[];
  priority: {
    immediate: TopicSentiment[];
    watchlist: TopicSentiment[];
    strengths: TopicSentiment[];
  };
  insights: {
    executiveSummary: string;
    issues: string[];
    strengths: string[];
  };
}

export const TOPICS = [
  { id: "service",  name: "Service",  nameTh: "บริการ",     icon: UtensilsCrossed },
  { id: "quality",  name: "Quality",  nameTh: "คุณภาพ",     icon: Sparkles },
  { id: "taste",    name: "Taste",    nameTh: "รสชาติ",     icon: Soup },
  { id: "location", name: "Location", nameTh: "ทำเลที่ตั้ง", icon: Leaf },
  { id: "price",    name: "Price",    nameTh: "ราคา",       icon: BadgeDollarSign },
  { id: "portion",  name: "Portion",  nameTh: "ปริมาณ",     icon: Zap },
  { id: "cleanliness", name: "Cleanliness", nameTh: "ความสะอาด", icon: Sparkles },
  { id: "speed",       name: "Speed",       nameTh: "ความรวดเร็ว", icon: Zap },
  { id: "ambiance",    name: "Ambiance",    nameTh: "บรรยากาศ", icon: Leaf },
];

/** ✅ keep external dataset (used by list page) */
const EXTERNAL_RESTAURANTS = [
  { Name: "Oishi Eaterium", Positive: 46, Negative: 39, Neutral: 15, Score: 6.5957688407 },
  { Name: "Hot pot man Buffet", Positive: 63, Negative: 33, Neutral: 4, Score: 6.0465443037 },
  { Name: "Mo-Mo-Paradise (Megabangna)", Positive: 84, Negative: 19, Neutral: 5, Score: 8.1594971145 },
  { Name: "BBQ-Plaza", Positive: 41, Negative: 43, Neutral: 16, Score: 6.0465443037 },
] as const;

const RESTAURANT_META: Record<
  (typeof EXTERNAL_RESTAURANTS)[number]["Name"],
  { location: string; cuisine: string }
> = {
  "Oishi Eaterium": { location: "สยามพารากอน", cuisine: "บุฟเฟ่ต์ญี่ปุ่น" },
  "Hot pot man Buffet": { location: "เซ็นทรัลเวิลด์", cuisine: "หม้อไฟ/ชาบู" },
  "Mo-Mo-Paradise (Megabangna)": { location: "เมกาบางนา", cuisine: "ชาบู/สุกี้" },
  "BBQ-Plaza": { location: "เซ็นทรัลลาดพร้าว", cuisine: "ปิ้งย่าง" },
};

export const mockRestaurants: Restaurant[] = EXTERNAL_RESTAURANTS.map((r, idx) => {
  const meta = RESTAURANT_META[r.Name] ?? { location: "กรุงเทพฯ", cuisine: "ร้านอาหาร" };
  const reviewCount = r.Positive + r.Negative + r.Neutral;
  const id = `rest-${String(idx + 1).padStart(3, "0")}`;
  return {
    id,
    name: r.Name,
    externalName: r.Name,
    location: meta.location,
    cuisine: meta.cuisine,
    createdAt: "2024-01-01",
    reviewCount,
    lastAnalysisAt: "2024-01-20T14:30:00",
    overallSentiment: { positive: r.Positive, negative: r.Negative, neutral: r.Neutral },
    score: r.Score,
  };
});

type RawJsonReview = {
  id?: string;
  text?: string;
  sentiment?: string; // "Positive"/"Negative"/"Neutral"
  confidence?: number;
  keywords?: string[];
  createdAt?: string;
  date?: string;
  source?: string;
  rating?: number;
};

const NAME_TO_RESTAURANT_ID: Record<string, string> = Object.fromEntries(
  mockRestaurants.map((r) => [r.name, r.id])
);

function normalizeSentiment(s?: string): Review["sentiment"] {
  const v = (s ?? "").trim().toLowerCase();
  if (v.startsWith("pos")) return "positive";
  if (v.startsWith("neg")) return "negative";
  if (v.startsWith("neu")) return "neutral";
  return undefined;
}

/**
 * ✅ IMPORTANT FIX: dataset keywords มีคำอย่าง "Location", "Portion", "Quality"
 * ถ้าไม่ map -> topics จะว่าง -> strengths = 0
 *
 * เรา map ให้ลง 6 topics ของคุณ เพื่อให้มีหัวข้อเสมอ
 */
function keywordsToTopics(keywords?: string[]): string[] {
  if (!keywords?.length) return [];

  const map: Record<string, string> = {
    // direct
    taste: "taste",
    service: "service",
    price: "price",
    cleanliness: "cleanliness",
    speed: "speed",
    ambiance: "ambiance",
    ambience: "ambiance",
    atmosphere: "ambiance",

    // dataset extra -> mapped
    quality: "taste",     // คุณภาพอาหาร -> รสชาติ/คุณภาพ
    portion: "price",     // ปริมาณ/ความคุ้ม -> ราคา/Value
    location: "ambiance", // ทำเล/ที่ตั้ง -> ประสบการณ์/บรรยากาศ (fallback)
  };

  const out = new Set<string>();
  for (const raw of keywords) {
    const k = String(raw ?? "").trim().toLowerCase();
    const topicId = map[k];
    if (topicId) out.add(topicId);
  }
  return [...out];
}

function safeCreatedAt(row: RawJsonReview) {
  return row.createdAt ?? row.date ?? "2024-01-20";
}

function normalizeFromFile(restaurantName: string, rows: unknown[]): Review[] {
  const restaurantId = NAME_TO_RESTAURANT_ID[restaurantName];
  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);

  return (rows as RawJsonReview[])
    .map((row, i) => {
      const text = (row.text ?? "").toString().trim();
      if (!text) return null;

      const keywords = (row.keywords ?? []).map(String);
      const topics = keywordsToTopics(keywords);

      // fallback: ถ้า keywords ไม่มีหัวข้อเลย ให้ใส่ service ไว้กัน topicMap ว่าง
      const safeTopics = topics.length ? topics : ["service"];

      return {
        id: row.id ?? `${restaurantId}-raw-${String(i + 1).padStart(4, "0")}`,
        restaurantId,
        text,
        createdAt: safeCreatedAt(row),
        source: row.source ?? "file",
        rating: typeof row.rating === "number" ? row.rating : undefined,
        sentiment: normalizeSentiment(row.sentiment),
        confidence: typeof row.confidence === "number" ? row.confidence : undefined,
        topics: safeTopics,
        keywords,
        sourceScore: restaurant?.score,
      } as Review;
    })
    .filter(Boolean) as Review[];
}

export const mockReviews: Review[] = Object.entries(REVIEWS_BY_NAME).flatMap(
  ([name, rows]) => normalizeFromFile(name, rows as unknown[])
);

export function generateMockAnalysis(restaurantId: string): AnalysisResult {
  const restaurant = mockRestaurants.find((r) => r.id === restaurantId);
  const reviews = mockReviews.filter((r) => r.restaurantId === restaurantId);

  const sentimentCounts = {
    positive: reviews.filter((r) => r.sentiment === "positive").length,
    negative: reviews.filter((r) => r.sentiment === "negative").length,
    neutral: reviews.filter((r) => r.sentiment === "neutral").length,
  };

  const topicMap: Record<
    string,
    { positive: number; negative: number; neutral: number; keywords: string[] }
  > = {};

  reviews.forEach((review) => {
    review.topics?.forEach((topicId) => {
      if (!topicMap[topicId]) {
        topicMap[topicId] = { positive: 0, negative: 0, neutral: 0, keywords: [] };
      }
      if (review.sentiment === "positive") topicMap[topicId].positive++;
      else if (review.sentiment === "negative") topicMap[topicId].negative++;
      else if (review.sentiment === "neutral") topicMap[topicId].neutral++;

      if (review.keywords?.length) topicMap[topicId].keywords.push(...review.keywords);
    });
  });

  const topicSentiments: TopicSentiment[] = Object.entries(topicMap).map(([topicId, data]) => {
    const topic = TOPICS.find((t) => t.id === topicId);
    const frequency = data.positive + data.negative + data.neutral;
    const negativeImpact = frequency === 0 ? 0 : data.negative / frequency;

    // เดิมคุณใช้: frequency * (negative * 1.5)
    const priorityScore = frequency * (data.negative * 1.5);

    /**
     * ✅ FIX “จุดแข็ง = 0”
     * นิยามตามที่คุณต้องการ:
     * - ถ้าหัวข้อนี้ positive > negative => strength
     * - ถ้า negativeImpact สูงมาก => immediate
     * - กลางๆ => watchlist
     */
    let bucket: "immediate" | "watchlist" | "strength" = "watchlist";
    if (data.positive > data.negative) bucket = "strength";
    if (negativeImpact > 0.4) bucket = "immediate";
    else if (negativeImpact > 0.2 && bucket !== "strength") bucket = "watchlist";
    else if (bucket !== "strength") bucket = "strength";

    return {
      topicId,
      topicName: topic?.name || topicId,
      topicNameTh: topic?.nameTh || topicId,
      positive: data.positive,
      negative: data.negative,
      neutral: data.neutral,
      frequency,
      negativeImpact,
      priorityScore,
      bucket,
      keywords: [...new Set(data.keywords)].slice(0, 8),
    };
  });

  topicSentiments.sort((a, b) => b.priorityScore - a.priorityScore);

  const priority = {
    immediate: topicSentiments.filter((t) => t.bucket === "immediate"),
    watchlist: topicSentiments.filter((t) => t.bucket === "watchlist"),
    strengths: topicSentiments.filter((t) => t.bucket === "strength"),
  };

  // ✅ ensure at least 1 strength if any topic exists
  if (priority.strengths.length === 0 && topicSentiments.length > 0) {
    const best = [...topicSentiments].sort(
      (a, b) => (b.positive - b.negative) - (a.positive - a.negative)
    )[0];
    if (best) {
      best.bucket = "strength";
      priority.strengths = [best];
      priority.immediate = topicSentiments.filter((t) => t.bucket === "immediate");
      priority.watchlist = topicSentiments.filter((t) => t.bucket === "watchlist");
    }
  }

  const insights = generateThaiInsights(restaurant?.name || "", priority, sentimentCounts);

  return {
    runId: `run-${Date.now()}`,
    restaurantId,
    status: "completed",
    startedAt: new Date(Date.now() - 180000).toISOString(),
    finishedAt: new Date().toISOString(),
    totalReviews: reviews.length,
    sentimentSummary: sentimentCounts,
    topicSentiments,
    priority,
    insights,
  };
}

function generateThaiInsights(
  restaurantName: string,
  priority: { immediate: TopicSentiment[]; watchlist: TopicSentiment[]; strengths: TopicSentiment[] },
  sentiment: { positive: number; negative: number; neutral: number }
) {
  const total = sentiment.positive + sentiment.negative + sentiment.neutral;
  const positivePercent = total === 0 ? 0 : Math.round((sentiment.positive / total) * 100);

  const executiveSummary =
    `จากการวิเคราะห์รีวิว ${total} รายการของร้าน${restaurantName} ` +
    `พบว่าลูกค้า ${positivePercent}% มีความพึงพอใจ ` +
    `${priority.immediate.length ? `และมี ${priority.immediate.length} ประเด็นเร่งด่วน: ${priority.immediate.map(t => t.topicNameTh).join(", ")}` : "และไม่พบประเด็นเร่งด่วน"}`;

  const issues = priority.immediate.map((t) =>
    `เร่งแก้ “${t.topicNameTh}”: ลดรีวิวเชิงลบ (${t.negative} จาก ${t.frequency}) ด้วยการปรับขั้นตอนหน้างานและวัดผลรายสัปดาห์`
  );

  const strengths = priority.strengths.map((t) => {
    const pct = t.frequency ? Math.round((t.positive / t.frequency) * 100) : 0;
    return `“${t.topicNameTh}” เป็นจุดแข็ง (${pct}% พอใจ) — รักษามาตรฐานและใช้เป็นจุดขาย`;
  });

  return { executiveSummary, issues, strengths };
}

export const trendData = [
  { date: "2024-01-14", positive: 12, negative: 9, neutral: 3 },
  { date: "2024-01-15", positive: 14, negative: 10, neutral: 4 },
  { date: "2024-01-16", positive: 11, negative: 8, neutral: 3 },
  { date: "2024-01-17", positive: 15, negative: 11, neutral: 4 },
  { date: "2024-01-18", positive: 13, negative: 10, neutral: 3 },
  { date: "2024-01-19", positive: 16, negative: 11, neutral: 4 },
  { date: "2024-01-20", positive: 15, negative: 10, neutral: 4 },
];
