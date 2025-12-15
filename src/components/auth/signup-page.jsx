"use client"

import { useState } from "react"
import Animated3DButton from "../ui/animated-3d-button"
import FloatingParticles from "../ui/floating-particles"

export default function SignupPage({ onSignupSuccess, onToggleLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    setTimeout(() => {
      onSignupSuccess({
        id: Math.random().toString(36).substr(2, 9),
        fullName: formData.fullName,
        email: formData.email,
        walletAddress: "0x" + Math.random().toString(16).substr(2, 40),
        balance: 0,
        joinDate: new Date().toISOString(),
      })
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900 to-blue-900 relative overflow-hidden flex items-center justify-center">
      {/* Floating Glow Particles */}
      <FloatingParticles color="blue" />

      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-transparent blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="rounded-3xl p-10 md:p-12 border border-purple-500/30 bg-black/40 backdrop-blur-xl shadow-[0_0_50px_rgba(80,0,200,0.3)] transform hover:scale-[1.01] transition duration-300">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-300 to-purple-500 drop-shadow-lg">
              CREATE
            </h1>
            <h2 className="text-xl font-semibold text-purple-200">REX TOKEN ACCOUNT</h2>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-300 mb-2">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-black/50 border border-purple-600/40 rounded-xl focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition text-purple-100 placeholder-purple-400/40 shadow-inner"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-400 rounded-lg">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* 3D Signup Button */}
            <Animated3DButton
              disabled={loading}
              onClick={handleSignup}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-[0_10px_25px_rgba(100,0,255,0.4)] hover:shadow-[0_15px_35px_rgba(100,0,255,0.6)] transition-transform active:scale-95"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Animated3DButton>
          </form>

          <div className="mt-8 text-center border-t border-purple-600/20 pt-6">
            <p className="text-purple-300 text-sm">
              Already have an account?{' '}
              <button onClick={onToggleLogin} className="text-blue-400 font-semibold hover:text-purple-300 transition">
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
