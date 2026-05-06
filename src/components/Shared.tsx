import { motion, useInView } from "motion/react";
import { useEffect, useState, useRef } from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative w-8 h-8">
        <div className="absolute inset-0 bg-brand-cyan rounded-full opacity-20 animate-pulse" />
        <div className="absolute inset-1 border-2 border-brand-cyan rounded-full" />
        <div className="absolute inset-[10px] bg-brand-cyan rounded-full" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-white text-lg font-black tracking-tight">더밝은세상</span>
        <span className="text-brand-cyan text-xs font-bold tracking-widest uppercase">Eye Center</span>
      </div>
    </div>
  );
}

export function Counter({ value, duration = 1.5, suffix = "", delay = 0 }: { value: number; duration?: number; suffix?: string; delay?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let timer: NodeJS.Timeout;
      const timeout = setTimeout(() => {
        const start = 0;
        const end = value;
        const totalFrames = duration * 60;
        let frame = 0;

        timer = setInterval(() => {
          frame++;
          const progress = frame / totalFrames;
          const currentCount = Math.floor(end * (1 - Math.pow(1 - progress, 3))); // Ease out
          setCount(currentCount);

          if (frame >= totalFrames) {
            clearInterval(timer);
            setCount(end);
          }
        }, 1000 / 60);
      }, delay * 1000);

      return () => {
        clearTimeout(timeout);
        if (timer) clearInterval(timer);
      };
    }
  }, [isInView, value, duration, delay]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export function AnimatedDataPoint({ label, value, delay = 0 }: { label: string; value: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="flex items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-4 md:mb-0"
    >
      <span className="text-sm text-gray-400 font-medium">{label}</span>
      <div className="flex items-center gap-2">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-5 bg-brand-cyan rounded-full flex items-center justify-center"
        >
          <svg className="w-3 h-3 text-brand-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </motion.div>
        <span className="text-xl font-bold">{value}</span>
      </div>
    </motion.div>
  );
}

export function SideNav() {
  const items = [
    { icon: "📅" },
    { icon: "잠실점" },
    { icon: "부산점" },
    { icon: "💡" },
    { icon: "🌐" }
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {items.map((item, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + i * 0.1 }}
          className="w-12 h-12 rounded-full bg-white text-black shadow-lg flex items-center justify-center text-xs font-bold hover:scale-110 transition-transform"
        >
          {item.icon}
        </motion.button>
      ))}
    </div>
  );
}
