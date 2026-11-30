import type {ReactNode} from 'react';

export interface TechStackLoopEntry {
  id: string;
  title: string;
  group: string;
  roleLabel: string;
  usage: string;
  hoverColor: string;
  icon: ReactNode;
}

const iconCls = 'w-[1em] h-[1em] block';

export const TECH_STACK_LOGOS: TechStackLoopEntry[] = [
  {
    id: 'stack-ts',
    title: 'TypeScript',
    group: 'Bahasa Utama',
    roleLabel: '.ts / .tsx',
    usage:
      'Menjamin keamanan tipe data di komponen antarmuka, manajemen jendela OS, hingga backend server.',
    hoverColor: '#3178C6',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M2 3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3Zm10.8 9.2H10.7V19H8.8v-6.8H6.7v-1.6h6.1v1.6Zm6.6 4.4c0 1.6-1.2 2.6-3.2 2.6-1 0-2-.2-2.6-.6v-1.8c.7.4 1.6.7 2.5.7.9 0 1.4-.3 1.4-.8 0-.5-.4-.8-1.6-1.2-1.6-.6-2.4-1.3-2.4-2.6 0-1.5 1.2-2.5 3-2.5.9 0 1.8.2 2.4.5l-.5 1.6c-.6-.3-1.2-.5-1.9-.5-.8 0-1.2.3-1.2.7 0 .5.4.7 1.5 1.1 1.7.6 2.6 1.3 2.6 2.8Z" />
      </svg>
    ),
  },
  {
    id: 'stack-react',
    title: 'React 19',
    group: 'Library UI',
    roleLabel: 'SPA & State',
    usage:
      'Mengelola jendela interaktif (drag, z-index, minimize), navigasi multi-halaman, dan state sesi.',
    hoverColor: '#00B4D8',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'stack-tailwind',
    title: 'Tailwind CSS v4',
    group: 'Styling Grid',
    roleLabel: 'Utility-First',
    usage:
      'Menyusun grid adaptif, jarak konsisten, dan tata letak responsif antara desktop dan mobile.',
    hoverColor: '#0EA5E9',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.16 14.48 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.16 9.48 12 7 12Z" />
      </svg>
    ),
  },
  {
    id: 'stack-html',
    title: 'HTML5',
    group: 'Markup Semantik',
    roleLabel: 'DOM & Aksesibilitas',
    usage:
      'Menyediakan struktur halaman semantik, metadata SEO, dan dukungan aksesibilitas ARIA.',
    hoverColor: '#E34F26',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M3 2l1.64 18.4L12 22.5l7.36-2.1L21 2H3Zm14.3 5.8H9.2l.22 2.4h7.66l-.58 6.46L12 18l-4.5-1.34-.3-3.36h2.25l.15 1.72 2.4.66 2.4-.66.26-2.76H7.45L6.82 5.6h10.7l-.22 2.2Z" />
      </svg>
    ),
  },
  {
    id: 'stack-css',
    title: 'CSS3 Custom Vars',
    group: 'Tema & Efek Retro',
    roleLabel: 'Bevel & Scanline',
    usage:
      'Menghidupkan bevel klasik Win95, scanline CRT, efek 3D kartu profil, dan tema Terang/Gelap.',
    hoverColor: '#2965F1',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M3 2l1.64 18.4L12 22.5l7.36-2.1L21 2H3Zm13.9 14.32L12 17.75l-4.9-1.43-.34-3.77h2.3l.17 1.9 2.77.77 2.76-.77.3-3.27H8.53l-.22-2.25h6.96l.22-2.23H6.74L6.5 4.45h11.02l-.62 11.87Z" />
      </svg>
    ),
  },
  {
    id: 'stack-node',
    title: 'Node.js & Express',
    group: 'Backend Server',
    roleLabel: 'REST API',
    usage:
      'Melayani aplikasi dan memproses endpoint formulir kontak (/api/contact) lengkap dengan validasi dan rate-limit.',
    hoverColor: '#4D9A41',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M12 1.8 3 7v10l9 5.2 9-5.2V7l-9-5.2Zm3.9 13.7c0 .8-.5 1.4-1.3 1.7-.7.3-1.6.4-2.5.4-1.4 0-2.4-.4-3-1.1l1.2-1.3c.5.5 1.1.8 1.9.8.9 0 1.4-.3 1.4-.7 0-.5-.5-.7-1.6-.9-1.6-.3-2.6-.9-2.6-2.2 0-1.4 1.2-2.3 2.9-2.3 1.2 0 2.2.3 2.8 1l-1.1 1.3c-.5-.4-1.1-.6-1.7-.6-.7 0-1.1.2-1.1.6 0 .4.5.6 1.6.9 1.6.3 2.2.9 2.2 2.4Z" />
      </svg>
    ),
  },
  {
    id: 'stack-vite',
    title: 'Vite & Motion',
    group: 'Build & Animasi',
    roleLabel: 'Bundler & Gerak',
    usage:
      'Bundling modul instan saat pengembangan dan animasi antarmuka yang halus.',
    hoverColor: '#BD34FE',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M13.5 2 4 14h6.8L9.5 22 20 10h-6.8L13.5 2Z" />
      </svg>
    ),
  },
  {
    id: 'stack-webapis',
    title: 'Web Audio & Canvas API',
    group: 'Browser Native API',
    roleLabel: 'Synth · Battery · Game',
    usage:
      'Menghidupkan chiptune 8-bit Synth, indikator baterai 3-hati perangkat asli, Pixel Paint, dan Snake.',
    hoverColor: '#3C9E99',
    icon: (
      <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor" aria-hidden="true">
        <path d="M4 10h3v4H4v-4Zm4.5-4h3v12h-3V6ZM13 3h3v18h-3V3Zm4.5 5h3v8h-3V8Z" />
      </svg>
    ),
  },
];
