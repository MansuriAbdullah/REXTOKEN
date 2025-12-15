"use client"

import { useState } from "react"
import { Copy, Send, Download, QrCode } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const WalletPage = ({ user, setUser }) => {
  const [amount, setAmount] = useState("")
  const [action, setAction] = useState("deposit")
  const [copied, setCopied] = useState(false)

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(user.walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWithdraw = () => {
    const withdrawAmount = Number.parseFloat(amount)
    if (withdrawAmount > 0 && withdrawAmount <= user.balance) {
      setUser({ ...user, balance: user.balance - withdrawAmount })
      alert(`Withdrawal of $${withdrawAmount.toFixed(2)} initiated! Processing time: 24-48 hours`)
      setAmount("")
    } else {
      alert("Invalid amount or insufficient balance")
    }
  }

  const handleDeposit = () => {
    const depositAmount = Number.parseFloat(amount)
    if (depositAmount > 0) {
      setUser({ ...user, balance: user.balance + depositAmount })
      alert(`Deposit of $${depositAmount.toFixed(2)} received!`)
      setAmount("")
    }
  }

  const transactions = [
    { id: 1, type: "Deposit", amount: 500, date: "2024-01-15", status: "completed", hash: "0x123...abc" },
    { id: 2, type: "Withdrawal", amount: 200, date: "2024-01-14", status: "completed", hash: "0x456...def" },
    { id: 3, type: "Transfer", amount: 50, date: "2024-01-13", status: "completed", hash: "0x789...ghi" },
  ]

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-6">

      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-black">
            Wallet Management
          </span>
        </h2>
        <p className="text-foreground/60">Send, receive and manage your crypto assets</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Wallet Info */}
        <div className="glass rounded-2xl p-6 border border-white/20 shadow-[0_0_30px_rgba(128,0,255,0.3)] backdrop-blur-xl">
          <h3 className="text-lg font-bold text-blue-400 mb-6">Wallet Info</h3>

          <div className="mb-6">
            <p className="text-sm text-white/60 mb-2">Wallet Address</p>
            <div className="flex items-center gap-2 p-3 bg-black/20 rounded-lg">
              <code className="text-xs flex-1 text-white/70 font-mono truncate">{user.walletAddress}</code>
              <button onClick={handleCopyAddress} className="p-2 hover:bg-blue-500/20 rounded transition">
                <Copy size={16} className={copied ? "text-success" : "text-blue-400"} />
              </button>
            </div>
          </div>

          <div className="p-4 bg-black/30 rounded-lg mb-6 border border-purple-500">
            <p className="text-sm text-white/60 mb-2">Available Balance</p>
            <p className="text-3xl font-bold text-blue-500">${user.balance.toFixed(2)}</p>
          </div>

          <div className="space-y-2 text-white">
            <p className="text-sm text-white/60">Network:</p>
            <p className="font-semibold">Ethereum (ETH) & BNB Chain</p>
          </div>

          <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500 text-white">
            <QrCode size={24} className="mx-auto mb-2" />
            <p className="text-xs text-center text-white/70">QR Code for deposits</p>
          </div>
        </div>

        {/* Transactions and Actions */}
        <div className="lg:col-span-2 space-y-6">

          {/* Quick Actions */}
          <div className="glass rounded-2xl p-6 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.2)] backdrop-blur-xl">
            <h3 className="text-lg font-bold text-blue-400 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <Animated3DButton
                onClick={() => setAction("deposit")}
                className={`p-4 rounded-lg font-bold button-3d transition ${
                  action === "deposit"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white glow-animation"
                    : "border border-blue-500/30 text-white hover:bg-blue-500/20"
                }`}
              >
                <Download className="inline mr-2" size={18} />
                Deposit
              </Animated3DButton>

              <Animated3DButton
                onClick={() => setAction("withdraw")}
                className={`p-4 rounded-lg font-bold button-3d transition ${
                  action === "withdraw"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white glow-animation"
                    : "border border-blue-500/30 text-white hover:bg-blue-500/20"
                }`}
              >
                <Send className="inline mr-2" size={18} />
                Withdraw
              </Animated3DButton>
            </div>
          </div>

          {/* Transaction Form */}
          <div className="glass rounded-2xl p-6 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.2)] backdrop-blur-xl">
            <h3 className="text-lg font-bold text-blue-400 mb-4">
              {action === "deposit" ? "Deposit Funds" : "Withdraw Funds"}
            </h3>
            <div className="space-y-4">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={`Enter amount to ${action}`}
                className="w-full px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
              />
              <div className="flex gap-2">
                {[100, 500, 1000, 5000].map((val) => (
                  <button
                    key={val}
                    onClick={() => setAmount(val.toString())}
                    className="flex-1 py-2 bg-black/30 hover:bg-blue-500/20 text-white text-sm font-semibold rounded-lg transition"
                  >
                    ${val}
                  </button>
                ))}
              </div>
              <Animated3DButton
                onClick={action === "deposit" ? handleDeposit : handleWithdraw}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg button-3d glow-animation"
              >
                {action === "deposit" ? "Deposit Now" : "Withdraw Now"}
              </Animated3DButton>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="glass rounded-2xl p-6 border border-white/20 shadow-[0_0_20px_rgba(128,0,255,0.2)] backdrop-blur-xl">
            <h3 className="text-lg font-bold text-blue-400 mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="p-4 bg-black/20 rounded-lg flex justify-between items-center hover:bg-blue-500/10 transition"
                >
                  <div>
                    <p className="font-semibold text-white">{tx.type}</p>
                    <code className="text-xs text-white/50 font-mono">{tx.hash}</code>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${tx.type === "Deposit" ? "text-success" : "text-error"}`}>
                      {tx.type === "Deposit" ? "+" : "-"}${tx.amount}
                    </p>
                    <p className="text-xs text-white/50">{tx.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default WalletPage
