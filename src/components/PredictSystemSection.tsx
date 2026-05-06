import { motion } from "motion/react";
import { Counter } from "./Shared";

const points = [
  { x: 0, y: 100 },
  { x: 15, y: 70 },
  { x: 25, y: 85 },
  { x: 38, y: 65 },
  { x: 55, y: 75 },
  { x: 80, y: 40 },
  { x: 100, y: 20 },
];

export function PredictSystemSection() {
  // Scaling points to 1000x400 coordinate system
  const points = [
    { x: 0, y: 400 },
    { x: 150, y: 280 },
    { x: 250, y: 340 },
    { x: 380, y: 260 },
    { x: 550, y: 300 },
    { x: 800, y: 160 },
    { x: 1000, y: 80 },
  ];

  const linePath = points.map((p, i) => i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L 1000 400 L 0 400 Z`;

  return (
    <section id="predict" className="relative min-h-screen bg-[#f8f9fa] flex flex-col justify-center px-4 md:px-20 overflow-hidden py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end gap-8 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-black text-4xl md:text-5xl font-black leading-tight tracking-tighter"
          >
            높은 예측 시스템
          </motion.h2>
          <div className="w-[2px] h-10 bg-gray-300 hidden md:block mb-2" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-base leading-snug mb-2"
          >
            수많은 수술 데이터를 토대로 개발된 인공지능이<br />
            환자의 예상 시력과 수술 예후를 높은 정확도로 예측합니다.
          </motion.p>
        </div>

        <div className="relative h-[250px] md:h-[400px] w-full border-b border-gray-200 mt-10">
           {/* Grid Labels */}
           <div className="absolute left-[-40px] md:left-[-50px] inset-y-0 flex flex-col justify-between pointer-events-none text-gray-400 text-[10px] md:text-sm font-bold">
              <span>100%</span>
              <div />
              <span>50%</span>
           </div>

           {/* Grid Lines */}
           <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="w-full h-[1px] bg-gray-100" />
              <div className="w-full h-[1px] bg-gray-100" />
              <div className="w-full h-[1px] bg-gray-100" />
           </div>

           <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-brand-cyan text-white px-6 md:px-10 py-3 md:py-4 rounded-full text-sm md:text-2xl font-black shadow-2xl"
              >
                더밝은세상안과 AI 시력 교정 예측 결과
              </motion.div>
           </div>

           <svg 
            viewBox="0 0 1000 400" 
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full overflow-visible z-10"
           >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                </linearGradient>
                <marker
                  id="predictArrow"
                  viewBox="0 0 10 10"
                  refX="5"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#00e5ff" />
                </marker>
              </defs>
              
              {/* Animated Area */}
              <motion.path
                d={areaPath}
                fill="url(#chartGradient)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />

              {/* Animated Line */}
              <motion.path
                d={linePath}
                fill="none"
                stroke="#00e5ff"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#predictArrow)"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Data Points */}
              {points.map((p, i) => (
                <g key={i}>
                   <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="8"
                    fill="white"
                    stroke="#00e5ff"
                    strokeWidth="4"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: i * 0.15 + 0.5 }}
                   />
                   {i === points.length - 1 && (
                     <motion.g
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.0 }}
                     >
                        <text
                          x={p.x}
                          y={p.y - 40}
                          textAnchor="end"
                          className="fill-brand-cyan font-black"
                          style={{ fontSize: '48px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                        >
                          100,000건
                        </text>
                     </motion.g>
                   )}
                </g>
              ))}
           </svg>
        </div>
      </div>
    </section>
  );
}
