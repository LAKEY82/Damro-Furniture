import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'

export default function Navbar() {
  const menuItems = [
    { label: 'Ecosystem', hasDropdown: false },
    { label: 'Economics', hasDropdown: true },
    { label: 'Developers', hasDropdown: false },
    { label: 'Governance', hasDropdown: true },
  ]

  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-10">
      {/* Left Side (hidden spacer for centering) */}
      <div className="flex-1 hidden md:block" />

      {/* Center Menu */}
      <ul className="hidden md:flex items-center gap-8 text-[rgb(45,45,45)] font-normal text-sm">
        {menuItems.map((item) => (
          <li
            key={item.label}
            className="cursor-pointer hover:opacity-70 transition-opacity flex items-center gap-1 group"
          >
            <span>{item.label}</span>
            {item.hasDropdown && (
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            )}
          </li>
        ))}
      </ul>

      {/* Mobile Logo */}
      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-[rgba(30,50,90,0.9)]">
          RIVR
        </span>
      </div>

      {/* Right side - Damro Logo */}
      <div className="flex-1 flex justify-end">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-1.5 bg-white/60 backdrop-blur-md px-5 py-2 rounded-full border border-white/30 shadow-sm cursor-pointer select-none"
        >
          <span className="font-extrabold tracking-widest text-base md:text-lg text-[rgba(30,50,90,0.9)] font-sans">
            DAMRO
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
        </motion.div>
      </div>
    </nav>
  )
}
