"use client";
import { motion } from "framer-motion";
import { Music, Instagram, Twitter, Youtube, ArrowUp } from "lucide-react";

const footerLinks = {
  Navigate: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Music", href: "#music" },
    { label: "Gallery", href: "#gallery" },
    { label: "Videos", href: "#videos" },
  ],
  Resources: [
    { label: "Music Theory", href: "#theory" },
    { label: "Press Kit", href: "#press" },
    { label: "Contact", href: "#contact" },
    { label: "Booking", href: "#contact" },
  ],
  Streaming: [
    { label: "Spotify", href: "https://open.spotify.com" },
    { label: "Apple Music", href: "https://music.apple.com" },
    { label: "SoundCloud", href: "https://soundcloud.com" },
    { label: "Tidal", href: "https://tidal.com" },
  ],
};

const socials = [
  { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com", label: "Instagram" },
  { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
  { icon: <Youtube className="w-5 h-5" />, href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    if (id.startsWith("http")) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to bottom, #0a0a0f, #060609)" }}
      />
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="font-black text-xl tracking-tight gradient-text">NOVA ECLIPSE</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-48 mb-5">
              Multi-genre artist crafting sonic universes where neo-soul meets the future.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-pink-500/40 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/40 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollTo(link.href)}
                        className="text-white/40 hover:text-white text-sm transition-colors"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Marquee divider */}
        <div className="border-t border-white/5 py-6 overflow-hidden mb-6">
          <div className="marquee-inner flex gap-8 text-white/10 text-sm font-bold uppercase tracking-widest">
            {Array(8).fill("NOVA ECLIPSE · NEO-SOUL · ELECTRONIC · JAZZ-FUSION · BROOKLYN · ").map((t, i) => (
              <span key={i} className="shrink-0">{t}</span>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-sm">
            © 2025 Nova Eclipse. All rights reserved. Built with passion.
          </p>
          <div className="flex items-center gap-4 text-white/20 text-sm">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white/50 transition-colors">Terms</a>
            <span>·</span>
            <a href="#" className="hover:text-white/50 transition-colors">Cookie Policy</a>
          </div>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-purple-500/40 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
