"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type ProductType = "physical" | "app" | "service" | "other";
type Goal = "sales" | "installs" | "calls" | "leads";

export default function BrandOnboarding() {
  const [step, setStep] = useState(1);
  const [brandName, setBrandName] = useState("");
  const [productType, setProductType] = useState<ProductType | "">("");
  const [goal, setGoal] = useState<Goal | "">("");
  const [targetAudience, setTargetAudience] = useState({
    age: "",
    gender: "",
    location: "",
    painPoint: "",
  });

  const totalSteps = 5;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const creators = [
    {
      id: 1,
      name: "Emma Chen",
      description: "Female 22-28 / skincare honesty style",
      image: "/ads/ad2.jpg",
      tone: "Authentic & relatable",
    },
    {
      id: 2,
      name: "Marcus Williams",
      description: "Male 30+ / performance coach vibe",
      image: "/ads/ad4.jpg",
      tone: "Motivational & energetic",
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      description: "B2B SaaS professional",
      image: "/ads/ad6.jpg",
      tone: "Professional & trustworthy",
    },
    {
      id: 4,
      name: "Alex Turner",
      description: "Lifestyle / emotional storytelling",
      image: "/ads/ad2.jpg",
      tone: "Warm & engaging",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f3ff] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-[#6a5cff]">
              {Math.round((step / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#6a5cff] to-[#a96dff]"
              initial={{ width: 0 }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Card Container */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AnimatePresence mode="wait">
            {/* Step 1: Brand Info */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    Let's get started! 🚀
                  </h1>
                  <p className="text-gray-600 text-lg">
                    First, tell us about your brand
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    What's your brand or product name?
                  </label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g., Glow Skincare, FitTrack, ConsultPro"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#6a5cff] transition text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Upload logo or product image (optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#6a5cff] transition cursor-pointer">
                    <svg
                      className="w-12 h-12 mx-auto text-gray-400 mb-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    <p className="text-gray-600">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      PNG, JPG up to 10MB
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: What Are You Selling */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    What are you selling? 📦
                  </h1>
                  <p className="text-gray-600 text-lg">
                    This helps us create the perfect ad format
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      type: "physical" as ProductType,
                      icon: "🛍️",
                      title: "Physical Product",
                      desc: "Skincare, wellness, apparel, etc.",
                    },
                    {
                      type: "app" as ProductType,
                      icon: "📱",
                      title: "Mobile App / SaaS",
                      desc: "Software, apps, digital tools",
                    },
                    {
                      type: "service" as ProductType,
                      icon: "💼",
                      title: "Service / Agency",
                      desc: "Consulting, coaching, services",
                    },
                    {
                      type: "other" as ProductType,
                      icon: "✨",
                      title: "Other",
                      desc: "Something unique",
                    },
                  ].map((item) => (
                    <button
                      key={item.type}
                      onClick={() => setProductType(item.type)}
                      className={`p-6 rounded-2xl border-2 text-left transition-all ${
                        productType === item.type
                          ? "border-[#6a5cff] bg-[#6a5cff]/5 shadow-lg"
                          : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                      }`}
                    >
                      <div className="text-3xl mb-3">{item.icon}</div>
                      <h3 className="font-bold text-lg text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Goal Selection */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    What's your main goal? 🎯
                  </h1>
                  <p className="text-gray-600 text-lg">
                    Choose what matters most to you right now
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      value: "sales" as Goal,
                      title: "Get more sales",
                      desc: "Drive purchases and revenue",
                    },
                    {
                      value: "installs" as Goal,
                      title: "Get more app installs",
                      desc: "Grow your user base",
                    },
                    {
                      value: "calls" as Goal,
                      title: "Get more booked calls / demos",
                      desc: "Fill your calendar",
                    },
                    {
                      value: "leads" as Goal,
                      title: "Generate leads / emails",
                      desc: "Build your email list",
                    },
                  ].map((item) => (
                    <button
                      key={item.value}
                      onClick={() => setGoal(item.value)}
                      className={`w-full p-5 rounded-2xl border-2 flex items-center gap-4 text-left transition-all ${
                        goal === item.value
                          ? "border-[#6a5cff] bg-[#6a5cff]/5 shadow-lg"
                          : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                      }`}
                    >
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                      {goal === item.value && (
                        <div className="w-6 h-6 rounded-full bg-[#6a5cff] flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4: Target Audience */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    Who's your audience? 👥
                  </h1>
                  <p className="text-gray-600 text-lg">
                    Help us find the perfect creator match
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Age range
                    </label>
                    <input
                      type="text"
                      value={targetAudience.age}
                      onChange={(e) =>
                        setTargetAudience({ ...targetAudience, age: e.target.value })
                      }
                      placeholder="e.g., 18-24, 25-34, 35+"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#6a5cff] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Gender
                    </label>
                    <div className="flex gap-3">
                      {["Female", "Male", "All"].map((g) => (
                        <button
                          key={g}
                          onClick={() =>
                            setTargetAudience({ ...targetAudience, gender: g })
                          }
                          className={`flex-1 px-4 py-3 rounded-xl border-2 font-medium transition ${
                            targetAudience.gender === g
                              ? "border-[#6a5cff] bg-[#6a5cff]/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={targetAudience.location}
                      onChange={(e) =>
                        setTargetAudience({
                          ...targetAudience,
                          location: e.target.value,
                        })
                      }
                      placeholder="e.g., USA, UK, Global"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#6a5cff] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">
                      What's their biggest pain point?
                    </label>
                    <textarea
                      value={targetAudience.painPoint}
                      onChange={(e) =>
                        setTargetAudience({
                          ...targetAudience,
                          painPoint: e.target.value,
                        })
                      }
                      placeholder="e.g., Struggling with dry skin, Need better productivity, Want to scale their business..."
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#6a5cff] transition resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Creator Recommendations */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold text-gray-900 mb-3">
                    Your recommended creators ✨
                  </h1>
                  <p className="text-gray-600 text-lg">
                    Based on your audience and goals
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {creators.map((creator) => (
                    <motion.div
                      key={creator.id}
                      whileHover={{ scale: 1.02 }}
                      className="border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-[#6a5cff] hover:shadow-xl transition cursor-pointer"
                    >
                      <div className="aspect-[9/14] relative">
                        <img
                          src={creator.image}
                          alt={creator.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg text-gray-900 mb-1">
                          {creator.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {creator.description}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">
                            {creator.tone}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-[#6a5cff] to-[#a96dff] text-white rounded-xl font-bold text-lg hover:shadow-xl transition">
                  Continue with Selected Creators →
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                step === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              ← Back
            </button>

            {step < totalSteps && (
              <button
                onClick={nextStep}
                className="px-8 py-3 bg-gradient-to-r from-[#6a5cff] to-[#a96dff] text-white rounded-xl font-semibold hover:shadow-lg transition"
              >
                Continue →
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

