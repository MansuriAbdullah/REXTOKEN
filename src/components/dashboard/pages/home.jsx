"use client"

import { useState } from "react"
import { Menu, X, ChevronDown, Zap, Shield, Users, TrendingUp, Award, Lock, Send, ChevronRight } from "lucide-react"

export default function Home({ onGetStarted }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState(null)

  const faqItems = [
    {
      question: "What is Rextoken?",
      answer:
        "Rextoken is a next-generation Web3 investment platform that combines cryptocurrency investment opportunities with a robust MLM ecosystem, offering multiple income streams through referrals and network commissions.",
    },
    {
      question: "How do I start earning?",
      answer:
        "Simply sign up, choose an investment package that suits your budget, and start earning through direct investments, referral commissions, and multi-level network income.",
    },
    {
      question: "What are the investment packages?",
      answer:
        "We offer 4 packages: Starter ($100), Professional ($500), Premium ($1000), and Elite ($5000), each with different earning potential and commission rates.",
    },
    {
      question: "Is my money safe?",
      answer:
        "All transactions are secured with blockchain technology and smart contracts. Your wallet address is fully encrypted and protected with military-grade security.",
    },
    {
      question: "Can I withdraw anytime?",
      answer:
        "Yes! You can withdraw your earnings anytime with zero restrictions. All withdrawals are processed within 24 hours directly to your wallet.",
    },
    {
      question: "What is KYC verification?",
      answer:
        "KYC (Know Your Customer) is a standard compliance requirement. Complete your profile in 4 simple steps to unlock higher withdrawal limits and access all platform features.",
    },
  ]

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant transactions and real-time balance updates powered by blockchain",
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "Military-grade encryption and smart contract protection for all assets",
    },
    {
      icon: TrendingUp,
      title: "Passive Income",
      description: "Multiple income streams from referrals, direct sales, and network commissions",
    },
    {
      icon: Users,
      title: "Network Effect",
      description: "Build your downline and earn from 3 levels of network commissions",
    },
    {
      icon: Award,
      title: "Rewards Program",
      description: "Earn bonuses, achievements, and exclusive perks based on your activity",
    },
    {
      icon: Lock,
      title: "Full Control",
      description: "Your keys, your crypto. Complete control over your digital assets",
    },
  ]

  const steps = [
    {
      number: "01",
      title: "Sign Up",
      description: "Create your account in 60 seconds with email and password",
    },
    {
      number: "02",
      title: "Verify Profile",
      description: "Complete KYC verification to unlock all features",
    },
    {
      number: "03",
      title: "Choose Package",
      description: "Select an investment package that matches your budget",
    },
    {
      number: "04",
      title: "Start Earning",
      description: "Begin earning from investments and share your referral link",
    },
  ]

  const packages = [
    {
      name: "Starter",
      price: "$100",
      color: "from-blue-500 to-blue-700",
      features: ["Basic earnings", "Referral commission", "2 network levels"],
    },
    {
      name: "Professional",
      price: "$500",
      color: "from-purple-500 to-purple-700",
      features: ["Enhanced earnings", "Higher commissions", "3 network levels"],
      popular: true,
    },
    {
      name: "Premium",
      price: "$1000",
      color: "from-indigo-500 to-indigo-700",
      features: ["Premium earnings", "VIP bonuses", "Unlimited levels"],
    },
    {
      name: "Elite",
      price: "$5000",
      color: "from-pink-500 to-pink-700",
      features: ["Maximum earnings", "Exclusive benefits", "Personal support"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-purple-500/20 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                REX TOKEN
              </span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-gray-300 hover:text-purple-400 transition">
                How it Works
              </a>
              <a href="#why-choose" className="text-gray-300 hover:text-purple-400 transition">
                Why Choose
              </a>
              <a href="#features" className="text-gray-300 hover:text-purple-400 transition">
                Features
              </a>
              <a href="#faq" className="text-gray-300 hover:text-purple-400 transition">
                FAQ
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={onGetStarted}
                className="hidden sm:block px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition transform hover:scale-105 active:scale-95"
              >
                Get Started
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-purple-500/20 rounded-lg transition"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t border-purple-500/20 pt-4">
              <a href="#how-it-works" className="block px-4 py-2 text-gray-300 hover:text-purple-400">
                How it Works
              </a>
              <a href="#why-choose" className="block px-4 py-2 text-gray-300 hover:text-purple-400">
                Why Choose
              </a>
              <a href="#features" className="block px-4 py-2 text-gray-300 hover:text-purple-400">
                Features
              </a>
              <a href="#faq" className="block px-4 py-2 text-gray-300 hover:text-purple-400">
                FAQ
              </a>
              <button
                onClick={onGetStarted}
                className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-40 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-8">
            <Zap size={16} className="text-purple-400" />
            <span className="text-sm text-purple-300">Welcome to the future of crypto investing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
            Earn Crypto While
            <br />
            You Sleep
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Join thousands of investors earning passive income through the Goldencrypto platform. Multiple income
            streams, zero hassle, maximum rewards.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              Start Earning Now <ChevronRight size={20} />
            </button>
            <button className="px-8 py-4 border border-purple-500/30 hover:border-purple-500 rounded-lg font-semibold transition hover:bg-purple-500/10">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <p className="text-2xl sm:text-3xl font-bold text-purple-400">50K+</p>
              <p className="text-sm text-gray-400">Active Members</p>
            </div>
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="text-2xl sm:text-3xl font-bold text-blue-400">$100M+</p>
              <p className="text-sm text-gray-400">Total Payouts</p>
            </div>
            <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
              <p className="text-2xl sm:text-3xl font-bold text-indigo-400">24/7</p>
              <p className="text-sm text-gray-400">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-32 border-t border-purple-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Get started in just 4 simple steps and begin your journey to financial freedom
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                {idx !== steps.length - 1 && (
                  <div className="hidden md:block absolute top-24 -right-4 w-8 h-1 bg-gradient-to-r from-purple-500 to-transparent"></div>
                )}
                <div className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-6 h-full hover:border-purple-500/50 transition">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section id="why-choose" className="py-20 sm:py-32 border-t border-purple-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Why Choose Goldencrypto?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Experience the power of decentralized investing with guaranteed security and transparency
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Instant Withdrawals</h3>
                  <p className="text-gray-400">Get your earnings to your wallet within minutes, not days</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Bank-Level Security</h3>
                  <p className="text-gray-400">Your funds are protected with blockchain encryption</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Multiple Income Streams</h3>
                  <p className="text-gray-400">Earn from investments, referrals, and network commissions</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Strong Community</h3>
                  <p className="text-gray-400">Join 50K+ members earning together globally</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Rewards & Bonuses</h3>
                  <p className="text-gray-400">Earn exclusive rewards based on your achievements</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Lock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Full Transparency</h3>
                  <p className="text-gray-400">All transactions are recorded on the blockchain</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 sm:py-32 border-t border-purple-500/10 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Investment Packages</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choose the package that best fits your investment goals
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className={`relative rounded-xl border transition transform hover:scale-105 ${
                  pkg.popular
                    ? "border-purple-500/50 bg-gradient-to-br from-purple-500/20 to-blue-500/20 shadow-xl shadow-purple-500/20"
                    : "border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-blue-500/10 hover:border-purple-500/50"
                } p-6`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-xs font-semibold">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{pkg.price}</span>
                  <span className="text-gray-400 ml-2">initial</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-center gap-2 text-gray-300">
                      <ChevronRight size={16} className="text-purple-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onGetStarted}
                  className={`w-full py-2 rounded-lg font-semibold transition ${
                    pkg.popular
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500"
                      : "border border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/10"
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-32 border-t border-purple-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Platform Features</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Everything you need to start your crypto journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="p-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl hover:border-purple-500/50 transition group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-32 border-t border-purple-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400 text-lg">Got questions? We have answers.</p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                className="w-full text-left p-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl hover:border-purple-500/50 transition group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold pr-4">{item.question}</h3>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-purple-400 transition transform ${
                      expandedFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {expandedFaq === idx && (
                  <div className="mt-4 pt-4 border-t border-purple-500/20">
                    <p className="text-gray-400">{item.answer}</p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 border-t border-purple-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-12 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Ready to Start Earning?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of investors earning passive income. Sign up today and get started within minutes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-semibold transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                Create Account <Send size={20} />
              </button>
              <button className="px-8 py-4 border border-purple-500/30 hover:border-purple-500 rounded-lg font-semibold transition hover:bg-purple-500/10">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/10 bg-black/50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">G</span>
                </div>
                <span className="text-lg font-bold">Goldencrypto</span>
              </div>
              <p className="text-gray-400 text-sm">The future of decentralized investing starts here.</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-purple-400 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-purple-500/10 pt-8 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-gray-500 text-sm">© 2025 Goldencrypto. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition">
                Discord
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition">
                Telegram
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}
