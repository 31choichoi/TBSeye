import { motion } from "motion/react";
import { useState } from "react";
import { Logo } from "./Shared";

export function AIDiagnosisForm() {
  const [step, setStep] = useState(1);

  return (
    <section id="diagnosis" className="relative min-h-screen bg-black flex flex-col justify-center px-4 md:px-20 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto w-full bg-white rounded-[3rem] p-12 md:p-20 shadow-[0_50px_100px_rgba(0,0,0,0.5)]"
      >
        <div className="grid md:grid-cols-[1.5fr_3fr] gap-10 md:gap-20">
          <div>
            <h2 className="text-black text-4xl font-black leading-tight mb-8 tracking-tighter">
              더밝은세상안과<br />AI진단
            </h2>
            <div className="flex items-center gap-4">
               {[1, 2, 3].map((s) => (
                 <div key={s} className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${s === step ? 'bg-brand-cyan text-white shadow-lg shadow-brand-cyan/40 scale-125' : 'bg-gray-100 text-gray-400'}`}>
                      {s}
                    </div>
                    {s < 3 && <div className="w-12 h-[2px] bg-gray-100" />}
                 </div>
               ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-black font-extrabold text-xl flex items-center gap-1">
                  나이<span className="text-brand-cyan font-black">*</span>
                </label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 text-gray-400 font-bold appearance-none cursor-pointer">
                  <option>선택</option>
                  <option>20대</option>
                  <option>30대</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-black font-extrabold text-xl flex items-center gap-1">
                  노안유무<span className="text-brand-cyan font-black">*</span>
                </label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 text-gray-400 font-bold appearance-none cursor-pointer">
                  <option>없음</option>
                  <option>있음</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-black font-extrabold text-xl flex items-center gap-1">
                  시력교정 수술 이력<span className="text-brand-cyan font-black">*</span>
                </label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 text-gray-400 font-bold appearance-none cursor-pointer">
                  <option>없음</option>
                  <option>있음</option>
                </select>
              </div>
              <div className="space-y-4">
                <label className="text-black font-extrabold text-xl">기저질환</label>
                <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 text-gray-400 font-bold appearance-none cursor-pointer">
                  <option>없음</option>
                  <option>심혈관질환</option>
                </select>
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-black font-extrabold text-xl">건조유무</label>
              <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 text-gray-400 font-bold appearance-none cursor-pointer">
                <option>없음</option>
                <option>약간</option>
                <option>심함</option>
              </select>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-10">
               <button 
                onClick={() => setStep(prev => Math.min(3, prev + 1))}
                className="w-full md:w-auto bg-brand-cyan text-white px-8 py-4 rounded-2xl text-lg font-black flex items-center justify-center gap-3 shadow-xl shadow-brand-cyan/30 hover:scale-105 transition-transform whitespace-nowrap"
               >
                 다음 단계
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                 </svg>
               </button>
               <button className="w-full md:w-auto border-2 border-gray-100 text-black px-8 py-4 rounded-2xl text-lg font-black flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors whitespace-nowrap">
                 온라인 예약
                 <span className="text-lg">📅</span>
               </button>
            </div>
            <p className="text-right text-red-500 text-sm font-bold">* 정확한 수치를 모른다면, 온라인 예약 후 확인해보세요!</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a0a0b] py-20 px-4 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        <a href="#hero" className="hover:opacity-80 transition-opacity">
          <Logo />
        </a>
        <div className="text-gray-500 text-xs md:text-sm font-medium space-y-2 text-center md:text-right">
          <p>더밝은세상안과 의원 | 대표이사: 박세광 | 사업자등록번호: 110-99-05290</p>
          <p>주소: 서울특별시 송파구 올림픽로 300 롯데월드타워 11층 | 대표전화: 1600-5770</p>
          <p className="mt-8">COPYRIGHT © 더밝은세상안과 ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
