import { useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight, ShoppingCart, ShieldCheck, Sparkles, Sofa } from 'lucide-react'

interface FurnitureItem {
  id: number
  name: string
  category: string
  priceUSD: string
  priceRIVR: string
  description: string
  image: string
  badge?: string
}

export default function DamroShowcase() {
  const containerRef = useRef<HTMLDivElement>(null)

  const items: FurnitureItem[] = [
    {
      id: 1,
      name: 'Elysian Velvet Sofa',
      category: 'Living Room',
      priceUSD: '$1,499',
      priceRIVR: '1,850 RIVR',
      description: 'Plush velvet comfort in a striking architectural silhouette. Designed for luxury, crafted for ultimate relaxation.',
      image: '/elysian_sofa.png',
      badge: 'Bestseller',
    },
    {
      id: 2,
      name: 'Monarch Oak Dining Table',
      category: 'Dining Room',
      priceUSD: '$2,199',
      priceRIVR: '2,700 RIVR',
      description: 'Premium solid white oak table. Beautiful clean lines, natural grain details, and unmatched structural stability.',
      image: '/monarch_table.png',
      badge: 'New Arrival',
    },
    {
      id: 3,
      name: 'Aura Leather Recliner',
      category: 'Living Room',
      priceUSD: '$899',
      priceRIVR: '1,100 RIVR',
      description: 'Ergonomic luxury in deep camel top-grain leather. Advanced reclining system with sleek chrome steel details.',
      image: '/elysian_sofa.png', // fallback or reuse beautiful sofa
      badge: 'Limited Edition',
    },
    {
      id: 4,
      name: 'Zen Minimalist Platform Bed',
      category: 'Bedroom',
      priceUSD: '$1,799',
      priceRIVR: '2,200 RIVR',
      description: 'Japanese zen-style low-profile platform bed with sustainable oak frame and organic cotton headboard cushioning.',
      image: '/monarch_table.png', // fallback or reuse beautiful table
      badge: 'Premium Tier',
    },
  ]


  const handleScroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = 360
      const target = containerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount)
      containerRef.current.scrollTo({
        left: target,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="furniture-showcase" className="w-full bg-[#f9fafb] py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[rgba(30,50,90,0.03)] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-100/20 blur-[120px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-12 relative z-10">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 w-fit">
            <Sparkles className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
            <span className="text-[12px] font-semibold text-[rgba(30,50,90,0.9)] uppercase tracking-wider">
              Damro × RIVR Vault Integration
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-normal text-[#1F2937] tracking-tight leading-none">
            Liquidity Meets <span className="font-semibold text-[rgba(30,50,90,0.9)]">Comfort</span>
          </h2>
          <p className="text-base text-[#4B5563] max-w-xl">
            Redeem your RIVR smart vault yields directly for ultra-premium Damro furniture, transforming rigid digital assets into exquisite physical luxury.
          </p>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-3 mt-6 md:mt-0">
          <button
            onClick={() => handleScroll('left')}
            className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:scale-95 transition-all shadow-sm cursor-pointer"
            aria-label="Previous items"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:scale-95 transition-all shadow-sm cursor-pointer"
            aria-label="Next items"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={containerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              className="flex-shrink-0 w-[300px] sm:w-[340px] md:w-[380px] bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-blue-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group/card"
              whileHover={{ y: -6 }}
            >
              {/* Product Image Area */}
              <div className="relative h-[240px] bg-[#f3f4f6] overflow-hidden flex items-center justify-center p-6">
                {item.badge && (
                  <span className="absolute top-4 left-4 z-10 text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-white/90 text-[rgba(30,50,90,0.9)] backdrop-blur-md rounded-full shadow-sm">
                    {item.badge}
                  </span>
                )}
                
                {/* Visual Accent */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-100/50 to-transparent pointer-events-none" />

                <motion.img
                  src={item.image}
                  alt={item.name}
                  className="max-h-[180px] max-w-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover/card:scale-105"
                />
              </div>

              {/* Product Info Area */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-medium tracking-wider text-gray-400">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Certified Warranty</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-800 tracking-tight group-hover/card:text-[rgba(30,50,90,0.9)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-col gap-4 mt-2">
                  {/* Prices */}
                  <div className="flex items-baseline justify-between border-t border-gray-100 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">Retail Value</span>
                      <span className="text-2xl font-bold text-gray-900">{item.priceUSD}</span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] text-blue-500 uppercase tracking-wider font-semibold">Vault Redeem</span>
                      <span className="text-lg font-bold text-[rgba(30,50,90,0.95)] bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">
                        {item.priceRIVR}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <button className="flex-1 py-3 px-4 rounded-xl bg-[rgba(30,50,90,0.85)] hover:bg-[rgba(30,50,90,1)] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer group/btn">
                      <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
                      <span>Redeem Yield</span>
                    </button>
                    <button className="p-3 rounded-xl border border-gray-200 hover:border-[rgba(30,50,90,0.5)] hover:bg-gray-50 text-gray-600 transition-colors cursor-pointer">
                      <Sofa className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
