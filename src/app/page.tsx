"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { AuroraText } from "@/components/aurora-text";

/**
 * adari – Blended Homepage (Creatify-style gradient + MakeUGC minimal layout)
 * Navbar items: For Brands | For Creators | Features | Pricing
 * Hero with large headline, subcopy, CTA, trust badges; auto-scrolling UGC shelf.
 */

const content = [
  { type: "video", src: "/ad1.mov", alt: "UGC A" },
  { type: "video", src: "/ad5.mp4", alt: "UGC B" },
  { type: "video", src: "/ad3.mp4", alt: "UGC C" },
  { type: "image", src: "/ads/ad4.jpg", alt: "UGC D" },
  { type: "image", src: "/ads/ad5.svg", alt: "UGC E" },
  { type: "image", src: "/ads/ad6.jpg", alt: "UGC F" },
];

function Marquee({ speed = 35 }: { speed?: number }) {
  const row = [...content, ...content];
  return (
    <div className="relative overflow-hidden w-full">
      <motion.div
        className="flex gap-4"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, ease: "linear", duration: speed, repeatType: "loop" }}
      >
        {row.map((item, i) => (
          <div key={i} className="shrink-0 w-[200px] md:w-[240px] aspect-[9/16] rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-lg">
            {item.type === "video" ? (
              <video src={item.src} className="w-full h-full object-cover" autoPlay muted loop playsInline />
            ) : (
              <img src={item.src} alt={item.alt} className="w-full h-full object-cover" />
            )}
            </div>
        ))}
      </motion.div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#f8f5ff] via-[#f8f5ff]/50 to-transparent"/>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#f8f5ff] via-[#f8f5ff]/50 to-transparent"/>
            </div>
  );
}

export default function MadeViralHome() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [mutedVideos, setMutedVideos] = useState<{[key: number]: boolean}>({});
  
  // Animated counters for metrics
  const [videosCount, setVideosCount] = useState(48234);
  const [roasValue, setRoasValue] = useState(4.17);
  const [costReduction, setCostReduction] = useState(84);

  // Animate numbers to feel live
  useEffect(() => {
    const interval = setInterval(() => {
      // Videos count increases randomly
      setVideosCount(prev => prev + Math.floor(Math.random() * 3));
      
      // ROAS fluctuates slightly
      setRoasValue(prev => {
        const change = (Math.random() - 0.5) * 0.02;
        const newValue = prev + change;
        return Math.max(4.15, Math.min(4.25, newValue)); // Keep between 4.15 and 4.25
      });
      
      // Cost reduction fluctuates slightly
      setCostReduction(prev => {
        const change = (Math.random() - 0.5) * 0.2;
        const newValue = prev + change;
        return Math.max(84, Math.min(86, newValue)); // Keep between 84 and 86
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const examples = {
    all: [
      { id: 1, title: "iPhone Case", category: "ecommerce", video: "/beauty.mp4" },
      { id: 2, title: "Cal Ai", category: "apps", video: "/cal ai 15.mov" },
      { id: 3, title: "Rental Property", category: "services", video: "/servicesvid.mp4" },
      { id: 4, title: "Skincare Ad", category: "ecommerce", video: "/skincare.mp4" },
      { id: 5, title: "Productivity App", category: "apps", image: "/ads/ad4.jpg" },
    ],
    apps: [
      { id: 1, title: "Cal Ai", category: "apps", video: "/cal ai 15.mov" },
      { id: 2, title: "Productivity App", category: "apps", image: "/ads/ad4.jpg" },
    ],
    ecommerce: [
      { id: 1, title: "iPhone Case", category: "ecommerce", video: "/beauty.mp4" },
      { id: 2, title: "Skincare Ad", category: "ecommerce", video: "/skincare.mp4" },
    ],
    services: [
      { id: 1, title: "Rental Property", category: "services", video: "/servicesvid.mp4" },
    ],
  };

  const displayExamples = examples[selectedCategory as keyof typeof examples] || examples.all;

  const toggleMute = (id: number) => {
    setMutedVideos(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqs = [
    {
      id: 1,
      question: "Are the people in the videos real?",
      answer: "Yes! All creators in our library are real people who have created their digital clones. They earn royalties every time their clone is used in a campaign."
    },
    {
      id: 2,
      question: "How long does it take to generate a video?",
      answer: "Most videos are generated in under 3 minutes. Simply provide your product details or script, choose a creator, and our AI handles the rest."
    },
    {
      id: 3,
      question: "Can I use my own voice?",
      answer: "Absolutely! You can upload your own voiceover, use AI voice generation, or leverage the creator's authentic voice to match your brand."
    },
    {
      id: 4,
      question: "Can I create a custom actor for my brand?",
      answer: "Yes! You can create a custom digital clone for your brand ambassadors or team members. This gives you full control over your brand's representation."
    },
    {
      id: 5,
      question: "Can an actor hold my product in the video?",
      answer: "Yes! Our AI can seamlessly integrate your product into the video, with the creator naturally holding, using, or showcasing it."
    },
    {
      id: 6,
      question: "Do I have commercial rights to the videos I create?",
      answer: "Yes, you have full commercial rights to all videos you generate. Use them across any platform, campaign, or channel without restrictions."
    },
    {
      id: 7,
      question: "What platforms are the videos optimized for?",
      answer: "All videos are optimized for social media platforms including Instagram, TikTok, Facebook, YouTube Shorts, and more. We support various aspect ratios and formats."
    },
    {
      id: 8,
      question: "What's the maximum video length?",
      answer: "Videos can be up to 90 seconds long. This is perfect for social media ads, product demos, and engaging short-form content."
    }
  ];

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        background:
          "linear-gradient(180deg, #f7f9ff 0%, #f0f3ff 40%, #f8f5ff 100%)",
      }}
    >
      {/* Radiance overlay for subtle light */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(1000px circle at 50% 10%, rgba(255,255,255,0.6), transparent 80%)",
        }}
      />

      {/* NAVBAR */}
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Left Section - Logo */}
          <div className="flex items-center gap-2.5">
            <Image 
              src="/Adari Creator Logo White.png" 
              alt="Adari Logo" 
              width={36} 
              height={36}
              className="object-contain"
            />
            <span className="text-gray-900 font-bold text-2xl tracking-tight">Adari</span>
          </div>

          {/* Center Navigation Tabs - Boxed */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 bg-gray-50 rounded-full px-2 py-1.5 border border-gray-200 shadow-sm">
            <ul className="flex items-center gap-1">
              <li>
                <Link href="/creator-library" className="px-4 py-2 rounded-full text-gray-700 hover:bg-white hover:text-black font-medium transition cursor-pointer">
                  Creator Library
                </Link>
              </li>
              <li>
                <a href="#examples" className="px-4 py-2 rounded-full text-gray-700 hover:bg-white hover:text-black font-medium transition cursor-pointer">
                  Examples
                </a>
              </li>
              <li>
                <a href="#features" className="px-4 py-2 rounded-full text-gray-700 hover:bg-white hover:text-black font-medium transition cursor-pointer">
                  Features
                </a>
              </li>
              <li>
                <a href="#faqs" className="px-4 py-2 rounded-full text-gray-700 hover:bg-white hover:text-black font-medium transition cursor-pointer">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Right Buttons Section */}
          <div className="flex items-center gap-4">
            <a 
              href="https://form.typeform.com/to/RmOcyei9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium transition"
            >
              Become an AI Actor
            </a>
            <a 
              href="/sign-in"
              className="px-5 py-2 rounded-md bg-gray-900 hover:bg-black text-white font-semibold flex items-center gap-2 transition"
            >
              Login
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
        </div>
      </nav>
      </header>

      {/* HERO */}
      <main className="flex-1">
        <section 
          className="w-full px-6 pt-24 md:pt-40 pb-20 text-center relative"
          style={{
            background:
              "radial-gradient(800px circle at 50% 20%, rgba(255,255,255,0.6), transparent 70%), linear-gradient(180deg, #f6f8ff 0%, #eef1ff 50%, #f8f5ff 100%)",
          }}
        >
          {/* Subtle blue tint overlay */}
          <div className="absolute inset-0 bg-[#e8edff]/30 -z-10"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-6xl space-y-8 relative z-10"
          >
            {/* Main headline */}
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 text-center leading-[0.95] md:leading-[0.9]">
              <span className="block">Real creators.</span>
              <span className="block mt-1 md:mt-2">
                <AuroraText
                  className=""
                  colors={["#60a5fa", "#3b82f6", "#7dd3fc", "#2563eb", "#60a5fa", "#3b82f6", "#8b5cf6", "#60a5fa", "#7dd3fc", "#a78bfa", "#3b82f6", "#ec4899", "#60a5fa"]}
                  speed={0.3}
                >
                  Authentic Ads.
                </AuroraText>
              </span>
            </h1>

            {/* Subcopy */}
            <p className="mt-6 text-gray-600 text-lg md:text-xl max-w-3xl mx-auto text-center">
              Shop from a library of real creator clones, generate custom videos for your brand, and scale with the highest performing short-form in the game
            </p>

            {/* CTA button */}
            <div className="mt-10 flex items-center justify-center">
              <a
                href="/onboarding/brand"
                className="group relative inline-flex items-center justify-center gap-3
                           rounded-2xl px-8 py-4 md:px-10 md:py-5
                           text-base md:text-lg font-bold text-white
                           bg-[linear-gradient(135deg,#3b82f6,#8b5cf6)]
                           shadow-[0_12px_30px_-8px_rgba(91,124,250,0.5)]
                           hover:shadow-[0_16px_40px_-8px_rgba(91,124,250,0.7)]
                           hover:-translate-y-0.5
                           active:translate-y-0
                           transition-all duration-300
                           focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300/40
                           overflow-hidden"
              >
                {/* Content */}
                <span className="relative z-10">Create Your First Ad</span>
                
                {/* Arrow micro-interaction */}
                <svg 
                  className="relative z-10 w-4 h-4 -mr-1 transition-transform duration-300 group-hover:translate-x-1"
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7"/>
                </svg>

                {/* Simple inline sheen */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent"></span>
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-flex w-5 h-5 rounded-full bg-green-100 text-green-600 text-[11px] items-center justify-center font-bold">✓</span>
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex w-5 h-5 rounded-full bg-green-100 text-green-600 text-[11px] items-center justify-center font-bold">✓</span>
                5 free credits
          </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex w-5 h-5 rounded-full bg-green-100 text-green-600 text-[11px] items-center justify-center font-bold">✓</span>
                Cancel anytime
              </div>
            </div>
          </motion.div>
        </section>

        {/* AUTO-SCROLLING UGC SHELF */}
        <section className="w-full py-12 bg-gradient-to-b from-[#f8f5ff] to-white">
          <Marquee speed={40} />
        </section>

        {/* SOCIAL PROOF & METRICS */}
        <section className="w-full bg-white py-20">
          <div className="mx-auto max-w-6xl px-6">
            {/* Trust Header */}
            <h3 className="text-center text-gray-600 text-lg md:text-xl font-medium mb-12">
              Trusted by 500+ brands generating $50M+ in revenue
            </h3>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-3 gap-12 text-center">
              {/* Metric 1 */}
              <div className="space-y-2">
                <motion.div 
                  key={videosCount}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl md:text-6xl font-extrabold text-gray-900"
                >
                  {(videosCount / 1000).toFixed(1)}K+
                </motion.div>
                <div className="text-gray-600 text-base md:text-lg">Videos generated</div>
              </div>

              {/* Metric 2 */}
              <div className="space-y-2">
                <motion.div 
                  key={roasValue}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                >
                  {roasValue.toFixed(1)}x
                </motion.div>
                <div className="text-gray-600 text-base md:text-lg">Average ROAS</div>
              </div>

              {/* Metric 3 */}
              <div className="space-y-2">
                <motion.div 
                  key={costReduction}
                  initial={{ opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl md:text-6xl font-extrabold text-gray-900"
                >
                  {Math.round(costReduction)}%
                </motion.div>
                <div className="text-gray-600 text-base md:text-lg">Lower production costs</div>
              </div>
            </div>
          </div>
        </section>

        {/* EXAMPLES SECTION */}
        <section id="examples" className="w-full bg-gradient-to-b from-white to-[#f8f5ff] py-20">
          <div className="mx-auto max-w-7xl px-6">
            {/* Section Header */}
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
                EXAMPLES
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6">
                Creators Who Already <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Win</span> in Your Niche.
              </h2>
              <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto">
                Our Creator Library features hundreds of top-performing digital creators — each handpicked for your niche and trained to resonate with your target audience.
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-6 py-3 rounded-xl font-semibold text-base transition-all ${
                  selectedCategory === "all"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-300"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory("apps")}
                className={`px-6 py-3 rounded-xl font-semibold text-base transition-all ${
                  selectedCategory === "apps"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-300"
                }`}
              >
                Apps
              </button>
              <button
                onClick={() => setSelectedCategory("ecommerce")}
                className={`px-6 py-3 rounded-xl font-semibold text-base transition-all ${
                  selectedCategory === "ecommerce"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-300"
                }`}
              >
                Ecommerce
              </button>
              <button
                onClick={() => setSelectedCategory("services")}
                className={`px-6 py-3 rounded-xl font-semibold text-base transition-all ${
                  selectedCategory === "services"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-300"
                }`}
              >
                Services
              </button>
            </div>

            {/* Examples Grid */}
            <motion.div 
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
            >
              {displayExamples.map((example) => {
                const isMuted = mutedVideos[example.id] !== false; // Default to muted
                return (
                  <div 
                    key={example.id} 
                    className="relative aspect-[9/16] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow bg-white border border-gray-200"
                  >
                    {(example as any).video ? (
                      <>
                        <video 
                          src={(example as any).video} 
                          className="w-full h-full object-cover"
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                        />
                        <button
                          onClick={() => toggleMute(example.id)}
                          className="absolute bottom-4 right-4 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center transition-all backdrop-blur-sm z-10"
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                        >
                          {isMuted ? (
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            </svg>
                          )}
                        </button>
                      </>
                    ) : (
                      <img 
                        src={(example as any).image} 
                        alt={example.title} 
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <p className="text-white font-semibold text-sm">{example.title}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* FEATURES - AI UGC Ad & Product Video */}
        <section className="w-full bg-white">
          <div className="mx-auto max-w-7xl px-6 py-24 space-y-32">
          {/* AI UGC Ad Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Visual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative bg-white border border-gray-200 rounded-3xl p-8 shadow-xl">
                {/* Video Previews Grid */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`relative ${i === 2 ? 'scale-110 z-10' : 'opacity-90'} rounded-2xl overflow-hidden border-3 border-gray-300 shadow-lg aspect-[9/16]`}
                    >
                      {/* Image for Avatar 1 */}
                      {i === 1 && (
                        <img 
                          src="/creator3.png" 
                          alt="AI Avatar 1" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {/* Image for Avatar 2 */}
                      {i === 2 && (
                        <img 
                          src="/ads/image2.PNG" 
                          alt="AI Avatar 2" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {/* Image for Avatar 3 */}
                      {i === 3 && (
                        <img 
                          src="/redpic.png" 
                          alt="AI Avatar 3" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {/* Avatar overlay */}
                      <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-sm rounded-lg p-2 text-white text-xs font-medium">
                        AI Avatar {i}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Field with CREATE Button */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Your product link"
                    className="flex-1 px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 text-gray-800 placeholder:text-gray-400 font-medium text-sm shadow-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    readOnly
                  />
                  <button className="px-8 py-4 bg-gray-900 hover:bg-black text-white font-bold rounded-2xl transition shadow-lg">
                    CREATE
                  </button>
          </div>
        </div>

              {/* Floating accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200/40 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl"></div>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-3 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                  <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                  <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                  <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
                </svg>
                AD CREATION
              </div>

              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                AI UGC Ad
            </h2>

              <p className="text-gray-600 text-lg leading-relaxed">
                Instantly create UGC-style video ads from any product link using 1000+ lifelike AI avatars. Just paste a URL—Creatify automatically generates 5–10 ready-to-run video ads in seconds.
              </p>

              <button className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-2xl font-bold text-base transition shadow-lg mt-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                GENERATE YOUR FIRST AD FREE
              </button>
            </motion.div>
          </div>
        </div>
      </section>

        {/* FAQ SECTION */}
        <section id="faqs" className="w-full bg-white py-20">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-16">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id}
                  className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden transition-all hover:border-gray-300"
                >
                  <button
                    onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-lg font-semibold text-gray-900 pr-8">
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                      {openFAQ === faq.id ? (
                        <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      ) : (
                        <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                    </span>
                  </button>
                  
                  {openFAQ === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-gray-600 text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="w-full bg-gradient-to-b from-white to-gray-50 py-20">
          <div className="mx-auto max-w-4xl px-6">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-gray-200 rounded-3xl p-12 text-center shadow-lg">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Ready to go viral?</h2>
            <p className="text-gray-600 text-lg mb-8">
              Join 1,000+ brands shipping AI-powered UGC at scale
            </p>
            <a
              href="#start"
              className="inline-flex items-center gap-3 bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-2xl text-base font-bold transition shadow-lg"
            >
              <span>🚀</span>
              Start Creating Free
            </a>
          </div>
            </div>
        </section>
      </main>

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
