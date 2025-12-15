"use client"

import { Copy } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const ReferralIncome = () => {
  const referrals = [
    { id: 1, name: "John Smith", joinDate: "2024-01-10", package: "Professional", earned: 450 },
    { id: 2, name: "Sarah Johnson", joinDate: "2024-01-12", package: "Premium", earned: 750 },
    { id: 3, name: "Mike Chen", joinDate: "2024-01-14", package: "Starter", earned: 200 },
    { id: 4, name: "Emma Davis", joinDate: "2024-01-15", package: "Elite", earned: 1200 },
    { id: 5, name: "Alex Brown", joinDate: "2024-01-16", package: "Professional", earned: 600 },
  ]

  const stats = [
    { label: "Total Referrals", value: 5, icon: "👥" },
    { label: "This Month", value: 3, icon: "📅" },
    { label: "Total Earned", value: "$3,200", icon: "💰" },
    { label: "Avg per Referral", value: "$640", icon: "📊" },
  ]

  const copyReferralLink = () => {
    const link = `https://goldencrypto.com/ref/${Math.random().toString(36).substr(2, 9)}`
    navigator.clipboard.writeText(link)
    alert("Referral link copied to clipboard!")
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-6">

      {/* Page Title */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-black">
            Referral Income
          </span>
        </h2>
        <p className="text-white/60">Earn from your direct referrals</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass rounded-2xl p-6 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.3)] backdrop-blur-xl text-center">
            <p className="text-3xl mb-2">{stat.icon}</p>
            <p className="text-sm text-white/60 mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-blue-400">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Referral Link */}
      <div className="glass rounded-2xl p-8 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.3)] backdrop-blur-xl">
        <h3 className="text-2xl font-bold text-blue-400 mb-4">Your Referral Link</h3>
        <p className="text-white/60 mb-4">Share this link with friends to earn commissions</p>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={`https://goldencrypto.com/ref/${Math.random().toString(36).substr(2, 9)}`}
            readOnly
            className="flex-1 px-4 py-3 bg-black/20 border border-purple-500 rounded-lg text-white font-mono text-sm"
          />
          <Animated3DButton
            onClick={copyReferralLink}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg button-3d glow-animation flex items-center gap-2"
          >
            <Copy size={18} />
            Copy
          </Animated3DButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-black/30 rounded-lg text-center border border-purple-500">
            <p className="text-sm text-white/60 mb-2">Commission Rate</p>
            <p className="text-3xl font-bold text-blue-400">8-15%</p>
          </div>
          <div className="p-4 bg-black/30 rounded-lg text-center border border-purple-500">
            <p className="text-sm text-white/60 mb-2">Min. Payout</p>
            <p className="text-3xl font-bold text-purple-400">$50</p>
          </div>
          <div className="p-4 bg-black/30 rounded-lg text-center border border-purple-500">
            <p className="text-sm text-white/60 mb-2">Payout Frequency</p>
            <p className="text-3xl font-bold text-blue-400">Weekly</p>
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="glass rounded-2xl p-8 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.3)] backdrop-blur-xl">
        <h3 className="text-2xl font-bold text-blue-400 mb-6">Your Referrals</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left py-3 px-4 text-blue-400">Name</th>
                <th className="text-left py-3 px-4 text-blue-400">Join Date</th>
                <th className="text-left py-3 px-4 text-blue-400">Package</th>
                <th className="text-left py-3 px-4 text-blue-400">Earned</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map((ref) => (
                <tr key={ref.id} className="border-b border-white/10 hover:bg-blue-500/10 transition">
                  <td className="py-3 px-4 font-semibold">{ref.name}</td>
                  <td className="py-3 px-4 text-white/70">{ref.joinDate}</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                      {ref.package}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-success font-bold">${ref.earned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}

export default ReferralIncome
