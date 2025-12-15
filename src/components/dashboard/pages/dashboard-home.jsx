// DashboardHome - Blue + Purple Futuristic Crypto Theme
"use client"

import { ArrowUpRight, ArrowDownLeft, TrendingUp, Users } from "lucide-react"
import StatCard from "../../ui/stat-card"
import ChartComponent from "../../../components/ui/chart-component"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const DashboardHome = ({ user = { balance: 0, fullName: "Trader" } }) => {
  const stats = [
    {
      label: "Total Balance",
      value: `$${Number(user.balance || 0).toFixed(2)}`,
      icon: TrendingUp,
      trend: "+12.5%",
      colorClass: "bg-gradient-to-br from-[#1a1b6b] to-[#6f25ff]",
    },
    {
      label: "Referral Income",
      value: "$2,450.50",
      icon: Users,
      trend: "+8.2%",
      colorClass: "bg-gradient-to-br from-[#141758] to-[#5b1fde]",
    },
    {
      label: "Level Income",
      value: "$1,890.20",
      icon: TrendingUp,
      trend: "+15.3%",
      colorClass: "bg-gradient-to-br from-[#10134d] to-[#551cd3]",
    },
    {
      label: "Today Earnings",
      value: "$145.30",
      icon: ArrowUpRight,
      trend: "+5.1%",
      colorClass: "bg-gradient-to-br from-[#191a6e] to-[#7c2dff]",
    },
  ]

  const recentTransactions = [
    { id: 1, type: "Deposit", amount: "+$500", time: "2 hours ago", status: "completed" },
    { id: 2, type: "Withdrawal", amount: "-$200", time: "5 hours ago", status: "completed" },
    { id: 3, type: "Referral Bonus", amount: "+$45.50", time: "1 day ago", status: "completed" },
    { id: 4, type: "Package Purchase", amount: "-$300", time: "2 days ago", status: "completed" },
  ]

  const quickActions = [
    { id: "deposit", label: "Deposit", icon: ArrowDownLeft },
    { id: "withdraw", label: "Withdraw", icon: ArrowUpRight },
    { id: "send", label: "Send", icon: ArrowUpRight },
  ]

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-[#080a1a] to-[#0a0024] text-white">

      {/* Custom Neon Glow */}
      <style>{`
        .neon-border {
          box-shadow:
            0 0 12px rgba(96, 165, 250, 0.25),
            inset 0 0 8px rgba(139, 92, 246, 0.15);
          border: 1px solid rgba(160, 120, 255, 0.25);
        }
        .neon-pulse:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(124, 58, 237, 0.25);
        }
        .neon-edge-anim {
          position: relative;
          overflow: hidden;
        }
        .neon-edge-anim::after {
          content: "";
          position: absolute;
          inset: -2px;
          background: linear-gradient(90deg, transparent, rgba(147,51,234,0.25), transparent);
          transform: translateX(-100%);
          transition: 0.9s ease;
        }
        .neon-edge-anim:hover::after {
          transform: translateX(100%);
        }
      `}</style>

      {/* Header */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            <span className="text-white/90">Welcome, </span>
            <span className="text-[#7c4dff]">{user.fullName || "Trader"}</span>
            👋
          </h1>
          <p className="text-sm text-white/60 mt-1">Your Crypto Portfolio & Earnings</p>
        </div>

        <div className="flex items-center gap-3">
          <Animated3DButton className="px-4 py-2 rounded-xl neon-pulse bg-gradient-to-r from-[#1fb6ff] to-[#7c4dff] text-black font-semibold">
            Quick Trade
          </Animated3DButton>

          <button className="px-3 py-2 rounded-lg neon-border bg-white/5 hover:bg-white/10 transition text-sm">
            🔔
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="neon-edge-anim neon-border p-5 rounded-2xl bg-gradient-to-br from-[#0f0f2d] to-[#1a0037] hover:scale-[1.02] transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-white/70">{s.label}</p>
                <p className="text-2xl font-bold mt-1">{s.value}</p>
                <span className="text-xs text-purple-300 bg-purple-800/20 px-2 py-1 mt-2 rounded-md inline-block">
                  {s.trend}
                </span>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${s.colorClass}`}>
                <s.icon className="text-[#7c4dff]" size={20} />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Layout */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Chart Section */}
        <div className="lg:col-span-2 neon-border neon-edge-anim p-6 rounded-2xl bg-gradient-to-br from-[#0d0f33] to-[#21005f]">
          <h3 className="text-lg font-semibold mb-3">Portfolio Performance</h3>
          <div className="h-72">
            <ChartComponent />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white/60 text-sm">24h Change</p>
              <p className="text-[#1fb6ff] font-bold">+2.8%</p>
            </div>
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white/60 text-sm">7d Change</p>
              <p className="text-[#7c4dff] font-bold">+6.2%</p>
            </div>
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white/60 text-sm">ROI</p>
              <p className="text-[#1fb6ff] font-bold">12.4%</p>
            </div>
            <div className="p-3 rounded-lg bg-white/5">
              <p className="text-white/60 text-sm">Active Tokens</p>
              <p className="text-[#7c4dff] font-bold">8</p>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-5">

          {/* Quick Actions */}
          <div className="neon-border neon-edge-anim p-5 rounded-2xl bg-gradient-to-br from-[#0d0f2d] to-[#2c0068]">
            <h4 className="text-sm text-white/70 mb-3">Quick Actions</h4>

            <div className="grid grid-cols-3 gap-3">
              {quickActions.map((a) => (
                <button
                  key={a.id}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition neon-pulse"
                >
                  <a.icon size={18} className="text-[#1fb6ff]" />
                  <span className="text-xs text-white/80">{a.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="neon-border neon-edge-anim p-5 rounded-2xl bg-gradient-to-br from-[#0d0f2d] to-[#2b0070]">
            <h4 className="text-sm text-white/70 mb-3">Recent Transactions</h4>
            <div className="space-y-3 max-h-64 overflow-auto pr-2">

              {recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 rounded-md bg-white/5 hover:bg-white/10 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1f2a6b] to-[#7035ff] flex items-center justify-center">
                      {tx.type.includes("Deposit") ? (
                        <ArrowDownLeft size={16} className="text-[#1fb6ff]" />
                      ) : (
                        <ArrowUpRight size={16} className="text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{tx.type}</p>
                      <p className="text-xs text-white/60">{tx.time}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`font-bold ${tx.type.includes("Deposit") ? "text-[#1fb6ff]" : "text-red-400"}`}>
                      {tx.amount}
                    </p>
                    <p className="text-xs text-white/60">{tx.status}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Animated3DButton className="w-full py-2 rounded-lg bg-gradient-to-r from-[#1fb6ff] to-[#7c4dff] text-black font-semibold">
                View All Transactions
              </Animated3DButton>
            </div>
          </div>

          {/* Wallet */}
          <div className="neon-border neon-edge-anim p-5 rounded-2xl bg-gradient-to-br from-[#0d0f2d] to-[#240062]">
            <h4 className="text-sm text-white/70 mb-2">Wallet Balance</h4>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-[#1fb6ff]">{`$${Number(user.balance || 0).toFixed(2)}`}</p>
                <p className="text-xs text-white/60">Available</p>
              </div>

              <button className="px-4 py-1 rounded-md bg-gradient-to-r from-[#1fb6ff] to-[#7c4dff] text-black text-sm font-semibold">
                Deposit
              </button>
            </div>
          </div>

        </aside>
      </main>
    </div>
  )
}

export default DashboardHome
