"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Award, Globe, Mic, Users } from "lucide-react";

const stats = [
  { icon: <Mic className="w-5 h-5" />, value: "500K+", label: "Total Streams" },
  { icon: <Globe className="w-5 h-5" />, value: "42", label: "Countries Reached" },
  { icon: <Users className="w-5 h-5" />, value: "120K+", label: "Followers" },
  { icon: <Award className="w-5 h-5" />, value: "8", label: "Awards Won" },
];

const skills = [
  { label: "Vocals & Songwriting", pct: 96 },
  { label: "Production & Mixing", pct: 88 },
  { label: "Multi-instrument", pct: 82 },
  { label: "Live Performance", pct: 94 },
];

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(168,85,247,0.07)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Main image placeholder */}
              <div
                className="w-full aspect-[3/4] rounded-3xl overflow-hidden relative"
                style={{
                  background:
                    "linear-gradient(135deg, #1a0a2e 0%, #0f1a2e 50%, #0a1628 100%)",
                  border: "1px solid rgba(168,85,247,0.2)",
                }}
              >
                {/* Artistic placeholder with gradients */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 30% 20%, rgba(255,45,120,0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(168,85,247,0.3) 0%, transparent 50%)",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div
                    className="w-32 h-32 rounded-full mb-4"
                    style={{
                      background:
                        "linear-gradient(135deg, #ff2d78, #a855f7, #06b6d4)",
                      boxShadow: "0 0 40px rgba(255,45,120,0.4)",
                    }}
                  />
                  <div className="w-40 h-3 rounded-full bg-white/10 mb-2" />
                  <div className="w-28 h-2 rounded-full bg-white/06" />
                </div>
                {/* Corner accent */}
                <div
                  className="absolute top-4 left-4 w-16 h-16 rounded-2xl"
                  style={{
                    background: "rgba(255,45,120,0.15)",
                    border: "1px solid rgba(255,45,120,0.3)",
                    backdropFilter: "blur(10px)",
                  }}
                />
              </div>

              {/* Floating mini card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -bottom-6 -right-6 glass-dark rounded-2xl p-4 border border-white/10"
              >
                <p className="text-xs text-white/50 font-medium mb-1">GENRE FUSION</p>
                <div className="flex gap-2 flex-wrap">
                  {["Neo-Soul", "Electronic", "Jazz"].map((g) => (
                    <span
                      key={g}
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: "rgba(168,85,247,0.2)",
                        border: "1px solid rgba(168,85,247,0.3)",
                        color: "#c4b5fd",
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Top-left accent badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -top-6 -left-6 glass-dark rounded-2xl p-3 border border-yellow-500/20"
              >
                <p className="text-xs font-bold text-yellow-400">★ Grammy Nominated</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex-1"
          >
            <p className="text-pink-400 font-semibold text-sm uppercase tracking-widest mb-3">
              About the Artist
            </p>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
              Crafting Worlds
              <br />
              <span className="gradient-text">Through Sound</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-5">
              Nova Eclipse is a Brooklyn-based multi-genre artist whose music defies
              classification. With roots in classical piano and jazz improvisation, Nova
              weaves intricate harmonic landscapes into forward-thinking electronic
              production — creating a sound that is both timeless and futuristic.
            </p>
            <p className="text-white/50 leading-relaxed mb-8">
              A graduate of Berklee College of Music with a focus in Contemporary Writing &
              Production, Nova has collaborated with industry heavyweights while maintaining
              an uncompromising artistic vision. Every release is a statement, every
              performance an immersive journey.
            </p>

            {/* Skills */}
            <div className="space-y-4 mb-8">
              {skills.map((skill, i) => (
                <div key={skill.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-white/70 font-medium">{skill.label}</span>
                    <span className="text-white/40">{skill.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.pct}%` } : {}}
                      transition={{ duration: 1.2, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #ff2d78, #a855f7)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="glass rounded-2xl p-4 text-center border border-white/5 hover:border-purple-500/30 transition-colors"
                >
                  <div className="text-pink-400 flex justify-center mb-1">{stat.icon}</div>
                  <div className="text-2xl font-black gradient-text">{stat.value}</div>
                  <div className="text-xs text-white/40 font-medium mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
