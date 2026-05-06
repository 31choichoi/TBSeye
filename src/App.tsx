import { HeroSection } from "./components/HeroSection";
import { BigDataSection } from "./components/BigDataSection";
import { PredictSystemSection } from "./components/PredictSystemSection";
import { OptimalResultSection } from "./components/OptimalResultSection";
import { AIDiagnosisIntro } from "./components/AIDiagnosisIntro";
import { AIDiagnosisForm, Footer } from "./components/AIDiagnosisForm";
import { SideNav, Logo } from "./components/Shared";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-black text-white selection:bg-brand-cyan selection:text-black">
      {/* Top Header */}
      <header className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 flex justify-between items-center transition-all duration-300 ${
        isScrolled 
          ? "py-4 bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-2xl" 
          : "py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm"
      }`}>
        <a href="#hero" className="hover:opacity-80 transition-opacity">
          <Logo />
        </a>
        <div className="hidden lg:flex gap-10 text-base font-bold">
          <a href="#hero" className={`${isScrolled ? "text-gray-300" : "text-gray-400"} hover:text-brand-cyan transition-colors`}>시스템 소개</a>
          <a href="#bigdata" className={`${isScrolled ? "text-gray-300" : "text-gray-400"} hover:text-brand-cyan transition-colors`}>빅데이터</a>
          <a href="#predict" className={`${isScrolled ? "text-gray-300" : "text-gray-400"} hover:text-brand-cyan transition-colors`}>예측 시스템</a>
          <a href="#diagnosis" className={`${isScrolled ? "text-gray-300" : "text-gray-400"} hover:text-brand-cyan transition-colors`}>AI 진단</a>
        </div>
      </header>

      <SideNav />

      <main>
        <HeroSection />
        <BigDataSection />
        <PredictSystemSection />
        <OptimalResultSection />
        <AIDiagnosisIntro />
        <AIDiagnosisForm />
      </main>

      <Footer />

      {/* Background Dots Grid */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-[1]"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      />
    </div>
  );
}

