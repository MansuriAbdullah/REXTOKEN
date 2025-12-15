"use client"

export default function Animated3DButton({ children, onClick, className, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-block transition-all duration-300 active:translate-y-1 ${className}`}
      style={{
        transform: "perspective(1000px) rotateX(0deg)",
        boxShadow: "0 8px 0 rgba(0,0,0,0.3), 0 15px 30px rgba(0,0,0,0.2)",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "perspective(1000px) rotateX(5deg) translateY(-5px)"
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "perspective(1000px) rotateX(0deg)"
      }}
    >
      {children}
    </button>
  )
}
