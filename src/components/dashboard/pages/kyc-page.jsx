"use client"

import { useState } from "react"
import { Check, Upload } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const KYCPage = ({ user }) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    dateOfBirth: "",
    nationality: "",
    idType: "passport",
    idNumber: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    phoneNumber: "",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const steps = ["Personal Info", "Identity Verification", "Address Verification", "Review"]

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-6">

      {/* Title */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-black">
            KYC Verification
          </span>
        </h2>
        <p className="text-foreground/60">Complete verification to unlock premium features</p>
      </div>

      {/* Progress Steps */}
      <div className="flex justify-between items-center mb-8">
        {steps.map((s, idx) => (
          <div key={idx} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                idx < step
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-[0_0_10px_rgba(128,0,255,0.7)]"
                  : idx === step - 1
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-[0_0_8px_rgba(128,0,255,0.5)]"
                  : "bg-black/20 text-white/60"
              }`}
            >
              {idx < step ? <Check size={20} /> : idx + 1}
            </div>
            <div
              className={`flex-1 h-1 mx-2 rounded transition-all duration-300 ${
                idx < step - 1 ? "bg-purple-500" : "bg-black/20"
              }`}
            ></div>
          </div>
        ))}
      </div>

      {/* KYC Form Card */}
      <div className="glass rounded-2xl p-8 border border-white/20 shadow-[0_0_30px_rgba(128,0,255,0.3)] backdrop-blur-xl">

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-400">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="px-4 py-3 bg-black/20 border border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-white placeholder-white/50"
              />
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className="px-4 py-3 bg-black/20 border border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-white"
              />
              <input
                type="text"
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                placeholder="Nationality"
                className="px-4 py-3 bg-black/20 border border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-white placeholder-white/50"
              />
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Phone Number"
                className="px-4 py-3 bg-black/20 border border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-white placeholder-white/50"
              />
            </div>
          </div>
        )}

        {/* Step 2: Identity Verification */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-400">Identity Verification</h3>
            <div className="space-y-4">
              <select
                name="idType"
                value={formData.idType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
              >
                <option value="passport">Passport</option>
                <option value="national_id">National ID</option>
                <option value="driver_license">Driver License</option>
              </select>
              <input
                type="text"
                name="idNumber"
                value={formData.idNumber}
                onChange={handleChange}
                placeholder="ID Number"
                className="w-full px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder-white/50"
              />
              <div className="border-2 border-dashed border-purple-500 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition">
                <Upload size={32} className="mx-auto text-blue-500 mb-2" />
                <p className="font-semibold text-white mb-1">Upload ID Document</p>
                <p className="text-sm text-white/50">PNG, JPG or PDF (max 10MB)</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Address Verification */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-400">Address Verification</h3>
            <div className="space-y-4">
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street Address"
                className="w-full px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
                />
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                  className="px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
                />
              </div>
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="Zip Code"
                className="w-full px-4 py-3 bg-black/20 border border-purple-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-white/50"
              />
              <div className="border-2 border-dashed border-purple-500 rounded-lg p-8 text-center cursor-pointer hover:border-blue-400 transition">
                <Upload size={32} className="mx-auto text-blue-500 mb-2" />
                <p className="font-semibold text-white mb-1">Upload Address Proof</p>
                <p className="text-sm text-white/50">Bank statement or utility bill</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-400 mb-6">Review Your Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 p-4 bg-black/30 rounded-lg border border-purple-500">
                <div>
                  <p className="text-sm text-white/60">Full Name</p>
                  <p className="font-semibold text-white">{formData.fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Date of Birth</p>
                  <p className="font-semibold text-white">{formData.dateOfBirth}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Nationality</p>
                  <p className="font-semibold text-white">{formData.nationality}</p>
                </div>
                <div>
                  <p className="text-sm text-white/60">Phone</p>
                  <p className="font-semibold text-white">{formData.phoneNumber}</p>
                </div>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500 rounded-lg text-green-500 font-semibold">
                ✓ All information verified successfully
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4 mt-8 pt-8 border-t border-white/20">
          <Animated3DButton
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className={`px-8 py-3 rounded-lg font-bold button-3d ${
              step === 1
                ? "opacity-50 cursor-not-allowed bg-black/30"
                : "border-2 border-blue-500 text-white hover:bg-blue-500/20"
            }`}
          >
            Back
          </Animated3DButton>

          {step < 4 ? (
            <Animated3DButton
              onClick={() => setStep(step + 1)}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg button-3d glow-animation"
            >
              Continue
            </Animated3DButton>
          ) : (
            <Animated3DButton
              onClick={() => alert("KYC submitted successfully!")}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg button-3d glow-animation"
            >
              Submit KYC
            </Animated3DButton>
          )}
        </div>

      </div>
    </div>
  )
}

export default KYCPage
