import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  Send,
  FileText,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Moon,
  Sun,
  Globe,
  Sparkles,
  FolderGit2,
  Award,
  Briefcase,
  Camera,
} from 'lucide-react';
import {
  GalleryItem,
  Lang,
  ProjectData,
  UI_TEXT,
  PROJECTS,
  ACHIEVEMENTS,
  WORK_EXPERIENCES,
} from '../data/portfolioData';

/* ---------------- Lightbox Modal (Exact match to video Gallery modal) ---------------- */
interface LightboxProps {
  items: GalleryItem[];
  index: number;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}

export const GalleryLightbox: React.FC<LightboxProps> = ({
  items,
  index,
  lang,
  onClose,
  onChangeIndex,
}) => {
  const current = items[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onChangeIndex]);

  if (!current) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
        onClick={onClose}
      >
        {/* Main area */}
        <div
          className="flex-1 max-w-6xl w-full mx-auto flex flex-col lg:flex-row gap-5 items-center justify-center min-h-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Main image container */}
          <div className="relative flex-1 w-full h-full max-h-[65vh] lg:max-h-[75vh] flex items-center justify-center bg-[#0c0c0f] rounded-2xl border border-zinc-800 overflow-hidden p-2">
            <motion.img
              key={current.src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={current.src}
              alt={current.title[lang]}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            {items.length > 1 && (
              <>
                <button
                  onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white border border-zinc-700 flex items-center justify-center transition cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onChangeIndex((index + 1) % items.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white border border-zinc-700 flex items-center justify-center transition cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Right Sidebar Metadata matching video */}
          <div className="w-full lg:w-72 shrink-0 bg-[#121216] border border-zinc-800 rounded-2xl p-5 text-left space-y-4 self-stretch flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-white leading-snug">
                  {current.title[lang]}
                </h3>
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div>{current.date}</div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{current.location}</span>
                </div>
              </div>
              {current.caption && (
                <p className="text-xs leading-relaxed text-zinc-300 pt-2 border-t border-zinc-800">
                  {current.caption[lang]}
                </p>
              )}
            </div>

            <div className="text-xs text-zinc-500 pt-3 border-t border-zinc-800 flex items-center justify-between">
              <span>
                Image {index + 1} of {items.length}
              </span>
              <span className="text-zinc-600">ESC / ← →</span>
            </div>
          </div>
        </div>

        {/* Bottom thumbnail strip */}
        {items.length > 1 && (
          <div
            className="mt-4 flex items-center justify-center gap-2 overflow-x-auto pb-1 max-w-4xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {items.map((item, i) => (
              <button
                key={item.src + i}
                onClick={() => onChangeIndex(i)}
                className={`w-14 h-10 rounded-lg overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                  i === index
                    ? 'border-blue-500 scale-105 opacity-100'
                    : 'border-zinc-800 opacity-50 hover:opacity-85'
                }`}
              >
                <img src={item.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

/* ---------------- Right-Side Comment Drawer (Exact match to video) ---------------- */
export interface CommentEntry {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface CommentDrawerProps {
  project: ProjectData | null;
  lang: Lang;
  comments: CommentEntry[];
  onAddComment: (projectId: string, text: string) => void;
  onClose: () => void;
}

export const CommentDrawer: React.FC<CommentDrawerProps> = ({
  project,
  lang,
  comments,
  onAddComment,
  onClose,
}) => {
  const [draft, setDraft] = useState('');
  const t = UI_TEXT[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!project || !draft.trim()) return;
    onAddComment(project.id, draft.trim());
    setDraft('');
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-white dark:bg-[#111114] border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                  {project.title[lang]}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {comments.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center text-sm text-zinc-500 dark:text-zinc-400">
                  {t.commentsEmpty}
                </div>
              ) : (
                comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-900 dark:text-white">{c.author}</span>
                      <span className="text-zinc-400">{c.createdAt}</span>
                    </div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{c.text}</p>
                  </div>
                ))
              )}
            </div>

            {/* Footer Input */}
            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.writeComment}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition cursor-pointer disabled:opacity-40"
                disabled={!draft.trim()}
                aria-label={t.send}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Project Detail & Screenshot Gallery Modal ---------------- */
interface ProjectModalProps {
  project: ProjectData | null;
  lang: Lang;
  onClose: () => void;
  onOpenLightbox: (items: GalleryItem[], idx: number) => void;
}

export const ProjectDetailModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  onOpenLightbox,
}) => {
  const [activeShot, setActiveShot] = useState(0);
  const t = UI_TEXT[lang];

  useEffect(() => {
    setActiveShot(0);
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-[#111114]/90 backdrop-blur-md px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-medium">
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white mt-0.5">
                  {project.title[lang]}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{project.subtitle[lang]}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Interactive Screenshot Preview */}
              <div className="space-y-3">
                <div
                  onClick={() => onOpenLightbox(project.screenshots, activeShot)}
                  className="relative aspect-video rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 cursor-zoom-in group"
                >
                  <img
                    src={project.screenshots[activeShot]?.src}
                    alt={project.screenshots[activeShot]?.title[lang]}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute bottom-3 inset-x-3 px-3 py-2 rounded-lg bg-black/75 backdrop-blur-sm border border-zinc-700/70 flex items-center justify-between text-xs text-zinc-200">
                    <span className="font-medium truncate">
                      {project.screenshots[activeShot]?.title[lang]}
                    </span>
                    <span className="text-zinc-400 shrink-0 ml-2">
                      {activeShot + 1} / {project.screenshots.length} (Click to zoom)
                    </span>
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      onClick={() => setActiveShot(idx)}
                      className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                        idx === activeShot
                          ? 'border-blue-500 opacity-100'
                          : 'border-zinc-200 dark:border-zinc-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={shot.src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary & Key Highlights */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-white mb-1.5">
                      {lang === 'en' ? 'Overview' : 'Ringkasan Proyek'}
                    </h4>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.fullSummary[lang]}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-900 dark:text-white mb-2">
                      {lang === 'en' ? 'Key Features & Implementation' : 'Fitur Utama & Implementasi'}
                    </h4>
                    <ul className="space-y-1.5">
                      {project.highlights[lang].map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 h-fit">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                      Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[...project.tags, ...project.extraTags].map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs rounded-md bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
                    <a
                      href={project.reportPdf}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                    >
                      <FileText className="w-4 h-4" />
                      {t.viewReport}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Command Palette Modal (⌘K) ---------------- */
interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  dark: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onSelectProject: (p: ProjectData) => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  lang,
  dark,
  onClose,
  onNavigate,
  onSelectProject,
  onToggleTheme,
  onToggleLang,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    const items = [
      ...PROJECTS.map((p) => ({
        id: p.id,
        label: p.title[lang],
        sub: p.category,
        icon: FolderGit2,
        action: () => onSelectProject(p),
      })),
      ...WORK_EXPERIENCES.map((w) => ({
        id: w.id,
        label: `${w.role[lang]} — ${w.company}`,
        sub: w.period[lang],
        icon: Briefcase,
        action: () => onNavigate('experience'),
      })),
      ...ACHIEVEMENTS.map((a) => ({
        id: a.id,
        label: a.title[lang],
        sub: a.issuer,
        icon: Award,
        action: () => onNavigate('achievements'),
      })),
      {
        id: 'nav-activities',
        label: UI_TEXT[lang].activitiesHeading,
        sub: '9 Photos',
        icon: Camera,
        action: () => onNavigate('activities'),
      },
      {
        id: 'act-theme',
        label: dark
          ? lang === 'en'
            ? 'Switch to Light Mode'
            : 'Ubah ke Mode Terang'
          : lang === 'en'
          ? 'Switch to Dark Mode'
          : 'Ubah ke Mode Gelap',
        sub: 'Appearance',
        icon: dark ? Sun : Moon,
        action: onToggleTheme,
      },
      {
        id: 'act-lang',
        label: lang === 'en' ? 'Switch Language to Indonesia' : 'Ubah Bahasa ke English',
        sub: 'Language',
        icon: Globe,
        action: onToggleLang,
      },
    ];
    if (!q) return items.slice(0, 7);
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)
    );
  }, [query, lang, dark, onSelectProject, onNavigate, onToggleTheme, onToggleLang]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#121216] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
              <Search className="w-4 h-4 text-zinc-400" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search projects, skills, certificates, or actions...'
                    : 'Cari proyek, pengalaman, sertifikat, atau aksi...'
                }
                className="flex-1 bg-transparent text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border border-zinc-200 dark:border-zinc-700">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {results.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500">
                  {lang === 'en' ? 'No matching results.' : 'Tidak ada hasil yang cocok.'}
                </div>
              ) : (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-zinc-100 dark:hover:bg-zinc-800/70 transition cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                          {item.label}
                        </div>
                        <div className="text-xs text-zinc-500 truncate">{item.sub}</div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ---------------- Contact / Start Project Modal ---------------- */
interface ContactModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, lang, onClose, onNotify }) => {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Web / Application Development');
  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Halo Alvin, saya ${name || 'calon klien'} ingin berdiskusi mengenai ${topic}.\n\n${message}`
    );
    window.open(`https://wa.me/6288987062329?text=${text}`, '_blank');
    onNotify(lang === 'en' ? 'Opening WhatsApp conversation...' : 'Membuka WhatsApp Alvin...');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white dark:bg-[#121216] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  Warung Digital · Alvin Kafrawi
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-1">
                  {lang === 'en' ? "Let's build something great" : 'Mari bangun proyek Anda'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <a
                href="mailto:alvinanarchy123@gmail.com"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition"
              >
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="truncate text-zinc-700 dark:text-zinc-300">Email</span>
              </a>
              <a
                href="https://wa.me/6288987062329"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 transition"
              >
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="truncate text-zinc-700 dark:text-zinc-300">088987062329</span>
              </a>
            </div>

            <form onSubmit={handleSend} className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Your name' : 'Nama Anda'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                <option value="Web / Application Development">Web / Application Development</option>
                <option value="IoT RFID / Automation System">IoT RFID / Automation System</option>
                <option value="Android App Development">Android App Development</option>
                <option value="PPT Design / Academic Document">PPT Design / Academic Document</option>
                <option value="WiFi / Fiber Optic Networking">WiFi / Fiber Optic Networking</option>
              </select>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'en' ? 'Tell me about your project or opportunity...' : 'Ceritakan kebutuhan proyek atau kerja sama Anda...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold hover:opacity-90 transition cursor-pointer"
              >
                {lang === 'en' ? 'Send via WhatsApp' : 'Kirim via WhatsApp'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
