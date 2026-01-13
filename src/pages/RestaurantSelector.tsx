import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, Clock, TrendingUp, ChefHat, Plus, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageShell } from "@/components/common/PageShell";
import { GlassCard } from "@/components/common/GlassCard";
import { EmptyState } from "@/components/common/EmptyState";
import { Header } from "@/components/layout/Header";
import { mockRestaurants, Restaurant } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

function SentimentBar({ positive, negative, neutral }: { positive: number; negative: number; neutral: number }) {
  const total = positive + negative + neutral;
  if (total === 0) return null;
  
  const posPercent = (positive / total) * 100;
  const neuPercent = (neutral / total) * 100;
  const negPercent = (negative / total) * 100;

  return (
    <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden flex">
      <div className="h-full bg-positive transition-all" style={{ width: `${posPercent}%` }} />
      <div className="h-full bg-neutral transition-all" style={{ width: `${neuPercent}%` }} />
      <div className="h-full bg-destructive transition-all" style={{ width: `${negPercent}%` }} />
    </div>
  );
}

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const navigate = useNavigate();
  
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'ยังไม่มีข้อมูล';
    const date = new Date(dateStr);
    return date.toLocaleDateString('th-TH', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <motion.div variants={item}>
      <GlassCard
        className="p-6 cursor-pointer"
        onClick={() => navigate(`/restaurants/${restaurant.id}/dashboard`)}
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-1">{restaurant.name}</h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.location}</span>
            </div>
          </div>
          <div className="px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
            {restaurant.cuisine}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">รีวิวทั้งหมด</span>
            <span className="font-medium text-foreground">{restaurant.reviewCount} รายการ</span>
          </div>
          
          {restaurant.overallSentiment && (
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-positive">พอใจ {restaurant.overallSentiment.positive}</span>
                <span className="text-neutral">เฉยๆ {restaurant.overallSentiment.neutral}</span>
                <span className="text-destructive">ไม่พอใจ {restaurant.overallSentiment.negative}</span>
              </div>
              <SentimentBar {...restaurant.overallSentiment} />
            </div>
          )}
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border/30">
            <Clock className="w-3 h-3" />
            <span>วิเคราะห์ล่าสุด: {formatDate(restaurant.lastAnalysisAt)}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-primary">
            <TrendingUp className="w-4 h-4" />
            <span>ดูแดชบอร์ด</span>
          </div>
          <ChefHat className="w-5 h-5 text-muted-foreground/50" />
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function RestaurantSelector() {
  const [searchQuery, setSearchQuery] = useState("");
  const [restaurants, setRestaurants] = useState<Restaurant[]>(mockRestaurants);
  const { toast } = useToast();

  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLoadDemo = () => {
    setRestaurants(mockRestaurants);
    toast({
      title: "โหลดข้อมูลตัวอย่างสำเร็จ",
      description: "เพิ่มร้านอาหาร 3 ร้านพร้อมรีวิวตัวอย่าง",
    });
  };

  return (
    <PageShell backgroundVariant="dashboard">
      <Header />
      
      <div className="container mx-auto px-4 pt-32 pb-16">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">เลือก</span>
            <span className="gradient-text"> ร้านอาหาร</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            เลือกร้านที่ต้องการดูแดชบอร์ดวิเคราะห์รีวิว หรือเพิ่มร้านใหม่
          </p>
        </motion.div>

        {/* Search and Actions */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="relative flex-1 w-full sm:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="ค้นหาร้าน..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 text-lg bg-card/50 border-border/50 rounded-xl"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleLoadDemo}
              className="gap-2"
            >
              <Database className="w-4 h-4" />
              โหลดข้อมูลตัวอย่าง
            </Button>
            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 gap-2">
              <Plus className="w-4 h-4" />
              เพิ่มร้าน
            </Button>
          </div>
        </motion.div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </motion.div>
        ) : (
          <EmptyState
            variant="search"
            title="ไม่พบร้านอาหาร"
            description={
              searchQuery 
                ? "ลองค้นหาด้วยคำอื่น หรือเพิ่มร้านใหม่"
                : "ยังไม่มีร้านอาหารในระบบ กดปุ่มด้านล่างเพื่อเพิ่มร้านใหม่หรือโหลดข้อมูลตัวอย่าง"
            }
            action={{
              label: "โหลดข้อมูลตัวอย่าง",
              onClick: handleLoadDemo
            }}
          />
        )}
      </div>
    </PageShell>
  );
}
