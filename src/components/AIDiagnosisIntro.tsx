import { motion } from "motion/react";

export function AIDiagnosisIntro() {
  return (
    <section className="relative min-h-screen bg-black flex flex-col justify-center px-4 md:px-20 overflow-hidden py-20 text-center">
      {/* Concentric Circles Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute border border-brand-cyan/20 rounded-full"
            style={{ 
              width: `${(i + 1) * 100}px`, 
              height: `${(i + 1) * 100}px` 
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
         <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-white text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tighter"
         >
          더밝은세상안과 AI 진단을<br />만나보세요
         </motion.h2>
         <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 text-lg font-medium mb-16"
         >
          인공지능 기술의 혁신을 활용한 밝은눈안과 AI는<br />
          고객의 데이터를 분석하여 수술가능여부와 추천 시력 교정술을 도출합니다.
         </motion.p>

         <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-center">
            <div className="flex flex-col gap-6 md:gap-12 text-left">
               {[
                 { label: "근시/원시", value: "1.0" },
                 { label: "난시", value: "1.0" },
                 { label: "각막두께", value: "500" }
               ].map((item, i) => (
                 <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="flex items-center justify-between border-b border-white/10 pb-4"
                 >
                    <span className="text-gray-400 text-xl md:text-2xl font-bold">{item.label}</span>
                    <span className="text-white text-2xl md:text-3xl font-black">{item.value}</span>
                 </motion.div>
               ))}
            </div>

            <div className="relative flex flex-col items-center w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 md:mb-20 w-full">
                 {[
                   { label: "AI 예측 정확도", value: "98%" },
                   { label: "재수술 가능여부", value: "YES" },
                   { label: "목표 시력", value: "1.0" }
                 ].map((item, i) => (
                   <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl text-center md:text-left"
                   >
                     <div className="text-gray-500 text-xs md:text-sm font-bold mb-2">{item.label}</div>
                     <div className="text-white text-2xl md:text-3xl font-black">{item.value}</div>
                   </motion.div>
                 ))}
              </div>

              <motion.a
                href="#diagnosis"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-cyan text-white px-10 md:px-12 py-4 md:py-6 rounded-2xl text-xl md:text-2xl font-black shadow-[0_0_50px_rgba(0,229,255,0.4)] relative group overflow-hidden w-full md:w-auto inline-block cursor-pointer"
              >
                <div className="relative z-10">
                  <div className="text-sm md:text-xl opacity-80 mb-1 md:mb-2">추천 시력 교정술</div>
                  <div>SMILE PRO</div>
                </div>
                <motion.div 
                  className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" 
                />
              </motion.a>
              
              <a href="#diagnosis" className="mt-20 text-white/50 animate-bounce cursor-pointer flex flex-col items-center gap-2">
                <span className="text-sm font-bold">지금 바로 확인하세요!</span>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
         </div>
      </div>
    </section>
  );
}
