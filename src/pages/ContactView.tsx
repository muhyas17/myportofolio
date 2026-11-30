import {useState, type FormEvent} from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {useRouter} from '../context/RouterContext';
import {useSession} from '../context/SessionContext';
import {OWNER_PROFILE} from '../data/portfolioData';
import {AppWindow} from '../components/retro/AppWindow';
import {ImageWithFallback} from '../components/retro/ImageWithFallback';
import {PixelMailIcon} from '../components/retro/PixelIcons';
import projectRetroMailImg from '../assets/images/project_retromail_app_1795817931094.jpg';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmissionReceipt {
  id: string;
  receivedAt: string;
}

interface StaticHandoffDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactView() {
  const {navigate} = useRouter();
  const {visitorName, hasVisitorName} = useSession();
  const [form, setForm] = useState<FormState>({
    name: hasVisitorName ? visitorName : '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [staticHandoff, setStaticHandoff] = useState<StaticHandoffDraft | null>(
    null,
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyPhone = async () => {
    if (!OWNER_PROFILE.phone) return;
    try {
      await navigator.clipboard.writeText(OWNER_PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Nama minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Format email tidak valid.';
    }
    if (form.subject.trim().length < 2) {
      errors.subject = 'Subjek minimal 2 karakter.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Isi pesan minimal 10 karakter.';
    }
    return errors;
  };

  const buildDraftPayload = (draft: StaticHandoffDraft) => ({
    mailtoHref: `mailto:${OWNER_PROFILE.email}?subject=${encodeURIComponent(
      `[Portofolio] ${draft.subject}`,
    )}&body=${encodeURIComponent(
      `Nama: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`,
    )}`,
    plainText: `Kepada: ${OWNER_PROFILE.email}\nSubjek: ${draft.subject}\nDari: ${draft.name} (${draft.email})\n\n${draft.message}`,
  });

  const handleCopyDraft = async (draft: StaticHandoffDraft) => {
    try {
      await navigator.clipboard.writeText(buildDraftPayload(draft).plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setReceipt(null);
    setStaticHandoff(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    const cleanDraft: StaticHandoffDraft = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(cleanDraft),
      });

      const contentType = res.headers.get('content-type') || '';
      const isJson = contentType.includes('application/json');

      if (!isJson || res.status === 404 || res.status === 405) {
        // Static host (e.g. GitHub Pages) has no Express /api/contact backend
        setStaticHandoff(cleanDraft);
        return;
      }

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok || !data.id || !data.receivedAt) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || 'Server gagal memproses pesan. Silakan coba lagi.',
        );
        return;
      }

      setReceipt({id: data.id, receivedAt: data.receivedAt});
      setForm({
        name: hasVisitorName ? visitorName : '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      setStaticHandoff(cleanDraft);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <main className="w-full max-w-7xl 2xl:max-w-[1440px] mx-auto px-3 sm:px-6 py-4 space-y-6">
        <AppWindow
          title="RetroMail.exe — Kirim Pesan"
          icon={<PixelMailIcon className="w-4 h-4" />}
          accent="pink"
          showWindowControls={false}
          bodyClassName="p-0"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Direct Channels & Social Links */}
            <aside className="lg:col-span-5 xl:col-span-4 border-b-2 lg:border-b-0 lg:border-r-2 border-[var(--border-ink)] bg-[var(--surface-panel)]/50 p-5 md:p-6 space-y-6">
              <div className="space-y-2">
                <p className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                  KONTAK LANGSUNG
                </p>
                <h1 className="font-pixel-display text-2xl sm:text-3xl font-bold [text-wrap:balance]">
                  Mari Terhubung
                </h1>
                <p className="font-body text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
                  {hasVisitorName
                    ? `Halo ${visitorName}, silakan hubungi saya kalau mau ngobrol soal proyek web, magang, atau kolaborasi.`
                    : 'Terbuka untuk diskusi proyek web, kesempatan magang, maupun kolaborasi.'}
                </p>
              </div>

              {/* Direct Email Card */}
              <div className="retro-bevel-sunken p-4 space-y-3">
                <div className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                  EMAIL
                </div>
                <p className="font-body text-xs sm:text-sm font-semibold break-all text-[var(--text-primary)]">
                  {OWNER_PROFILE.email}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="retro-control-btn min-h-[36px] px-3 py-1.5 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${OWNER_PROFILE.email}?subject=${encodeURIComponent(
                      'Halo dari Portofolio Muhammad Yazdan',
                    )}`}
                    className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#1c221e] min-h-[36px] px-3 py-1.5 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Buka Email</span>
                  </a>
                </div>
              </div>

              {/* Direct Phone / WhatsApp Card */}
              {OWNER_PROFILE.phone && (
                <div className="retro-bevel-sunken p-4 space-y-3">
                  <div className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
                    TELEPON / WHATSAPP
                  </div>
                  <p className="font-body text-xs sm:text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                    {OWNER_PROFILE.phone}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="retro-control-btn min-h-[36px] px-3 py-1.5 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`tel:${OWNER_PROFILE.phone}`}
                      className="retro-control-btn min-h-[36px] px-3 py-1.5 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Telepon</span>
                    </a>
                  </div>
                </div>
              )}

              {/* GitHub & Social Accounts */}
              <div className="space-y-2.5">
                <h2 className="font-pixel-hud text-[10px] text-[var(--text-muted)]">
                  TAUTAN LAINNYA
                </h2>
                <ul className="space-y-2">
                  {OWNER_PROFILE.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-control-btn w-full min-h-[38px] px-3 py-2 flex items-center justify-between gap-2 text-xs font-gui"
                      >
                        <span className="font-semibold">{social.label}</span>
                        <span className="flex items-center gap-1.5 text-[var(--text-muted)] truncate">
                          <span className="truncate">{social.handle}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-[var(--border-ink)] overflow-hidden bg-[var(--surface-panel)]">
                <ImageWithFallback
                  src={projectRetroMailImg}
                  alt="Retro mail and audio workspace pixel art"
                  titleFallback="RetroMail Studio"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </aside>

            {/* Right Column: Validated Contact Form */}
            <section className="lg:col-span-7 xl:col-span-8 p-5 md:p-7 space-y-5 flex flex-col justify-between">
              <div className="pb-3 border-b-2 border-[var(--border-ink)]/15 space-y-1">
                <h2 className="font-pixel-display text-xl font-bold">
                  Tulis Pesan
                </h2>
                <p className="font-body text-xs text-[var(--text-muted)]">
                  Kepada: {OWNER_PROFILE.displayName} ({OWNER_PROFILE.email})
                </p>
              </div>

              {receipt && (
                <div
                  role="status"
                  className="border-2 border-[var(--border-ink)] bg-[var(--accent-sage)] text-[#1c221e] p-4 space-y-1.5"
                >
                  <div className="font-pixel-display font-bold text-base flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Pesan Terkirim</span>
                  </div>
                  <p className="font-body text-xs">
                    ID Referensi: <strong className="font-mono">{receipt.id}</strong> ·{' '}
                    <span className="tabular-nums">
                      {new Date(receipt.receivedAt).toLocaleString()}
                    </span>
                  </p>
                </div>
              )}

              {staticHandoff && (() => {
                const {mailtoHref} = buildDraftPayload(staticHandoff);
                return (
                  <div
                    role="status"
                    className="border-2 border-[var(--border-ink)] bg-[var(--accent-yellow)] text-[#141826] p-4 space-y-3"
                  >
                    <div className="space-y-1">
                      <div className="font-pixel-display font-bold text-base flex items-center gap-2">
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>Siap Dikirim lewat Aplikasi Email</span>
                      </div>
                      <p className="font-body text-xs leading-relaxed">
                        Halaman ini sedang berjalan tanpa server backend. Pesanmu
                        sudah tervalidasi—klik tombol di bawah untuk langsung
                        mengirim lewat aplikasi email atau salin teksnya.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={mailtoHref}
                        className="retro-pixel-btn bg-[var(--accent-sage)] text-[#141826] px-3.5 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Buka Aplikasi Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyDraft(staticHandoff)}
                        className="retro-control-btn px-3.5 py-2 font-gui text-[11px] font-bold inline-flex items-center gap-1.5"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Pesan Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin Pesan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })()}

              {serverError && (
                <div
                  role="alert"
                  className="border-2 border-[var(--border-ink)] bg-[var(--accent-pink)] text-[#1c221e] p-4 flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="font-body text-xs font-semibold">{serverError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-gui text-xs font-semibold"
                    >
                      Nama Pengirim
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={80}
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, name: e.target.value}))
                      }
                      placeholder="Nama kamu"
                      className="w-full retro-bevel-sunken px-3 py-2 font-body text-base sm:text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                    />
                    {fieldErrors.name && (
                      <p className="font-body text-xs font-semibold text-[#b42318] dark:text-[#fda29b]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-gui text-xs font-semibold"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, email: e.target.value}))
                      }
                      placeholder="nama@domain.com"
                      className="w-full retro-bevel-sunken px-3 py-2 font-body text-base sm:text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                    />
                    {fieldErrors.email && (
                      <p className="font-body text-xs font-semibold text-[#b42318] dark:text-[#fda29b]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-gui text-xs font-semibold"
                  >
                    Subjek Pesan
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={120}
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, subject: e.target.value}))
                    }
                    placeholder="Contoh: Diskusi Proyek / Kolaborasi"
                    className="w-full retro-bevel-sunken px-3 py-2 font-body text-base sm:text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                  />
                  {fieldErrors.subject && (
                    <p className="font-body text-xs font-semibold text-[#b42318] dark:text-[#fda29b]">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block font-gui text-xs font-semibold"
                    >
                      Pesan
                    </label>
                    <span className="font-body text-[11px] text-[var(--text-muted)] tabular-nums">
                      {form.message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, message: e.target.value}))
                    }
                    placeholder="Tuliskan pesan atau detail kolaborasi..."
                    className="w-full retro-bevel-sunken px-3 py-2 font-body text-base sm:text-sm text-[var(--text-primary)] resize-y focus-visible:outline-2 focus-visible:outline-[var(--border-ink)]"
                  />
                  {fieldErrors.message && (
                    <p className="font-body text-xs font-semibold text-[#b42318] dark:text-[#fda29b]">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="font-body text-xs text-[var(--text-muted)]">
                    Validasi otomatis & mendukung kirim lewat aplikasi email.
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto retro-pixel-btn bg-[var(--accent-sage)] text-[#1c221e] px-5 py-2.5 min-h-[42px] font-gui text-[11px] font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
                  </button>
                </div>
              </form>
            </section>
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
              onClick={() => navigate('/portfolio')}
              className="hover:underline text-[var(--text-primary)]"
            >
              Portfolio
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
