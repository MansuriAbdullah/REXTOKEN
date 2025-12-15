"use client"

import { useState } from "react"
import {
  Menu,
  X,
  LogOut,
  Wallet,
  TrendingUp,
  Users,
  Gift,
  BarChart3,
  ShoppingCart,
  FileText,
  DollarSign,
  User,
} from "lucide-react"

import Sidebar from "./sidebar"
import DashboardHome from "./pages/dashboard-home"
import Packages from "./pages/packages"
import KYCPage from "./pages/kyc-page"
import WalletPage from "./pages/wallet-page"
import Downline from "./pages/downline"
import ReferralIncome from "./pages/referral-income"
import LevelIncome from "./pages/level-income"
import Profile from "./pages/profile"
// import Shopping from "./pages/shopping"
import AnimatedParticles from "../../components/ui/animated-particles"

const Dashboard = ({ user, onLogout }) => {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userData, setUserData] = useState(user)

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "packages", label: "Packages", icon: ShoppingCart },
    // { id: "shopping", label: "Shopping", icon: Gift },
    { id: "kyc", label: "KYC", icon: FileText },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "downline", label: "Downline", icon: Users },
    { id: "referral", label: "Referral Income", icon: TrendingUp },
    { id: "level", label: "Level Income", icon: DollarSign },
    { id: "profile", label: "Profile", icon: User },
  ]

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardHome user={userData} />

      case "packages":
        return <Packages />

      case "shopping":
        return <Shopping user={userData} setUser={setUserData} />

      case "kyc":
        return <KYCPage user={userData} />

      case "wallet":
        return <WalletPage user={userData} setUser={setUserData} />

      case "downline":
        return <Downline />

      case "referral":
        return <ReferralIncome />

      case "level":
        return <LevelIncome />

      case "profile":
        return <Profile user={userData} setUser={setUserData} />

      default:
        return <DashboardHome user={userData} />
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden">
      <AnimatedParticles />

      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentPage={currentPage}
        onPageChange={(page) => {
          setCurrentPage(page)
          setSidebarOpen(false)
        }}
        menuItems={menuItems}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="glass border-b border-primary/20 sticky top-0 z-40">
          <div className="flex items-center justify-between h-16 px-4 md:px-8">

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
              >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <h1 className="text-2xl font-bold blue-text">REX TOKEN</h1>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-secondary-light rounded-lg">
                <Wallet size={18} className="text-primary" />
                <span className="text-sm text-foreground/70">Balance:</span>
                <span className="font-bold text-primary">
                  ${userData.balance.toFixed(2)}
                </span>
              </div>

              <button
                onClick={onLogout}
                className="p-2 hover:bg-secondary rounded-lg transition flex items-center gap-2 button-3d"
              >
                <LogOut size={20} />
                <span className="hidden sm:inline text-sm">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default Dashboard