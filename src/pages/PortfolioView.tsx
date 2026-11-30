import {useMemo, useState} from 'react';
import {Folder, FolderOpen, RotateCcw, Search} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {useSession} from '../context/SessionContext';
import {OWNER_PROFILE, PROJECTS_LIST} from '../data/portfolioData';
import type {ProjectCategory, ProjectItem} from '../types/portfolio';
import {AppWindow} from '../components/retro/AppWindow';
import {ImageWithFallback} from '../components/retro/ImageWithFallback';
import {PixelFolderIcon} from '../components/retro/PixelIcons';
import {ProjectInspectorModal} from '../components/retro/ProjectInspectorModal';

const CATEGORIES: {value: ProjectCategory; label: string; slug: string}[] = [
  {value: 'All', label: 'Semua', slug: 'Semua_Proyek'},
  {value: 'Web Dev', label: 'Web Dev', slug: 'Web_Dev'},
  {value: 'UI / Pixel', label: 'UI & Pixel', slug: 'UI_Pixel'},
  {value: 'School / PKL', label: 'Sekolah & PKL', slug: 'Sekolah_PKL'},
];

export function PortfolioView() {
  const {navigate} = useRouter();
  const {visitorName, hasVisitorName} = useSession();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS_LIST.filter((project) => {
      const matchesCat =
        activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const countByCategory = (cat: ProjectCategory) =>
    cat === 'All'
      ? PROJECTS_LIST.length
      : PROJECTS_LIST.filter((p) => p.category === cat).length;

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.value === activeCategory) ?? CATEGORIES[0];

  return (
    <div className="min-h-screen pb-24">
      <main className="w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 py-4 space-y-6">
        <AppWindow
          title="Arsip_Karya.exe — Koleksi Proyek"
          icon={<PixelFolderIcon className="w-4 h-4" />}
          accent="blue"
          showWindowControls={false}
          bodyClassName="p-0"
        >
          {/* Explorer Intro & Address Bar */}
          <div className="p-4 bg-[var(--surface-panel)] border-b-2 border-[var(--border-ink)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-pixel-display text-2xl font-bold">
                  Arsip Proyek
                </h1>
                <p className="font-body text-xs sm:text-sm text-[var(--text-muted)]">
                  {hasVisitorName
                    ? `Hai ${visitorName}, klik salah satu proyek untuk melihat detail pengerjaannya.`
                    : 'Klik salah satu proyek untuk melihat detail pengerjaannya.'}
                </p>
              </div>
              <span className="font-pixel-hud text-[10px] text-[var(--text-muted)] tabular-nums">
                {filteredProjects.length} / {PROJECTS_LIST.length} PROYEK
              </span>
            </div>

            {/* Address Bar + Search */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
              <div className="flex-1 retro-bevel-sunken px-3 py-1.5 font-body text-xs flex items-center gap-2 min-w-0">
                <FolderOpen className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                <span className="truncate">
                  Workspace / Portofolio / {activeCategoryMeta.slug}
                </span>
              </div>

              <div className="relative md:w-72">
                <label htmlFor="portfolio-search" className="sr-only">
                  Cari proyek
                </label>
                <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  id="portfolio-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul atau teknologi..."
                  className="w-full retro-bevel-sunken pl-8 pr-3 py-2 min-h-[40px] font-body text-base sm:text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                />
              </div>
            </div>

            {/* Category Segmented Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter kategori proyek"
            >
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.value)}
                    className={`min-h-[38px] px-3 py-1.5 font-gui text-[11px] font-bold border-2 whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[var(--accent-yellow)] text-[#1c221e] border-[var(--border-ink)]'
                        : 'retro-control-btn'
                    }`}
                  >
                    {cat.label} ({countByCategory(cat.value)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explorer Split View: Directory Tree + Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar Directory Tree (Desktop) */}
            <aside
              className="hidden lg:block lg:col-span-3 xl:col-span-2 border-r-2 border-[var(--border-ink)] bg-[var(--surface-panel)]/50 p-4 space-y-2"
              aria-label="Kategori Proyek"
            >
              <div className="font-pixel-hud text-[9px] text-[var(--text-muted)] pb-1">
                KATEGORI
              </div>
              <ul className="space-y-1 font-gui text-[11px]">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.value;
                  return (
                    <li key={cat.value}>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(cat.value)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 border-2 text-left transition-colors ${
                          active
                            ? 'bg-[var(--accent-sage)] text-[#1c221e] border-[var(--border-ink)] font-bold'
                            : 'border-transparent hover:bg-[var(--surface-panel)] hover:border-[var(--border-ink)]'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          {active ? (
                            <FolderOpen className="w-4 h-4 shrink-0" />
                          ) : (
                            <Folder className="w-4 h-4 shrink-0" />
                          )}
                          <span className="truncate">{cat.label}</span>
                        </span>
                        <span className="tabular-nums opacity-75">
                          {countByCategory(cat.value)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </aside>

            {/* Gallery Grid */}
            <div className="lg:col-span-9 xl:col-span-10 p-5 md:p-6">
              {filteredProjects.length === 0 ? (
                <div className="retro-bevel-sunken p-8 text-center space-y-3">
                  <p className="font-pixel-display text-lg font-bold">
                    Tidak ada proyek yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;
                  </p>
                  <p className="font-body text-sm text-[var(--text-muted)]">
                    Coba kata kunci lain atau kembalikan filter ke semua kategori.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="retro-control-btn px-4 py-2 font-gui text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Filter</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="border-2 border-[var(--border-ink)] bg-[var(--surface-inset)] flex flex-col overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setInspectedProject(project)}
                        className="text-left group focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                      >
                        <div className="border-b-2 border-[var(--border-ink)] overflow-hidden bg-[var(--surface-panel)]">
                          <ImageWithFallback
                            src={project.imageUrl}
                            alt={project.title}
                            titleFallback={project.title}
                            className="w-full aspect-[4/3] object-cover group-hover:scale-[1.02] transition-transform duration-200"
                          />
                        </div>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-gui text-[var(--text-muted)]">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>

                          <h2 className="font-pixel-display text-xl font-bold leading-snug">
                            <button
                              type="button"
                              onClick={() => setInspectedProject(project)}
                              className="text-left hover:underline"
                            >
                              {project.title}
                            </button>
                          </h2>

                          <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-muted)] line-clamp-3">
                            {project.summary}
                          </p>
                        </div>

                        <div className="space-y-3 pt-2 border-t border-[var(--border-ink)]/15">
                          <div className="font-body text-xs text-[var(--text-muted)] truncate">
                            {project.technologies.join(' · ')}
                          </div>

                          <button
                            type="button"
                            onClick={() => setInspectedProject(project)}
                            className="w-full retro-control-btn min-h-[38px] py-2 px-3 font-gui text-[11px] font-bold flex items-center justify-center gap-2"
                          >
                            <FolderOpen className="w-3.5 h-3.5" />
                            <span>Lihat Detail</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </AppWindow>

        <footer className="hidden sm:flex retro-window px-5 py-3 flex-wrap items-center justify-between gap-3 text-xs font-gui text-[var(--text-muted)]">
          <span>Retro Arcade · {OWNER_PROFILE.displayName}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hover:underline text-[var(--text-primary)]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="hover:underline text-[var(--text-primary)]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="hover:underline text-[var(--text-primary)]"
            >
              Contact
            </button>
          </div>
        </footer>
      </main>

      <ProjectInspectorModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />
    </div>
  );
}
