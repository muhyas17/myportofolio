import {useEffect} from 'react';
import {ExternalLink, Github, X} from 'lucide-react';
import type {ProjectItem} from '../../types/portfolio';
import {ImageWithFallback} from './ImageWithFallback';
import {PixelFolderIcon} from './PixelIcons';

interface ProjectInspectorModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectInspectorModal({
  project,
  onClose,
}: ProjectInspectorModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#191E1B]/70 flex items-center justify-center p-3 sm:p-4 pb-16"
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      onClick={onClose}
    >
      <div
        className="retro-window w-full max-w-3xl max-h-[82dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="flex items-center justify-between gap-3 px-3 py-2 bg-[var(--accent-blue)] text-[#1c221e] border-b-2 border-[var(--border-ink)]">
          <div className="flex items-center gap-2 min-w-0">
            <PixelFolderIcon className="w-5 h-5 shrink-0" />
            <h2 className="font-pixel-display font-bold text-base truncate">
              Project_Inspector.exe — {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="retro-control-btn w-7 h-7 flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto retro-scroll p-5 space-y-5">
          <div className="border-2 border-[var(--border-ink)] overflow-hidden bg-[var(--surface-panel)]">
            <ImageWithFallback
              src={project.imageUrl}
              alt={project.title}
              titleFallback={project.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)] font-gui">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h3 className="font-pixel-display text-2xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
              {project.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t-2 border-[var(--border-ink)]/20">
            <div className="retro-bevel-sunken p-4 space-y-2">
              <h4 className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                PROBLEM & GOAL
              </h4>
              <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                {project.problemAndGoal}
              </p>
            </div>

            <div className="retro-bevel-sunken p-4 space-y-2">
              <h4 className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                TECHNOLOGIES
              </h4>
              <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
              DEVELOPMENT PROCESS
            </h4>
            <ol className="space-y-2 list-decimal list-inside font-body text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
              {project.developmentProcess.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Honest Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[var(--border-ink)]/20">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-pixel-btn bg-[var(--accent-sage)] text-[#1c221e] px-4 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Tautan demo belum diisi pada entri placeholder"
                  className="retro-control-btn px-3.5 py-2 font-gui text-[11px] opacity-60 cursor-not-allowed inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Demo (N/A)</span>
                </button>
              )}

              {project.sourceCodeUrl ? (
                <a
                  href={project.sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-control-btn px-4 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Tautan repositori belum diisi pada entri placeholder"
                  className="retro-control-btn px-3.5 py-2 font-gui text-[11px] opacity-60 cursor-not-allowed inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Source (N/A)</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="retro-control-btn px-4 py-2 font-gui text-[11px] font-bold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
