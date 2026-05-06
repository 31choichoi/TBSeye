import { motion } from "motion/react";

const results = [
  { label: "BGN스마일프로", value: 48, color: "bg-brand-blue" },
  { label: "BGN 라식/라섹", value: 90, color: "bg-brand-cyan", highlight: true },
  { label: "렌즈삽입술", value: 11, color: "bg-brand-blue" },
];

export function OptimalResultSection() {
  return (
    <section id="result" className="relative min-h-screen bg-white flex flex-col justify-center px-4 md:px-20 overflow-hidden py-20">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
        <div className="flex flex-col gap-8">
           <div className="flex gap-10 border-b border-gray-100 pb-2 mb-8">
              {["CASE A", "CASE B", "CASE C"].map((tab, i) => (
                <button key={i} className={`text-xl font-bold ${i === 1 ? 'text-black border-b-2 border-black -mb-[10px] pb-2' : 'text-gray-300'}`}>
                  {tab}
                </button>
              ))}
           </div>

           <div className="flex flex-col gap-4 md:gap-6">
              {results.map((item, i) => (
                <div key={i} className="flex h-24 md:h-40 bg-gray-50 rounded-r-lg overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.value}%` }}
                    transition={{ duration: 1.5, delay: i * 0.2, ease: [0.33, 1, 0.68, 1] }}
                    className={`${item.color} h-full relative flex items-center justify-end overflow-visible`}
                  >
                    {/* Arrow Head */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-y-[10px] md:border-y-[20px] border-y-transparent border-l-[10px] md:border-l-[20px]" style={{ borderLeftColor: item.highlight ? '#00e5ff' : '#0082ff' }} />
                  </motion.div>
                  <div className="flex flex-col justify-center px-4 md:px-8 z-10">
                    <span className="text-gray-500 text-[10px] md:text-sm font-bold mb-1 md:mb-2">{item.label}</span>
                    <span className="text-black text-xl md:text-4xl font-black">{item.value}%</span>
                  </div>
                  
                  {item.highlight && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      className="absolute right-[-10px] md:right-[-20px] top-1/2 -translate-y-1/2 bg-brand-cyan text-white px-4 md:px-6 py-1 md:py-2 rounded-full font-black text-xs md:text-lg shadow-xl shadow-brand-cyan/30 z-20"
                    >
                      90%
                    </motion.div>
                  )}
                </div>
              ))}
           </div>
        </div>

        <div className="flex flex-col items-center text-center">
           {/* Wireframe Sphere Mockup */}
           <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="relative w-80 h-80 mb-12"
           >
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute inset-0 border border-brand-blue/30 rounded-full"
                  style={{ transform: `rotateY(${i * 30}deg)` }}
                />
              ))}
              {[...Array(8)].map((_, i) => (
                <div 
                  key={i} 
                  className="absolute inset-0 border border-brand-blue/30 rounded-full"
                  style={{ transform: `rotateX(${i * 45}deg)` }}
                />
              ))}
              <div className="absolute inset-0 bg-brand-cyan/5 rounded-full blur-2xl" />
           </motion.div>

           <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-black text-4xl font-black mb-8 tracking-tighter"
           >
            최적의 결과
           </motion.h2>
           <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg leading-relaxed font-medium"
           >
            밝은눈안과 AI는 수술종류 적합도를 높이고,<br />
            부작용 발생 리스크를 제거하며<br />
            환자에게 가장 선명한 시력을 제공합니다.
           </motion.p>
        </div>
      </div>
    </section>
  );
}
