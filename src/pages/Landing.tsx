import { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  MessageSquare,
  Target,
  TrendingUp,
  Sparkles,
  ChevronDown,
  BarChart3,
  Zap,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/common/PageShell";
import { GlassCard } from "@/components/common/GlassCard";
import { Header } from "@/components/layout/Header";

/** -----------------------------------------
 *  Real stats (credibility)
 *  - Reads from:
 *    1) window.__DJ_METRICS__
 *    2) localStorage "dj_last_analysis"
 *  - Fallback to slide mock (MVP)
 * ----------------------------------------*/
type DJMetrics = {
  reviewsCount: number;
  durationMs: number;
  keyIssues: number;
  topImpactPct: number; // 0-100
};

function readMetrics(): DJMetrics | null {
  // @ts-expect-error injected at runtime (optional)
  const fromWindow = (typeof window !== "undefined" && window.__DJ_METRICS__) as DJMetrics | undefined;
  if (fromWindow && typeof fromWindow.reviewsCount === "number") return fromWindow;

  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem("dj_last_analysis");
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<DJMetrics>;
    if (
      typeof parsed.reviewsCount === "number" &&
      typeof parsed.durationMs === "number" &&
      typeof parsed.keyIssues === "number" &&
      typeof parsed.topImpactPct === "number"
    ) {
      return parsed as DJMetrics;
    }
    return null;
  } catch {
    return null;
  }
}

function formatMs(ms: number) {
  if (!Number.isFinite(ms)) return "-";
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

/** -----------------------------------------
 *  Mini Priority Matrix Preview (2x2)
 * ----------------------------------------*/
function PriorityMatrixPreview() {
  return (
    <GlassCard className="p-7" hover={false}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">Priority Matrix (Preview)</h3>
          <p className="text-sm text-muted-foreground">Frequency × Impact → ชัดว่า “แก้อะไรก่อน”</p>
        </div>
        <div className="px-3 py-1 rounded-full border border-border/40 bg-background/30 text-xs text-foreground/70">
          2×2
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border/40 bg-background/30 p-4">
          <div className="text-xs text-muted-foreground">High Freq</div>
          <div className="mt-1 font-semibold">🔥 Fix Now</div>
          <div className="mt-1 text-sm text-foreground/80">บ่นเยอะ + กระทบหนัก</div>
        </div>

        <div className="rounded-2xl border border-border/40 bg-background/30 p-4">
          <div className="text-xs text-muted-foreground">Low Freq</div>
          <div className="mt-1 font-semibold">👀 Watch</div>
          <div className="mt-1 text-sm text-foreground/80">เริ่มน่ากังวล</div>
        </div>

        <div className="rounded-2xl border border-border/40 bg-background/30 p-4">
          <div className="text-xs text-muted-foreground">High Freq</div>
          <div className="mt-1 font-semibold">✅ Strength</div>
          <div className="mt-1 text-sm text-foreground/80">พูดถึงเยอะในแง่ดี</div>
        </div>

        <div className="rounded-2xl border border-border/40 bg-background/30 p-4">
          <div className="text-xs text-muted-foreground">Low Freq</div>
          <div className="mt-1 font-semibold">🛠 Improve</div>
          <div className="mt-1 text-sm text-foreground/80">ค่อยๆ ปรับ</div>
        </div>
      </div>

      <div className="mt-4 text-xs text-muted-foreground">
        *MVP: เดโมจริงจะไฮไลต์ “Fix Now” จากรีวิวล่าสุด
      </div>
    </GlassCard>
  );
}

/** -----------------------------------------
 *  Pipeline (short, slide-aligned)
 * ----------------------------------------*/
const pipelineSteps = [
  {
    step: 1,
    title: "จับอารมณ์ลูกค้า",
    titleEn: "Sentiment Analysis",
    description: "แยก Positive / Negative / Neutral จากรีวิวไทย",
    icon: MessageSquare,
    color: "from-pink-500 to-rose-500",
  },
  {
    step: 2,
    title: "หา “ประเด็น” ที่พูดถึง",
    titleEn: "Topic Extraction",
    description: "ดึงหัวข้อหลัก เช่น รสชาติ บริการ ราคา ความสะอาด ความเร็ว",
    icon: Target,
    color: "from-cyan-500 to-blue-500",
  },
  {
    step: 3,
    title: "จับคู่ อารมณ์×ประเด็น",
    titleEn: "Sentiment–Topic Mapping",
    description: "รู้ว่า “เรื่องไหน” ถูกชม/บ่น",
    icon: Brain,
    color: "from-violet-500 to-purple-500",
  },
  {
    step: 4,
    title: "จัดลำดับความสำคัญ",
    titleEn: "Priority Matrix",
    description: "Frequency × Impact → บอก “แก้อะไรก่อน”",
    icon: TrendingUp,
    color: "from-amber-500 to-orange-500",
  },
  {
    step: 5,
    title: "สรุปเป็น Action",
    titleEn: "Actionable Insight",
    description: "คำแนะนำสั้น ชัด ทำได้ทันที",
    icon: Sparkles,
    color: "from-emerald-500 to-teal-500",
  },
];

const features = [
  { icon: Zap, title: "Fast Analysis", description: "เห็นภาพรวมในไม่กี่วินาที" },
  { icon: BarChart3, title: "SME-Friendly", description: "ไม่ต้องเป็นนักวิเคราะห์ก็ใช้ได้" },
  { icon: Shield, title: "MVP-Ready", description: "ชัดเจน ทำได้จริง เดโมได้ทันที" },
];

export default function Landing() {
  const metrics = useMemo(() => readMetrics(), []);

  const stats = useMemo(() => {
    const fallback: DJMetrics = {
      reviewsCount: 408,
      durationMs: 2345,
      keyIssues: 3,
      topImpactPct: 43,
    };

    const m = metrics ?? fallback;
    const modeLabel = metrics ? "Live Results (MVP)" : "Mock Results (MVP)";

    return [
      { label: modeLabel, value: "", sub: "" }, // small header card (optional visual anchor)
      { label: "Reviews analyzed", value: `${m.reviewsCount}`, sub: "จำนวนรีวิว" },
      { label: "Processing time", value: formatMs(m.durationMs), sub: "เวลาประมวลผล" },
      { label: "Key issues", value: `${m.keyIssues}`, sub: "ประเด็นหลัก" },
      { label: "Top impact", value: `${m.topImpactPct}%`, sub: "Negative impact" },
    ];
  }, [metrics]);

  return (
    <PageShell backgroundVariant="hero">
      <Header />

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="
                inline-flex flex-col sm:flex-row
                items-center justify-center
                gap-1 sm:gap-2
                px-4 py-2
                rounded-full glass-card mb-8
                bg-gradient-to-r from-pink-500/15 via-pink-400/10 to-rose-500/15
              "
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
            >
              {/* line 1 */}
              <span className="text-sm text-muted-foreground text-center">
                FeedMe Feedback • AI • NLP
              </span>

              {/* line 2 (mobile new line) */}
              <span className="text-sm text-muted-foreground text-center">
                Decision Making • Thai SMEs • 42 Bangkok
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3 leading-[1.05]">
              <span className="gradient-text">Data Judge</span>{" "}
              <span className="text-foreground">(เสียงสะท้อน)</span>
            </h1>

            <p className="text-base md:text-lg text-muted-foreground mb-4">
              ฟังไม่ดราม่า ตัดสินด้วยดาต้า
            </p>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              Turning customer reviews into business decisions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/restaurants">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 rounded-xl"
                >
                  Run Live Demo <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-xl border-border/50"
                onClick={() => document.getElementById("problem")?.scrollIntoView({ behavior: "smooth" })}
              >
                The Problem
              </Button>

              <Button
                variant="ghost"
                size="lg"
                className="text-lg px-8 py-6 rounded-xl"
                onClick={() => document.getElementById("pipeline")?.scrollIntoView({ behavior: "smooth" })}
              >
                How it works <ChevronDown className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* STATS */}
            <div id="demo" className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
              {stats.map((s, i) => (
                <GlassCard
                  key={`${s.label}-${i}`}
                  className="p-5 text-left"
                  hover={false}
                >
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  {s.value ? (
                    <>
                      <div className="mt-1 text-2xl font-bold">{s.value}</div>
                      <div className="mt-1 text-xs text-foreground/70">{s.sub}</div>
                    </>
                  ) : (
                    <div className="mt-2 text-sm font-semibold text-foreground/80">
                      {metrics ? "Using real analysis metrics" : "Using realistic mock metrics"}
                    </div>
                  )}
                </GlassCard>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-muted-foreground/50" />
          </motion.div>
        </div>
      </section>

      {/* SLIDE 2 — PROBLEM */}
      <section id="problem" className="py-20 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-10" hover={false}>
            <h2 className="text-3xl font-bold">The Problem</h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Thai SMEs", "Unstructured Reviews", "Gut-Feeling Decisions"].map((t) => (
                <div key={t} className="rounded-2xl border border-border/40 bg-background/30 p-5 font-semibold">
                  {t}
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              SMEs receive massive customer feedback but lack the ability to turn it into clear decisions.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* SLIDE 3 — WHY THIS MATTERS */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-10" hover={false}>
            <h2 className="text-3xl font-bold">Why This Matters</h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["Misguided Decisions", "Wasted Time & Cost", "Lost Competitiveness"].map((t) => (
                <div key={t} className="rounded-2xl border border-border/40 bg-background/30 p-5 font-semibold">
                  {t}
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Without data-driven insight, SMEs risk solving the wrong problems and falling behind.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* SLIDE 4 — OUR SOLUTION */}
      <section id="solution" className="py-20 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-10 text-center" hover={false}>
            <h2 className="text-3xl md:text-4xl font-bold">Our Solution</h2>
            <div className="mt-2 text-lg font-semibold">
              AI as a <span className="gradient-text">Decision Interpreter</span>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {["Human-Centered Analytics", "Actionable Insight", "SME-Friendly Design"].map((t) => (
                <div key={t} className="rounded-2xl border border-border/40 bg-background/30 p-6 font-semibold">
                  {t}
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-5">We don’t show data — we teach decision-making.</p>
          </GlassCard>
        </div>
      </section>

      {/* SLIDE 7-ish — MATRIX WOW */}
      <section id="matrix" className="py-20 px-4">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <PriorityMatrixPreview />

          <GlassCard className="p-7" hover={false}>
            <h3 className="text-xl font-bold">Demo Insight (MVP)</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Example: 40% negative impact is linked to service speed → Fix Now.
            </p>

            <div className="mt-5 rounded-2xl border border-border/40 bg-background/30 p-5">
              <div className="text-xs text-muted-foreground">Judge-friendly:</div>
              <div className="mt-1 font-semibold">Clear priority • Clear action</div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* SLIDE 5 — PIPELINE (timeline style but slide-aligned wording) */}
      <section id="pipeline" className="py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">How Data Judge Works</h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              AI connects customer emotion with business impact to guide clear actions.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block" />

            <div className="space-y-12 lg:space-y-24">
              {pipelineSteps.map((step, index) => {
                const isLeft = step.step % 2 === 1; // 1,3,5 left | 2,4 right

                return (
                  <motion.div
                    key={step.step}
                    className="flex flex-col lg:flex-row items-center gap-8"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.55, delay: index * 0.06 }}
                  >
                    {/* LEFT */}
                    <div className="flex-1 lg:text-right">
                      {isLeft ? (
                        <GlassCard className="p-7 max-w-md mx-auto lg:ml-auto lg:mr-0" hover={false}>
                          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} mb-4`}>
                            <step.icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                          <p className="text-xs text-muted-foreground mb-2">{step.titleEn}</p>
                          <p className="text-sm text-foreground/80">{step.description}</p>
                        </GlassCard>
                      ) : (
                        <div className="hidden lg:block" />
                      )}
                    </div>

                    {/* CENTER */}
                    <div className="relative z-10">
                      <motion.div
                        className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-2xl font-bold text-white shadow-lg`}
                        whileHover={{ scale: 1.08 }}
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(0, 186, 188, 0.30)",
                            "0 0 0 18px rgba(0, 186, 188, 0)",
                          ],
                        }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      >
                        {step.step}
                      </motion.div>
                    </div>

                    {/* RIGHT */}
                    <div className="flex-1">
                      {!isLeft ? (
                        <GlassCard className="p-7 max-w-md mx-auto lg:mr-auto lg:ml-0" hover={false}>
                          <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} mb-4`}>
                            <step.icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                          <p className="text-xs text-muted-foreground mb-2">{step.titleEn}</p>
                          <p className="text-sm text-foreground/80">{step.description}</p>
                        </GlassCard>
                      ) : (
                        <div className="hidden lg:block" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 6 — TOOLS & TECH */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-10" hover={false}>
            <h2 className="text-3xl font-bold">Tools & Technology</h2>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
              {["Thai NLP", "WangchanBERTa", "Topic Modeling", "LLM-based Insight"].map((t) => (
                <div key={t} className="rounded-2xl border border-border/40 bg-background/30 p-5 font-semibold">
                  {t}
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground mt-4">
              Course modules are applied to real Thai-language business data.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* FEATURES (tight) */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">Impact & Value</h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Evidence-based decisions — faster, cheaper, fewer mistakes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <GlassCard className="p-8 h-full text-center" hover={false}>
                  <motion.div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6" whileHover={{ scale: 1.08 }}>
                    <feature.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 11 — CLOSING / CTA */}
      <section id="cta" className="py-24 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-12 text-center relative overflow-hidden" hover={false}>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10" />
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                From gut feeling to <span className="gradient-text">data-driven leadership</span>
              </h2>
              <p className="text-sm text-muted-foreground mb-8 max-w-xl mx-auto">
                Empowering Thai SMEs through AI-enabled decision-making.
              </p>

              <Link to="/restaurants">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 rounded-xl"
                >
                  Run Live Demo <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border/30">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 FeedMe Feedback • Data Judge. Turning Customer Reviews into Business Decisions.</p>
        </div>
      </footer>
    </PageShell>
  );
}
