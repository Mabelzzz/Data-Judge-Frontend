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
  Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/common/PageShell";
import { GlassCard } from "@/components/common/GlassCard";
import { Header } from "@/components/layout/Header";

const pipelineSteps = [
  {
    step: 1,
    title: "วิเคราะห์อารมณ์",
    titleEn: "Sentiment Analysis",
    description: "ระบุความรู้สึกจากรีวิว: พอใจ ไม่พอใจ เฉยๆ ด้วย WangchanBERTa",
    icon: MessageSquare,
    color: "from-pink-500 to-rose-500",
  },
  {
    step: 2,
    title: "แยกหัวข้อ",
    titleEn: "Topic Extraction",
    description: "ค้นหาหัวข้อที่ลูกค้าพูดถึง: รสชาติ บริการ ราคา ความสะอาด",
    icon: Target,
    color: "from-cyan-500 to-blue-500",
  },
  {
    step: 3,
    title: "จับคู่หัวข้อ-อารมณ์",
    titleEn: "Sentiment-Topic Mapping",
    description: "เชื่อมโยงว่าลูกค้ารู้สึกอย่างไรกับแต่ละหัวข้อ",
    icon: Brain,
    color: "from-violet-500 to-purple-500",
  },
  {
    step: 4,
    title: "จัดลำดับความสำคัญ",
    titleEn: "Priority Matrix",
    description: "คำนวณความเร่งด่วน: ต้องแก้ทันที เฝ้าระวัง หรือจุดแข็ง",
    icon: TrendingUp,
    color: "from-amber-500 to-orange-500",
  },
  {
    step: 5,
    title: "สรุปข้อมูลเชิงลึก",
    titleEn: "AI Insights",
    description: "สร้างรายงานสรุปและข้อแนะนำเป็นภาษาไทยที่เข้าใจง่าย",
    icon: Sparkles,
    color: "from-emerald-500 to-teal-500",
  },
];

const features = [
  {
    icon: Zap,
    title: "วิเคราะห์รวดเร็ว",
    description: "ประมวลผลรีวิวร้อยๆ รายการในไม่กี่วินาที",
  },
  {
    icon: BarChart3,
    title: "แดชบอร์ดสวยงาม",
    description: "เห็นภาพรวมชัดเจน เข้าใจได้ทันที",
  },
  {
    icon: Shield,
    title: "ข้อมูลปลอดภัย",
    description: "รีวิวของคุณเก็บรักษาอย่างปลอดภัย",
  },
];

export default function Landing() {
  return (
    <PageShell backgroundVariant="hero">
      <Header />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">
                AI-Powered Review Analytics
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">วิเคราะห์รีวิว</span>
              <br />
              <span className="text-foreground">เข้าใจลูกค้าลึกซึ้ง</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              เปลี่ยนรีวิวภาษาไทยให้เป็นข้อมูลเชิงลึก ช่วยให้ร้านอาหารเข้าใจลูกค้า
              <br className="hidden md:block" />
              และปรับปรุงบริการได้ตรงจุด
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/restaurants">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 rounded-xl"
                >
                  เริ่มต้นใช้งาน
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-xl border-border/50"
                onClick={() => document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' })}
              >
                ดูวิธีการทำงาน
              </Button>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-muted-foreground/50" />
          </motion.div>
        </div>
      </section>

      {/* Pipeline Section */}
      <section id="pipeline" className="py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text-secondary">5 ขั้นตอน</span>
              <span className="text-foreground"> วิเคราะห์รีวิว</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              กระบวนการ AI ที่ออกแบบมาสำหรับรีวิวภาษาไทยโดยเฉพาะ
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block" />

            <div className="space-y-12 lg:space-y-24">
              {pipelineSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex-1 lg:text-right">
                    {index % 2 === 0 ? (
                      <GlassCard className="p-8 max-w-md mx-auto lg:ml-auto lg:mr-0">
                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} mb-4`}>
                          <step.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{step.titleEn}</p>
                        <p className="text-foreground/80">{step.description}</p>
                      </GlassCard>
                    ) : <div className="hidden lg:block" />}
                  </div>

                  {/* Step number */}
                  <div className="relative z-10">
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-2xl font-bold text-white shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                      animate={{ boxShadow: ['0 0 0 0 rgba(255,20,147,0.4)', '0 0 0 20px rgba(255,20,147,0)'] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  <div className="flex-1">
                    {index % 2 !== 0 ? (
                      <GlassCard className="p-8 max-w-md mx-auto lg:mr-auto lg:ml-0">
                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${step.color} mb-4`}>
                          <step.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{step.titleEn}</p>
                        <p className="text-foreground/80">{step.description}</p>
                      </GlassCard>
                    ) : <div className="hidden lg:block" />}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              ทำไมต้องเลือกเรา
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <GlassCard className="p-8 h-full text-center">
                  <motion.div
                    className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <feature.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <GlassCard className="p-12 text-center relative overflow-hidden" hover={false}>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10" />
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                พร้อมเริ่มวิเคราะห์รีวิวแล้วหรือยัง?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                เปลี่ยนรีวิวให้เป็นข้อมูลเชิงลึก เริ่มต้นได้ทันที
              </p>
              <Link to="/restaurants">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-8 py-6 rounded-xl"
                >
                  เริ่มวิเคราะห์เลย
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/30">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 Data Judge Dashboard. สร้างด้วย ❤️ สำหรับร้านอาหารไทย</p>
        </div>
      </footer>
    </PageShell>
  );
}
