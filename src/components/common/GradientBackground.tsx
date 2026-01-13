import { motion } from "framer-motion";

interface FloatingOrbProps {
  className?: string;
  delay?: number;
  duration?: number;
}

const FloatingOrb = ({ className = "", delay = 0, duration = 20 }: FloatingOrbProps) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${className}`}
    animate={{
      x: [0, 100, -50, 0],
      y: [0, -100, 50, 0],
      scale: [1, 1.2, 0.8, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

interface GradientBackgroundProps {
  variant?: 'hero' | 'subtle' | 'dashboard';
  children?: React.ReactNode;
}

export function GradientBackground({ variant = 'subtle', children }: GradientBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Gradient mesh overlay */}
      <div className="absolute inset-0 gradient-bg opacity-70" />
      
      {variant === 'hero' && (
        <>
          {/* Animated orbs for hero */}
          <FloatingOrb 
            className="w-[600px] h-[600px] -top-40 -left-40 bg-primary/20"
            duration={25}
          />
          <FloatingOrb 
            className="w-[500px] h-[500px] top-1/3 right-0 bg-secondary/20"
            delay={5}
            duration={20}
          />
          <FloatingOrb 
            className="w-[400px] h-[400px] bottom-0 left-1/3 bg-accent/15"
            delay={10}
            duration={22}
          />
        </>
      )}
      
      {variant === 'dashboard' && (
        <>
          <FloatingOrb 
            className="w-[400px] h-[400px] -top-20 -right-20 bg-primary/10"
            duration={30}
          />
          <FloatingOrb 
            className="w-[300px] h-[300px] bottom-20 -left-20 bg-secondary/10"
            delay={8}
            duration={25}
          />
        </>
      )}
      
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {children}
    </div>
  );
}
