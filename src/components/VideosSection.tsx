"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Youtube, Eye } from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Ultraviolet Dreams – Official Music Video",
    views: "1.2M",
    duration: "4:02",
    type: "Music Video",
    color: "from-pink-600 via-purple-700 to-indigo-800",
    ytUrl: "https://youtube.com",
    featured: true,
  },
  {
    id: 2,
    title: "Live at Brooklyn Steel – Full Set",
    views: "320K",
    duration: "48:12",
    type: "Live Performance",
    color: "from-cyan-500 via-blue-600 to-violet-700",
    ytUrl: "https://youtube.com",
    featured: false,
  },
  {
    id: 3,
    title: "Making Midnight Frequency – Studio Documentary",
    views: "89K",
    duration: "12:34",
    type: "Behind the Scenes",
    color: "from-orange-400 via-rose-500 to-pink-600",
    ytUrl: "https://youtube.com",
    featured: false,
  },
  {
    id: 4,
    title: "Chromatic Pulse – Lyric Video",
    views: "450K",
    duration: "3:55",
    type: "Lyric Video",
    color: "from-emerald-400 via-teal-500 to-blue-600",
    ytUrl: "https://youtube.com",
    featured: false,
  },
  {
    id: 5,
    title: "Solar Wind – Acoustic Session",
    views: "156K",
    duration: "5:28",
    type: "Acoustic",
    color: "from-yellow-400 via-amber-500 to-orange-600",
    ytUrl: "https://youtube.com",
    featured: false,
  },
];

const typeColors: Record<string, string> = {
  "Music Video": "rgba(255,45,120,0.3)",
  "Live Performance": "rgba(6,182,212,0.3)",
  "Behind the Scenes": "rgba(251,191,36,0.3)",
  "Lyric Video": "rgba(16,185,129,0.3)",
  "Acoustic": "rgba(168,85,247,0.3)",
};
const typeTextColors: Record<string, string> = {
  "Music Video": "#fb7185",
  "Live Performance": "#22d3ee",
  "Behind the Scenes": "#fbbf24",
  "Lyric Video": "#34d399",
  "Acoustic": "#c4b5fd",
};

export default function VideosSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const featured = videos[0];
  const rest = videos.slice(1);

  return (
    <section id="videos" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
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
          <p className="text-rose-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Visuals
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Watch & <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Music videos, live performances, and behind-the-scenes content — the full visual universe.
          </p>
        </motion.div>

        {/* Featured video */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mb-8 rounded-3xl overflow-hidden cursor-pointer group"
          onMouseEnter={() => setHoveredId(featured.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <a href={featured.ytUrl} target="_blank" rel="noopener noreferrer">
            <div
              className={`w-full aspect-video bg-gradient-to-br ${featured.color} relative`}
            >
              {/* Abstract visual texture */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(0,0,0,0.4) 0%, transparent 60%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Play button */}
                <motion.div
                  animate={hoveredId === featured.id ? { scale: 1.1 } : { scale: 1 }}
                  className="relative"
                >
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-2xl">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-white/10 pulse-ring" />
                </motion.div>
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: "rgba(255,0,0,0.8)" }}
                >
                  <Youtube className="w-3 h-3" />
                  FEATURED
                </span>
              </div>

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-end justify-between">
                  <div>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 inline-block"
                      style={{
                        background: typeColors[featured.type],
                        color: typeTextColors[featured.type],
                        border: `1px solid ${typeColors[featured.type]}`,
                      }}
                    >
                      {featured.type}
                    </span>
                    <h3 className="text-2xl font-black text-white">{featured.title}</h3>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-white/70 text-sm mb-1">
                      <Eye className="w-4 h-4" />
                      {featured.views} views
                    </div>
                    <p className="text-white/40 text-sm">{featured.duration}</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </motion.div>

        {/* Video grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {rest.map((video, i) => (
            <motion.a
              key={video.id}
              href={video.ytUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredId(video.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`w-full aspect-video bg-gradient-to-br ${video.color} relative overflow-hidden`}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12) 0%, transparent 60%)",
                  }}
                />

                {/* Play icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={hoveredId === video.id ? { scale: 1.15, opacity: 1 } : { scale: 1, opacity: 0.8 }}
                    className="w-12 h-12 rounded-full bg-black/40 backdrop-blur flex items-center justify-center border border-white/20"
                  >
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </motion.div>
                </div>

                {/* Duration */}
                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-xs text-white font-medium bg-black/60">
                  {video.duration}
                </div>
              </div>

              <div className="p-3 glass border-t border-white/5">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full mb-1.5 inline-block"
                  style={{
                    background: typeColors[video.type],
                    color: typeTextColors[video.type],
                  }}
                >
                  {video.type}
                </span>
                <h4 className="text-sm font-semibold text-white leading-tight mb-1 line-clamp-2">
                  {video.title}
                </h4>
                <div className="flex items-center gap-1 text-white/40 text-xs">
                  <Eye className="w-3 h-3" />
                  {video.views} views
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* YouTube channel link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full glass border border-red-500/30 text-white font-semibold hover:border-red-500/60 hover:bg-red-500/10 transition-all group"
          >
            <Youtube className="w-5 h-5 text-red-400 group-hover:text-red-300" />
            Subscribe on YouTube
            <span className="text-white/30 text-sm">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
