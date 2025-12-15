"use client"

import { BarChart3 } from "lucide-react"

const LevelIncome = () => {
  const levelStats = [
    { level: 1, members: 5, commission: "5%", totalEarned: 1200, yourShare: 60 },
    { level: 2, members: 10, commission: "2%", totalEarned: 1000, yourShare: 20 },
    { level: 3, members: 15, commission: "1.5%", totalEarned: 900, yourShare: 13.5 },
    { level: 4, members: 12, commission: "1%", totalEarned: 800, yourShare: 8 },
    { level: 5, members: 8, commission: "1%", totalEarned: 700, yourShare: 7 },
    { level: 6, members: 7, commission: "1%", totalEarned: 600, yourShare: 6 },
    { level: 7, members: 6, commission: "0.75%", totalEarned: 500, yourShare: 3.75 },
    { level: 8, members: 5, commission: "0.50%", totalEarned: 400, yourShare: 2 },
    { level: 9, members: 4, commission: "0.25%", totalEarned: 300, yourShare: 0.75 },
    { level: 10, members: 3, commission: "0.25%", totalEarned: 200, yourShare: 0.5 },
  ]

  const monthlyEarnings = [
    { month: "Jan", earnings: [60, 20, 13.5, 8, 7, 6, 3.75, 2, 0.75, 0.5] },
    { month: "Feb", earnings: [70, 25, 15, 10, 8, 6, 4, 2, 1, 0.5] },
    { month: "Mar", earnings: [80, 30, 18, 12, 9, 7, 5, 3, 1, 0.75] },
  ]

  const totalMembers = levelStats.reduce((acc, l) => acc + l.members, 0)
  const totalGenerated = levelStats.reduce((acc, l) => acc + l.totalEarned, 0)
  const thisMonthEarnings = monthlyEarnings[monthlyEarnings.length - 1].earnings.reduce((a, b) => a + b, 0)

  const levelColors = [
    "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef",
    "#ec4899", "#f43f5e", "#ef4444", "#f97316", "#facc15"
  ] // 10-level gradient colors

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-4 md:p-8">
      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-black">
          Level Income
        </h2>
        <p className="text-white/70">Earn from all levels in your network</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 border border-purple-500/50 shadow-lg bg-black/30 text-center">
          <h4 className="text-sm text-white/60 mb-2">Total Network Members</h4>
          <p className="text-4xl font-bold text-blue-400">{totalMembers}</p>
          <p className="text-xs text-white/50 mt-2">Across all levels</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-purple-500/50 shadow-lg bg-black/30 text-center">
          <h4 className="text-sm text-white/60 mb-2">This Month's Earnings</h4>
          <p className="text-4xl font-bold text-purple-400">${thisMonthEarnings}</p>
          <p className="text-xs text-white/50 mt-2">From all levels</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-purple-500/50 shadow-lg bg-black/30 text-center">
          <h4 className="text-sm text-white/60 mb-2">Total Generated</h4>
          <p className="text-4xl font-bold text-blue-400">${totalGenerated}</p>
          <p className="text-xs text-white/50 mt-2">All time</p>
        </div>
      </div>

      {/* Level Details */}
      <div className="glass rounded-2xl p-8 border border-purple-500/50 shadow-lg bg-black/30">
        <h3 className="text-2xl font-bold text-blue-400 mb-6">Income by Level</h3>
        <div className="space-y-4">
          {levelStats.map((level) => (
            <div
              key={level.level}
              className="p-6 bg-gradient-to-r from-blue-700/20 via-purple-600/20 to-black/20 rounded-lg"
            >
              <div className="flex flex-col md:flex-row items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/30 flex items-center justify-center font-bold text-white">
                    L{level.level}
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Level {level.level}</h4>
                    <p className="text-sm text-white/60">{level.members} Members</p>
                  </div>
                </div>
                <div className="text-right mt-2 md:mt-0">
                  <p className="text-2xl font-bold text-purple-400">${level.yourShare}</p>
                  <p className="text-xs text-white/60">Your earnings</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-white/50 mb-1">Commission Rate</p>
                  <p className="font-bold text-blue-400">{level.commission}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-1">Members</p>
                  <p className="font-bold text-purple-400">{level.members}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-1">Total Generated</p>
                  <p className="font-bold text-blue-400">${level.totalEarned}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-1">Your Portion</p>
                  <p className="font-bold text-purple-400">{((level.yourShare / level.totalEarned) * 100).toFixed(2)}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      
        
    </div>
  )
}

export default LevelIncome
