"use client"

import { X } from "lucide-react"
import { ChartColumn, ShoppingCart, Gift, FileText } from "lucide-react"

export const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: ChartColumn },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "offers", label: "Offers", icon: Gift },
  { id: "reports", label: "Reports", icon: FileText }
]


const Sidebar = ({ isOpen, onClose, currentPage, onPageChange, menuItems }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative w-64 h-screen glass bg-card-bg border-r border-primary/20 
        transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Header */}
        <div className="p-6 border-b border-primary/20 flex items-center justify-between">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Menu
          </h2>

          <button
            onClick={onClose}
            className="md:hidden hover:bg-secondary rounded-lg p-2 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-6 space-y-2 overflow-y-auto max-h-[calc(100vh-100px)]">
          {menuItems.map(({ id, label, icon: Icon }) => {
            const isActive = currentPage === id

            return (
              <button
                key={id}
                onClick={() => onPageChange(id)}
                className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                ${
                  isActive
                    ? "bg-primary/20 text-primary font-semibold border border-primary/40 shadow-gold"
                    : "text-foreground/70 hover:bg-secondary-light hover:text-primary"
                }`}
              >
                {/* Active Left Indicator */}
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-primary rounded-r-lg"></span>
                )}

                {/* Icon */}
                {typeof Icon === "string" ? (
                  <div className="w-5 h-5">👤</div>
                ) : (
                  <Icon size={20} />
                )}

                <span>{label}</span>
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
