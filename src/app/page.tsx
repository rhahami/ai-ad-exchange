"use client";

import { motion } from "framer-motion";

/**
 * adari – Blended Homepage (Creatify-style gradient + MakeUGC minimal layout)
 * Navbar items: For Brands | For Creators | Features | Pricing
 * Hero with large headline, subcopy, CTA, trust badges; auto-scrolling UGC shelf.
 */

const content = [
  { type: "image", src: "/ads/ad1.svg", alt: "UGC A" },
  { type: "image", src: "/ads/ad2.jpg", alt: "UGC B" },
  { type: "image", src: "/ads/ad3.svg", alt: "UGC C" },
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
          <div key={i} className="shrink-0 w-[260px] md:w-[300px] h-[320px] md:h-[360px] rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-lg">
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
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-base w-8 h-8 flex items-center justify-center rounded-lg">a</div>
            <span className="text-gray-900 font-semibold text-xl">adari</span>
          </div>

          {/* Center Navigation Tabs */}
          <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium ml-8">
            <li className="hover:text-black cursor-pointer transition">
              <a href="#brands">For Brands</a>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <a href="/for-creators">For Creators</a>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <a href="#features">Features</a>
            </li>
            <li className="hover:text-black cursor-pointer transition">
              <a href="#pricing">Pricing</a>
            </li>
          </ul>

          {/* Right Buttons Section */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium transition">
              Become an AI Actor
            </button>
            <button className="px-5 py-2 rounded-md bg-gray-900 hover:bg-black text-white font-semibold flex items-center gap-2 transition">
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
            </button>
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
              <span className="block mt-1 md:mt-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-violet-500">
                Authentic Ads.
              </span>
            </h1>

            {/* Subcopy */}
            <p className="mt-6 text-gray-600 text-lg md:text-xl max-w-3xl mx-auto text-center">
              Shop from a library of real creator clones, generate custom videos for your brand, and scale with the highest performing short-form in the game
            </p>

            {/* CTA button */}
            <div className="mt-10 flex items-center justify-center">
              <button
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
              </button>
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
        <section className="w-full py-12 space-y-6 bg-gradient-to-b from-[#f8f5ff] to-white">
          <Marquee speed={40} />
          <Marquee speed={35} />
          <Marquee speed={45} />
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
                      style={{
                        background: `linear-gradient(135deg, hsl(${240 + i * 20}, 75%, ${55 + i * 5}%), hsl(${260 + i * 20}, 65%, ${65 + i * 5}%))`,
                      }}
                    >
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 5v14l11-7L8 5z" fill="black"/>
                          </svg>
                        </div>
                      </div>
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

          {/* Product Video Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 order-2 md:order-1"
            >
              <div className="inline-flex items-center gap-3 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                AD CREATION
              </div>

              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                Product Video
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed">
                Turn any product image into cinematic product shots, helping brands create stunning on-brand content faster, cheaper, and at scale.
              </p>

              <button className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-2xl font-bold text-base transition shadow-lg mt-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 5l7 7-7 7M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                CREATE A PRODUCT VIDEO
              </button>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-1 md:order-2"
            >
              <div className="relative bg-white border border-gray-200 rounded-3xl p-8 shadow-xl">
                {/* Product Images Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Top left */}
                  <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg aspect-square bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">📦</div>
                      <div className="text-xs font-semibold">Product Shot</div>
                    </div>
                  </div>

                  {/* Top right */}
                  <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">🎥</div>
                      <div className="text-xs font-semibold">Video Frame</div>
                    </div>
                  </div>

                  {/* Bottom left */}
                  <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg aspect-square bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">✨</div>
                      <div className="text-xs font-semibold">Enhanced</div>
          </div>
        </div>

                  {/* Bottom right - Large featured */}
                  <div className="row-span-2 rounded-2xl overflow-hidden border-3 border-gray-300 shadow-xl bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    <div className="text-white text-center relative z-10">
                      <div className="text-6xl mb-3">🥤</div>
                      <div className="text-sm font-bold bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                        Featured Product
                      </div>
                    </div>
                    {/* Cursor hand pointer */}
                    <div className="absolute bottom-4 left-4 bg-white rounded-full p-3 shadow-xl">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m14 0h2M5 19h2m10 0h2" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M12 8v8m-4-4h8" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
            </div>
            </div>

                  {/* Extra bottom item */}
                  <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg aspect-square bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <div className="text-white text-center">
                      <div className="text-4xl mb-2">🎬</div>
                      <div className="text-xs font-semibold">Scene</div>
            </div>
            </div>
          </div>
        </div>

              {/* Floating accents */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-pink-200/40 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-200/30 rounded-full blur-3xl"></div>
            </motion.div>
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
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm w-7 h-7 flex items-center justify-center rounded-lg">a</div>
            <span className="text-gray-900 font-semibold text-lg">adari</span>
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
