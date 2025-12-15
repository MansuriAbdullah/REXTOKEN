"use client"

import { Users, TrendingDown } from "lucide-react"

const Downline = () => {
  const downlineData = [
    {
      level: 1,
      members: 5,
      totalEarnings: 1200,
      commission: "10%",
    },
    {
      level: 2,
      members: 12,
      totalEarnings: 2400,
      commission: "5%",
    },
    {
      level: 3,
      members: 28,
      totalEarnings: 3600,
      commission: "2%",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
            Your Downline Network
          </span>
        </h2>
        <p className="text-foreground/60">Build your network and earn from your referrals</p>
      </div>

      {/* Network Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 border border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-primary" size={28} />
            <h3 className="text-lg font-bold text-primary">Total Members</h3>
          </div>
          <p className="text-4xl font-bold text-accent-dim">45</p>
        </div>

        <div className="glass rounded-2xl p-6 border border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <TrendingDown className="text-primary" size={28} />
            <h3 className="text-lg font-bold text-primary">Network Depth</h3>
          </div>
          <p className="text-4xl font-bold text-accent-dim">3 Levels</p>
        </div>

        <div className="glass rounded-2xl p-6 border border-primary/20">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🏆</span>
            <h3 className="text-lg font-bold text-primary">Monthly Earnings</h3>
          </div>
          <p className="text-4xl font-bold text-accent-dim">$7,200</p>
        </div>
      </div>

      {/* Level Breakdown */}
      <div className="glass rounded-2xl p-8 border border-primary/20">
        <h3 className="text-2xl font-bold text-primary mb-6">Level Breakdown</h3>
        <div className="space-y-6">
          {downlineData.map((level) => (
            <div key={level.level} className="p-6 bg-secondary-light rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-bold text-primary">Level {level.level}</h4>
                  <p className="text-sm text-foreground/60">Commission Rate: {level.commission}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-accent-dim">{level.members}</p>
                  <p className="text-sm text-foreground/60">Active Members</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-background rounded">
                  <p className="text-xs text-foreground/60">Total Earnings</p>
                  <p className="font-bold text-primary text-lg">${level.totalEarnings}</p>
                </div>
                <div className="p-3 bg-background rounded">
                  <p className="text-xs text-foreground/60">Your Commission</p>
                  <p className="font-bold text-success text-lg">
                    ${(level.totalEarnings * Number.parseInt(level.commission)) / 100}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Network Tree */}
      <div className="glass rounded-2xl p-8 border border-primary/20">
        <h3 className="text-2xl font-bold text-primary mb-6">Network Structure</h3>
        <div className="space-y-4">
          <div className="p-4 bg-primary/10 border-l-4 border-primary rounded-r-lg">
            <p className="font-semibold text-primary">You (Admin)</p>
            <p className="text-sm text-foreground/60">45 Total Referrals</p>
          </div>
          <div className="pl-8 space-y-3">
            <div className="p-4 bg-accent/10 border-l-4 border-accent rounded-r-lg">
              <p className="font-semibold text-accent">└─ Level 1</p>
              <p className="text-sm text-foreground/60">5 Direct Referrals</p>
            </div>
            <div className="pl-8">
              <div className="p-4 bg-accent/10 border-l-4 border-accent rounded-r-lg">
                <p className="font-semibold text-accent">└─ Level 2</p>
                <p className="text-sm text-foreground/60">12 Indirect Referrals</p>
              </div>
              <div className="pl-8 mt-3">
                <div className="p-4 bg-accent/10 border-l-4 border-accent rounded-r-lg">
                  <p className="font-semibold text-accent">└─ Level 3</p>
                  <p className="text-sm text-foreground/60">28 3rd Level Referrals</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Downline
