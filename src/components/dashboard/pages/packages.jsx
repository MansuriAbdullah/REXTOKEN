// Updated Packages component with Blue/Purple/Black glossy theme + 3D elements

"use client"

import { Check } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const Packages = () => {
  const packages = [
    {
      id: 1,
      name: "Starter",
      price: 100,
      color: "from-blue-700/40 via-purple-700/40 to-black/60",
      borderColor: "border-blue-500/40",
      features: ["Basic Dashboard Access", "Direct Referrals", "5% Referral Commission", "Email Support"],
      popular: false,
    },
    {
      id: 2,
      name: "Professional",
      price: 500,
      color: "from-purple-600/50 via-blue-700/50 to-black/70",
      borderColor: "border-purple-400/60",
      features: [
        "Advanced Analytics",
        "Level 1-3 Income",
        "8% Referral Commission",
        "Priority Support",
        "Weekly Bonuses",
      ],
      popular: true,
    },
    {
      id: 3,
      name: "Premium",
      price: 1000,
      color: "from-purple-700/45 via-blue-800/50 to-black/75",
      borderColor: "border-purple-500/50",
      features: [
        "All Professional Features",
        "Level 1-5 Income",
        "12% Referral Commission",
        "24/7 VIP Support",
        "Monthly Bonuses",
      ],
      popular: false,
    },
    {
      id: 4,
      name: "Elite",
      price: 5000,
      color: "from-blue-600/50 via-purple-700/50 to-black/80",
      borderColor: "border-blue-400/60",
      features: [
        "All Premium Features",
        "Unlimited Levels",
        "15% Referral Commission",
        "Dedicated Account Manager",
        "Special Rewards",
      ],
      popular: false,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 drop-shadow-xl">
          Investment Packages
        </h2>
        <p className="text-white/70">Choose the perfect plan for your crypto journey</p>
      </div>

      {/* Packages Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative rounded-2xl p-6 border-2 shadow-2xl bg-gradient-to-br ${pkg.color} ${pkg.borderColor} backdrop-blur-xl transition transform hover:scale-[1.07] hover:shadow-blue-500/40 hover:-translate-y-2 duration-300`}>

            {pkg.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1 rounded-full text-sm font-bold text-white shadow-lg">
                  Most Popular
                </span>
              </div>
            )}

            <h3 className="text-2xl font-bold text-blue-300 drop-shadow-md mb-2">{pkg.name}</h3>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-blue-400 drop-shadow-xl">
                ${pkg.price}
              </span>
              <span className="text-white/50">/one-time</span>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {pkg.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check size={18} className="text-green-400 drop-shadow-md" />
                  <span className="text-sm text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* 3D Invest Button */}
            <Animated3DButton
              className={`w-full py-3 rounded-lg font-bold shadow-xl shadow-purple-500/30 active:scale-95 duration-200 ${
                pkg.popular
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white glowing-btn"
                  : "border border-blue-400 text-blue-300 hover:bg-blue-500/20"
              }`}>
              Invest Now
            </Animated3DButton>
          </div>
        ))}
      </div>

      {/* Why Invest Section */}
      <div className="rounded-2xl p-8 border border-blue-500/40 bg-gradient-to-br from-black/40 via-purple-900/20 to-blue-900/30 backdrop-blur-xl shadow-2xl">
        <h3 className="text-2xl font-bold text-blue-300 drop-shadow-xl mb-6">💡 Why Invest?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold text-purple-300 mb-2">Passive Income</h4>
            <p className="text-white/70">Earn from referrals and level commissions automatically</p>
          </div>
          <div>
            <h4 className="font-bold text-purple-300 mb-2">Secure Platform</h4>
            <p className="text-white/70">Military-grade encryption and blockchain verification</p>
          </div>
          <div>
            <h4 className="font-bold text-purple-300 mb-2">24/7 Support</h4>
            <p className="text-white/70">Expert team ready to help you succeed anytime</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Packages