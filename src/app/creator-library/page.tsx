"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { AuroraText } from "@/components/aurora-text";

export default function CreatorLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTone, setSelectedTone] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const creators = [
    {
      id: 1,
      name: "Emma Chen",
      niche: ["Beauty", "Skincare"],
      preview: "/ads/ad2.jpg",
      roas: 5.8,
      brandCount: 120,
      tone: "Professional"
    },
    {
      id: 2,
      name: "Marcus Williams",
      niche: ["Fitness", "Health & Wellness"],
      preview: "/ads/ad4.jpg",
      roas: 6.1,
      brandCount: 95,
      tone: "Excited"
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      niche: ["Lifestyle", "Beauty"],
      preview: "/ads/ad6.jpg",
      roas: 4.9,
      brandCount: 150,
      tone: "Authentic"
    },
    {
      id: 4,
      name: "Alex Turner",
      niche: ["Consumer Apps", "Tech"],
      preview: "/ads/ad2.jpg",
      roas: 5.2,
      brandCount: 78,
      tone: "Playful"
    },
    {
      id: 5,
      name: "Maya Patel",
      niche: ["Health & Wellness", "Beauty"],
      preview: "/ads/ad4.jpg",
      roas: 5.5,
      brandCount: 110,
      tone: "Calm"
    },
    {
      id: 6,
      name: "Jordan Lee",
      niche: ["Professional Services"],
      preview: "/ads/ad6.jpg",
      roas: 4.7,
      brandCount: 85,
      tone: "Professional"
    },
    {
      id: 7,
      name: "Isabella Santos",
      niche: ["Beauty", "Skincare"],
      preview: "/ads/ad2.jpg",
      roas: 6.3,
      brandCount: 165,
      tone: "Excited"
    },
    {
      id: 8,
      name: "Ryan Martinez",
      niche: ["Consumer Apps"],
      preview: "/ads/ad4.jpg",
      roas: 5.1,
      brandCount: 92,
      tone: "Playful"
    },
  ];

  const topPerformers = [
    {
      id: 1,
      name: "Emma Chen",
      stat: "$120K revenue generated",
      badge: "6.1× ROAS average",
      niche: "Beauty & Skincare",
      preview: "/ads/ad2.jpg"
    },
    {
      id: 2,
      name: "Marcus Williams",
      stat: "$95K revenue generated",
      badge: "#1 in Health & Wellness",
      niche: "Health & Wellness",
      preview: "/ads/ad4.jpg"
    },
    {
      id: 3,
      name: "Isabella Santos",
      stat: "$150K revenue generated",
      badge: "5.8× ROAS average",
      niche: "Beauty & Skincare",
      preview: "/ads/ad6.jpg"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f3ff] to-white">
      {/* NAVBAR */}
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-gray-900 font-bold text-2xl tracking-tight">Adari</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium ml-8">
            <li className="hover:text-black cursor-pointer transition">
              <Link href="/creator-library">Creator Library</Link>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <Link href="/#examples">Examples</Link>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <Link href="/#features">Features</Link>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <Link href="/#faqs">FAQs</Link>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <Link href="/#pricing">Pricing</Link>
            </li>
          </ul>

          <div className="flex items-center gap-4">
            <a 
              href="https://form.typeform.com/to/RmOcyei9"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium transition"
            >
              Become an AI Actor
            </a>
            <button className="px-5 py-2 rounded-md bg-gray-900 hover:bg-black text-white font-semibold flex items-center gap-2 transition">
              Login
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-12 text-center relative">
        {/* Gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 opacity-40 blur-3xl -z-10"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-center text-slate-900 leading-tight">
            <span className="block sm:inline">Explore the </span>
            <AuroraText
              className="block sm:inline drop-shadow-[0_1px_8px_rgba(169,109,255,0.4)]"
              speed={0.5}
            >
              Creator Library
            </AuroraText>
          </h1>
          <p className="text-center text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Choose from hundreds of AI creator clones across every niche — beauty, fitness, lifestyle, tech, and more. 
            Each creator is trained to deliver high-performing UGC that converts.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <button className="px-8 py-4 bg-gradient-to-r from-[#6a5cff] to-[#a96dff] text-white rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Browse All Creators
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:border-[#6a5cff] hover:text-[#6a5cff] transition-all">
              Filter by Industry
            </button>
          </div>
        </motion.div>
      </section>

      {/* STICKY FILTER BAR */}
      <section className="sticky top-16 z-40 backdrop-blur-md bg-white/80 border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center gap-4">
            <select 
              className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#6a5cff] transition"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="Consumer Apps">Consumer Apps</option>
              <option value="Beauty">Beauty & Skincare</option>
              <option value="Health & Wellness">Health & Wellness</option>
              <option value="Professional Services">Professional Services</option>
            </select>

            <select 
              className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#6a5cff] transition"
              value={selectedTone}
              onChange={(e) => setSelectedTone(e.target.value)}
            >
              <option value="all">All Tones</option>
              <option value="Playful">Playful</option>
              <option value="Professional">Professional</option>
              <option value="Calm">Calm</option>
              <option value="Excited">Excited</option>
              <option value="Authentic">Authentic</option>
            </select>

            <input
              type="text"
              placeholder="Search creators or niches..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-xl bg-white text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6a5cff] transition"
            />
          </div>
        </div>
      </section>

      {/* TOP PERFORMING CREATORS CAROUSEL */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#6a5cff]/10 to-[#a96dff]/10 rounded-3xl blur-2xl -z-10"></div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">⚡ Top Performing Creators</h2>
          <p className="text-gray-600 mb-8">Top performers across 500+ brands this week</p>
          
          <div className="grid md:grid-cols-3 gap-6">
            {topPerformers.map((performer, idx) => (
              <motion.div
                key={performer.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#6a5cff]/5 to-[#a96dff]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="aspect-[9/16] relative">
                  <img 
                    src={performer.preview} 
                    alt={performer.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold">
                    🏆 #{idx + 1}
                  </div>
                </div>
                
                <div className="p-4 relative z-10">
                  <h3 className="font-bold text-lg text-gray-900">{performer.name}</h3>
                  <p className="text-sm text-gray-500 mb-3">{performer.niche}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-green-600 font-semibold">💸</span>
                      <span className="text-gray-700">{performer.stat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-purple-600 font-semibold">⚡</span>
                      <span className="text-gray-700">{performer.badge}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATOR GRID */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">All Creators</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {creators.map((creator) => (
            <motion.div
              key={creator.id}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all group"
            >
              <div className="aspect-[9/16] relative overflow-hidden">
                <img 
                  src={creator.preview} 
                  alt={creator.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900">{creator.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{creator.niche.join(", ")}</p>
                
                <div className="flex justify-between text-xs text-gray-400 mb-4">
                  <span>ROAS: <span className="text-green-600 font-semibold">{creator.roas}×</span></span>
                  <span>Used by {creator.brandCount}+ brands</span>
                </div>
                
                <button className="w-full py-3 bg-gradient-to-r from-[#6a5cff] to-[#a96dff] text-white rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                  <span>Generate Ad</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="relative bg-gradient-to-r from-[#6a5cff] to-[#a96dff] text-white rounded-3xl p-12 md:p-16 text-center overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to launch your next winning ad?</h2>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Pick a creator, generate your first 3 ads free, and watch your conversions climb.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-[#6a5cff] rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3"
            >
              <span>Create Your First Ad</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full border-t border-gray-200 py-8 px-6 bg-gray-50">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-900 font-bold text-xl tracking-tight">Adari</span>
          </div>
          <div className="flex gap-6 text-gray-600">
            <a href="#" className="hover:text-gray-900 transition">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition">Terms</a>
            <a href="#" className="hover:text-gray-900 transition">Contact</a>
          </div>
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} adari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

