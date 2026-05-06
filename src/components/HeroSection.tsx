import { motion } from "motion/react";
import { AnimatedDataPoint } from "./Shared";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-4 md:px-20 overflow-hidden bg-black">
      {/* Background Brain/AI Animation Mockup */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="relative w-[500px] h-[500px] md:w-[800px] md:h-[800px]"
        >
          <div className="absolute inset-0 border border-brand-blue/20 rounded-full scale-100" />
          <div className="absolute inset-0 border border-brand-cyan/10 rounded-full scale-125" />
          <div className="absolute inset-0 border border-brand-blue/5 rounded-full scale-150" />
          
          {/* Particles/Spheres */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0],
              }}
              transition={{ 
                duration: 4 + i, 
                repeat: Infinity,
                delay: i * 0.5
              }}
              className="absolute w-8 h-8 rounded-full bg-blue-500/30 blur-xl"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`
              }}
            />
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h4
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white/80 text-lg md:text-xl font-bold mb-2"
          >
            최적의
          </motion.h4>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter"
          >
            AI 매칭시스템
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-base leading-relaxed max-w-md"
          >
            고객님의 눈 상태에 맞는 교정술을<br />
            BGN AI가 67만 빅데이터로 큐레이션해드립니다.
          </motion.p>
        </div>

        <div className="flex flex-col items-center md:items-end w-full gap-2">
          <AnimatedDataPoint label="재수술 가능여부" value="Yes" delay={0.6} />
          <div className="md:mr-8 w-full md:w-auto">
            <AnimatedDataPoint label="각막 절삭량" value="83μm" delay={0.7} />
          </div>
          <div className="md:mr-16 w-full md:w-auto">
            <AnimatedDataPoint label="추천 수술법" value="SMILE PRO" delay={0.8} />
          </div>
          <div className="md:mr-24 w-full md:w-auto">
            <AnimatedDataPoint label="AI 예측 정확도" value="98.7%" delay={0.9} />
          </div>
          <div className="md:mr-32 w-full md:w-auto">
            <AnimatedDataPoint label="AI 목표시력" value="1.0" delay={1.0} />
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-xs font-bold flex flex-col items-center gap-2"
      >
        <span>SCROLL</span>
        <div className="w-[1px] h-10 bg-white/20" />
      </motion.div>
    </section>
  );
}
