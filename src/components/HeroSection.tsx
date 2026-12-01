import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { Lang, UI_TEXT } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Lang;
  onOpenContact: () => void;
}

const useCountUp = (target: number, duration = 1200) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    let raf = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
};

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenContact }) => {
  const t = UI_TEXT[lang];
  const expCount = useCountUp(2, 900);
  const srvCount = useCountUp(6, 1000);
  const prjCount = useCountUp(4, 1100);
  const achCount = useCountUp(5, 1200);
  const actCount = useCountUp(8, 1300);

  return (
    <section id="home" className="pt-6 pb-10">
      {/* Kinetic Aurora Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative h-56 sm:h-72 md:h-80 w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/90 bg-[#050508] shadow-2xl flex items-center justify-center"
      >
        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="./assets/banner.mp4"
          poster="./assets/banner-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* Dark overlay so the headline stays readable */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-linear-to-t from-[#050508]/90 via-transparent to-[#050508]/40" />

        {/* Subtle bottom scanline */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />
      </motion.div>

      {/* Profile Header + Animated Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.35 }}
        className="relative z-10 -mt-10 sm:-mt-14 px-2 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 sm:gap-6">
          <div className="relative group shrink-0">
            <div className="w-24 sm:w-40 aspect-3/4 rounded-2xl overflow-hidden border-4 border-white dark:border-[#09090b] bg-zinc-900 shadow-2xl">
              <img
                src="./assets/avatar/foto-formal.jpg"
                alt="Alvin Kafrawi"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span
              title="Available for Opportunities"
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#09090b]"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Alvin Kafrawi
              </h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium">
                S.Kom
              </span>
            </div>
            <p className="text-sm sm:text-base font-medium text-blue-600 dark:text-blue-400 mt-0.5">
              {t.role}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                {t.location}
              </span>
            </div>
          </div>
        </div>

        {/* 5 Animated Stats Columns */}
        <div className="grid grid-cols-4 gap-3 sm:gap-6 lg:gap-7 pt-2 lg:pt-0 border-t lg:border-t-0 border-zinc-200 dark:border-zinc-800/80">
          {[
            { label: t.stats.services, value: `${srvCount}` },
            { label: t.stats.projects, value: `${prjCount}` },
            { label: t.stats.achievements, value: `${achCount}` },
            { label: t.stats.activities, value: `${actCount}` },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                {stat.label}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5 tabular-nums">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bio Paragraph & Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.48 }}
        className="mt-6 max-w-4xl space-y-3"
      >
        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t.bio}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm">
          <a
            href="mailto:alvinanarchy123@gmail.com"
            className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            alvinanarchy123@gmail.com
          </a>
          <a
            href="https://wa.me/6288987062329"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            088987062329
          </a>
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
          >
            Warung Digital (WD)
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};