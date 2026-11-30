import {useEffect, useState} from 'react';
import {
  Check,
  Copy,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  CERTIFICATES_LIST,
  EDUCATION_HISTORY,
  OWNER_PROFILE,
  PKL_EXPERIENCES,
} from '../../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function buildPlainTextCv(): string {
  const eduLines = EDUCATION_HISTORY.map(
    (edu) =>
      `- ${edu.institution} (${edu.program}) — ${edu.period}\n  ${edu.highlights.join(' ')}`,
  ).join('\n');

  const pklLines = PKL_EXPERIENCES.map(
    (pkl) =>
      `- ${pkl.role} di ${pkl.company} (${pkl.division})\n  ${pkl.summary}\n  Tugas:\n  ${pkl.responsibilities.map((r) => `  * ${r}`).join('\n')}`,
  ).join('\n');

  const certLines = CERTIFICATES_LIST.map(
    (c, idx) => `${idx + 1}. ${c.title} — ${c.issuer} (${c.year})`,
  ).join('\n');

  return [
    'CURRICULUM VITAE (CV)',
    '====================================',
    `Nama      : ${OWNER_PROFILE.displayName}`,
    `Usia      : ${OWNER_PROFILE.age ?? 18} Tahun`,
    `Domisili  : ${OWNER_PROFILE.location}`,
    `Telepon   : ${OWNER_PROFILE.phone ?? '085692208315'}`,
    `Email     : ${OWNER_PROFILE.email}`,
    `Instagram : ${OWNER_PROFILE.handle}`,
    `GitHub    : ${OWNER_PROFILE.githubUrl}`,
    '',
    'RINGKASAN PROFIL',
    OWNER_PROFILE.shortBio,
    '',
    'PENDIDIKAN',
    eduLines,
    '',
    'PENGALAMAN PKL',
    pklLines,
    '',
    'KEAHLIAN UTAMA (4 PILAR TKJ & PEMROGRAMAN)',
    '- Jaringan & Router   : Konfigurasi MikroTik menggunakan Winbox',
    '- Server & Linux      : Administrasi Server Debian & sistem Linux',
    '- Desain & Multimedia : Desain grafis dan materi visual menggunakan Canva',
    '- Pemrograman & Web   : HTML, CSS, PHP, Python, serta dasar Java',
    '',
    'SERTIFIKAT',
    certLines,
  ].join('\n');
}

export function CVModal({isOpen, onClose}: CVModalProps) {
  const [copiedCv, setCopiedCv] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyCv = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextCv());
      setCopiedCv(true);
      window.setTimeout(() => setCopiedCv(false), 2200);
    } catch {
      setCopiedCv(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="cv-modal-backdrop fixed inset-0 z-[90] bg-[#141826]/75 flex items-center justify-center p-2.5 sm:p-5 pb-16 sm:pb-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Curriculum Vitae ${OWNER_PROFILE.displayName}`}
      onClick={onClose}
    >
      <div
        className="cv-modal-window retro-window w-full max-w-4xl max-h-[86dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="cv-no-print flex items-center justify-between gap-2 px-3 py-2 bg-[var(--accent-sage)] text-[#141826] border-b-2 border-[var(--border-ink)]">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 shrink-0" />
            <h2 className="font-pixel-display font-bold text-sm sm:text-base truncate">
              CV_Muhammad_Yazdan.pdf
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleCopyCv}
              className="retro-control-btn min-h-[30px] px-2.5 py-1 font-gui text-[11px] font-bold inline-flex items-center gap-1"
            >
              {copiedCv ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Salin Teks</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#141826] min-h-[30px] px-2.5 sm:px-3 py-1 font-gui text-[11px] font-bold inline-flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup tampilan CV"
              className="retro-control-btn w-7 h-7 flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable A4 Document */}
        <div className="cv-scroll-area flex-1 overflow-y-auto retro-scroll bg-[#d2cfc2] dark:bg-[#141726] p-3 sm:p-6">
          <article className="cv-printable-sheet mx-auto max-w-[780px] bg-white text-[#141826] border-2 border-[#1a1e2e] shadow-[4px_4px_0px_rgba(18,22,36,0.38)] p-5 sm:p-8 md:p-10 space-y-6 font-sans">
            {/* CV Header */}
            <header className="border-b-2 border-[#141826] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#475467]">
                  Curriculum Vitae
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141826]">
                  {OWNER_PROFILE.displayName}
                </h1>
                <p className="text-sm font-semibold text-[#2d3748]">
                  Siswa SMK Jurusan Teknik Komputer &amp; Jaringan (TKJ) ·{' '}
                  {OWNER_PROFILE.age ?? 18} Tahun
                </p>
              </div>

              <div className="text-xs text-[#344054] space-y-1 sm:text-right">
                <div className="inline-flex sm:justify-end items-center gap-1.5 mr-3 sm:mr-0 sm:flex">
                  <Phone className="w-3.5 h-3.5 shrink-0 text-[#475467]" />
                  <span className="font-medium tabular-nums">
                    {OWNER_PROFILE.phone ?? '085692208315'}
                  </span>
                </div>
                <div className="inline-flex sm:justify-end items-center gap-1.5 mr-3 sm:mr-0 sm:flex">
                  <Mail className="w-3.5 h-3.5 shrink-0 text-[#475467]" />
                  <span className="font-medium break-all">
                    {OWNER_PROFILE.email}
                  </span>
                </div>
                <div className="inline-flex sm:justify-end items-center gap-1.5 mr-3 sm:mr-0 sm:flex">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-[#475467]" />
                  <span>{OWNER_PROFILE.location}</span>
                </div>
                <div className="inline-flex sm:justify-end items-center gap-1.5 sm:flex">
                  <Globe className="w-3.5 h-3.5 shrink-0 text-[#475467]" />
                  <span>
                    IG {OWNER_PROFILE.handle} · {OWNER_PROFILE.githubHandle}
                  </span>
                </div>
              </div>
            </header>

            {/* Ringkasan Profil */}
            <section className="space-y-1.5">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#141826] border-b border-[#cbd5e1] pb-1">
                Ringkasan Profil
              </h2>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#344054]">
                Siswa kelas akhir di <strong>SMK Al-Hadiid 1 Cileungsi</strong>{' '}
                jurusan Teknik Komputer &amp; Jaringan (TKJ) berusia 18 tahun
                yang terbiasa dengan 4 pilar keahlian TKJ: konfigurasi MikroTik
                menggunakan Winbox, administrasi server Debian &amp; Linux, desain
                grafis dengan Canva, serta pemrograman web (HTML, CSS, PHP,
                Python, dan dasar Java). Memiliki pengalaman Praktik Kerja
                Lapangan (PKL) di bagian Multimedia Rodja TV (Hafava Travel).
              </p>
            </section>

            {/* Pendidikan & Pengalaman PKL Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pendidikan */}
              <section className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#141826] border-b border-[#cbd5e1] pb-1">
                  Pendidikan
                </h2>
                <div className="space-y-3">
                  {EDUCATION_HISTORY.map((edu) => (
                    <div key={edu.id} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#141826]">
                          {edu.institution}
                        </h3>
                        <span className="text-[11px] font-semibold text-[#475467] shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#344054]">
                        {edu.program}
                      </p>
                      <ul className="text-xs text-[#475467] list-disc list-inside space-y-0.5 leading-relaxed">
                        {edu.highlights.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Pengalaman PKL */}
              <section className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#141826] border-b border-[#cbd5e1] pb-1">
                  Pengalaman PKL
                </h2>
                <div className="space-y-3">
                  {PKL_EXPERIENCES.map((pkl) => (
                    <div key={pkl.id} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#141826]">
                          {pkl.company}
                        </h3>
                        <span className="text-[11px] font-semibold text-[#475467] shrink-0">
                          {pkl.period}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#344054]">
                        {pkl.role}
                      </p>
                      <ul className="text-xs text-[#475467] list-disc list-inside space-y-1 leading-relaxed">
                        {pkl.responsibilities.map((resp, idx) => (
                          <li key={idx}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Keahlian (4 Pilar TKJ & Tools) */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#141826] border-b border-[#cbd5e1] pb-1">
                Keahlian Teknis (4 Pilar TKJ &amp; Perangkat)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="border border-[#cbd5e1] bg-[#f8fafc] p-3 space-y-1">
                  <div className="font-bold text-[#141826]">
                    1. Jaringan &amp; Router
                  </div>
                  <p className="text-[#475467]">
                    Konfigurasi MikroTik menggunakan Winbox (IP, DHCP, NAT,
                    manajemen jaringan dasar).
                  </p>
                </div>
                <div className="border border-[#cbd5e1] bg-[#f8fafc] p-3 space-y-1">
                  <div className="font-bold text-[#141826]">
                    2. Server &amp; Sistem Linux
                  </div>
                  <p className="text-[#475467]">
                    Instalasi dan administrasi dasar Server Debian serta perintah
                    terminal Linux.
                  </p>
                </div>
                <div className="border border-[#cbd5e1] bg-[#f8fafc] p-3 space-y-1">
                  <div className="font-bold text-[#141826]">
                    3. Desain Grafis &amp; Multimedia
                  </div>
                  <p className="text-[#475467]">
                    Pembuatan desain poster, feed informasi, dan materi visual
                    menggunakan Canva.
                  </p>
                </div>
                <div className="border border-[#cbd5e1] bg-[#f8fafc] p-3 space-y-1">
                  <div className="font-bold text-[#141826]">
                    4. Pemrograman &amp; Web
                  </div>
                  <p className="text-[#475467]">
                    HTML, CSS, PHP, Python, serta dasar-dasar bahasa Java.
                  </p>
                </div>
              </div>
            </section>

            {/* Sertifikat */}
            <section className="space-y-2">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#141826] border-b border-[#cbd5e1] pb-1">
                Sertifikat &amp; Pencapaian
              </h2>
              <ul className="space-y-1.5 text-xs text-[#344054]">
                {CERTIFICATES_LIST.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span>
                      <strong>{cert.title}</strong> — {cert.issuer}
                    </span>
                    <span className="text-[#475467] tabular-nums">
                      {cert.year}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
