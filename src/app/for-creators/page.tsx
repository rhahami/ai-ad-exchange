"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export default function ForCreatorsPage() {
  // Calculator state
  const [campaignSpend, setCampaignSpend] = useState(5000); // Average campaign spend
  const [campaignsPerMonth, setCampaignsPerMonth] = useState(4); // Campaigns using your clone per month

  const ROYALTY_RATE = 0.20; // 20%

  const monthlyEarnings = useMemo(() => {
    return campaignSpend * campaignsPerMonth * ROYALTY_RATE;
  }, [campaignSpend, campaignsPerMonth]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f7f9ff] via-[#f0f3ff] to-[#f8f5ff]">
      {/* Navbar */}
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-base w-8 h-8 flex items-center justify-center rounded-lg">a</div>
            <span className="text-gray-900 font-semibold text-xl">adari</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium ml-8">
            <li className="hover:text-black cursor-pointer transition">For Brands</li>
            <li className="hover:text-black cursor-pointer transition">For Creators</li>
            <li className="hover:text-black cursor-pointer transition">Features</li>
            <li className="hover:text-black cursor-pointer transition">Pricing</li>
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

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900 mb-6">
          Record Once, <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">Paid Forever.</span>
        </h1>
        
        <p className="text-gray-600 text-xl md:text-2xl max-w-3xl mx-auto mb-3 font-medium">
          Earn a <span className="text-gray-900 font-bold">20% royalty</span> every time your digital clone appears in a brand campaign.
        </p>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10">
          No filming. No editing. Just passive income — for life.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://form.typeform.com/to/RmOcyei9"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:shadow-[0_25px_60px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>Create Your Digital Twin</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12">How it works</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl px-6 py-8 mb-6 flex items-center justify-center">
              <svg className="w-16 h-16 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              <span className="text-blue-600">1</span> Record your clone
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Film yourself once for 5-10 minutes. Our AI captures your voice, expressions, and personality.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl px-6 py-8 mb-6 flex items-center justify-center">
              <svg className="w-16 h-16 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              <span className="text-blue-600">2</span> Brands use your clone
            </h3>
            <p className="text-gray-600 leading-relaxed">
              When brands create ads with your digital twin, they pay you a 20% royalty automatically.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-xl px-6 py-8 mb-6 flex items-center justify-center">
              <svg className="w-16 h-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2">
              <span className="text-blue-600">3</span> Earn passive income
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get paid monthly for every campaign. Your clone works 24/7 while you sleep.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-400/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2">
              How much you can actually make?
            </h2>
            <p className="text-white/80 text-base mb-8">
              Calculate your potential passive income
            </p>

            {/* Total Earnings */}
            <div className="mb-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <div className="text-white/70 text-sm font-medium mb-2">Monthly Earnings</div>
              <div className="text-4xl md:text-5xl font-extrabold text-white">
                ${monthlyEarnings.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 
                <span className="text-white/60 text-2xl">/mo</span>
              </div>
              <div className="mt-3 text-white/60 text-sm">
                ≈ ${(monthlyEarnings * 12).toLocaleString('en-US', { maximumFractionDigits: 0 })}/year passive income
              </div>
            </div>
          </div>

          {/* Campaign Spend Slider */}
          <div className="relative z-10 mb-8">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-base font-semibold text-white">Avg Campaign Spend</div>
                <div className="text-xs text-white/60">Per campaign using your clone</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">${campaignSpend.toLocaleString()}</div>
              </div>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="1000"
                max="20000"
                step="500"
                value={campaignSpend}
                onChange={(e) => setCampaignSpend(Number(e.target.value))}
                className="w-full h-2.5 bg-white/20 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ffffff 0%, #ffffff ${((campaignSpend - 1000) / 19000) * 100}%, rgba(255,255,255,0.2) ${((campaignSpend - 1000) / 19000) * 100}%, rgba(255,255,255,0.2) 100%)`
                }}
              />
              <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg pointer-events-none"
                   style={{ left: `calc(${((campaignSpend - 1000) / 19000) * 100}% - 10px)` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/50">
              <span>$1K</span>
              <span>$20K</span>
            </div>
          </div>

          {/* Campaigns Per Month Slider */}
          <div className="relative z-10 mb-8">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-base font-semibold text-white">Campaigns Per Month</div>
                <div className="text-xs text-white/60">Using your digital clone</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">{campaignsPerMonth}</div>
              </div>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min="0"
                max="20"
                step="1"
                value={campaignsPerMonth}
                onChange={(e) => setCampaignsPerMonth(Number(e.target.value))}
                className="w-full h-2.5 bg-white/20 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #ffffff 0%, #ffffff ${(campaignsPerMonth / 20) * 100}%, rgba(255,255,255,0.2) ${(campaignsPerMonth / 20) * 100}%, rgba(255,255,255,0.2) 100%)`
                }}
              />
              <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg pointer-events-none"
                   style={{ left: `calc(${(campaignsPerMonth / 20) * 100}% - 10px)` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-white/50">
              <span>0</span>
              <span>20</span>
            </div>
          </div>

          {/* Example Explanation */}
          <div className="relative z-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 mb-6">
            <div className="font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-yellow-300">💡</span>
              Example
            </div>
            <p className="text-white/90 text-sm leading-relaxed">
              If a brand spends <span className="font-bold text-white">${campaignSpend.toLocaleString()}</span> on a campaign featuring your clone, you earn <span className="font-bold text-yellow-300">${(campaignSpend * ROYALTY_RATE).toLocaleString()}</span> (20% royalty). 
              With <span className="font-bold text-white">{campaignsPerMonth} campaigns per month</span>, that&apos;s <span className="font-bold text-yellow-300">${monthlyEarnings.toLocaleString()}/month</span> in passive income.
            </p>
          </div>

          {/* CTA Button */}
          <div className="relative z-10 text-center mt-8">
            <a 
              href="https://form.typeform.com/to/RmOcyei9"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-900 px-10 py-4 rounded-2xl text-lg font-bold shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.3)] hover:-translate-y-0.5 transition-all duration-300 mx-auto"
            >
              <span>Create Your Digital Twin</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-gray-200 py-8 px-6 bg-gray-50 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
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

