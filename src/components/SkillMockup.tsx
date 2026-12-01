import React from 'react';
import { motion } from 'framer-motion';
import type { IconType } from 'react-icons';
import {
  SiLaravel,
  SiPhp,
  SiJavascript,
  SiTailwindcss,
  SiBootstrap,
  SiMysql,
  SiArduino,
  SiEspressif,
  SiWhatsapp,
  SiAndroid,
  SiAndroidstudio,
  SiCapacitor,
  SiFigma,
  SiMikrotik,
  SiUbiquiti,
  SiCisco,
  SiGoogledocs,
  SiGooglesheets,
  SiTrello,
} from 'react-icons/si';

type MockupType = 'frontend' | 'backend' | 'android' | 'uiux' | 'network' | 'management';

interface SkillMockupProps {
  type: MockupType;
}

interface Logo {
  icon: IconType;
  name: string;
  /** Brand color. Leave undefined for logos that are black/dark (they follow the theme). */
  color?: string;
}

const LOGOS: Record<MockupType, { main: Logo; others: Logo[] }> = {
  frontend: {
    main: { icon: SiLaravel, name: 'Laravel', color: '#FF2D20' },
    others: [
      { icon: SiPhp, name: 'PHP', color: '#777BB4' },
      { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
      { icon: SiTailwindcss, name: 'Tailwind CSS', color: '#06B6D4' },
      { icon: SiBootstrap, name: 'Bootstrap', color: '#7952B3' },
    ],
  },
  backend: {
    main: { icon: SiArduino, name: 'Arduino', color: '#00878F' },
    others: [
      { icon: SiEspressif, name: 'NodeMCU / ESP', color: '#E7352C' },
      { icon: SiMysql, name: 'MySQL', color: '#4479A1' },
      { icon: SiWhatsapp, name: 'WhatsApp API', color: '#25D366' },
      { icon: SiLaravel, name: 'Laravel API', color: '#FF2D20' },
    ],
  },
  android: {
    main: { icon: SiAndroid, name: 'Android', color: '#3DDC84' },
    others: [
      { icon: SiAndroidstudio, name: 'Android Studio', color: '#3DDC84' },
      { icon: SiCapacitor, name: 'Capacitor', color: '#119EFF' },
      { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
    ],
  },
  uiux: {
    main: { icon: SiFigma, name: 'Figma', color: '#F24E1E' },
    others: [

      { icon: SiTailwindcss, name: 'Tailwind CSS', color: '#06B6D4' },
    ],
  },
  network: {
    main: { icon: SiMikrotik, name: 'MikroTik' },
    others: [
      { icon: SiUbiquiti, name: 'Ubiquiti', color: '#0559C9' },
      { icon: SiCisco, name: 'Cisco', color: '#1BA0D7' },
    ],
  },
  management: {
    main: { icon: SiGoogledocs, name: 'Docs', color: '#4285F4' },
    others: [
      { icon: SiGooglesheets, name: 'Sheets', color: '#34A853' },
      { icon: SiTrello, name: 'Trello', color: '#0052CC' },
    ],
  },
};

export const SkillMockup: React.FC<SkillMockupProps> = ({ type }) => {
  const { main, others } = LOGOS[type];
  const MainIcon = main.icon;

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#0c0c0f] flex flex-col items-center justify-center gap-4">
      {/* Soft glow behind the main logo, tinted with its brand color */}
      <div
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full blur-3xl opacity-[0.12] dark:opacity-20"
        style={{ backgroundColor: main.color ?? '#71717a' }}
      />

      {/* Main logo */}
      <motion.div
        whileHover={{ scale: 1.06 }}
        transition={{ duration: 0.2 }}
        title={main.name}
        className="relative w-16 h-16 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center justify-center text-zinc-800 dark:text-white"
      >
        <MainIcon className="w-8 h-8" style={main.color ? { color: main.color } : undefined} />
      </motion.div>

      {/* Supporting logos */}
      <div className="relative flex items-center gap-2.5">
        {others.map(({ icon: Icon, name, color }) => (
          <div
            key={name}
            title={name}
            className="w-9 h-9 rounded-xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-700 dark:text-zinc-200 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition"
          >
            <Icon className="w-4 h-4" style={color ? { color } : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
};