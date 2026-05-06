import { motion } from "motion/react";
import { Counter } from "./Shared";

const barData = [
  { label: "시력교정술", value: 670000, color: "bg-brand-cyan", height: "h-[400px]" },
  { label: "BGN스마일프로", value: 100000, color: "bg-brand-blue", height: "h-[180px]" },
  { label: "안내렌즈삽입술", value: 50000, color: "bg-brand-blue", height: "h-[100px]" },
  { label: "노안 백내장", value: 50000, color: "bg-brand-blue", height: "h-[100px]" },
];

export function BigDataSection() {
  return (
    <section id="bigdata" className="relative min-h-screen bg-white flex flex-col justify-center px-4 md:px-20 overflow-hidden py-20">
      <div className="relative z-10 grid lg:grid-cols-[1fr_2fr] gap-20 items-start">
        <div className="sticky top-20">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-black text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tighter"
          >
            67만안<br />
            빅데이터 가치
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 text-lg leading-relaxed"
          >
            라식라섹 1세대 안과의 축적된 노하우로<br />
            환자의 눈에 맞는 안전한 수술을 보장합니다.
          </motion.p>
        </div>

        <div className="flex items-end justify-between gap-1 md:gap-8 min-h-[250px] md:min-h-[500px] w-full">
          {barData.map((item, i) => (
            <div key={i} className="flex flex-col items-center flex-1 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="mb-2 md:mb-8 text-center"
              >
                <div className="text-gray-600 text-[8px] md:text-sm font-bold mb-1 truncate px-1">{item.label}</div>
                <div className="text-brand-cyan text-sm md:text-5xl font-black tracking-tight">
                  <Counter value={item.value} delay={1 + i * 0.1} />
                </div>
              </motion.div>
              
              <div className="relative w-full flex flex-col items-center">
                 <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: "auto" }}
                  transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                  className="w-full relative overflow-hidden"
                >
                  <div className={`w-full ${item.color} ${item.height.replace('h-[400px]', 'h-[200px] md:h-[400px]').replace('h-[180px]', 'h-[90px] md:h-[180px]').replace('h-[100px]', 'h-[50px] md:h-[100px]')} rounded-t-lg md:rounded-t-xl relative`}>
                    {/* Perspective Line Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 md:w-3 md:h-3 bg-white rounded-full border border-brand-cyan mt-[-3px] md:mt-[-6px]" />
                  </div>
                </motion.div>
                {/* Diagonal Perspective Shadow */}
                <motion.div 
                   initial={{ scaleY: 0 }}
                   whileInView={{ scaleY: 1 }}
                   transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: [0.33, 1, 0.68, 1] }}
                   className={`w-full h-40 bg-gradient-to-b from-brand-cyan/20 to-transparent origin-top -skew-x-[45deg] -translate-x-1/2`} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
