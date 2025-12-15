"use client"

import { ShoppingCart, Star, Zap } from "lucide-react"
import Animated3DButton from "../../../components/ui/animated-3d-button"
import { useState } from "react"

const Shopping = ({ user, setUser }) => {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  const products = [
    {
      id: 1,
      name: "Bitcoin Starter Pack",
      price: 49.99,
      description: "Perfect for beginners",
      rating: 4.8,
      reviews: 245,
      icon: "₿",
    },
    {
      id: 2,
      name: "Ethereum Bundle",
      price: 79.99,
      description: "Popular choice",
      rating: 4.9,
      reviews: 512,
      icon: "Ξ",
    },
    {
      id: 3,
      name: "DeFi Trader Pro",
      price: 199.99,
      description: "Advanced tools included",
      rating: 4.7,
      reviews: 189,
      icon: "⚡",
    },
    {
      id: 4,
      name: "NFT Creator Suite",
      price: 149.99,
      description: "Create & mint NFTs",
      rating: 4.6,
      reviews: 342,
      icon: "🎨",
    },
    {
      id: 5,
      name: "Trading Bot License",
      price: 299.99,
      description: "30-day access",
      rating: 4.9,
      reviews: 418,
      icon: "🤖",
    },
    {
      id: 6,
      name: "Security Audit",
      price: 89.99,
      description: "Wallet protection",
      rating: 5.0,
      reviews: 156,
      icon: "🔒",
    },
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const checkout = () => {
    const total = cart.reduce((sum, item) => sum + item.price, 0)
    if (total <= user.balance) {
      setUser({ ...user, balance: user.balance - total })
      alert(`Purchase successful! New balance: $${(user.balance - total).toFixed(2)}`)
      setCart([])
      setShowCart(false)
    } else {
      alert("Insufficient balance!")
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
              Crypto Marketplace
            </span>
          </h2>
          <p className="text-foreground/60">Exclusive products and services</p>
        </div>
        <button
          onClick={() => setShowCart(!showCart)}
          className="relative px-6 py-3 bg-gradient-to-r from-primary to-accent-dim text-background font-bold rounded-lg button-3d glow-animation"
        >
          <ShoppingCart className="inline mr-2" size={20} />
          Cart ({cart.length})
        </button>
      </div>

      {showCart && (
        <div className="glass rounded-2xl p-6 border border-primary/20 mb-8">
          <h3 className="text-2xl font-bold text-primary mb-4">Shopping Cart</h3>
          {cart.length === 0 ? (
            <p className="text-foreground/60">Your cart is empty</p>
          ) : (
            <>
              <div className="space-y-3 mb-6">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-secondary-light rounded-lg">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-foreground/50">${item.price.toFixed(2)}</p>
                    </div>
                    <button onClick={() => removeFromCart(idx)} className="text-error hover:text-red-400 transition">
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="border-t border-primary/20 pt-4 mb-4">
                <div className="flex justify-between mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-primary">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-sm text-foreground/60 mb-4">Your Balance: ${user.balance.toFixed(2)}</p>
              </div>
              <Animated3DButton
                onClick={checkout}
                disabled={cartTotal > user.balance}
                className={`w-full py-3 rounded-lg font-bold button-3d ${
                  cartTotal > user.balance
                    ? "bg-gray-600 cursor-not-allowed opacity-50"
                    : "bg-gradient-to-r from-primary to-accent-dim text-background glow-animation"
                }`}
              >
                Complete Purchase
              </Animated3DButton>
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="glass rounded-2xl p-6 border border-primary/20 hover:border-primary/50 transition group shine-effect"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{product.icon}</span>
              <Zap size={20} className="text-primary opacity-0 group-hover:opacity-100 transition" />
            </div>

            <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
            <p className="text-sm text-foreground/60 mb-4">{product.description}</p>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.floor(product.rating) ? "fill-primary text-primary" : "text-foreground/30"}
                  />
                ))}
              </div>
              <span className="text-xs text-foreground/60">({product.reviews})</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
              <Animated3DButton
                onClick={() => addToCart(product)}
                className="px-4 py-2 bg-gradient-to-r from-primary/30 to-accent/20 border border-primary/50 text-primary font-semibold rounded-lg hover:from-primary/50 hover:to-accent/30 transition button-3d"
              >
                Add
              </Animated3DButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shopping
