"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { X, ZoomIn, Camera } from "lucide-react";

const galleryItems = [
  {
    id: 1, title: "Neon Genesis Tour – NYC", category: "Live",
    gradient: "from-pink-500 via-purple-600 to-indigo-700",
    span: "col-span-2 row-span-2", aspect: "aspect-square",
  },
  {
    id: 2, title: "Studio Sessions Vol. 3", category: "Studio",
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    span: "col-span-1 row-span-1", aspect: "aspect-square",
  },
  {
    id: 3, title: "Rooftop Acoustic Set", category: "Live",
    gradient: "from-orange-400 via-pink-500 to-rose-600",
    span: "col-span-1 row-span-1", aspect: "aspect-square",
  },
  {
    id: 4, title: "European Tour – Berlin", category: "Tour",
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    span: "col-span-1 row-span-1", aspect: "aspect-square",
  },
  {
    id: 5, title: "Album Art Shoot", category: "Press",
    gradient: "from-violet-500 via-purple-600 to-pink-600",
    span: "col-span-1 row-span-1", aspect: "aspect-square",
  },
  {
    id: 6, title: "Late Night Sessions", category: "Studio",
    gradient: "from-yellow-400 via-orange-500 to-red-500",
    span: "col-span-2 row-span-1", aspect: "aspect-video",
  },
];

const categories = ["All", "Live", "Studio", "Tour", "Press"];

export default function GallerySection() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered =
    filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <section id="gallery" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(6,182,212,0.06)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-cyan-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Visual Story
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Photo <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto mb-8">
            Behind the music — candid moments, live energy, and the creative process.
          </p>

          {/* Filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg"
                    : "glass border border-white/10 text-white/50 hover:text-white hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry-style grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden ${
                  item.id === 1 ? "col-span-2 row-span-2" : ""
                } ${item.id === 6 ? "col-span-2" : ""}`}
                onClick={() => setLightbox(item.id)}
              >
                {/* Image placeholder with gradient */}
                <div
                  className={`w-full ${
                    item.id === 1 ? "aspect-square" : item.id === 6 ? "aspect-video" : "aspect-square"
                  } bg-gradient-to-br ${item.gradient} relative overflow-hidden`}
                >
                  {/* Abstract texture */}
                  <div className="absolute inset-0">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 0%, transparent 50%)",
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 75% 75%, rgba(0,0,0,0.3) 0%, transparent 50%)",
                      }}
                    />
                    {/* Geometric elements */}
                    <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-white/20" />
                    <div className="absolute bottom-8 left-6 w-12 h-12 rounded-full bg-white/10" />
                    <div
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full"
                      style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(4px)" }}
                    />
                    <Camera className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white/30" />
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                    <ZoomIn className="w-8 h-8 text-white" />
                    <div className="text-center px-4">
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
                        style={{
                          background: "rgba(168,85,247,0.4)",
                          color: "#e9d5ff",
                          border: "1px solid rgba(168,85,247,0.5)",
                        }}
                      >
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(16px)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = galleryItems.find((g) => g.id === lightbox);
                if (!item) return null;
                return (
                  <>
                    <div
                      className={`w-full aspect-video bg-gradient-to-br ${item.gradient} relative`}
                    >
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 60%)",
                        }}
                      />
                      <Camera className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-white/20" />
                    </div>
                    <div className="glass-dark p-5 flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-bold text-lg">{item.title}</h3>
                        <p className="text-white/50 text-sm">{item.category}</p>
                      </div>
                      <button
                        onClick={() => setLightbox(null)}
                        className="p-2 rounded-full glass hover:bg-white/10 transition-colors"
                      >
                        <X className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
