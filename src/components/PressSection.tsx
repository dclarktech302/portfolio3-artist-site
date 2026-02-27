"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Quote, Star, Download, ExternalLink, Newspaper } from "lucide-react";

const quotes = [
  {
    text: "Nova Eclipse is the most exciting new voice in contemporary music. A genre-defining talent that comes once in a generation.",
    source: "Rolling Stone",
    color: "from-red-500 to-orange-500",
  },
  {
    text: "Technically brilliant and emotionally devastating. The kind of artist that makes you rediscover why music matters.",
    source: "Pitchfork",
    color: "from-purple-500 to-indigo-500",
  },
  {
    text: "Boundary-pushing, sonically adventurous, and utterly captivating. Nova Eclipse is writing the future of sound.",
    source: "NME",
    color: "from-cyan-400 to-blue-500",
  },
];

const awards = [
  { year: "2024", title: "Best New Artist", org: "Grammy Awards", icon: "🏆" },
  { year: "2024", title: "Breakthrough Album", org: "BET Music Awards", icon: "🎵" },
  { year: "2023", title: "Artist of the Year", org: "Soul Train Awards", icon: "⭐" },
  { year: "2023", title: "Best Electronic Album", org: "MTV VMAs", icon: "🎬" },
  { year: "2023", title: "Producer of the Year", org: "Producer's Guild", icon: "🎛️" },
  { year: "2022", title: "Rising Star Award", org: "Billboard Music Awards", icon: "📈" },
];

const pressFeatures = [
  { outlet: "Rolling Stone", date: "Jan 2024", headline: "Nova Eclipse Is Rewriting the Rules of Neo-Soul", url: "#" },
  { outlet: "Pitchfork", date: "Nov 2023", headline: "Best Albums of 2023: Neon Genesis Leads the Pack", url: "#" },
  { outlet: "The Guardian", date: "Sep 2023", headline: "The Sound of Tomorrow, Available Today", url: "#" },
  { outlet: "NPR Music", date: "Aug 2023", headline: "First Listen: 'Chromatic Pulse' is the Song of the Year", url: "#" },
  { outlet: "Complex", date: "Jul 2023", headline: "10 Artists Changing the Music Landscape in 2023", url: "#" },
  { outlet: "FADER", date: "Jun 2023", headline: "Nova Eclipse's Parallax EP Is a Revelation", url: "#" },
];

export default function PressSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="press" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(255,45,120,0.05)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-yellow-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Press & Recognition
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Critical <span className="gradient-text">Acclaim</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            What the world is saying — from major publications to global award stages.
          </p>
        </motion.div>

        {/* Press quotes */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {quotes.map((quote, i) => (
            <motion.div
              key={quote.source}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass rounded-3xl p-6 border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors"
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${quote.color}`}
                style={{ opacity: 0.04 }}
              />
              <Quote
                className={`w-8 h-8 mb-4 bg-gradient-to-br ${quote.color}`}
                style={{ color: "transparent", WebkitBackgroundClip: "text", backgroundClip: "text" }}
              />
              <p className="text-white/80 leading-relaxed text-sm mb-5 italic">
                &ldquo;{quote.text}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className={`h-0.5 flex-1 bg-gradient-to-r ${quote.color} opacity-40`} />
                <span className="font-black text-white/60 text-sm">{quote.source}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two-column: Awards + Press Features */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              Awards & Nominations
            </h3>
            <div className="space-y-3">
              {awards.map((award, i) => (
                <motion.div
                  key={`${award.title}-${i}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                  className="flex items-center gap-4 p-4 glass rounded-2xl border border-white/5 hover:border-yellow-500/20 transition-colors group"
                >
                  <div className="text-2xl">{award.icon}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm">{award.title}</p>
                    <p className="text-white/40 text-xs">{award.org}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className="w-3 h-3 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-white/30 text-xs mt-0.5">{award.year}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Press features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <Newspaper className="w-6 h-6 text-pink-400" />
              Press Features
            </h3>
            <div className="space-y-3">
              {pressFeatures.map((feature, i) => (
                <motion.a
                  key={i}
                  href={feature.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.08 }}
                  className="flex items-start gap-4 p-4 glass rounded-2xl border border-white/5 hover:border-pink-500/20 transition-colors group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(255,45,120,0.15)" }}
                  >
                    <Newspaper className="w-4 h-4 text-pink-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-black text-white text-sm">{feature.outlet}</span>
                      <span className="text-white/30 text-xs">·</span>
                      <span className="text-white/30 text-xs">{feature.date}</span>
                    </div>
                    <p className="text-white/60 text-sm leading-snug line-clamp-2 group-hover:text-white/80 transition-colors">
                      {feature.headline}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-pink-400 transition-colors shrink-0 mt-0.5" />
                </motion.a>
              ))}
            </div>

            {/* Press kit download */}
            <motion.a
              href="#"
              onClick={(e) => e.preventDefault()}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="mt-5 flex items-center justify-center gap-3 py-4 rounded-2xl border border-dashed border-white/20 hover:border-pink-500/40 text-white/50 hover:text-white transition-all group"
            >
              <Download className="w-5 h-5 group-hover:text-pink-400 transition-colors" />
              <span className="font-semibold">Download Full Press Kit (PDF)</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
