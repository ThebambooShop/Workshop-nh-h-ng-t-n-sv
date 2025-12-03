/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene } from './components/QuantumScene';
import { MarketChart, MindsetGrid, ProcessFlow, SkillsetBalance, RoadmapVisual, PortfolioVisual } from './components/Diagrams';
import { ArrowRight, ArrowLeft, Maximize2, Mail, Linkedin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const slides = [
  {
    id: 1,
    title: "Trang Bìa",
    component: (
      <div className="h-full flex flex-col items-center justify-center text-center relative z-10 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
             <h2 className="text-xl md:text-2xl text-hilab-primary uppercase tracking-[0.3em] font-bold mb-6">Workshop Orientation</h2>
             <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                CHUẨN BỊ GIA NHẬP <br/><span className="text-hilab-primary">THỊ TRƯỜNG KINH DOANH SỐ</span>
             </h1>
             <p className="text-xl md:text-2xl text-slate-600 font-light italic mb-12">
                Góc nhìn từ người làm kinh doanh giải pháp phần mềm
             </p>
             <div className="inline-block border border-slate-200 py-6 px-12 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
                <p className="text-2xl font-bold text-slate-900 mb-2">Nguyễn Hoàng Huy</p>
                <p className="text-hilab-primary font-bold uppercase tracking-wider text-sm">Business Development Manager - Hilab Technology</p>
             </div>
        </motion.div>
      </div>
    )
  },
  {
    id: 2,
    title: "Thực Tế Thị Trường",
    component: (
      <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Bối Cảnh & Mục Tiêu</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8">THỰC TẾ THỊ TRƯỜNG:<br/> <span className="text-slate-500">CƠ HỘI LỚN - CẠNH TRANH CAO</span></h1>
            
            <MarketChart />

            <div className="mt-12 p-6 bg-red-50 border-l-4 border-hilab-primary rounded-r-lg max-w-3xl mx-auto shadow-sm">
                <p className="text-xl text-center font-serif text-slate-800">
                    "Doanh nghiệp không thiếu người, nhưng <strong className="text-hilab-primary">thiếu nhân sự làm được việc ngay</strong>."
                </p>
            </div>
        </motion.div>
      </div>
    )
  },
  {
    id: 3,
    title: "Tư Duy Số",
    component: (
      <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Digital Mindset</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">TƯ DUY CỐT LÕI <br/>TRONG MÔI TRƯỜNG SỐ</h1>
            <p className="text-lg text-slate-600 max-w-2xl">Môi trường số thay đổi từng giờ. Để tồn tại và phát triển, sinh viên cần trang bị 4 hệ tư duy nền tảng.</p>
            
            <MindsetGrid />
         </motion.div>
      </div>
    )
  },
  {
    id: 4,
    title: "Case Study",
    component: (
      <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Góc Nhìn B2B</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">CASE STUDY: <br/> TỪ "BÁN SẢN PHẨM" ĐẾN "BÁN GIẢI PHÁP"</h1>
            
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 max-w-5xl mx-auto shadow-sm">
                <div className="mb-6 border-b border-slate-200 pb-6">
                    <p className="text-xl text-slate-700 italic">"Tại Hilab Technology, chúng tôi không chỉ bán phần mềm, chúng tôi bán sự thành công cho khách hàng."</p>
                </div>
                
                <h3 className="font-bold text-lg text-orange-600 mb-4">Tình huống: Khách hàng thay đổi yêu cầu đột ngột.</h3>
                
                <ProcessFlow />

                <div className="mt-8 text-center text-slate-600">
                    <span className="font-bold text-slate-900">Bài học:</span> Tư duy sản phẩm là hiểu rõ <span className="text-hilab-primary font-bold">GIÁ TRỊ</span> mang lại, chứ không chỉ thuộc lòng tính năng.
                </div>
            </div>
          </motion.div>
      </div>
    )
  },
  {
    id: 5,
    title: "Bộ Kỹ Năng",
    component: (
      <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Skillset</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-2">TRANG BỊ VŨ KHÍ</h1>
            <p className="text-xl text-slate-600 mb-8">Sự cân bằng hoàn hảo giữa Công nghệ & Con người</p>
            
            <SkillsetBalance />
         </motion.div>
      </div>
    )
  },
  {
    id: 6,
    title: "Action Plan",
    component: (
      <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Lộ Trình Thực Chiến</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">HỌC QUA TRẢI NGHIỆM: <br/> ROLE-PLAY SALES B2B</h1>
            
            <RoadmapVisual />
          </motion.div>
      </div>
    )
  },
  {
    id: 7,
    title: "Portfolio",
    component: (
       <div className="h-full flex flex-col justify-center px-8 md:px-20 z-10 relative">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-hilab-primary text-sm font-bold tracking-widest uppercase mb-4">Personal Branding</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">CHỨNG MINH NĂNG LỰC</h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto text-center">Đừng chỉ liệt kê bằng cấp. Hãy kể chuyện bằng kết quả.</p>
            
            <PortfolioVisual />

            <div className="text-center mt-12">
                 <p className="text-2xl font-serif italic text-slate-800">"Hãy bắt đầu xây dựng Portfolio từ những dự án nhỏ nhất ngay hôm nay."</p>
            </div>
           </motion.div>
       </div>
    )
  },
  {
    id: 8,
    title: "Tổng Kết",
    component: (
      <div className="h-full flex flex-col items-center justify-center text-center px-8 md:px-20 z-10 relative">
         <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h1 className="text-6xl font-serif font-bold text-slate-900 mb-12">TỔNG KẾT & Q&A</h1>
            
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mb-16 text-left">
                <div className="p-6 bg-white shadow-lg rounded-lg border-t-4 border-yellow-400">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Mindset</h3>
                    <p className="text-slate-600 text-sm">Tư duy linh hoạt & chủ động.</p>
                </div>
                <div className="p-6 bg-white shadow-lg rounded-lg border-t-4 border-blue-400">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Skillset</h3>
                    <p className="text-slate-600 text-sm">Hard Skills + Soft Skills.</p>
                </div>
                <div className="p-6 bg-white shadow-lg rounded-lg border-t-4 border-hilab-primary">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Action</h3>
                    <p className="text-slate-600 text-sm">Học qua làm, thử và sai.</p>
                </div>
            </div>

            <p className="text-xl text-slate-500 italic mb-12">
                "Đừng chỉ học CÁI GÌ (What), hãy học cách đặt câu hỏi VÌ SAO (Why)."
            </p>

            <div className="bg-white text-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-100 max-w-lg mx-auto">
                <h3 className="text-2xl font-bold mb-4">Nguyễn Hoàng Huy</h3>
                <p className="font-bold text-hilab-primary mb-6">Business Development Manager - Hilab Technology</p>
                <div className="flex flex-col gap-3 text-sm font-medium">
                    <div className="flex items-center gap-3 justify-center">
                        <Mail className="text-slate-500" /> huynh@hilab.asia
                    </div>
                    <div className="flex items-center gap-3 justify-center">
                        <Linkedin className="text-slate-500" /> linkedin.com/in/am-nguyenhoanghuy
                    </div>
                </div>
            </div>
         </motion.div>
      </div>
    )
  }
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden text-slate-900 selection:bg-hilab-primary selection:text-white">
      
      {/* Background - Visible mostly on Slide 1 but persists subtly */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${currentSlide === 0 ? 'opacity-100' : 'opacity-20'}`}>
         <HeroScene />
      </div>

      {/* Slide Content */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {slides[currentSlide].component}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end z-50 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-4">
             <div className="w-10 h-10 bg-hilab-primary text-white rounded-lg flex items-center justify-center font-bold shadow-lg">
                {currentSlide + 1}
             </div>
             <span className="text-xs font-bold uppercase tracking-widest text-slate-500 hidden md:block">
                {slides[currentSlide].title}
             </span>
        </div>

        <div className="pointer-events-auto flex gap-2">
            <button 
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="p-3 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 rounded-full transition-all border border-slate-300 text-slate-900"
            >
                <ArrowLeft size={20} />
            </button>
            <button 
                onClick={nextSlide}
                disabled={currentSlide === slides.length - 1}
                className="p-3 bg-hilab-primary hover:bg-red-600 disabled:opacity-30 rounded-full transition-all text-white shadow-[0_0_15px_#E53B5B]"
            >
                <ArrowRight size={20} />
            </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 h-1 bg-hilab-primary transition-all duration-300 z-50" style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}></div>
      
      {/* Logo Watermark */}
      <div className="absolute top-6 left-6 z-40 font-serif font-bold text-xl tracking-wider text-[#E53B5B]">
        HILAB TECHNOLOGY
      </div>

    </div>
  );
};

export default App;