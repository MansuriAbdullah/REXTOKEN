"use client"

import { useState } from "react"
import Animated3DButton from "../ui/animated-3d-button"
import FloatingParticles from "../ui/floating-particles"

export default function LoginPage({ onLoginSuccess, onToggleSignup }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    setTimeout(() => {
      if (email && password) {
        onLoginSuccess({
          id: Math.random().toString(36).substr(2, 9),
          email,
          walletAddress: "0x" + Math.random().toString(16).substr(2, 40),
          balance: Math.floor(Math.random() * 10000) + 100,
          joinDate: new Date().toISOString(),
        })
      } else {
        setError("Please fill in all fields")
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-blue-900 relative overflow-hidden flex items-center justify-center">
      {/* 3D Floating Background Particles */}
      <FloatingParticles color="purple" />

      {/* Soft Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="rounded-3xl p-10 md:p-12 border border-purple-500/30 bg-black/40 backdrop-blur-xl shadow-[0_0_50px_rgba(128,0,255,0.3)] transform hover:scale-[1.01] transition duration-300">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-300 to-purple-500 drop-shadow-lg">
              REX TOKEN
            </h1>
            <h2 className="text-xl font-semibold text-purple-200">Secure Login</h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-400 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* 3D Login Button */}
            <Animated3DButton
              disabled={loading}
              onClick={handleLogin}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-[0_10px_25px_rgba(100,0,255,0.4)] hover:shadow-[0_15px_35px_rgba(100,0,255,0.6)] transition-transform active:scale-95"
            >
              {loading ? "Connecting..." : "Login to REX Token"}
            </Animated3DButton>
          </form>

          <div className="mt-8 text-center border-t border-purple-600/20 pt-6">
            <p className="text-purple-300 text-sm">
              Don't have an account?{' '}
              <button onClick={onToggleSignup} className="text-blue-400 font-semibold hover:text-purple-300 transition">
                Sign Up
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-purple-300/40 text-xs mt-8">Demo credentials work for testing</p>
      </div>
    </div>
  )
}