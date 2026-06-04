import { useState } from 'react'
import { motion } from 'motion/react'
import { Mail, Phone, MapPin, Send, HelpCircle, MessageSquareShare } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact-section" className="w-full bg-[#f0f0f0] py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[rgba(30,50,90,0.02)] blur-[80px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* Info Column (Left) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(30,50,90,0.05)] border border-[rgba(30,50,90,0.1)] w-fit">
              <MessageSquareShare className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
              <span className="text-[12px] font-semibold text-[rgba(30,50,90,0.9)] uppercase tracking-wider">
                Support & Inquiries
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal text-gray-800 tracking-tight leading-tight">
              Get in touch <br />
              with <span className="font-semibold text-[rgba(30,50,90,0.95)]">DAMRO</span>
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Have questions about physical showroom locations, specific furniture customizations, or RIVR vault yield redemptions? Our specialized support team is here to assist.
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-2xl shadow-sm text-[rgba(30,50,90,0.9)] flex items-center justify-center border border-gray-100">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase font-medium text-gray-400 tracking-wider">Hotline</span>
                <span className="text-lg font-semibold text-gray-800">+1 (800) 555-RIVR</span>
                <span className="text-sm text-gray-500">Mon - Sat: 9 AM - 6 PM</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-2xl shadow-sm text-[rgba(30,50,90,0.9)] flex items-center justify-center border border-gray-100">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase font-medium text-gray-400 tracking-wider">Email</span>
                <span className="text-lg font-semibold text-gray-800">support@damro-rivr.io</span>
                <span className="text-sm text-gray-500">Response within 12 hours</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-2xl shadow-sm text-[rgba(30,50,90,0.9)] flex items-center justify-center border border-gray-100">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase font-medium text-gray-400 tracking-wider">Flagship Hub</span>
                <span className="text-lg font-semibold text-gray-800">Damro Luxury Plaza, Suite 400</span>
                <span className="text-sm text-gray-500">Colombo, Sri Lanka & Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column (Right) */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full bg-white/40 backdrop-blur-xl border border-white/60 p-8 md:p-10 rounded-[2.5rem] shadow-xl flex flex-col gap-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-gray-200/50">
              <h3 className="text-xl font-semibold text-gray-800">Send an Inquiry</h3>
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Encrypted secure channel</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs uppercase font-semibold text-gray-500 tracking-wider pl-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-white/60 focus:bg-white border border-gray-200/70 focus:border-[rgba(30,50,90,0.5)] rounded-2xl px-5 py-3.5 text-sm text-gray-800 focus:outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs uppercase font-semibold text-gray-500 tracking-wider pl-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-white/60 focus:bg-white border border-gray-200/70 focus:border-[rgba(30,50,90,0.5)] rounded-2xl px-5 py-3.5 text-sm text-gray-800 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase font-semibold text-gray-500 tracking-wider pl-1">
                  Message details
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="I would like to inquire about redeeming my RIVR yields for the Monarch Oak Dining Table..."
                  className="w-full bg-white/60 focus:bg-white border border-gray-200/70 focus:border-[rgba(30,50,90,0.5)] rounded-2xl px-5 py-3.5 text-sm text-gray-800 focus:outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={submitted}
                className="w-full py-4 rounded-2xl bg-[rgba(30,50,90,0.85)] hover:bg-[rgba(30,50,90,1)] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 disabled:bg-emerald-600 disabled:shadow-none cursor-pointer"
              >
                {submitted ? (
                  <span>Inquiry Sent Successfully!</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
