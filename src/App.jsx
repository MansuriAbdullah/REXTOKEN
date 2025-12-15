"use client"

import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
import LoginPage from "./components/auth/login-page"
import SignupPage from "./components/auth/signup-page"
import Dashboard from "./components/dashboard/dashboard"
import Home from "./components/dashboard/pages/home"

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showSignup, setShowSignup] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  // const router = useRouter()

  useEffect(() => {
    const user = localStorage.getItem("goldencrypto_user")
    if (user) {
      setIsLoggedIn(true)
      setCurrentUser(JSON.parse(user))
    }
  }, [])

  const handleLogin = (userData) => {
    localStorage.setItem("goldencrypto_user", JSON.stringify(userData))
    setCurrentUser(userData)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    localStorage.removeItem("goldencrypto_user")
    setCurrentUser(null)
    setIsLoggedIn(false)
  }

  if (isLoggedIn && currentUser) {
    return <Dashboard user={currentUser} onLogout={handleLogout} />
  }

  return showSignup ? (
    <Home />
    // <SignupPage onSignupSuccess={handleLogin} onToggleLogin={() => setShowSignup(false)} />
  ) : (
    <LoginPage onLoginSuccess={handleLogin} onToggleSignup={() => setShowSignup(true)} />
  )
}
