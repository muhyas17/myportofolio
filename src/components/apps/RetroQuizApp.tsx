import {useState} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2, Play, RotateCcw} from 'lucide-react';
import {RETRO_QUIZ_QUESTIONS} from '../../data/portfolioData';
import {PixelHudMeter} from '../retro/PixelHudMeter';

type QuizPhase = 'INTRO' | 'QUESTION' | 'FEEDBACK' | 'SUMMARY';

export function RetroQuizApp({isMaximized = false}: {isMaximized?: boolean}) {
  const [phase, setPhase] = useState<QuizPhase>('INTRO');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const total = RETRO_QUIZ_QUESTIONS.length;
  const currentQ = RETRO_QUIZ_QUESTIONS[currentIdx];

  const startQuiz = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setPhase('QUESTION');
  };

  const handleSelectOption = (optionIdx: number) => {
    if (phase !== 'QUESTION') return;
    setSelectedIdx(optionIdx);
    if (optionIdx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
    setPhase('FEEDBACK');
  };

  const handleNext = () => {
    if (currentIdx + 1 < total) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setPhase('QUESTION');
    } else {
      setPhase('SUMMARY');
    }
  };

  const shellClass = isMaximized
    ? 'flex-1 flex flex-col justify-center max-w-3xl w-full mx-auto py-4 space-y-5'
    : 'space-y-3';

  if (phase === 'INTRO') {
    return (
      <div className={shellClass}>
        <div className={`retro-bevel-sunken ${isMaximized ? 'p-6 md:p-8 space-y-3' : 'p-4 space-y-2'}`}>
          <p className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
            KUIS RINGAN · {total} SOAL
          </p>
          <h3 className={`font-pixel-display font-bold ${isMaximized ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>
            Kuis Web & Retro GUI
          </h3>
          <p className={`font-body leading-relaxed text-[var(--text-muted)] ${isMaximized ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
            5 pertanyaan singkat seputar pengembangan web modern, audio 8-bit, dan desain antarmuka klasik.
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={startQuiz}
            className="retro-pixel-btn bg-[var(--accent-lavender)] text-[#1c221e] px-5 py-2.5 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Mulai Kuis</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'SUMMARY') {
    return (
      <div className={shellClass}>
        <div className={`retro-bevel-sunken ${isMaximized ? 'p-6 md:p-8 space-y-4' : 'p-4 space-y-3'}`}>
          <p className="font-pixel-hud text-[9px] text-[var(--text-muted)]">
            HASIL KUIS
          </p>
          <h3 className={`font-pixel-display font-bold tabular-nums ${isMaximized ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            Skor: {score} / {total}
          </h3>
          <PixelHudMeter
            value={score}
            max={total}
            tone={score >= 4 ? 'sage' : score >= 2 ? 'yellow' : 'pink'}
            label={`${score}/${total}`}
          />
          <p className={`font-body text-[var(--text-muted)] ${isMaximized ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}>
            {score >= 4
              ? 'Mantap! Pengetahuanmu soal web modern dan desain retro sudah oke banget.'
              : 'Makasih sudah main. Coba jelajahi halaman About & Portfolio juga ya!'}
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={startQuiz}
            className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#1c221e] px-5 py-2.5 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Main Lagi</span>
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = selectedIdx === currentQ.correctIndex;

  return (
    <div className={shellClass}>
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-[var(--border-ink)]/15">
        <span className="font-gui text-xs font-semibold text-[var(--text-muted)]">
          {currentQ.topic}
        </span>
        <PixelHudMeter
          value={currentIdx + 1}
          max={total}
          tone="lavender"
          label={`Q${currentIdx + 1}/${total}`}
        />
      </div>

      <p className={`font-pixel-display font-bold leading-snug text-[var(--text-primary)] ${isMaximized ? 'text-xl sm:text-2xl' : 'text-base'}`}>
        {currentQ.question}
      </p>

      <div className="space-y-2.5">
        {currentQ.options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          const isAnswer = currentQ.correctIndex === idx;
          let stateClasses = 'retro-control-btn text-left';
          if (phase === 'FEEDBACK') {
            if (isAnswer) {
              stateClasses =
                'border-2 border-[var(--border-ink)] bg-[var(--accent-sage)] text-[#252B27] font-semibold text-left';
            } else if (isSelected && !isAnswer) {
              stateClasses =
                'border-2 border-[var(--border-ink)] bg-[var(--accent-pink)] text-[#252B27] text-left';
            } else {
              stateClasses =
                'border-2 border-[var(--border-ink)]/40 bg-[var(--surface-inset)] opacity-70 text-left';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={phase === 'FEEDBACK'}
              onClick={() => handleSelectOption(idx)}
              className={`w-full font-body leading-snug transition-colors ${
                isMaximized ? 'px-4 py-3 text-sm sm:text-base' : 'px-3 py-2 text-xs sm:text-sm'
              } ${stateClasses}`}
            >
              <span className="font-pixel-hud text-[9px] mr-2.5">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {phase === 'FEEDBACK' && (
        <div className="retro-bevel-sunken p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 font-gui text-xs font-bold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Jawaban Benar!</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Belum Tepat</span>
              </>
            )}
          </div>
          <p className={`font-body leading-relaxed text-[var(--text-muted)] ${isMaximized ? 'text-sm' : 'text-xs'}`}>
            {currentQ.explanation}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="retro-pixel-btn bg-[var(--accent-yellow)] text-[#252B27] px-4 py-2 font-gui text-xs font-bold inline-flex items-center gap-1.5"
          >
            <span>
              {currentIdx + 1 < total ? 'Soal Berikutnya' : 'Lihat Skor Akhir'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
