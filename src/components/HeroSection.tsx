"use client";
import { motion } from "framer-motion";
import { Play, ChevronDown, Headphones, Music2, Star } from "lucide-react";

const floatingBadges = [
  { icon: <Headphones className="w-4 h-4" />, label: "500K+ Streams", color: "from-pink-500 to-rose-500", delay: 0.8 },
  { icon: <Star className="w-4 h-4" />, label: "Grammy Nominee", color: "from-yellow-400 to-orange-500", delay: 1.0 },
  { icon: <Music2 className="w-4 h-4" />, label: "20+ Releases", color: "from-cyan-400 to-blue-500", delay: 1.2 },
];

export default function HeroSection() {
  const scrollToMusic = () => {
    document.getElementById("music")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient"
    >
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-60" />

      {/* Radial glows */}
      <div className="absolute inset-0 radial-glow-pink pointer-events-none" />
      <div
        className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none float-animation"
        style={{ background: "rgba(255,45,120,0.12)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{
          background: "rgba(168,85,247,0.10)",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(6,182,212,0.06)", animation: "float 10s ease-in-out infinite 2s" }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 pt-24">
        {/* Left: Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-pink-500/30 text-sm text-pink-300 font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
            Now Streaming — &ldquo;Ultraviolet Dreams&rdquo;
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none tracking-tight mb-4"
          >
            <span className="block text-white">NOVA</span>
            <span className="block gradient-text">ECLIPSE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-white/60 max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            Multi-genre artist blending neo-soul, electronic, and jazz-fusion into
            a sonic universe that transcends boundaries.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={scrollToMusic}
              className="group flex items-center gap-3 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg hover:opacity-90 transition-all hover:scale-105 neon-glow-pink"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
              Listen Now
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full glass border border-white/20 text-white font-semibold text-lg hover:border-purple-500/50 transition-all hover:scale-105"
            >
              Book a Session
            </button>
          </motion.div>

          {/* Floating badges */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-8">
            {floatingBadges.map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: badge.delay }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-medium text-white/80"
              >
                <span className={`bg-gradient-to-r ${badge.color} p-1 rounded-full text-white`}>
                  {badge.icon}
                </span>
                {badge.label}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Vinyl / Artist visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, type: "spring", stiffness: 80 }}
          className="flex-shrink-0 relative"
        >
          {/* Outer glow ring */}
          <div
            className="absolute inset-0 rounded-full blur-3xl"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(255,45,120,0.3), rgba(168,85,247,0.3), rgba(6,182,212,0.3), rgba(255,45,120,0.3))",
              transform: "scale(1.3)",
            }}
          />

          {/* Vinyl record */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 spin-slow">
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, #1a1a2e, #16213e, #0f3460, #1a1a2e, #16213e, #0f3460, #1a1a2e)",
                boxShadow: "inset 0 0 40px rgba(0,0,0,0.8), 0 0 60px rgba(168,85,247,0.3)",
              }}
            >
              {/* Grooves */}
              {[0.75, 0.65, 0.55, 0.45].map((scale, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border border-white/5"
                  style={{
                    inset: `${(1 - scale) * 50}%`,
                  }}
                />
              ))}
              {/* Center label */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #ff2d78, #a855f7, #06b6d4)",
                  boxShadow: "0 0 20px rgba(255,45,120,0.5)",
                }}
              >
                <div
                  className="w-20 h-20 rounded-full flex flex-col items-center justify-center text-center"
                  style={{ background: "rgba(0,0,0,0.5)" }}
                >
                  <span className="text-xs font-black text-white leading-none">NOVA</span>
                  <span className="text-[9px] text-white/60 leading-none mt-0.5">ECLIPSE</span>
                  <div className="w-3 h-3 rounded-full bg-white/20 mt-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Now playing card */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="absolute -bottom-4 -right-4 glass-dark rounded-2xl p-4 flex items-center gap-3 min-w-48 border border-white/10"
          >
            <div className="flex gap-0.5 items-end h-8">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  className={`w-1.5 rounded-full bg-gradient-to-t from-pink-500 to-purple-400 bar-${n}`}
                  style={{ height: "60%" }}
                />
              ))}
            </div>
            <div>
              <p className="text-xs text-white/50 font-medium">NOW PLAYING</p>
              <p className="text-sm text-white font-semibold">Ultraviolet Dreams</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/80 transition-colors"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>
    </section>
  );
}
