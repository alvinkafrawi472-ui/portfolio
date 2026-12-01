import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Moon,
  Sun,
  Globe,
  Check,
  Heart,
  SmilePlus,
  MessageSquare,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowRight,
  Sparkles,
  GraduationCap,
  CheckCircle2,
  Mail,
  Phone,
  FileText,
  Quote,
  Award,
  Layers,
  X,
  Send,
  Flame,
  Star,
  ShieldCheck,
} from 'lucide-react';
import {
  Lang,
  UI_TEXT,
  SKILLS_SERVICES,
  PROJECTS,
  WORK_EXPERIENCES,
  EDUCATION_DATA,
  ACHIEVEMENTS,
  ACTIVITIES_GALLERY,
  TESTIMONIALS,
  ROADMAP_ITEMS,
  GalleryItem,
  ProjectData,
} from './data/portfolioData';
import { SkillMockup } from './components/SkillMockup';
import { HeroSection } from './components/HeroSection';
import {
  GalleryLightbox,
  CommentDrawer,
  CommentEntry,
  ProjectDetailModal,
  CommandPalette,
  ContactModal,
} from './components/Overlays';

const EMOJI_PRESETS = ['❤️', '👍', '🔥', '🚀', '✨', '👏', '🤩', '💯', '😍', '🙏', '🎉', '💡'];

export function App() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState<Lang>('en');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Skill overflow popover
  const [openSkillPopover, setOpenSkillPopover] = useState<string | null>(null);

  // Project interactions
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [commentProject, setCommentProject] = useState<ProjectData | null>(null);
  const [emojiPickerFor, setEmojiPickerFor] = useState<string | null>(null);
  const [emojiSearch, setEmojiSearch] = useState('');
  const [likes, setLikes] = useState<Record<string, { count: number; liked: boolean }>>(() => {
    const saved = localStorage.getItem('alvin_portfolio_likes');
    if (saved) return JSON.parse(saved);
    return Object.fromEntries(PROJECTS.map((p) => [p.id, { count: p.initialLikes, liked: false }]));
  });
  const [reactions, setReactions] = useState<Record<string, Record<string, number>>>(() => {
    const saved = localStorage.getItem('alvin_portfolio_reactions');
    return saved ? JSON.parse(saved) : {};
  });
  const [commentsMap, setCommentsMap] = useState<Record<string, CommentEntry[]>>(() => {
    const saved = localStorage.getItem('alvin_portfolio_comments');
    return saved ? JSON.parse(saved) : {};
  });

  // Experience & Education accordions
  const [expandedWork, setExpandedWork] = useState<Record<string, boolean>>({
    'warung-digital': true,
    'pkl-sbr': false,
    'bem-peka': false,
  });
  const [eduExpanded, setEduExpanded] = useState(true);

  // Achievements expand
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  // Lightbox
  const [lightbox, setLightbox] = useState<{ items: GalleryItem[]; index: number } | null>(null);

  // Roadmap / Lounge / Legal modals
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [loungeOpen, setLoungeOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<string | null>(null);

  // Guestbook in Lounge
  const [guestMessages, setGuestMessages] = useState<{ id: string; name: string; text: string; time: string }[]>(() => {
    const saved = localStorage.getItem('alvin_lounge_messages');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'g1',
            name: 'Alvin Kafrawi',
            text: 'Welcome to my portfolio lounge! Feel free to leave a note or explore my IoT, Web, and Android projects.',
            time: 'Host',
          },
        ];
  });
  const [guestName, setGuestName] = useState('');
  const [guestText, setGuestText] = useState('');

  // Testimonial likes
  const [tLikes, setTLikes] = useState<Record<string, boolean>>({});

  // Live local clock (WITA - Asia/Makassar)
  const [localTime, setLocalTime] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const t = UI_TEXT[lang];

  const triggerToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  // Theme sync
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [dark]);

  // Clock & scroll listener
  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Makassar',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setLocalTime(`${now} WITA`);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const iv = setInterval(updateClock, 1000);

    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll);

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearInterval(iv);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Persist localStorage
  useEffect(() => {
    localStorage.setItem('alvin_portfolio_likes', JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem('alvin_portfolio_reactions', JSON.stringify(reactions));
  }, [reactions]);

  useEffect(() => {
    localStorage.setItem('alvin_portfolio_comments', JSON.stringify(commentsMap));
  }, [commentsMap]);

  useEffect(() => {
    localStorage.setItem('alvin_lounge_messages', JSON.stringify(guestMessages));
  }, [guestMessages]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleLike = (projectId: string) => {
    setLikes((prev) => {
      const cur = prev[projectId] || { count: 0, liked: false };
      return {
        ...prev,
        [projectId]: {
          count: cur.liked ? Math.max(0, cur.count - 1) : cur.count + 1,
          liked: !cur.liked,
        },
      };
    });
  };

  const addReaction = (projectId: string, emoji: string) => {
    setReactions((prev) => {
      const proj = prev[projectId] || {};
      return {
        ...prev,
        [projectId]: {
          ...proj,
          [emoji]: (proj[emoji] || 0) + 1,
        },
      };
    });
    setEmojiPickerFor(null);
    setEmojiSearch('');
  };

  const addComment = (projectId: string, text: string) => {
    const entry: CommentEntry = {
      id: Date.now().toString(),
      author: 'Visitor',
      text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setCommentsMap((prev) => ({
      ...prev,
      [projectId]: [...(prev[projectId] || []), entry],
    }));
    triggerToast(lang === 'en' ? 'Comment added!' : 'Komentar ditambahkan!');
  };

  const handleToggleTheme = () => {
    setDark((d) => {
      const next = !d;
      triggerToast(next ? t.themeSwitchedDark : t.themeSwitchedLight);
      return next;
    });
  };

  const handleSelectLang = (nextLang: Lang) => {
    setLang(nextLang);
    setLangMenuOpen(false);
    triggerToast(UI_TEXT[nextLang].langSwitched);
  };

  const displayedProjects = showAllProjects ? PROJECTS : PROJECTS.slice(0, 3);
  const displayedAchievements = showAllAchievements ? ACHIEVEMENTS : ACHIEVEMENTS.slice(0, 3);

  return (
    <div
      className="min-h-screen bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors duration-300"
      onClick={() => {
        if (langMenuOpen) setLangMenuOpen(false);
        if (openSkillPopover) setOpenSkillPopover(null);
        if (emojiPickerFor) setEmojiPickerFor(null);
      }}
    >
      {/* Top Toast Notification (matches frame 00:05) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16, x: 16 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -12, x: 16 }}
            className="fixed top-16 right-4 sm:right-6 z-50 px-4 py-2.5 rounded-xl bg-white dark:bg-[#16161b] border border-zinc-200 dark:border-zinc-800 shadow-2xl flex items-center gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-100"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/70 bg-white/80 dark:bg-[#09090b]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Left: Monogram + Nav links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToId('home')}
              className="flex items-center gap-2 group cursor-pointer"
              aria-label="Alvin Kafrawi Home"
            >
              {/* Sleek geometric monogram matching reference */}
              <svg
                viewBox="0 0 36 36"
                className="w-7 h-7 text-zinc-900 dark:text-white transition-transform duration-300 group-hover:scale-105"
                fill="none"
              >
                <path
                  d="M7 28L14.5 8H20L12.5 28H7Z"
                  fill="currentColor"
                />
                <path
                  d="M17.5 18L24.5 8H30L22 18.5L30.5 28H24.5L17.5 18Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            <nav className="hidden md:flex items-center gap-5 text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
              <button
                onClick={() => scrollToId('home')}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.home}
              </button>
              <button
                onClick={() => scrollToId('projects')}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.projects}
              </button>
              <button
                onClick={() => scrollToId('achievements')}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.achievements}
              </button>
              <button
                onClick={() => scrollToId('activities')}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.activities}
              </button>
              <button
                onClick={() => setRoadmapOpen(true)}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.roadmap}
              </button>
              <button
                onClick={() => setLoungeOpen(true)}
                className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {t.nav.lounge}
              </button>
            </nav>
          </div>

          {/* Right: Command Search + Theme Toggle + Language Dropdown */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t.searchPlaceholder}</span>
            </button>
            <button
              onClick={() => setCmdOpen(true)}
              className="sm:hidden p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={handleToggleTheme}
              className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
              aria-label="Toggle theme"
            >
              {dark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setLangMenuOpen((o) => !o)}
                className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer flex items-center gap-1"
                aria-label="Switch language"
              >
                <Globe className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-36 rounded-xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-zinc-800 shadow-2xl p-1.5 z-50"
                  >
                    <button
                      onClick={() => handleSelectLang('en')}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition cursor-pointer ${
                        lang === 'en'
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                      }`}
                    >
                      <span className="flex items-center gap-2">🇺🇸 English</span>
                      {lang === 'en' && <Check className="w-3.5 h-3.5 text-blue-500" />}
                    </button>
                    <button
                      onClick={() => handleSelectLang('id')}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition cursor-pointer ${
                        lang === 'id'
                          ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                      }`}
                    >
                      <span className="flex items-center gap-2">🇮🇩 Indonesia</span>
                      {lang === 'id' && <Check className="w-3.5 h-3.5 text-blue-500" />}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        {/* 1. HERO + PROFILE + STATS */}
        <HeroSection lang={lang} onOpenContact={() => setContactOpen(true)} />

        {/* 2. SKILLS & SERVICES (3x2 Grid with mockups + skill level + +N popover) */}
        <section id="skills" className="py-14 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t.skillsHeading}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              {t.skillsSub}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SKILLS_SERVICES.map((skill, idx) => {
              const badgeStyles =
                skill.badgeTone === 'amber'
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                  : skill.badgeTone === 'emerald'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                  : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';

              const BadgeIcon =
                skill.badgeTone === 'amber'
                  ? Flame
                  : skill.badgeTone === 'emerald'
                  ? ShieldCheck
                  : Star;

              return (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="relative rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 p-4 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm"
                >
                  <div>
                    <SkillMockup type={skill.mockupType} />

                    <div className="mt-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${badgeStyles}`}
                      >
                        <BadgeIcon className="w-3 h-3" />
                        {skill.badge[lang]}
                      </span>

                      <h3 className="text-base font-semibold text-zinc-900 dark:text-white mt-2.5">
                        {skill.title[lang]}
                      </h3>
                      <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 mt-1.5">
                        {skill.description[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Skill Tags + Interactive +N Popover (matches frame 00:11-00:12) */}
                  <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center gap-1.5 relative">
                    {skill.skills.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}

                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() =>
                          setOpenSkillPopover((prev) => (prev === skill.id ? null : skill.id))
                        }
                        className="px-2 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-600 transition cursor-pointer"
                      >
                        +{skill.extraSkills.length}
                      </button>

                      <AnimatePresence>
                        {openSkillPopover === skill.id && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.96 }}
                            className="absolute bottom-8 left-0 w-44 rounded-xl bg-white dark:bg-[#18181d] border border-zinc-200 dark:border-zinc-700/80 shadow-2xl p-2.5 z-30"
                          >
                            <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 mb-1.5 px-1">
                              More Skills
                            </div>
                            <ul className="space-y-1">
                              {skill.extraSkills.map((extra) => (
                                <li
                                  key={extra}
                                  className="flex items-center gap-2 px-1.5 py-1 rounded-md text-xs text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/70"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                  <span>{extra}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 3. SHOWCASE OF MY BEST WORKS */}
        <section id="projects" className="py-14 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-10"
          >
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white inline-flex flex-col items-center">
              <span className="relative inline-flex items-center gap-2">
                {t.projectsHeadingPrefix}
                <Sparkles className="w-5 h-5 text-amber-400 animate-sparkle" />
              </span>
              <span>{t.projectsHeadingSuffix}</span>
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2.5 leading-relaxed">
              {t.projectsSub}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedProjects.map((project, idx) => {
              const likeState = likes[project.id] || { count: project.initialLikes, liked: false };
              const projReactions = reactions[project.id] || {};
              const commentCount = (commentsMap[project.id] || []).length;
              const filteredEmojis = emojiSearch.trim()
                ? EMOJI_PRESETS
                : EMOJI_PRESETS;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 overflow-visible flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm"
                >
                  {/* Top Clickable Preview */}
                  <div className="p-4 pb-0">
                    <div
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-16/10 w-full rounded-xl overflow-hidden bg-zinc-950 border border-zinc-200 dark:border-zinc-800 cursor-pointer"
                    >
                      <img
                        src={project.coverImage}
                        alt={project.title[lang]}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                        <span className="text-[11px] font-medium text-white bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/15">
                          {project.screenshots.length} Screenshots
                        </span>
                        <span className="text-[11px] font-medium text-white bg-blue-600 px-2.5 py-1 rounded-full">
                          {t.viewDetails}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
                        {project.subtitle[lang]}
                      </div>
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="text-base font-semibold text-zinc-900 dark:text-white mt-1 hover:text-blue-500 transition-colors cursor-pointer"
                      >
                        {project.title[lang]}
                      </h3>
                      <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 mt-1.5 line-clamp-3">
                        {project.description[lang]}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-700 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
                      >
                        +{project.extraTags.length}
                      </button>
                    </div>

                    {/* Active Emoji Pills */}
                    {Object.keys(projReactions).length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {Object.entries(projReactions).map(([emoji, cnt]) => (
                          <button
                            key={emoji}
                            onClick={() => addReaction(project.id, emoji)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs text-zinc-800 dark:text-zinc-200 cursor-pointer"
                          >
                            <span>{emoji}</span>
                            <span className="text-[11px] font-medium">{cnt}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom Action Bar (Like + Emoji Picker + Comment + Link) */}
                  <div className="mt-4 px-4 py-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 relative">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleLike(project.id)}
                        className={`inline-flex items-center gap-1.5 transition cursor-pointer ${
                          likeState.liked
                            ? 'text-rose-500 font-medium'
                            : 'hover:text-zinc-900 dark:hover:text-white'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${likeState.liked ? 'fill-rose-500' : ''}`}
                        />
                        <span>{likeState.count}</span>
                      </button>

                      {/* Emoji Reaction Picker Trigger */}
                      <div className="relative" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() =>
                            setEmojiPickerFor((prev) =>
                              prev === project.id ? null : project.id
                            )
                          }
                          className="p-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
                          aria-label="Add reaction"
                        >
                          <SmilePlus className="w-3.5 h-3.5" />
                        </button>

                        <AnimatePresence>
                          {emojiPickerFor === project.id && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 8, scale: 0.95 }}
                              className="absolute bottom-8 left-0 w-56 rounded-xl bg-white dark:bg-[#16161b] border border-zinc-200 dark:border-zinc-700 shadow-2xl p-2.5 z-40"
                            >
                              <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-2">
                                <Search className="w-3 h-3 text-zinc-400" />
                                <input
                                  type="text"
                                  value={emojiSearch}
                                  onChange={(e) => setEmojiSearch(e.target.value)}
                                  placeholder="Search"
                                  className="w-full bg-transparent text-xs focus:outline-none text-zinc-900 dark:text-white"
                                />
                              </div>
                              <div className="text-[10px] text-zinc-400 mb-1.5 px-1">
                                Frequently Used
                              </div>
                              <div className="grid grid-cols-6 gap-1">
                                {filteredEmojis.map((em) => (
                                  <button
                                    key={em}
                                    onClick={() => addReaction(project.id, em)}
                                    className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-base transition cursor-pointer"
                                  >
                                    {em}
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setCommentProject(project)}
                        className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{commentCount}</span>
                      </button>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="p-1 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
                        title={t.viewDetails}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setSelectedProject(PROJECTS[0])}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
            >
              <span>{t.viewAllProjects}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* 4. WORK EXPERIENCE (Accordion + Highlighted pills + Photo Gallery + Lightbox) */}
        <section id="experience" className="py-12 sm:py-16 border-t border-zinc-200/70 dark:border-zinc-800/60">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            {t.workHeading}
          </h2>

          <div className="space-y-4">
            {WORK_EXPERIENCES.map((exp) => {
              const isOpen = !!expandedWork[exp.id];
              return (
                <div
                  key={exp.id}
                  className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() =>
                      setExpandedWork((prev) => ({ ...prev, [exp.id]: !prev[exp.id] }))
                    }
                    className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="w-11 h-11 rounded-xl object-cover shrink-0 ring-1 ring-black/5 dark:ring-white/10 shadow-sm"
                        />
                      ) : (
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${exp.logoGradient} text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md`}
                        >
                          {exp.logoText}
                        </div>
                      )}
                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white">
                          {exp.role[lang]}
                        </h3>
                        <div className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
                          {exp.company}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                          <span>📅 {exp.period[lang]}</span>
                          <span>📍 {exp.location}</span>
                          <span>💼 {exp.type[lang]}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-zinc-400 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 pt-2 border-t border-zinc-100 dark:border-zinc-800/70 space-y-5">
                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                              {t.contributionsLabel}
                            </div>
                            <ul className="space-y-2.5">
                              {exp.contributions[lang].map((c, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500 mt-2 shrink-0" />
                                  <span>
                                    {c.text}
                                    {c.highlight && (
                                      <span className="px-1.5 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-400 font-medium text-xs mx-0.5">
                                        {c.highlight}
                                      </span>
                                    )}
                                    {c.suffix}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-3">
                              {t.galleryLabel}
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              {exp.gallery.map((img, gIdx) => (
                                <button
                                  key={img.src + gIdx}
                                  onClick={() => setLightbox({ items: exp.gallery, index: gIdx })}
                                  className="group relative aspect-[16/10] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-200 dark:border-zinc-800 cursor-pointer"
                                >
                                  <img
                                    src={img.src}
                                    alt={img.title[lang]}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                                    <span className="text-[10px] text-white font-medium truncate">
                                      {img.title[lang]}
                                    </span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. EDUCATION (Accordion with GPA badge) */}
        <section id="education" className="py-10 sm:py-12 border-t border-zinc-200/70 dark:border-zinc-800/60">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            {t.educationHeading}
          </h2>

          <div className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 overflow-hidden">
            <button
              onClick={() => setEduExpanded((e) => !e)}
              className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition cursor-pointer"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shrink-0 overflow-hidden p-1">
                  <img
                    src="./assets/logos/stmik.png"
                    alt="STMIK Syaikh Zainuddin NW Anjani"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-white">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <div className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
                    {EDUCATION_DATA.degree[lang]}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                    <span>📅 {EDUCATION_DATA.period}</span>
                    <span>📍 {EDUCATION_DATA.location}</span>
                  </div>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                      GPA: {EDUCATION_DATA.gpa}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-zinc-400 shrink-0">
                {eduExpanded ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {eduExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 pt-3 border-t border-zinc-100 dark:border-zinc-800/70 space-y-4">
                    <ul className="space-y-2">
                      {EDUCATION_DATA.highlights[lang].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                      {EDUCATION_DATA.gallery.map((g, idx) => (
                        <button
                          key={g.src}
                          onClick={() => setLightbox({ items: EDUCATION_DATA.gallery, index: idx })}
                          className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 cursor-pointer"
                        >
                          <img
                            src={g.src}
                            alt={g.title[lang]}
                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 6. ACHIEVEMENTS & CERTIFICATES */}
        <section id="achievements" className="py-12 sm:py-16 border-t border-zinc-200/70 dark:border-zinc-800/60">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6">
            {t.achievementsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedAchievements.map((ach, idx) => {
              const allAsGallery: GalleryItem[] = ACHIEVEMENTS.map((a) => ({
                src: a.image,
                title: a.title,
                date: a.date,
                location: a.issuer,
                caption: a.category,
              }));

              return (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -3 }}
                  onClick={() => setLightbox({ items: allAsGallery, index: idx })}
                  className="group rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 overflow-hidden cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700 transition-all shadow-sm"
                >
                  <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                    <img
                      src={ach.image}
                      alt={ach.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-emerald-600/90 text-white text-[10px] font-semibold tracking-wide backdrop-blur-sm">
                      {ach.category[lang]}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white line-clamp-1">
                      {ach.title[lang]}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                      <span className="truncate">{ach.issuer}</span>
                      <span className="shrink-0 ml-2">{ach.date}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7 text-center">
            <button
              onClick={() => setShowAllAchievements((v) => !v)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
            >
              <span>{showAllAchievements ? t.showLessAchievements : t.viewAllAchievements}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* 7. ACTIVITIES & MILESTONES GALLERY (from GALERY KEGIATAN) */}
        <section id="activities" className="py-12 sm:py-16 border-t border-zinc-200/70 dark:border-zinc-800/60">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t.activitiesHeading}
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1.5">
              {t.activitiesSub}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ACTIVITIES_GALLERY.map((act, idx) => (
              <motion.button
                key={act.src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setLightbox({ items: ACTIVITIES_GALLERY, index: idx })}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 border border-zinc-200 dark:border-zinc-800 cursor-pointer text-left"
              >
                <img
                  src={act.src}
                  alt={act.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                  <div className="text-[11px] font-semibold text-white line-clamp-1">
                    {act.title[lang]}
                  </div>
                  <div className="text-[10px] text-zinc-300 truncate">{act.date}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* 8. WHAT THEY SAY (Testimonials matching frames 00:45-00:48) */}
        <section id="testimonials" className="py-12 sm:py-16 border-t border-zinc-200/70 dark:border-zinc-800/60">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {t.testimonialsHeading}
            </h2>
            <Quote className="w-6 h-6 text-zinc-400 fill-zinc-400/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item, idx) => {
              const liked = !!tLikes[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800/90 p-5 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <Quote className="w-6 h-6 text-zinc-300 dark:text-zinc-700" />
                    <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {item.quote[lang]}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-full ${item.accent} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                      >
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-zinc-900 dark:text-white truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                          {item.role[lang]}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setTLikes((p) => ({ ...p, [item.id]: !p[item.id] }))}
                      className={`inline-flex items-center gap-1 text-xs cursor-pointer transition ${
                        liked ? 'text-rose-500' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-500' : ''}`} />
                      <span>{item.likes + (liked ? 1 : 0)}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 9. BOTTOM CTA & LIVE CLOCK (exact match to frames 00:47-00:49) */}
        <section className="py-16 sm:py-20 text-center border-t border-zinc-200/70 dark:border-zinc-800/60">
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            {t.ctaEyebrow}
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mt-2">
            {t.ctaHeading}
          </h2>

          <div className="mt-6">
            <button
              onClick={() => setContactOpen(true)}
              className="px-6 py-2.5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs sm:text-sm font-semibold hover:opacity-90 transition shadow-lg cursor-pointer"
            >
              {t.ctaButton}
            </button>
          </div>

          <div className="mt-6 text-xs text-zinc-500 dark:text-zinc-400">
            {t.localTimeLabel}{' '}
            <span className="font-semibold text-zinc-800 dark:text-zinc-200 tabular-nums">
              {localTime}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-center gap-4 text-zinc-500 dark:text-zinc-400">
            <a
              href="mailto:alvinanarchy123@gmail.com"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/6288987062329"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition"
              title="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setRoadmapOpen(true)}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
              title="Career Roadmap"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLoungeOpen(true)}
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition cursor-pointer"
              title="Visitor Lounge"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <a
              href="./assets/projects/iot/Projek Skripsi.pdf"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition"
              title="Thesis Project PDF"
            >
              <FileText className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-zinc-200 dark:border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>{t.copyright}</div>
          <div className="flex flex-wrap items-center gap-4">
            {['Changelog', 'Tech Stack', 'Important Notice', 'Privacy Policy'].map((item) => (
              <button
                key={item}
                onClick={() => setInfoModal(item)}
                className="hover:text-zinc-900 dark:hover:text-zinc-200 transition cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </footer>
      </main>

      {/* Floating Action Button on Bottom-Right matching reference video */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-30 w-10 h-10 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-2xl border border-zinc-700/30 flex items-center justify-center hover:scale-105 transition cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Overlays & Modals */}
      {lightbox && (
        <GalleryLightbox
          items={lightbox.items}
          index={lightbox.index}
          lang={lang}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        />
      )}

      <ProjectDetailModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={(items, idx) => setLightbox({ items, index: idx })}
      />

      <CommentDrawer
        project={commentProject}
        lang={lang}
        comments={commentProject ? commentsMap[commentProject.id] || [] : []}
        onAddComment={addComment}
        onClose={() => setCommentProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        lang={lang}
        dark={dark}
        onClose={() => setCmdOpen(false)}
        onNavigate={scrollToId}
        onSelectProject={(p) => setSelectedProject(p)}
        onToggleTheme={handleToggleTheme}
        onToggleLang={() => handleSelectLang(lang === 'en' ? 'id' : 'en')}
      />

      <ContactModal
        open={contactOpen}
        lang={lang}
        onClose={() => setContactOpen(false)}
        onNotify={triggerToast}
      />

      {/* Roadmap Modal */}
      <AnimatePresence>
        {roadmapOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setRoadmapOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white dark:bg-[#121216] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {lang === 'en' ? 'Career & Learning Roadmap' : 'Roadmap Karier & Pembelajaran'}
                  </h3>
                  <p className="text-xs text-zinc-500">Alvin Kafrawi · 2022 – 2026+</p>
                </div>
                <button
                  onClick={() => setRoadmapOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
                {ROADMAP_ITEMS.map((rm) => (
                  <div key={rm.year} className="relative pl-8">
                    <span
                      className={`absolute left-1.5 top-1.5 w-3 h-3 rounded-full border-2 ${
                        rm.status === 'active'
                          ? 'bg-blue-500 border-blue-300 animate-pulse'
                          : 'bg-emerald-500 border-emerald-200 dark:border-zinc-900'
                      }`}
                    />
                    <div className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                      {rm.year}
                    </div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {rm.title[lang]}
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                      {rm.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lounge / Guestbook Modal */}
      <AnimatePresence>
        {loungeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLoungeOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#121216] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {lang === 'en' ? 'Visitor Lounge' : 'Ruang Tamu / Lounge'}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {lang === 'en' ? 'Leave a greeting or collaboration note' : 'Tinggalkan pesan atau salam kolaborasi'}
                  </p>
                </div>
                <button
                  onClick={() => setLoungeOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                {guestMessages.map((m) => (
                  <div
                    key={m.id}
                    className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-900 dark:text-white">{m.name}</span>
                      <span className="text-zinc-400">{m.time}</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!guestText.trim()) return;
                  setGuestMessages((prev) => [
                    ...prev,
                    {
                      id: Date.now().toString(),
                      name: guestName.trim() || 'Guest',
                      text: guestText.trim(),
                      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    },
                  ]);
                  setGuestText('');
                  triggerToast(lang === 'en' ? 'Message posted to Lounge!' : 'Pesan terkirim ke Lounge!');
                }}
                className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800"
              >
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={lang === 'en' ? 'Your name (optional)' : 'Nama Anda (opsional)'}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white focus:outline-none"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={guestText}
                    onChange={(e) => setGuestText(e.target.value)}
                    placeholder={lang === 'en' ? 'Write a message...' : 'Tulis pesan...'}
                    className="flex-1 px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-900 dark:text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info Modal */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setInfoModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#121216] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-500" />
                  {infoModal}
                </h3>
                <button
                  onClick={() => setInfoModal(null)}
                  className="p-1 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                {infoModal === 'Tech Stack' &&
                  'Built with React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide Icons.'}
                {infoModal === 'Changelog' &&
                  'v1.0.0 (Nov 2026) — Initial release featuring bilingual EN/ID switching, interactive project galleries, PDF reports, certificates lightbox, and live WITA clock.'}
                {infoModal === 'Important Notice' &&
                  'All project screenshots, certificates, field PKL documentation, and academic records belong to Alvin Kafrawi (S.Kom., STMIK Syaikh Zainuddin NW Anjani).'}
                {infoModal === 'Privacy Policy' &&
                  'Comments, reactions, and lounge messages are stored locally in your browser via localStorage with no third-party tracking.'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
