// Mock data for Thai Restaurant Review Analytics Dashboard
import {
  Soup,
  UtensilsCrossed,
  BadgeDollarSign,
  Sparkles,
  Zap,
  Leaf,
} from "lucide-react";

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
}

export interface Review {
  id: string;
  restaurantId: string;
  text: string;
  createdAt: string;
  source?: string;
  rating?: number;
  sentiment?: 'positive' | 'negative' | 'neutral';
  confidence?: number;
  topics?: string[];
  keywords?: string[];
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
  bucket: 'immediate' | 'watchlist' | 'strength';
  keywords: string[];
}

export interface AnalysisResult {
  runId: string;
  restaurantId: string;
  status: 'completed' | 'running' | 'failed';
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

// Topic catalog
export const TOPICS = [
  { id: 'taste', name: 'Taste', nameTh: 'รสชาติ', icon: Soup, },
  { id: 'service', name: 'Service', nameTh: 'บริการ', icon: UtensilsCrossed, },
  { id: 'price', name: 'Price', nameTh: 'ราคา', icon: BadgeDollarSign, },
  { id: 'cleanliness', name: 'Cleanliness', nameTh: 'ความสะอาด', icon: Sparkles, },
  { id: 'speed', name: 'Speed', nameTh: 'ความรวดเร็ว', icon: Zap, },
  { id: 'ambiance', name: 'Ambiance', nameTh: 'บรรยากาศ', icon: Leaf, },
];

// Mock restaurants
export const mockRestaurants: Restaurant[] = [
  {
    id: 'rest-001',
    name: 'โมโม่ปิ้งย่าง',
    location: 'สยามพารากอน',
    cuisine: 'ปิ้งย่าง',
    createdAt: '2024-01-15',
    reviewCount: 87,
    lastAnalysisAt: '2024-01-20T14:30:00',
    overallSentiment: { positive: 52, negative: 25, neutral: 10 },
  },
  {
    id: 'rest-002',
    name: 'ชาบูสายพาน',
    location: 'เซ็นทรัลเวิลด์',
    cuisine: 'ชาบู',
    createdAt: '2024-01-10',
    reviewCount: 124,
    lastAnalysisAt: '2024-01-19T10:15:00',
    overallSentiment: { positive: 78, negative: 32, neutral: 14 },
  },
  {
    id: 'rest-003',
    name: 'คาเฟ่สวนดอก',
    location: 'ทองหล่อ',
    cuisine: 'คาเฟ่',
    createdAt: '2024-01-08',
    reviewCount: 65,
    lastAnalysisAt: '2024-01-18T16:45:00',
    overallSentiment: { positive: 45, negative: 12, neutral: 8 },
  },
];

// Mock reviews for each restaurant
export const mockReviews: Review[] = [
  // Restaurant 1: โมโม่ปิ้งย่าง
  { id: 'r001', restaurantId: 'rest-001', text: 'เนื้อย่างอร่อยมากครับ สดใหม่ เครื่องเคียงครบ', createdAt: '2024-01-20', sentiment: 'positive', confidence: 0.94, topics: ['taste'], keywords: ['อร่อย', 'สดใหม่'] },
  { id: 'r002', restaurantId: 'rest-001', text: 'รอนานมาก เกือบชั่วโมง พนักงานไม่ค่อยสนใจ', createdAt: '2024-01-19', sentiment: 'negative', confidence: 0.91, topics: ['service', 'speed'], keywords: ['รอนาน', 'ไม่สนใจ'] },
  { id: 'r003', restaurantId: 'rest-001', text: 'ราคาแพงไปหน่อย แต่คุ้มค่าครับ เนื้อเยอะ', createdAt: '2024-01-19', sentiment: 'neutral', confidence: 0.72, topics: ['price', 'taste'], keywords: ['แพง', 'คุ้มค่า'] },
  { id: 'r004', restaurantId: 'rest-001', text: 'โต๊ะสกปรก พอกินเสร็จก็ไม่มีใครมาเก็บ รอนานมาก', createdAt: '2024-01-18', sentiment: 'negative', confidence: 0.89, topics: ['cleanliness', 'service'], keywords: ['สกปรก', 'ไม่เก็บ'] },
  { id: 'r005', restaurantId: 'rest-001', text: 'บรรยากาศร้านดีมากค่ะ ตกแต่งสวย ถ่ายรูปสวย', createdAt: '2024-01-18', sentiment: 'positive', confidence: 0.95, topics: ['ambiance'], keywords: ['บรรยากาศดี', 'สวย'] },
  { id: 'r006', restaurantId: 'rest-001', text: 'หมูนุ่มมากครับ น้ำจิ้มอร่อยด้วย แต่ที่จอดรถยาก', createdAt: '2024-01-17', sentiment: 'positive', confidence: 0.82, topics: ['taste'], keywords: ['นุ่ม', 'อร่อย'] },
  { id: 'r007', restaurantId: 'rest-001', text: 'พนักงานเสิร์ฟช้ามาก สั่งไป 30 นาทียังไม่มา', createdAt: '2024-01-17', sentiment: 'negative', confidence: 0.93, topics: ['speed', 'service'], keywords: ['ช้า', '30 นาที'] },
  { id: 'r008', restaurantId: 'rest-001', text: 'ร้านนี้อร่อยประจำเลยค่ะ มาบ่อยมาก', createdAt: '2024-01-16', sentiment: 'positive', confidence: 0.96, topics: ['taste'], keywords: ['อร่อยประจำ', 'บ่อย'] },

  // Restaurant 2: ชาบูสายพาน
  { id: 'r009', restaurantId: 'rest-002', text: 'เนื้อสดมาก น้ำซุปหอม คุ้มค่าสุดๆ', createdAt: '2024-01-20', sentiment: 'positive', confidence: 0.97, topics: ['taste', 'price'], keywords: ['สด', 'หอม', 'คุ้มค่า'] },
  { id: 'r010', restaurantId: 'rest-002', text: 'รอคิวนาน 2 ชั่วโมง! ไม่มีระบบจองล่วงหน้า', createdAt: '2024-01-20', sentiment: 'negative', confidence: 0.95, topics: ['speed', 'service'], keywords: ['รอคิว', '2 ชั่วโมง'] },
  { id: 'r011', restaurantId: 'rest-002', text: 'ห้องน้ำไม่สะอาด กระดาษหมด', createdAt: '2024-01-19', sentiment: 'negative', confidence: 0.88, topics: ['cleanliness'], keywords: ['ไม่สะอาด', 'หมด'] },
  { id: 'r012', restaurantId: 'rest-002', text: 'ของสดมากครับ สายพานวนเร็ว มีอะไรให้เลือกเยอะ', createdAt: '2024-01-19', sentiment: 'positive', confidence: 0.93, topics: ['taste', 'speed'], keywords: ['สด', 'เร็ว', 'เยอะ'] },
  { id: 'r013', restaurantId: 'rest-002', text: 'ราคา 399 บาท บุฟเฟ่ต์คุ้มสุดๆ', createdAt: '2024-01-18', sentiment: 'positive', confidence: 0.91, topics: ['price'], keywords: ['399', 'คุ้ม'] },
  { id: 'r014', restaurantId: 'rest-002', text: 'พนักงานยิ้มแย้ม บริการดีมากค่ะ', createdAt: '2024-01-18', sentiment: 'positive', confidence: 0.94, topics: ['service'], keywords: ['ยิ้มแย้ม', 'ดี'] },
  { id: 'r015', restaurantId: 'rest-002', text: 'เครื่องปรุงหมด ไม่มีคนมาเติม รอนานมาก', createdAt: '2024-01-17', sentiment: 'negative', confidence: 0.86, topics: ['service', 'speed'], keywords: ['หมด', 'ไม่เติม'] },

  // Restaurant 3: คาเฟ่สวนดอก
  { id: 'r016', restaurantId: 'rest-003', text: 'บรรยากาศดีมากค่ะ มีสวนสวยๆ กาแฟหอม', createdAt: '2024-01-20', sentiment: 'positive', confidence: 0.96, topics: ['ambiance', 'taste'], keywords: ['บรรยากาศดี', 'สวน', 'หอม'] },
  { id: 'r017', restaurantId: 'rest-003', text: 'เค้กอร่อยมากๆ เนื้อแน่น หวานกำลังดี', createdAt: '2024-01-20', sentiment: 'positive', confidence: 0.95, topics: ['taste'], keywords: ['อร่อย', 'เนื้อแน่น'] },
  { id: 'r018', restaurantId: 'rest-003', text: 'ราคาแพงไปนิดสำหรับแค่กาแฟกับขนม', createdAt: '2024-01-19', sentiment: 'negative', confidence: 0.78, topics: ['price'], keywords: ['แพง'] },
  { id: 'r019', restaurantId: 'rest-003', text: 'ที่นั่งสะอาด เครื่องดื่มมาเร็ว ถ่ายรูปสวย', createdAt: '2024-01-19', sentiment: 'positive', confidence: 0.92, topics: ['cleanliness', 'speed', 'ambiance'], keywords: ['สะอาด', 'เร็ว', 'สวย'] },
  { id: 'r020', restaurantId: 'rest-003', text: 'wifi ช้ามาก ทำงานไม่ได้เลย', createdAt: '2024-01-18', sentiment: 'negative', confidence: 0.85, topics: ['service'], keywords: ['wifi ช้า'] },
];

// Generate mock analysis result for a restaurant
export function generateMockAnalysis(restaurantId: string): AnalysisResult {
  const restaurant = mockRestaurants.find(r => r.id === restaurantId);
  const reviews = mockReviews.filter(r => r.restaurantId === restaurantId);

  // Calculate sentiment distribution
  const sentimentCounts = {
    positive: reviews.filter(r => r.sentiment === 'positive').length,
    negative: reviews.filter(r => r.sentiment === 'negative').length,
    neutral: reviews.filter(r => r.sentiment === 'neutral').length,
  };

  // Calculate topic sentiments
  const topicMap: Record<string, { positive: number; negative: number; neutral: number; keywords: string[] }> = {};

  reviews.forEach(review => {
    review.topics?.forEach(topicId => {
      if (!topicMap[topicId]) {
        topicMap[topicId] = { positive: 0, negative: 0, neutral: 0, keywords: [] };
      }
      if (review.sentiment === 'positive') topicMap[topicId].positive++;
      else if (review.sentiment === 'negative') topicMap[topicId].negative++;
      else topicMap[topicId].neutral++;

      if (review.keywords) {
        topicMap[topicId].keywords.push(...review.keywords);
      }
    });
  });

  const topicSentiments: TopicSentiment[] = Object.entries(topicMap).map(([topicId, data]) => {
    const topic = TOPICS.find(t => t.id === topicId);
    const frequency = data.positive + data.negative + data.neutral;
    const negativeImpact = data.negative / frequency;
    const priorityScore = frequency * (data.negative * 1.5); // Negative weight = 1.5

    let bucket: 'immediate' | 'watchlist' | 'strength' = 'strength';
    if (negativeImpact > 0.4) bucket = 'immediate';
    else if (negativeImpact > 0.2) bucket = 'watchlist';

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
      keywords: [...new Set(data.keywords)].slice(0, 5),
    };
  });

  // Sort by priority score
  topicSentiments.sort((a, b) => b.priorityScore - a.priorityScore);

  const priority = {
    immediate: topicSentiments.filter(t => t.bucket === 'immediate'),
    watchlist: topicSentiments.filter(t => t.bucket === 'watchlist'),
    strengths: topicSentiments.filter(t => t.bucket === 'strength'),
  };

  // Generate Thai insights
  const insights = generateThaiInsights(restaurant?.name || '', priority, sentimentCounts);

  return {
    runId: `run-${Date.now()}`,
    restaurantId,
    status: 'completed',
    startedAt: new Date(Date.now() - 300000).toISOString(),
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
): { executiveSummary: string; issues: string[]; strengths: string[] } {
  const total = sentiment.positive + sentiment.negative + sentiment.neutral;
  const positivePercent = Math.round((sentiment.positive / total) * 100);

  const executiveSummary = `จากการวิเคราะห์รีวิว ${total} รายการของร้าน${restaurantName} พบว่าลูกค้า ${positivePercent}% มีความพึงพอใจ${positivePercent >= 70 ? 'ในระดับดี' : positivePercent >= 50 ? 'ในระดับปานกลาง' : 'น้อย'}. ${priority.immediate.length > 0 ? `มี ${priority.immediate.length} ด้านที่ต้องปรับปรุงเร่งด่วน ได้แก่ ${priority.immediate.map(t => t.topicNameTh).join(', ')}` : 'ไม่พบประเด็นที่ต้องแก้ไขเร่งด่วน'}`;

  const issues = priority.immediate.map(topic => {
    const actions: Record<string, string> = {
      service: `ปรับปรุงการบริการ: เพิ่มการฝึกอบรมพนักงาน เน้นการดูแลลูกค้าอย่างใกล้ชิด`,
      speed: `แก้ไขความล่าช้า: ปรับปรุงระบบจองคิว เพิ่มพนักงานในช่วงพีค`,
      cleanliness: `ยกระดับความสะอาด: เพิ่มรอบการทำความสะอาด ตรวจสอบห้องน้ำทุก 30 นาที`,
      price: `ทบทวนราคา: พิจารณาจัดโปรโมชั่น หรือเพิ่มปริมาณอาหาร`,
      taste: `ปรับปรุงรสชาติ: ตรวจสอบคุณภาพวัตถุดิบ ฝึกอบรมพ่อครัว`,
      ambiance: `ปรับปรุงบรรยากาศ: พิจารณาตกแต่งใหม่ ปรับแสงและเสียง`,
    };
    return actions[topic.topicId] || `ปรับปรุง${topic.topicNameTh}`;
  });

  const strengths = priority.strengths.map(topic => {
    return `${topic.topicNameTh} เป็นจุดแข็ง (${Math.round((topic.positive / topic.frequency) * 100)}% พอใจ) - รักษามาตรฐานและใช้เป็นจุดขาย`;
  });

  return { executiveSummary, issues, strengths };
}

// Additional helper data
export const trendData = [
  { date: '2024-01-14', positive: 12, negative: 5, neutral: 2 },
  { date: '2024-01-15', positive: 15, negative: 8, neutral: 3 },
  { date: '2024-01-16', positive: 10, negative: 4, neutral: 1 },
  { date: '2024-01-17', positive: 18, negative: 7, neutral: 4 },
  { date: '2024-01-18', positive: 14, negative: 9, neutral: 2 },
  { date: '2024-01-19', positive: 20, negative: 6, neutral: 3 },
  { date: '2024-01-20', positive: 16, negative: 5, neutral: 2 },
];
