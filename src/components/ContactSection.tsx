"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Instagram, Twitter, Youtube, Send, CheckCircle, Music2, Mic, Calendar } from "lucide-react";

const inquiryTypes = [
  { icon: <Mic className="w-4 h-4" />, label: "Booking / Live Show" },
  { icon: <Music2 className="w-4 h-4" />, label: "Collaboration" },
  { icon: <Calendar className="w-4 h-4" />, label: "Record Label / A&R" },
  { icon: <Mail className="w-4 h-4" />, label: "General Inquiry" },
];

const socials = [
  { icon: <Instagram className="w-5 h-5" />, label: "Instagram", handle: "@novaeclipse", url: "https://instagram.com", color: "#E1306C" },
  { icon: <Twitter className="w-5 h-5" />, label: "Twitter / X", handle: "@novaeclipse", url: "https://twitter.com", color: "#1DA1F2" },
  { icon: <Youtube className="w-5 h-5" />, label: "YouTube", handle: "Nova Eclipse", url: "https://youtube.com", color: "#FF0000" },
  { icon: <Music2 className="w-5 h-5" />, label: "TikTok", handle: "@novaeclipse", url: "https://tiktok.com", color: "#69C9D0" },
];

export default function ContactSection() {
  const [selected, setSelected] = useState(0);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1800));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(168,85,247,0.08)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-pink-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Let&apos;s Create <span className="gradient-text">Together</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Whether you&apos;re booking a show, exploring a collaboration, or representing a label —
            the conversation starts here.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {/* Manager info */}
            <div className="glass rounded-3xl p-6 border border-white/10">
              <h3 className="text-lg font-black text-white mb-4">Management</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">Booking Agent</p>
                  <p className="font-semibold text-white">Marcus Chen</p>
                  <a href="mailto:booking@novaeclipse.com" className="text-pink-400 text-sm hover:text-pink-300 transition-colors">
                    booking@novaeclipse.com
                  </a>
                </div>
                <div className="h-px bg-white/5" />
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">Press & Media</p>
                  <p className="font-semibold text-white">Zara Williams</p>
                  <a href="mailto:press@novaeclipse.com" className="text-pink-400 text-sm hover:text-pink-300 transition-colors">
                    press@novaeclipse.com
                  </a>
                </div>
                <div className="h-px bg-white/5" />
                <div>
                  <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">Label & A&R</p>
                  <p className="font-semibold text-white">Direct Contact</p>
                  <a href="mailto:ar@novaeclipse.com" className="text-pink-400 text-sm hover:text-pink-300 transition-colors">
                    ar@novaeclipse.com
                  </a>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="glass rounded-3xl p-5 border border-green-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Currently Available</span>
              </div>
              <p className="text-white/50 text-sm">Typical response time: <span className="text-white font-medium">24–48 hours</span></p>
              <p className="text-white/30 text-xs mt-1">Booking calendar open for Q3–Q4 2025</p>
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-lg font-black text-white mb-4">Follow the Journey</h3>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 glass rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
                  >
                    <div className="p-1.5 rounded-lg" style={{ color: s.color, background: `${s.color}20` }}>
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">{s.label}</p>
                      <p className="text-white/30 text-xs">{s.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-3xl p-8 border border-white/10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4 border border-green-500/30">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">Message Sent!</h3>
                  <p className="text-white/50 mb-6">
                    Thanks for reaching out. We&apos;ll be in touch within 24–48 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                    className="px-6 py-2.5 rounded-full glass border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-all text-sm font-medium"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-white/60 mb-3">Inquiry Type</p>
                    <div className="grid grid-cols-2 gap-2">
                      {inquiryTypes.map((type, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelected(i)}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                            selected === i
                              ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-purple-500/50 text-white"
                              : "glass border-white/10 text-white/50 hover:text-white hover:border-white/30"
                          }`}
                        >
                          <span className={selected === i ? "text-pink-400" : "text-white/30"}>
                            {type.icon}
                          </span>
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2">Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/60 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white/50 mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/60 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/50 mb-2">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={
                        selected === 0
                          ? "Tell us about the event — date, venue, audience size..."
                          : selected === 1
                          ? "Describe your project and vision..."
                          : selected === 2
                          ? "Introduce your label and what you're looking for..."
                          : "What's on your mind?"
                      }
                      className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-white/20 focus:outline-none focus:border-purple-500/60 transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:opacity-90 disabled:opacity-70 transition-all hover:scale-[1.01] active:scale-[0.99] neon-glow-pink"
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
