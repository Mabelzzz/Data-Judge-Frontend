import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp, Filter } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { SentimentBadge } from "@/components/common/SentimentBadge";
import { TopicBadge } from "@/components/common/TopicBadge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Review } from "@/lib/mockData";
import { cn } from "@/lib/utils";

interface ReviewsExplorerProps {
  reviews: Review[];
  title?: string;
  className?: string;
}

type SentimentFilter = 'all' | 'positive' | 'negative' | 'neutral';

export function ReviewsExplorer({ reviews, title = "รีวิวทั้งหมด", className }: ReviewsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState<SentimentFilter>('all');
  const [expandedReview, setExpandedReview] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSentiment = sentimentFilter === 'all' || review.sentiment === sentimentFilter;
    return matchesSearch && matchesSentiment;
  });

  const sentimentCounts = {
    all: reviews.length,
    positive: reviews.filter(r => r.sentiment === 'positive').length,
    negative: reviews.filter(r => r.sentiment === 'negative').length,
    neutral: reviews.filter(r => r.sentiment === 'neutral').length,
  };

  const filterButtons: { value: SentimentFilter; label: string }[] = [
    { value: 'all', label: `ทั้งหมด (${sentimentCounts.all})` },
    { value: 'positive', label: `พึงพอใจ (${sentimentCounts.positive})` },
    { value: 'negative', label: `ไม่พอใจ (${sentimentCounts.negative})` },
    { value: 'neutral', label: `เฉยๆ (${sentimentCounts.neutral})` },
  ];

  return (
    <GlassCard className={className} hover={false}>
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold">{title}</h3>
          
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="ค้นหารีวิว..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-card/50 border-border/50"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(showFilters && "bg-primary/10 border-primary/50")}
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-4"
            >
              <div className="flex flex-wrap gap-2 pb-4">
                {filterButtons.map(btn => (
                  <Button
                    key={btn.value}
                    variant={sentimentFilter === btn.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSentimentFilter(btn.value)}
                    className={cn(
                      sentimentFilter === btn.value && "bg-primary/80 hover:bg-primary"
                    )}
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews list */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto scrollbar-custom">
          <AnimatePresence>
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "p-4 rounded-xl bg-card/30 border border-border/30",
                    "hover:bg-card/50 transition-all cursor-pointer"
                  )}
                  onClick={() => setExpandedReview(expandedReview === review.id ? null : review.id)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-foreground/90",
                        expandedReview !== review.id && "line-clamp-2"
                      )}>
                        {review.text}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {review.sentiment && (
                        <SentimentBadge 
                          sentiment={review.sentiment} 
                          confidence={review.confidence}
                          showLabel={false}
                          size="sm"
                        />
                      )}
                      {expandedReview === review.id ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  
                  <AnimatePresence>
                    {expandedReview === review.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-border/30">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="text-sm text-muted-foreground">หัวข้อ:</span>
                            {review.topics?.map(topicId => (
                              <TopicBadge key={topicId} topicId={topicId} size="sm" />
                            ))}
                          </div>
                          
                          {review.keywords && review.keywords.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm text-muted-foreground">คีย์เวิร์ด:</span>
                              {review.keywords.map((keyword, i) => (
                                <span 
                                  key={i}
                                  className="px-2 py-0.5 text-xs rounded-full bg-muted/50 text-muted-foreground"
                                >
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                            <span>วันที่: {new Date(review.createdAt).toLocaleDateString('th-TH')}</span>
                            {review.confidence && (
                              <span>ความมั่นใจ: {Math.round(review.confidence * 100)}%</span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12 text-muted-foreground"
              >
                <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>ไม่พบรีวิวที่ตรงกับการค้นหา</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </GlassCard>
  );
}
