"use client"

const StatCard = ({ label, value, icon: Icon, trend, color }) => {
  return (
    <div
      className={`glass rounded-2xl p-6 border border-primary/20 bg-gradient-to-br ${color} group hover:border-primary/50 transition shine-effect`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-foreground/60 mb-2">{label}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition">
          <Icon size={24} className="text-primary" />
        </div>
      </div>
      <p className="text-sm font-semibold text-success">{trend}</p>
    </div>
  )
}

export default StatCard
