import type { TopicSentiment } from "@/data/reviews/reviews-data";
import type { PriorityBucket } from "./insight";

export type PriorityMatrix = {
  immediate: TopicSentiment[];
  watchlist: TopicSentiment[];
  strengths: TopicSentiment[];
};

export function toPriorityMatrix(topicSentiments: TopicSentiment[]): PriorityMatrix {
  const immediate = topicSentiments
    .filter((t) => t.bucket === "immediate")
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const watchlist = topicSentiments
    .filter((t) => t.bucket === "watchlist")
    .sort((a, b) => b.priorityScore - a.priorityScore);

  const strengths = topicSentiments
    .filter((t) => t.bucket === "strength")
    .sort((a, b) => (b.positive / Math.max(1, b.frequency)) - (a.positive / Math.max(1, a.frequency)));

  return { immediate, watchlist, strengths };
}
