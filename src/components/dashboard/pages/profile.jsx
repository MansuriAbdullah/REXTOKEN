"use client"

import { useState } from "react"
import { Mail, Calendar, Wallet, Edit2 } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"

const Profile = ({ user, setUser }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(user)

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
    setUser(editData)
    setIsEditing(false)
    alert("Profile updated successfully!")
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
            My Profile
          </span>
        </h2>
        <p className="text-foreground/60">Manage your account information</p>
      </div>

      {/* Profile Header */}
      <div className="glass rounded-2xl p-8 border border-primary/20">
        <div className="flex items-end justify-between mb-6">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-bold text-background">
              {user.fullName?.[0] || "U"}
            </div>
            <div>
              <h3 className="text-3xl font-bold text-foreground">{editData.fullName || "User"}</h3>
              <p className="text-foreground/60">{editData.email}</p>
            </div>
          </div>
          <Animated3DButton
            onClick={() => setIsEditing(!isEditing)}
            className="px-6 py-3 bg-gradient-to-r from-primary/30 to-accent/20 border border-primary/50 text-primary font-semibold rounded-lg hover:from-primary/50 hover:to-accent/30 transition button-3d flex items-center gap-2"
          >
            <Edit2 size={18} />
            {isEditing ? "Cancel" : "Edit"}
          </Animated3DButton>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-secondary-light rounded-lg">
            <p className="text-xs text-foreground/60 mb-1">Account Balance</p>
            <p className="text-2xl font-bold text-primary">${user.balance.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-secondary-light rounded-lg">
            <p className="text-xs text-foreground/60 mb-1">Join Date</p>
            <p className="text-sm font-bold text-accent">{new Date(user.joinDate).toLocaleDateString()}</p>
          </div>
          <div className="p-4 bg-secondary-light rounded-lg">
            <p className="text-xs text-foreground/60 mb-1">Total Referrals</p>
            <p className="text-2xl font-bold text-accent-dim">5</p>
          </div>
          <div className="p-4 bg-secondary-light rounded-lg">
            <p className="text-xs text-foreground/60 mb-1">KYC Status</p>
            <p className="text-sm font-bold text-success">Verified</p>
          </div>
        </div>
      </div>

      {/* Information */}
      {isEditing ? (
        <div className="glass rounded-2xl p-8 border border-primary/20 space-y-6">
          <h3 className="text-2xl font-bold text-primary">Edit Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="fullName"
              value={editData.fullName}
              onChange={handleChange}
              placeholder="Full Name"
              className="px-4 py-3 bg-input-bg border border-border rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition text-foreground placeholder-foreground/30"
            />
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleChange}
              placeholder="Email"
              className="px-4 py-3 bg-input-bg border border-border rounded-lg focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition text-foreground placeholder-foreground/30"
            />
          </div>
          <div className="flex justify-end gap-4 pt-4 border-t border-primary/20">
            <Animated3DButton
              onClick={() => setIsEditing(false)}
              className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition font-bold button-3d"
            >
              Cancel
            </Animated3DButton>
            <Animated3DButton
              onClick={handleSave}
              className="px-6 py-3 bg-gradient-to-r from-primary to-accent-dim text-background font-bold rounded-lg button-3d glow-animation"
            >
              Save Changes
            </Animated3DButton>
          </div>
        </div>
      ) : (
        <div className="glass rounded-2xl p-8 border border-primary/20">
          <h3 className="text-2xl font-bold text-primary mb-6">Account Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-secondary-light rounded-lg">
              <Mail className="text-primary flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-foreground/60">Email Address</p>
                <p className="font-semibold text-foreground">{editData.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-secondary-light rounded-lg">
              <Wallet className="text-primary flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-foreground/60">Wallet Address</p>
                <p className="font-semibold text-foreground text-xs">{editData.walletAddress}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-secondary-light rounded-lg">
              <Calendar className="text-primary flex-shrink-0" size={24} />
              <div>
                <p className="text-sm text-foreground/60">Member Since</p>
                <p className="font-semibold text-foreground">
                  {new Date(editData.joinDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security */}
      <div className="glass rounded-2xl p-8 border border-primary/20">
        <h3 className="text-2xl font-bold text-primary mb-6">Security Settings</h3>
        <div className="space-y-4">
          <div className="p-4 bg-secondary-light rounded-lg flex justify-between items-center">
            <div>
              <p className="font-semibold text-foreground">Password</p>
              <p className="text-sm text-foreground/60">Change your password regularly</p>
            </div>
            <Animated3DButton className="px-4 py-2 border border-primary/50 text-primary rounded-lg hover:bg-primary/10 transition font-bold button-3d">
              Change
            </Animated3DButton>
          </div>
          <div className="p-4 bg-secondary-light rounded-lg flex justify-between items-center">
            <div>
              <p className="font-semibold text-foreground">Two-Factor Authentication</p>
              <p className="text-sm text-foreground/60">Add an extra layer of security</p>
            </div>
            <button className="px-4 py-2 bg-success/20 text-success rounded-lg font-bold cursor-pointer">
              Enabled
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
