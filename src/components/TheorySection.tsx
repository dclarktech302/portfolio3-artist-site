"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, BookOpen, Music, Lightbulb, Headphones, Youtube, Globe } from "lucide-react";

const resources = [
  {
    category: "Theory & Education",
    color: "from-violet-500 to-purple-600",
    borderColor: "rgba(168,85,247,0.3)",
    glowColor: "rgba(168,85,247,0.1)",
    icon: <BookOpen className="w-5 h-5" />,
    items: [
      {
        name: "musictheory.net",
        description: "Interactive lessons on scales, chords, intervals & sight-reading",
        url: "https://www.musictheory.net",
        badge: "Free",
        badgeColor: "#10b981",
      },
      {
        name: "teoria.com",
        description: "Ear training, music reading exercises & theory tutorials",
        url: "https://www.teoria.com",
        badge: "Free",
        badgeColor: "#10b981",
      },
      {
        name: "Hooktheory",
        description: "Analyze chord progressions of 100K+ popular songs",
        url: "https://www.hooktheory.com",
        badge: "Freemium",
        badgeColor: "#f59e0b",
      },
      {
        name: "Adam Neely on YouTube",
        description: "Deep-dive music theory explanations for modern artists",
        url: "https://www.youtube.com/@AdamNeely",
        badge: "YouTube",
        badgeColor: "#ef4444",
      },
    ],
  },
  {
    category: "Production & Mixing",
    color: "from-pink-500 to-rose-600",
    borderColor: "rgba(255,45,120,0.3)",
    glowColor: "rgba(255,45,120,0.1)",
    icon: <Headphones className="w-5 h-5" />,
    items: [
      {
        name: "Produce Like A Pro",
        description: "In-depth mixing, mastering & production tutorials",
        url: "https://www.producelikeapro.com",
        badge: "Freemium",
        badgeColor: "#f59e0b",
      },
      {
        name: "SoundOnSound",
        description: "Professional audio production magazine & online library",
        url: "https://www.soundonsound.com",
        badge: "Magazine",
        badgeColor: "#a855f7",
      },
      {
        name: "Splice Blog",
        description: "Production tips, sample usage guides, and artist interviews",
        url: "https://splice.com/blog",
        badge: "Free",
        badgeColor: "#10b981",
      },
      {
        name: "iZotope Learning Center",
        description: "Mastering and mixing resources from industry-leading plugin makers",
        url: "https://www.izotope.com/en/learn",
        badge: "Free",
        badgeColor: "#10b981",
      },
    ],
  },
  {
    category: "Inspiration & Community",
    color: "from-cyan-400 to-blue-600",
    borderColor: "rgba(6,182,212,0.3)",
    glowColor: "rgba(6,182,212,0.1)",
    icon: <Lightbulb className="w-5 h-5" />,
    items: [
      {
        name: "SoundBetter",
        description: "Connect with top session musicians, producers & mix engineers",
        url: "https://soundbetter.com",
        badge: "Pro Network",
        badgeColor: "#6366f1",
      },
      {
        name: "Bandcamp",
        description: "Discover independent artists & support direct music sales",
        url: "https://bandcamp.com",
        badge: "Community",
        badgeColor: "#14b8a6",
      },
      {
        name: "r/WeAreTheMusicMakers",
        description: "Thriving community for producers, songwriters & artists",
        url: "https://reddit.com/r/WeAreTheMusicMakers",
        badge: "Community",
        badgeColor: "#14b8a6",
      },
      {
        name: "MusicRadar",
        description: "Gear reviews, production tutorials & industry news",
        url: "https://www.musicradar.com",
        badge: "News",
        badgeColor: "#8b5cf6",
      },
    ],
  },
  {
    category: "Score & Notation",
    color: "from-emerald-400 to-green-600",
    borderColor: "rgba(16,185,129,0.3)",
    glowColor: "rgba(16,185,129,0.1)",
    icon: <Music className="w-5 h-5" />,
    items: [
      {
        name: "MuseScore",
        description: "Free professional music notation software used by millions",
        url: "https://musescore.org",
        badge: "Free",
        badgeColor: "#10b981",
      },
      {
        name: "noteflight.com",
        description: "Cloud-based score writing and sharing platform",
        url: "https://www.noteflight.com",
        badge: "Freemium",
        badgeColor: "#f59e0b",
      },
      {
        name: "IMSLP / Petrucci Library",
        description: "Public domain sheet music library — 750,000+ scores",
        url: "https://imslp.org",
        badge: "Free",
        badgeColor: "#10b981",
      },
      {
        name: "Sheet Music Plus",
        description: "World's largest digital & print sheet music catalog",
        url: "https://www.sheetmusicplus.com",
        badge: "Store",
        badgeColor: "#f97316",
      },
    ],
  },
];

const featuredTools = [
  { name: "Ableton Live", desc: "Industry-standard DAW", icon: "🎛️", url: "https://www.ableton.com" },
  { name: "Logic Pro", desc: "Professional Mac DAW", icon: "🍎", url: "https://www.apple.com/logic-pro/" },
  { name: "Splice", desc: "Sample library & collab", icon: "🔊", url: "https://splice.com" },
  { name: "Native Instruments", desc: "Instruments & effects", icon: "🎹", url: "https://www.native-instruments.com" },
  { name: "Antares Auto-Tune", desc: "Vocal processing", icon: "🎤", url: "https://www.antarestech.com" },
  { name: "Waves Plugins", desc: "Mixing & mastering", icon: "🌊", url: "https://www.waves.com" },
];

export default function TheorySection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="theory" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(168,85,247,0.04)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-violet-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Knowledge Hub
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Music Theory &<br />
            <span className="gradient-text">Creative Resources</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            Handpicked resources I personally use and recommend — from theory fundamentals to
            advanced production techniques. Grow your craft.
          </p>
        </motion.div>

        {/* Resource categories */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {resources.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + ci * 0.12 }}
              className="glass rounded-3xl p-6 border"
              style={{
                borderColor: cat.borderColor,
                background: `linear-gradient(135deg, ${cat.glowColor} 0%, rgba(0,0,0,0) 100%)`,
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`p-2.5 rounded-xl bg-gradient-to-br ${cat.color} text-white`}
                >
                  {cat.icon}
                </div>
                <h3 className="text-lg font-black text-white">{cat.category}</h3>
              </div>

              {/* Links */}
              <div className="space-y-3">
                {cat.items.map((item, ii) => (
                  <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + ci * 0.12 + ii * 0.06 }}
                    className="flex items-start gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="mt-0.5 text-white/30 group-hover:text-white/60 transition-colors">
                      {item.url.includes("youtube") ? (
                        <Youtube className="w-4 h-4" />
                      ) : (
                        <Globe className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-white text-sm group-hover:text-purple-300 transition-colors">
                          {item.name}
                        </span>
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            background: `${item.badgeColor}25`,
                            color: item.badgeColor,
                            border: `1px solid ${item.badgeColor}40`,
                          }}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-white/40 text-xs mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors mt-0.5 shrink-0" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Favorite tools marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-center text-white/30 text-sm font-medium uppercase tracking-widest mb-5">
            Studio Arsenal
          </p>
          <div className="overflow-hidden">
            <div className="marquee-inner flex gap-6">
              {[...featuredTools, ...featuredTools].map((tool, i) => (
                <a
                  key={i}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3 hover:border-purple-500/30 transition-colors shrink-0"
                >
                  <span className="text-2xl">{tool.icon}</span>
                  <div>
                    <p className="text-white font-semibold text-sm whitespace-nowrap">{tool.name}</p>
                    <p className="text-white/40 text-xs whitespace-nowrap">{tool.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
