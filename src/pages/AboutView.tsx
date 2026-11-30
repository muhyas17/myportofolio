import {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {useSession} from '../context/SessionContext';
import {useTheme} from '../context/ThemeContext';
import {
  CERTIFICATES_LIST,
  EDUCATION_HISTORY,
  OWNER_PROFILE,
  PKL_EXPERIENCES,
  SELECTED_ACTIVITIES,
  SKILLS_LIST,
} from '../data/portfolioData';
import type {CertificateItem} from '../types/portfolio';
import {AppWindow} from '../components/retro/AppWindow';
import {LogoLoop, type LogoItem} from '../components/retro/LogoLoop';
import {PixelHudMeter} from '../components/retro/PixelHudMeter';
import {ProfileCard} from '../components/retro/ProfileCard';
import {TECH_STACK_LOGOS} from '../components/retro/TechStackLogos';
import {
  PixelGamepadIcon,
  PixelStarQuestIcon,
  PixelUserBadgeIcon,
} from '../components/retro/PixelIcons';

const SECTION_TABS = [
  {id: 'about-overview', label: 'Profil'},
  {id: 'about-education', label: 'Pendidikan'},
  {id: 'about-skills', label: 'Keahlian'},
  {id: 'about-certificates', label: 'Sertifikat'},
  {id: 'about-activities', label: 'Aktivitas'},
] as const;

export function AboutView() {
  const {navigate} = useRouter();
  const {visitorName, hasVisitorName} = useSession();
  const {theme} = useTheme();
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null,
  );
  const [activeTechId, setActiveTechId] = useState<string>(
    TECH_STACK_LOGOS[0].id,
  );
  const [viewportTier, setViewportTier] = useState<
    'mobile' | 'tablet' | 'desktop'
  >(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 640) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      setViewportTier(w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop');
    };
    updateTier();
    window.addEventListener('resize', updateTier, {passive: true});
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  const activeTech =
    TECH_STACK_LOGOS.find((t) => t.id === activeTechId) ?? TECH_STACK_LOGOS[0];

  const techLoopItems = useMemo<LogoItem[]>(
    () =>
      TECH_STACK_LOGOS.map((tech) => {
        const isSelected = tech.id === activeTechId;
        return {
          id: tech.id,
          title: tech.title,
          hoverColor: tech.hoverColor,
          selected: isSelected,
          ariaLabel: `${tech.title} — ${tech.group}`,
          node: (
            <button
              type="button"
              onMouseEnter={() => setActiveTechId(tech.id)}
              onFocus={() => setActiveTechId(tech.id)}
              onClick={() => setActiveTechId(tech.id)}
              data-selected={isSelected ? 'true' : undefined}
              aria-pressed={isSelected}
              aria-label={`Lihat peran ${tech.title}`}
              className="retro-logoloop-btn"
            >
              {tech.icon}
            </button>
          ),
        };
      }),
    [activeTechId],
  );

  const skillCategories = [
    'Frontend',
    'Backend & Tools',
    'Design & Pixel',
  ] as const;

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <div className="min-h-screen pb-24">
      <main className="w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 py-4">
        <AppWindow
          title="Profil_Pemain.app — Biodata, Pengalaman & Keahlian"
          icon={<PixelUserBadgeIcon className="w-4 h-4" />}
          accent="sage"
          showWindowControls={false}
          bodyClassName="p-0"
        >
          {/* Consistent Single-Row Scrollable Application Menu Bar */}
          <nav
            aria-label="Navigasi bagian halaman Profil"
            className="px-3 sm:px-5 py-2 bg-[var(--surface-panel)] border-b-2 border-[var(--border-ink)] flex items-center gap-1.5 sm:gap-2 overflow-x-auto retro-scroll"
          >
            {SECTION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className="retro-control-btn min-h-[34px] px-3 py-1 font-gui text-[11px] font-bold whitespace-nowrap shrink-0"
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="p-4 sm:p-6 md:p-8 space-y-10">
            {/* Section 1: Balanced Profile Split */}
            <section
              id="about-overview"
              className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center scroll-mt-4"
            >
              {/* Left: Pure Focus on Semi-Retro ProfileCard */}
              <div className="md:col-span-5 lg:col-span-4 flex justify-center">
                <ProfileCard
                  name={OWNER_PROFILE.displayName}
                  title={OWNER_PROFILE.roleTitle}
                  handle={OWNER_PROFILE.handle}
                  status="Online"
                  contactText="Kontak"
                  avatarUrl={OWNER_PROFILE.avatarUrl}
                  theme={theme}
                  holo={0.78}
                  glare={0.48}
                  tiltStrength={11}
                  parallax={7}
                  radius={8}
                  enableTilt
                  intro
                  showUserInfo={false}
                  className="w-full max-w-[260px] md:max-w-[252px] lg:max-w-[280px]"
                />
              </div>

              {/* Right: Identity, Location/Stage Summary, Bio & Primary CTAs */}
              <div className="md:col-span-7 lg:col-span-8 space-y-4">
                <div className="space-y-1.5">
                  <p className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                    {hasVisitorName
                      ? `PLAYER 1 · ${visitorName.toUpperCase()}`
                      : 'PROFIL KREATOR'}
                  </p>
                  <h1 className="font-pixel-display text-3xl sm:text-4xl font-bold leading-tight [text-wrap:balance]">
                    {OWNER_PROFILE.displayName}
                  </h1>
                  <p className="font-body text-xs sm:text-sm font-semibold text-[var(--text-muted)]">
                    {OWNER_PROFILE.roleTitle} · {OWNER_PROFILE.handle}
                  </p>
                </div>

                {/* Compact Inline Metadata Strip */}
                <div className="retro-bevel-sunken p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-gui">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="text-[var(--text-muted)] shrink-0">
                      Lokasi:
                    </span>
                    <span className="font-semibold truncate">
                      {OWNER_PROFILE.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="text-[var(--text-muted)] shrink-0">
                      Status:
                    </span>
                    <span className="font-semibold truncate">
                      {OWNER_PROFILE.currentStage}
                    </span>
                  </div>
                </div>

                <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)] max-w-[65ch]">
                  {OWNER_PROFILE.extendedIntro}
                </p>

                <div className="space-y-1">
                  <h2 className="font-pixel-display text-lg sm:text-xl font-bold">
                    Latar Belakang
                  </h2>
                  <p className="font-body text-sm leading-relaxed text-[var(--text-muted)] max-w-[65ch]">
                    {OWNER_PROFILE.backgroundStory}
                  </p>
                </div>

                <div className="pt-1 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/portfolio')}
                    className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#1c221e] px-4 py-2.5 min-h-[40px] font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Lihat Portofolio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="retro-control-btn px-4 py-2.5 min-h-[40px] font-gui text-[11px] font-bold"
                  >
                    Kirim Pesan
                  </button>
                </div>
              </div>
            </section>

            <hr className="border-t-2 border-[var(--border-ink)]/15" />

            {/* Section 2: Education & PKL Experience */}
            <section
              id="about-education"
              className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start scroll-mt-4"
            >
              {/* Education Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 shrink-0" />
                  <h2 className="font-pixel-display text-2xl font-bold">
                    Pendidikan
                  </h2>
                </div>

                <div className="space-y-4">
                  {EDUCATION_HISTORY.map((edu) => (
                    <article
                      key={edu.id}
                      className="retro-bevel-sunken p-4 sm:p-5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-gui text-[var(--text-muted)]">
                        <span>{edu.status}</span>
                        <span className="tabular-nums font-bold">
                          {edu.period}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-pixel-display text-lg font-bold">
                          {edu.institution}
                        </h3>
                        <p className="font-gui text-xs font-semibold text-[var(--text-muted)]">
                          {edu.program}
                        </p>
                      </div>
                      <ul className="space-y-1.5 pt-1 text-sm font-body list-disc list-inside leading-relaxed">
                        {edu.highlights.map((hl, i) => (
                          <li key={i}>{hl}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              {/* PKL Internship Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 shrink-0" />
                  <h2 className="font-pixel-display text-2xl font-bold">
                    Pengalaman PKL
                  </h2>
                </div>

                <div className="space-y-4">
                  {PKL_EXPERIENCES.map((pkl) => (
                    <article
                      key={pkl.id}
                      className="retro-bevel-sunken p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-gui text-[var(--text-muted)]">
                        <span>{pkl.division}</span>
                        <span className="tabular-nums font-bold">
                          {pkl.period}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-pixel-display text-lg font-bold">
                          {pkl.role}
                        </h3>
                        <p className="font-gui text-xs font-semibold text-[var(--text-muted)]">
                          {pkl.company}
                        </p>
                      </div>
                      <p className="font-body text-sm leading-relaxed">
                        {pkl.summary}
                      </p>
                      <ul className="space-y-1.5 text-sm font-body list-disc list-inside leading-relaxed">
                        {pkl.responsibilities.map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                      <div className="pt-2.5 border-t border-[var(--border-ink)]/15 font-gui text-xs text-[var(--text-muted)]">
                        Perangkat: {pkl.toolsUsed.join(' · ')}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <hr className="border-t-2 border-[var(--border-ink)]/15" />

            {/* Section 3: Horizontal Split — Top: Skills HUD, Bottom: Website Tech Stack */}
            <section id="about-skills" className="space-y-6 scroll-mt-4">
              {/* Top Half: Personal Skills HUD (3-column row) */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <PixelStarQuestIcon className="w-5 h-5 shrink-0" />
                    <h2 className="font-pixel-display text-xl sm:text-2xl font-bold leading-snug">
                      Keahlian & Perangkat
                    </h2>
                  </div>
                  <span className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                    SKILLS HUD
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skillCategories.map((cat, idx) => {
                    const items = SKILLS_LIST.filter((s) => s.category === cat);
                    const isTabletSpan = idx === skillCategories.length - 1;
                    return (
                      <div
                        key={cat}
                        className={`border-2 border-[var(--border-ink)] bg-[var(--surface-panel)] p-4 sm:p-5 space-y-3 ${
                          isTabletSpan ? 'sm:col-span-2 lg:col-span-1' : ''
                        }`}
                      >
                        <h3 className="font-pixel-display font-bold text-base pb-2 border-b-2 border-[var(--border-ink)]/20">
                          {cat}
                        </h3>
                        <div
                          className={
                            isTabletSpan
                              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3'
                              : 'space-y-3'
                          }
                        >
                          {items.map((skill) => (
                            <div key={skill.name} className="space-y-1">
                              <div className="flex items-center justify-between gap-2 font-gui text-xs font-medium">
                                <span className="truncate">{skill.name}</span>
                              </div>
                              <PixelHudMeter
                                value={skill.levelUnits}
                                tone={
                                  cat === 'Frontend'
                                    ? 'sage'
                                    : cat === 'Backend & Tools'
                                      ? 'teal'
                                      : 'lavender'
                                }
                                label={skill.levelText}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Half: Languages & Technologies Used to Build This Site (Retro LogoLoop) */}
              <div className="pt-6 border-t-2 border-dashed border-[var(--border-ink)]/20 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Code2 className="w-5 h-5 shrink-0" />
                    <h2 className="font-pixel-display text-xl sm:text-2xl font-bold leading-snug">
                      Bahasa & Teknologi Web Ini
                    </h2>
                  </div>
                  <span className="font-pixel-hud text-[10px] text-[var(--text-muted)] tabular-nums">
                    {TECH_STACK_LOGOS.length} STACK · INTERAKTIF
                  </span>
                </div>

                <div className="retro-logoloop-stage">
                  <div className="overflow-hidden py-3 sm:py-4 lg:py-5">
                    <LogoLoop
                      logos={techLoopItems}
                      speed={
                        viewportTier === 'mobile'
                          ? 44
                          : viewportTier === 'tablet'
                            ? 54
                            : 60
                      }
                      direction="left"
                      logoHeight={
                        viewportTier === 'mobile'
                          ? 26
                          : viewportTier === 'tablet'
                            ? 30
                            : 32
                      }
                      gap={
                        viewportTier === 'mobile'
                          ? 26
                          : viewportTier === 'tablet'
                            ? 34
                            : 42
                      }
                      hoverSpeed={0}
                      scaleOnHover
                      fadeOut
                      fadeOutWidth={viewportTier === 'mobile' ? 0.06 : 0.09}
                      labels="below"
                      muted={0.22}
                      draggable
                      intro={false}
                      ariaLabel="Bahasa pemrograman dan teknologi pembuat situs ini"
                    />
                  </div>

                  {/* Retro Inspector Bar synced with hovered / clicked logo */}
                  <div className="border-t-2 border-[var(--border-ink)]/25 bg-[var(--surface-card)] px-3.5 sm:px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                      <span
                        aria-hidden="true"
                        className="inline-block w-2.5 h-2.5 shrink-0 border border-[var(--border-ink)]"
                        style={{backgroundColor: activeTech.hoverColor}}
                      />
                      <span className="font-pixel-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                        {activeTech.title}
                      </span>
                      <span className="font-gui text-[11px] font-semibold text-[var(--text-muted)] break-words">
                        · {activeTech.group} · {activeTech.roleLabel}
                      </span>
                    </div>
                    <p className="font-body text-xs leading-relaxed text-[var(--text-muted)] lg:text-right lg:max-w-[52%]">
                      {activeTech.usage}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-t-2 border-[var(--border-ink)]/15" />

            {/* Section 4: Certificates & Achievements */}
            <section id="about-certificates" className="space-y-5 scroll-mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Award className="w-5 h-5 shrink-0" />
                  <h2 className="font-pixel-display text-xl sm:text-2xl font-bold leading-snug">
                    Sertifikat & Pencapaian
                  </h2>
                </div>
                <span className="font-pixel-hud text-[10px] text-[var(--text-muted)] tabular-nums">
                  {CERTIFICATES_LIST.length} ARSIP
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CERTIFICATES_LIST.map((cert, idx) => (
                  <article
                    key={cert.id}
                    className={`retro-bevel-sunken p-4 sm:p-5 flex flex-col justify-between gap-4 ${
                      CERTIFICATES_LIST.length % 2 === 1 &&
                      idx === CERTIFICATES_LIST.length - 1
                        ? 'sm:col-span-2 lg:col-span-1'
                        : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-gui text-[var(--text-muted)]">
                        <span>{cert.category}</span>
                        <span className="tabular-nums font-bold">
                          {cert.year}
                        </span>
                      </div>
                      <h3 className="font-pixel-display text-base font-bold leading-snug">
                        {cert.title}
                      </h3>
                      <p className="font-gui text-xs font-semibold text-[var(--text-muted)]">
                        {cert.issuer}
                      </p>
                      <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                        {cert.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full retro-control-btn min-h-[38px] px-3 py-1.5 font-gui text-[11px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Detail Sertifikat</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <hr className="border-t-2 border-[var(--border-ink)]/15" />

            {/* Section 5: Activities & Interests (Clean Full-Width Grid) */}
            <section id="about-activities" className="space-y-5 scroll-mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <PixelGamepadIcon className="w-5 h-5 shrink-0" />
                  <h2 className="font-pixel-display text-xl sm:text-2xl font-bold leading-snug">
                    Aktivitas & Minat
                  </h2>
                </div>
                <span className="font-pixel-hud text-[10px] text-[var(--text-muted)] tabular-nums">
                  {SELECTED_ACTIVITIES.length} KEGIATAN
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SELECTED_ACTIVITIES.map((act, idx) => (
                  <article
                    key={act.id}
                    className={`retro-bevel-sunken p-4 sm:p-5 space-y-2 flex flex-col justify-between ${
                      SELECTED_ACTIVITIES.length % 2 === 1 &&
                      idx === SELECTED_ACTIVITIES.length - 1
                        ? 'sm:col-span-2 lg:col-span-1'
                        : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-gui text-[var(--text-muted)]">
                        <span>{act.category}</span>
                        <span className="tabular-nums font-bold">
                          {act.period}
                        </span>
                      </div>
                      <h3 className="font-pixel-display text-base font-bold leading-snug">
                        {act.title}
                      </h3>
                      <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                        {act.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </AppWindow>
      </main>

      {/* Retro Certificate Inspector Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[80] bg-[#191E1B]/70 flex items-center justify-center p-3 sm:p-4 pb-16"
          role="dialog"
          aria-modal="true"
          aria-label={`Detail sertifikat: ${selectedCert.title}`}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="retro-window w-full max-w-lg max-h-[82dvh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-3 py-2 bg-[var(--accent-yellow)] text-[#1c221e] border-b-2 border-[var(--border-ink)]">
              <div className="flex items-center gap-2 min-w-0">
                <Award className="w-4 h-4 shrink-0" />
                <h2 className="font-pixel-display font-bold text-base truncate">
                  Penampil_Sertifikat.exe
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup detail sertifikat"
                className="retro-control-btn w-7 h-7 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto retro-scroll p-5 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-gui text-[var(--text-muted)]">
                <span>{selectedCert.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-bold">
                  {selectedCert.year}
                </span>
              </div>

              <h3 className="font-pixel-display text-xl font-bold leading-snug">
                {selectedCert.title}
              </h3>

              <div className="retro-bevel-sunken p-3.5 space-y-2 text-xs font-body">
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--text-muted)]">Penerbit</span>
                  <span className="font-semibold text-right">
                    {selectedCert.issuer}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--text-muted)]">Nomor Kredensial</span>
                  <span className="font-mono text-right">
                    {selectedCert.credentialId ?? 'Belum dicantumkan'}
                  </span>
                </div>
              </div>

              <p className="font-body text-sm leading-relaxed text-[var(--text-primary)]">
                {selectedCert.summary}
              </p>

              <div className="pt-3 border-t-2 border-[var(--border-ink)]/15 flex flex-wrap items-center justify-between gap-2">
                {selectedCert.credentialUrl ? (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-pixel-btn bg-[var(--accent-sage)] text-[#1c221e] px-4 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Verifikasi</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="retro-control-btn px-3.5 py-2 font-gui text-[11px] opacity-60 cursor-not-allowed inline-flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Tautan Belum Tersedia</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="retro-control-btn px-4 py-2 font-gui text-xs font-semibold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
