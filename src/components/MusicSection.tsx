"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Pause, SkipForward, SkipBack, Volume2, Heart, Share2, ExternalLink } from "lucide-react";

const tracks = [
  {
    id: 1,
    title: "Ultraviolet Dreams",
    album: "Neon Genesis",
    duration: "3:42",
    genre: "Neo-Soul / Electronic",
    color: "from-pink-500 to-purple-600",
    plays: "148K",
    spotify: "https://open.spotify.com",
    apple: "https://music.apple.com",
    year: "2024",
  },
  {
    id: 2,
    title: "Midnight Frequency",
    album: "Neon Genesis",
    duration: "4:18",
    genre: "Jazz-Fusion",
    color: "from-cyan-400 to-blue-600",
    plays: "92K",
    spotify: "https://open.spotify.com",
    apple: "https://music.apple.com",
    year: "2024",
  },
  {
    id: 3,
    title: "Chromatic Pulse",
    album: "Neon Genesis",
    duration: "3:55",
    genre: "Electronic / R&B",
    color: "from-orange-400 to-pink-500",
    plays: "210K",
    spotify: "https://open.spotify.com",
    apple: "https://music.apple.com",
    year: "2024",
  },
  {
    id: 4,
    title: "Solar Wind",
    album: "Parallax EP",
    duration: "5:02",
    genre: "Ambient / Neo-Soul",
    color: "from-green-400 to-teal-500",
    plays: "67K",
    spotify: "https://open.spotify.com",
    apple: "https://music.apple.com",
    year: "2023",
  },
  {
    id: 5,
    title: "Fractured Light",
    album: "Parallax EP",
    duration: "3:29",
    genre: "Electronic",
    color: "from-yellow-400 to-orange-500",
    plays: "83K",
    spotify: "https://open.spotify.com",
    apple: "https://music.apple.com",
    year: "2023",
  },
];

const streamingLinks = [
  { name: "Spotify", color: "#1DB954", href: "https://open.spotify.com" },
  { name: "Apple Music", color: "#FC3C44", href: "https://music.apple.com" },
  { name: "SoundCloud", color: "#FF5500", href: "https://soundcloud.com" },
  { name: "Tidal", color: "#00FFFF", href: "https://tidal.com" },
  { name: "YouTube Music", color: "#FF0000", href: "https://music.youtube.com" },
];

export default function MusicSection() {
  const [activeTrack, setActiveTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [volume, setVolume] = useState(75);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const track = tracks[activeTrack];

  return (
    <section id="music" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-1/2 left-0 w-96 h-96 rounded-full blur-3xl pointer-events-none -translate-y-1/2"
        style={{ background: "rgba(255,45,120,0.06)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-pink-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Discography
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Latest <span className="gradient-text">Music</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            From intimate neo-soul ballads to high-energy electronic anthems — every track is a portal.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Player */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 glass rounded-3xl p-6 border border-white/10 flex flex-col gap-6"
          >
            {/* Album art */}
            <div className="relative">
              <div
                className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${track.color} flex items-center justify-center relative overflow-hidden`}
              >
                {/* Abstract art */}
                <div className="absolute inset-0 opacity-40">
                  <div
                    className="absolute w-full h-full rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), transparent 60%)",
                    }}
                  />
                  <div
                    className="absolute w-3/4 h-3/4 rounded-full top-1/4 left-1/4"
                    style={{
                      background:
                        "radial-gradient(circle at 70% 70%, rgba(0,0,0,0.4), transparent 60%)",
                    }}
                  />
                </div>
                {/* Vinyl center */}
                <div className="relative w-20 h-20 rounded-full bg-black/40 flex items-center justify-center border border-white/20">
                  <div className="w-4 h-4 rounded-full bg-white/30" />
                </div>
              </div>
              {/* Play indicator */}
              {playing && (
                <div className="absolute top-3 right-3 flex gap-0.5 items-end h-6 glass rounded-lg px-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className={`w-1 rounded-full bg-white bar-${n}`}
                      style={{ height: "60%" }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Track info */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-black text-white">{track.title}</h3>
                <p className="text-white/50 text-sm">{track.album} · {track.year}</p>
                <span
                  className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{
                    background: "rgba(168,85,247,0.2)",
                    color: "#c4b5fd",
                    border: "1px solid rgba(168,85,247,0.3)",
                  }}
                >
                  {track.genre}
                </span>
              </div>
              <button
                onClick={() => toggleLike(track.id)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    liked.has(track.id) ? "fill-pink-500 text-pink-500" : "text-white/40"
                  }`}
                />
              </button>
            </div>

            {/* Progress bar */}
            <div>
              <input
                type="range"
                min={0}
                max={100}
                defaultValue={30}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white/30 mt-1">
                <span>1:08</span>
                <span>{track.duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <button className="p-2 hover:text-white text-white/40 transition-colors">
                <SkipBack className="w-5 h-5" />
              </button>
              <button
                onClick={() => setPlaying(!playing)}
                className={`w-14 h-14 rounded-full bg-gradient-to-br ${track.color} flex items-center justify-center hover:scale-110 transition-all neon-glow-pink`}
              >
                {playing ? (
                  <Pause className="w-6 h-6 text-white fill-white" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                )}
              </button>
              <button className="p-2 hover:text-white text-white/40 transition-colors">
                <SkipForward className="w-5 h-5" />
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-white/40 shrink-0" />
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1 cursor-pointer"
              />
            </div>

            {/* Streaming links */}
            <div>
              <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-3">
                Stream On
              </p>
              <div className="flex flex-wrap gap-2">
                {streamingLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass border border-white/10 text-xs font-medium text-white/70 hover:text-white hover:border-white/30 transition-all"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: s.color }}
                    />
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Track list */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="lg:col-span-3 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-white">Latest Releases</h3>
              <span className="text-sm text-white/40">{tracks.length} tracks</span>
            </div>

            {tracks.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                onClick={() => { setActiveTrack(i); setPlaying(true); }}
                className={`track-card relative group flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border ${
                  activeTrack === i
                    ? "bg-white/10 border-purple-500/40"
                    : "glass border-white/5 hover:border-white/20 hover:bg-white/5"
                }`}
              >
                {/* Track number / play indicator */}
                <div className="w-10 h-10 rounded-xl relative overflow-hidden shrink-0">
                  <div
                    className={`w-full h-full bg-gradient-to-br ${t.color} flex items-center justify-center`}
                  >
                    {activeTrack === i && playing ? (
                      <div className="flex gap-0.5 items-end h-5">
                        {[1, 2, 3].map((n) => (
                          <div
                            key={n}
                            className={`w-1 rounded-full bg-white bar-${n}`}
                            style={{ height: "60%" }}
                          />
                        ))}
                      </div>
                    ) : (
                      <span className="text-white font-bold text-sm">{i + 1}</span>
                    )}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate">{t.title}</p>
                  <p className="text-sm text-white/40 truncate">{t.genre}</p>
                </div>

                <div className="hidden sm:flex items-center gap-3 text-white/30 text-sm">
                  <span>{t.plays} plays</span>
                </div>

                <div className="flex items-center gap-3 text-white/40 text-sm">
                  <span>{t.duration}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLike(t.id); }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart
                      className={`w-4 h-4 ${liked.has(t.id) ? "fill-pink-500 text-pink-500" : ""}`}
                    />
                  </button>
                  <a
                    href={t.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Share2 className="w-4 h-4 hover:text-white transition-colors" />
                  </a>
                </div>
              </motion.div>
            ))}

            {/* Full discography link */}
            <a
              href="https://open.spotify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 py-3.5 rounded-2xl glass border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all font-medium"
            >
              View Full Discography
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
