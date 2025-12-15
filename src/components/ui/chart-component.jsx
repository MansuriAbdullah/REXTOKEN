import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const ChartComponent = () => {
  const data = [
    { name: "Jan", earnings: 2400 },
    { name: "Feb", earnings: 3200 },
    { name: "Mar", earnings: 2800 },
    { name: "Apr", earnings: 3900 },
    { name: "May", earnings: 4200 },
    { name: "Jun", earnings: 5100 },
  ]

  return (
    <div className="glass rounded-2xl p-6 border border-primary/20">
      <h3 className="text-lg font-bold text-primary mb-4">Earnings Trend</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <defs>
            <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ffd700" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#ffd700" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,215,0,0.1)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(10,10,15,0.95)",
              border: "1px solid #ffd700",
              borderRadius: "8px",
            }}
          />

          <Line
            type="monotone"
            dataKey="earnings"
            stroke="#ffd700"
            strokeWidth={3}
            dot={{ fill: "#ffed4e", r: 6 }}
            activeDot={{ r: 8 }}
            fillOpacity={1}
            fill="url(#colorEarnings)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ChartComponent
