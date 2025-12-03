/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, Droplets, Lightbulb, FastForward, CheckCircle2, XCircle, Brain, Target, MessageCircle, Puzzle, Search, Phone, FileText, Briefcase, Smile, Award } from 'lucide-react';

// --- SLIDE 2: MARKET VISUAL ---
export const MarketChart: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto mt-8">
        {/* Opportunity */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-hilab-primary flex items-center gap-2">
                <TrendingUp /> Economic Opportunity (2025)
            </h3>
            <div className="relative h-48 flex items-end justify-center gap-4">
                <div className="w-16 bg-slate-200 h-24 rounded-t-lg relative group">
                    <span className="absolute -top-8 w-full text-center font-mono text-slate-500">2023</span>
                </div>
                <div className="w-16 bg-hilab-primary h-full rounded-t-lg relative animate-pulse shadow-md">
                    <span className="absolute -top-10 w-full text-center font-bold text-3xl text-hilab-primary">$39B</span>
                </div>
            </div>
            <p className="text-center mt-4 text-sm text-slate-500">Fastest Digital Economy Growth in SEA</p>
        </div>

        {/* Talent Gap */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg">
             <h3 className="text-xl font-bold mb-6 text-orange-500 flex items-center gap-2">
                <Users /> Talent Shortage
            </h3>
             <div className="flex flex-col gap-4 mt-8">
                <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-orange-700 bg-orange-100">
                                Demand
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-semibold inline-block text-orange-600">
                                600,000 Jobs
                            </span>
                        </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-orange-100">
                        <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-orange-500"></div>
                    </div>
                </div>

                <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                        <div>
                            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-slate-600 bg-slate-200">
                                Supply
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-semibold inline-block text-slate-500">
                                ~40% Met
                            </span>
                        </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                        <div style={{ width: "40%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-slate-400"></div>
                    </div>
                </div>
                <div className="p-3 bg-red-50 border border-red-100 rounded text-center text-sm text-red-600 mt-2">
                    Only <strong>30%</strong> of graduates are job-ready.
                </div>
             </div>
        </div>
    </div>
  );
};

// --- SLIDE 3: MINDSET GRID ---
export const MindsetGrid: React.FC = () => {
    const items = [
        { icon: <Zap size={40} />, title: "Agile", desc: "Nhanh nhẹn, phản ứng tức thì", color: "text-yellow-500", bg: "bg-white border-yellow-200" },
        { icon: <Droplets size={40} />, title: "Linh hoạt", desc: "Sẵn sàng thay đổi khi dữ liệu thay đổi", color: "text-blue-500", bg: "bg-white border-blue-200" },
        { icon: <Lightbulb size={40} />, title: "Chủ động", desc: "Self-starter: Tự tìm giải pháp", color: "text-orange-500", bg: "bg-white border-orange-200" },
        { icon: <FastForward size={40} />, title: "Học Nhanh", desc: "Fail fast, Learn faster", color: "text-green-500", bg: "bg-white border-green-200" },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 w-full max-w-6xl mx-auto">
            {items.map((item, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex flex-col items-center text-center p-8 rounded-2xl border shadow-md hover:shadow-xl transition-all duration-300 ${item.bg}`}
                >
                    <div className={`mb-6 ${item.color}`}>{item.icon}</div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
            ))}
        </div>
    )
}

// --- SLIDE 4: PROCESS FLOW ---
export const ProcessFlow: React.FC = () => {
    return (
        <div className="flex flex-col gap-8 mt-10 w-full max-w-4xl mx-auto">
            <div className="flex items-center gap-4 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100">
                <div className="w-32 font-bold text-slate-400 uppercase text-right">Old Mindset</div>
                <div className="flex-1 bg-slate-50 p-4 rounded-lg flex items-center justify-between border border-slate-200">
                    <span className="text-slate-500">Issue Arises</span>
                    <span className="text-2xl text-slate-400">→</span>
                    <span className="text-slate-500">Wait for Approval</span>
                    <span className="text-2xl text-slate-400">→</span>
                    <span className="text-red-500 flex items-center gap-2"><XCircle size={18}/> Complain</span>
                </div>
            </div>

            <div className="flex items-center gap-4 scale-105 transform">
                <div className="w-32 font-bold text-hilab-primary uppercase text-right">Product Mindset</div>
                <div className="flex-1 bg-gradient-to-r from-white to-red-50 p-6 rounded-xl flex items-center justify-between border-l-4 border-hilab-primary shadow-lg ring-1 ring-slate-100">
                    <div className="text-center">
                        <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Analyze</div>
                        <div className="font-bold text-slate-900">Pain Point</div>
                    </div>
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-hilab-primary">➜</motion.span>
                    <div className="text-center">
                         <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Propose</div>
                        <div className="font-bold text-slate-900">Solution</div>
                    </div>
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="text-hilab-primary">➜</motion.span>
                    <div className="text-center">
                         <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Action</div>
                        <div className="font-bold text-hilab-primary flex items-center gap-2"><CheckCircle2 /> Pilot Run</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// --- SLIDE 5: SKILLSET BALANCE ---
export const SkillsetBalance: React.FC = () => {
    return (
        <div className="flex flex-col md:flex-row w-full max-w-5xl mx-auto mt-8 gap-8">
            <motion.div 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex-1 bg-slate-50 border border-slate-200 p-8 rounded-2xl relative overflow-hidden shadow-sm"
            >
                <div className="absolute top-0 right-0 p-4 opacity-5 text-slate-500"><Brain size={120} /></div>
                <h3 className="text-2xl font-bold text-blue-600 mb-6 flex items-center gap-3"><Target /> HARD SKILLS</h3>
                <ul className="space-y-6">
                    <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 font-bold">AI</div>
                        <div>
                            <h4 className="font-bold text-slate-900">Office & AI Mastery</h4>
                            <p className="text-sm text-slate-500">Excel/Sheet & ChatGPT/Gemini for 10x productivity.</p>
                        </div>
                    </li>
                    <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><TrendingUp size={20}/></div>
                        <div>
                            <h4 className="font-bold text-slate-900">Data Analytics</h4>
                            <p className="text-sm text-slate-500">Reading reports & data-driven decisions.</p>
                        </div>
                    </li>
                     <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center text-blue-600 shrink-0"><Puzzle size={20}/></div>
                        <div>
                            <h4 className="font-bold text-slate-900">Digital Tools</h4>
                            <p className="text-sm text-slate-500">Jira, Trello, CRM mastery.</p>
                        </div>
                    </li>
                </ul>
            </motion.div>

            <div className="flex items-center justify-center text-slate-300 font-serif italic text-2xl">
                VS
            </div>

            <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex-1 bg-white border border-slate-200 p-8 rounded-2xl relative overflow-hidden shadow-lg"
            >
                <div className="absolute top-0 right-0 p-4 opacity-5 text-hilab-primary"><HeartIcon size={120} /></div>
                <h3 className="text-2xl font-bold text-hilab-primary mb-6 flex items-center gap-3"><MessageCircle /> SOFT SKILLS</h3>
                <ul className="space-y-6">
                     <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-red-50 flex items-center justify-center text-hilab-primary shrink-0"><Target size={20}/></div>
                        <div>
                            <h4 className="font-bold text-slate-900">Goal Setting</h4>
                            <p className="text-sm text-slate-600">Setting clear goals and breaking down KPIs.</p>
                        </div>
                    </li>
                    <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-red-50 flex items-center justify-center text-hilab-primary shrink-0"><Users size={20}/></div>
                        <div>
                            <h4 className="font-bold text-slate-900">Communication</h4>
                            <p className="text-sm text-slate-600">Empathy, questioning & persuasive presenting.</p>
                        </div>
                    </li>
                     <li className="flex gap-4">
                        <div className="w-10 h-10 rounded bg-red-50 flex items-center justify-center text-hilab-primary shrink-0"><Lightbulb size={20}/></div>
                        <div>
                            <h4 className="font-bold text-slate-900">Problem Solving</h4>
                            <p className="text-sm text-slate-600">Result-oriented thinking.</p>
                        </div>
                    </li>
                </ul>
            </motion.div>
        </div>
    )
}

// --- SLIDE 6: ROADMAP ---
export const RoadmapVisual: React.FC = () => {
    const steps = [
        { icon: <Search />, title: "Prospecting", sub: "Research & AI Scanning" },
        { icon: <Phone />, title: "Discovery", sub: "Cold Call & Questioning" },
        { icon: <FileText />, title: "Solution", sub: "Demo & Storytelling" },
        { icon: <Briefcase />, title: "Closing", sub: "Negotiation & Contracts" },
        { icon: <Smile />, title: "Success", sub: "Customer Centricity" },
    ];

    return (
        <div className="mt-12 w-full max-w-6xl mx-auto relative">
             {/* Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 transform -translate-y-1/2 hidden md:block"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                {steps.map((step, idx) => (
                    <div key={idx} className="flex flex-col items-center group relative w-full md:w-auto">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl border-4 z-10 transition-all duration-300 ${idx === 2 ? 'bg-hilab-primary border-white scale-110 shadow-lg' : 'bg-white border-slate-300 text-slate-500 group-hover:border-hilab-primary group-hover:text-hilab-primary'}`}>
                            {step.icon}
                        </div>
                        <div className="mt-6 text-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm w-full md:w-48">
                            <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-widest">Step {idx + 1}</div>
                            <div className="font-bold text-lg mb-1 text-slate-900">{step.title}</div>
                            <div className="text-xs text-slate-500">{step.sub}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="text-center mt-12 bg-red-50 text-slate-800 inline-block px-6 py-2 rounded-full border border-red-100 mx-auto w-full md:w-auto">
                Scenario: Selling CRM Solution to Fashion Retail Chain
            </div>
        </div>
    )
}

// --- SLIDE 7: PORTFOLIO ---
export const PortfolioVisual: React.FC = () => {
    return (
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-8">
            <div className="w-64 h-80 bg-slate-100 opacity-80 rounded-sm shadow-sm p-6 transform -rotate-3 transition-transform hover:rotate-0 flex flex-col gap-2 grayscale blur-[1px] hover:blur-0 border border-slate-200">
                <div className="w-full h-2 bg-slate-300"></div>
                <div className="w-2/3 h-2 bg-slate-300 mb-4"></div>
                <h4 className="font-bold text-slate-800">CV (Boring)</h4>
                <div className="text-xs text-slate-500 space-y-2 mt-2">
                    <p>- Degree in Business</p>
                    <p>- Know Marketing Tools</p>
                    <p>- Hard working</p>
                </div>
                <div className="mt-auto text-center text-red-500 font-bold border-2 border-red-500 rotate-12 p-2 rounded opacity-50">NO PROOF</div>
            </div>

            <div className="text-4xl text-slate-300">➜</div>

            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-full max-w-md bg-white rounded-xl shadow-2xl border-t-4 border-hilab-primary overflow-hidden ring-1 ring-slate-100"
            >
                <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                    <span className="font-bold text-slate-900 flex items-center gap-2"><Award className="text-hilab-primary"/> Project Portfolio</span>
                    <span className="text-xs bg-green-500 text-white px-2 py-0.5 rounded font-bold">LIVE</span>
                </div>
                <div className="p-6">
                    <div className="flex gap-4 mb-6">
                        <div className="w-20 h-20 bg-slate-100 rounded-lg shrink-0 flex items-center justify-center text-slate-400"><TrendingUp /></div>
                        <div>
                            <h5 className="font-bold text-lg text-slate-900">Project X: Fashion CRM</h5>
                            <p className="text-sm text-slate-500">Digital Transformation Consultant</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-green-50 p-3 rounded border border-green-100">
                            <div className="text-2xl font-bold text-green-600">+20%</div>
                            <div className="text-xs text-slate-500">Potential Leads</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded border border-blue-100">
                            <div className="text-2xl font-bold text-blue-600">-15%</div>
                            <div className="text-xs text-slate-500">Ops Costs</div>
                        </div>
                    </div>
                    <p className="text-xs text-slate-400 italic">"Optimized workflow using Automation Tool Y..."</p>
                </div>
            </motion.div>
        </div>
    )
}

function HeartIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}