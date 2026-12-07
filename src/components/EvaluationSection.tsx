import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  FileText,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../data/questions';
import { StudentMeta } from '../types';
import { downloadEvaluationTextFile } from '../utils/exportEvaluation';

export type EvaluationViewMode = 'questions' | 'review';

interface EvaluationSectionProps {
  answers: Record<number, string>;
  meta: StudentMeta;
  lastUpdated: string | null;
  justSaved: boolean;
  completedCount: number;
  totalQuestions: number;
  viewMode: EvaluationViewMode;
  onViewModeChange: (mode: EvaluationViewMode) => void;
  onUpdateAnswer: (questionId: number, value: string) => void;
  onUpdateMeta: (field: keyof StudentMeta, value: string) => void;
  onClearAll: () => void;
  isQuestionAnswered: (questionId: number) => boolean;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function EvaluationSection({
  answers,
  meta,
  lastUpdated,
  justSaved,
  completedCount,
  totalQuestions,
  viewMode,
  onViewModeChange,
  onUpdateAnswer,
  onUpdateMeta,
  onClearAll,
  isQuestionAnswered,
}: EvaluationSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [confirmClear, setConfirmClear] = useState(false);
  const [exportNotice, setExportNotice] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentQuestion = EVALUATION_QUESTIONS[currentIndex];
  const currentValue = answers[currentQuestion.id] ?? '';
  const wordCount = countWords(currentValue);
  const charCount = currentValue.length;
  const stepProgressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const completionPercent = (completedCount / totalQuestions) * 100;

  const goToQuestion = (index: number) => {
    if (index < 0 || index >= totalQuestions) return;
    setDirection(index >= currentIndex ? 1 : -1);
    setCurrentIndex(index);
    if (viewMode !== 'questions') {
      onViewModeChange('questions');
    }
    window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 120);
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      goToQuestion(currentIndex + 1);
    } else {
      onViewModeChange('review');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      goToQuestion(currentIndex - 1);
    }
  };

  const handleExport = () => {
    downloadEvaluationTextFile(answers, meta);
    setExportNotice(true);
    window.setTimeout(() => setExportNotice(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleConfirmClear = () => {
    onClearAll();
    setConfirmClear(false);
    setCurrentIndex(0);
    onViewModeChange('questions');
  };

  const formattedLastUpdated = lastUpdated
    ? new Intl.DateTimeFormat('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }).format(new Date(lastUpdated))
    : null;

  return (
    <>
      <section
        id="degerlendirme"
        className="no-print relative border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32 lg:py-36"
      >
        {/* Subtle ambient backdrop accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(232,106,44,0.08),transparent_65%)]"
        />

        <div className="relative mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          {/* Editorial Section Title */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85 }}
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-sunset-400">
              <span className="h-px w-8 bg-sunset-500" />
              <span>04 // ETKİLEŞİMLİ AKADEMİK DEĞERLENDİRME</span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-4xl font-semibold uppercase leading-[1.02] tracking-[0.04em] text-ash-100 sm:text-6xl">
                  ŞİMDİ SIRA SENDE.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-ash-300 sm:text-lg">
                  Filmden kendi tasarım üretimlerine uzanan düşünsel yolculuğunu
                  değerlendir.
                </p>
              </div>

              {/* View Mode Switcher */}
              <div className="flex shrink-0 items-center gap-2 rounded-sm border border-white/10 bg-obsidian-900 p-1">
                <button
                  type="button"
                  onClick={() => onViewModeChange('questions')}
                  className={`rounded-sm px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    viewMode === 'questions'
                      ? 'bg-sunset-500 text-obsidian-950 font-semibold'
                      : 'text-ash-300 hover:text-ash-100'
                  }`}
                >
                  Sorular ({currentIndex + 1}/{totalQuestions})
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange('review')}
                  className={`inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    viewMode === 'review'
                      ? 'bg-sunset-500 text-obsidian-950 font-semibold'
                      : 'text-ash-300 hover:text-ash-100'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Önizleme ({completedCount}/{totalQuestions})</span>
                </button>
              </div>
            </div>

            {/* Academic Integrity & Local Privacy Statement */}
            <div className="mt-8 flex items-start gap-3.5 rounded-sm border border-white/[0.08] bg-obsidian-900/75 px-5 py-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-organic-400" />
              <p className="text-xs leading-relaxed text-ash-300 sm:text-[13px]">
                <span className="font-semibold text-ash-100">
                  Özgün Düşünme ve Yerel Gizlilik İlkesi:
                </span>{' '}
                Bu değerlendirme alanı yalnızca kendi gözlemleriniz ve bağımsız
                akademik yorumlarınız için boş olarak sunulmuştur. Yazdığınız
                yanıtlar otomatik olarak yalnızca kendi tarayıcınızda saklanır;
                hiçbir yapay zekâ aracına veya dış sunucuya aktarılmaz.
              </p>
            </div>
          </motion.div>

          {/* Main Interactive Studio Frame */}
          <div className="mt-10">
            {viewMode === 'questions' ? (
              <div className="rounded-sm border border-white/[0.1] bg-obsidian-900/90 shadow-cinematic">
                {/* Top Progress Telemetry Bar */}
                <div className="border-b border-white/[0.08] px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                      <span className="shrink-0 whitespace-nowrap font-mono text-2xl font-semibold tracking-wider text-ash-100">
                        {String(currentIndex + 1).padStart(2, '0')}
                        <span className="text-ash-500"> / {totalQuestions}</span>
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sunset-400">
                        {currentQuestion.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs text-ash-300">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                          completedCount === totalQuestions
                            ? 'bg-organic-500/20 text-organic-300'
                            : 'bg-white/[0.06] text-ash-200'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-organic-400" />
                        <span>
                          {completedCount} / {totalQuestions} tamamlandı
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Animated Progress Bar */}
                  <div
                    role="progressbar"
                    aria-label="Soru ilerleme durumu"
                    aria-valuenow={currentIndex + 1}
                    aria-valuemin={1}
                    aria-valuemax={totalQuestions}
                    className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-obsidian-700"
                  >
                    {/* Overall completed fill subtle layer */}
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full bg-organic-500/35"
                      initial={false}
                      animate={{ width: `${completionPercent}%` }}
                      transition={{ duration: 0.45 }}
                    />
                    {/* Active question step marker */}
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-sunset-600 via-sunset-500 to-sunset-300"
                      initial={false}
                      animate={{ width: `${stepProgressPercent}%` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>

                  {/* Free-Navigation 1–10 Question Index Rail */}
                  <nav
                    aria-label="Soru numaraları"
                    className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10"
                  >
                    {EVALUATION_QUESTIONS.map((q, idx) => {
                      const answered = isQuestionAnswered(q.id);
                      const isCurrent = idx === currentIndex;

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => goToQuestion(idx)}
                          aria-current={isCurrent ? 'step' : undefined}
                          aria-label={`Soru ${q.id} — ${
                            answered ? 'Yanıtlandı' : 'Henüz yanıtlanmadı'
                          }`}
                          className={`group relative flex h-10 items-center justify-center gap-1 rounded-sm border font-mono text-xs transition-all duration-200 ${
                            isCurrent
                              ? 'border-sunset-400 bg-sunset-500/15 font-semibold text-sunset-300 shadow-[0_0_20px_-6px_rgba(232,106,44,0.6)]'
                              : answered
                                ? 'border-organic-500/35 bg-organic-900/30 text-organic-300 hover:border-organic-400/70'
                                : 'border-white/[0.08] bg-obsidian-950/60 text-ash-400 hover:border-white/25 hover:text-ash-100'
                          }`}
                        >
                          <span>{String(q.id).padStart(2, '0')}</span>
                          {answered && (
                            <Check className="h-3 w-3 text-organic-400" />
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Single Question Editorial Canvas */}
                <div className="overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={currentQuestion.id}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: direction * 22 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, x: direction * -22 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-sunset-400">
                          {currentQuestion.code}
                        </span>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                            isQuestionAnswered(currentQuestion.id)
                              ? 'text-organic-300'
                              : 'text-ash-400'
                          }`}
                        >
                          {isQuestionAnswered(currentQuestion.id)
                            ? '● YANITLANDI'
                            : '○ YANIT BEKLİYOR'}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-medium leading-[1.6] text-ash-100 sm:text-xl lg:text-[1.35rem]">
                        {currentQuestion.text}
                      </h3>

                      <p className="mt-3 text-xs leading-relaxed text-ash-400 sm:text-sm">
                        Odak yönlendirmesi: {currentQuestion.reflectionHint}
                      </p>

                      {/* Comfortable Editable Reflection Textarea */}
                      <div className="mt-6">
                        <label
                          htmlFor={`question-answer-${currentQuestion.id}`}
                          className="sr-only"
                        >
                          {currentQuestion.code} yanıt alanı
                        </label>
                        <textarea
                          ref={textareaRef}
                          id={`question-answer-${currentQuestion.id}`}
                          value={currentValue}
                          onChange={(e) =>
                            onUpdateAnswer(currentQuestion.id, e.target.value)
                          }
                          rows={9}
                          placeholder="Kendi gözlemlerinizi, eleştirel değerlendirmenizi ve özgün düşüncelerinizi buraya yazınız..."
                          className="min-h-[240px] w-full resize-y rounded-sm border border-white/[0.12] bg-obsidian-950/95 p-5 text-[15px] leading-[1.8] text-ash-100 placeholder:text-ash-500 transition-colors duration-200 focus:border-sunset-500/80 focus:outline-none focus:ring-1 focus:ring-sunset-500/50 sm:min-h-[260px] sm:p-6 sm:text-base"
                        />
                      </div>

                      {/* Word count & Auto-save Indicator */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-ash-400">
                        <div className="flex items-center gap-4">
                          <span>{wordCount} kelime</span>
                          <span className="text-ash-500">•</span>
                          <span>{charCount} karakter</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${
                              justSaved
                                ? 'bg-organic-400'
                                : formattedLastUpdated
                                  ? 'bg-sunset-400/70'
                                  : 'bg-ash-500'
                            }`}
                          />
                          <span>
                            {justSaved
                              ? 'Tarayıcıya kaydedildi'
                              : formattedLastUpdated
                                ? `Otomatik kayıt aktif (${formattedLastUpdated})`
                                : 'Yazdıklarınız tarayıcıda otomatik saklanır'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Step Navigation Controls */}
                <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-obsidian-950/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ash-200 transition-colors hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Önceki Soru</span>
                  </button>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => onViewModeChange('review')}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ash-300 transition-colors hover:border-sunset-500/45 hover:text-sunset-300"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Tümünü İncele</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      className={`inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                        currentIndex === totalQuestions - 1
                          ? 'bg-organic-500 text-obsidian-950 hover:bg-organic-400'
                          : 'bg-sunset-500 text-obsidian-950 hover:bg-sunset-400'
                      }`}
                    >
                      <span>
                        {currentIndex === totalQuestions - 1
                          ? 'Değerlendirmeyi İncele'
                          : 'Sonraki Soru'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* FINAL REVIEW, PRINT & EXPORT SCREEN */
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="space-y-6"
              >
                {/* Review Action Header */}
                <div className="rounded-sm border border-white/[0.1] bg-obsidian-900/95 p-6 shadow-cinematic sm:p-8">
                  <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-organic-400">
                        DEĞERLENDİRME ÖZETİ VE DIŞA AKTARIM
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-semibold uppercase tracking-[0.05em] text-ash-100">
                        TÜM YANITLARINIZ ({completedCount}/{totalQuestions})
                      </h3>
                      <p className="mt-1.5 text-sm text-ash-300">
                        Yanıtlarınızı gözden geçirebilir, herhangi bir soruya
                        dönüp düzenleme yapabilir, yazdırabilir veya metin
                        dosyası (.txt) olarak kaydedebilirsiniz.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleExport}
                        className="inline-flex items-center gap-2 rounded-sm bg-sunset-500 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian-950 transition-colors hover:bg-sunset-400"
                      >
                        <Download className="h-4 w-4" />
                        <span>.TXT Olarak İndir</span>
                      </button>

                      <button
                        type="button"
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-obsidian-950 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ash-100 transition-colors hover:border-sunset-400/60 hover:text-sunset-300"
                      >
                        <Printer className="h-4 w-4" />
                        <span>Yazdır / PDF</span>
                      </button>
                    </div>
                  </div>

                  {exportNotice && (
                    <div
                      role="status"
                      className="mt-4 inline-flex items-center gap-2 rounded-sm border border-organic-500/40 bg-organic-900/35 px-4 py-2 text-xs text-organic-300"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Değerlendirme metin dosyası (.txt) cihazınıza indirildi.
                      </span>
                    </div>
                  )}

                  {/* Optional Local Student Metadata for Print/Export */}
                  <div className="mt-7 border-t border-white/[0.08] pt-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ash-400">
                      BELGE BAŞLIK BİLGİLERİ (İSTEĞE BAĞLI — YALNIZCA YEREL ÇIKTI VE YAZDIRMA İÇİNDİR)
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="student-fullname"
                          className="block text-[11px] text-ash-400"
                        >
                          Ad Soyad
                        </label>
                        <input
                          id="student-fullname"
                          type="text"
                          value={meta.fullName}
                          onChange={(e) =>
                            onUpdateMeta('fullName', e.target.value)
                          }
                          placeholder="İsteğe bağlı"
                          className="mt-1.5 w-full rounded-sm border border-white/10 bg-obsidian-950 px-3.5 py-2.5 text-sm text-ash-100 placeholder:text-ash-500 focus:border-sunset-500/70 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="student-number"
                          className="block text-[11px] text-ash-400"
                        >
                          Öğrenci Numarası
                        </label>
                        <input
                          id="student-number"
                          type="text"
                          value={meta.studentNumber}
                          onChange={(e) =>
                            onUpdateMeta('studentNumber', e.target.value)
                          }
                          placeholder="İsteğe bağlı"
                          className="mt-1.5 w-full rounded-sm border border-white/10 bg-obsidian-950 px-3.5 py-2.5 text-sm text-ash-100 placeholder:text-ash-500 focus:border-sunset-500/70 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="student-section"
                          className="block text-[11px] text-ash-400"
                        >
                          Ders / Şube
                        </label>
                        <input
                          id="student-section"
                          type="text"
                          value={meta.courseSection}
                          onChange={(e) =>
                            onUpdateMeta('courseSection', e.target.value)
                          }
                          placeholder="Örn: Yapay Zekâ ve Tasarım"
                          className="mt-1.5 w-full rounded-sm border border-white/10 bg-obsidian-950 px-3.5 py-2.5 text-sm text-ash-100 placeholder:text-ash-500 focus:border-sunset-500/70 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* All 10 Questions Review List */}
                <div className="space-y-4">
                  {EVALUATION_QUESTIONS.map((q, idx) => {
                    const text = (answers[q.id] ?? '').trim();
                    const answered = text.length > 0;

                    return (
                      <article
                        key={q.id}
                        className="rounded-sm border border-white/[0.08] bg-obsidian-900/75 p-6 transition-colors hover:border-white/[0.16] sm:p-7"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-sunset-400">
                              {q.code}
                            </span>
                            <span className="text-ash-500">/</span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ash-400">
                              {q.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                                answered
                                  ? 'bg-organic-500/20 text-organic-300'
                                  : 'bg-white/[0.06] text-ash-400'
                              }`}
                            >
                              {answered ? 'Yanıtlandı' : 'Boş'}
                            </span>

                            <button
                              type="button"
                              onClick={() => goToQuestion(idx)}
                              className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3 py-1.5 text-xs font-medium text-ash-200 transition-colors hover:border-sunset-500/60 hover:text-sunset-300"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>Düzenle</span>
                            </button>
                          </div>
                        </div>

                        <h4 className="mt-3 text-base font-medium leading-relaxed text-ash-100">
                          {q.text}
                        </h4>

                        <div
                          className={`mt-4 rounded-sm border px-5 py-4 text-sm leading-[1.8] ${
                            answered
                              ? 'border-white/[0.08] bg-obsidian-950/90 text-ash-200 whitespace-pre-wrap'
                              : 'border-dashed border-white/[0.1] bg-obsidian-950/40 italic text-ash-500'
                          }`}
                        >
                          {answered
                            ? text
                            : 'Bu soru henüz yanıtlanmadı. Kendi yanıtınızı eklemek için "Düzenle" düğmesini kullanabilirsiniz.'}
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Review Footer Controls */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-white/[0.08] bg-obsidian-900/80 p-6 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onViewModeChange('questions')}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ash-200 transition-colors hover:text-sunset-300"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Sorulara Geri Dön</span>
                  </button>

                  {!confirmClear ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-ash-400 transition-colors hover:text-red-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Kayıtlı Yanıtları Temizle</span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3 rounded-sm border border-red-500/40 bg-red-950/30 px-4 py-2.5 text-xs">
                      <span className="text-ash-200">
                        Tüm yerel yanıtlar silinsin mi?
                      </span>
                      <button
                        type="button"
                        onClick={handleConfirmClear}
                        className="rounded-sm bg-red-600 px-3 py-1 font-semibold text-white hover:bg-red-500"
                      >
                        Evet, Temizle
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="rounded-sm border border-white/15 px-3 py-1 text-ash-200 hover:text-white"
                      >
                        Vazgeç
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* DEDICATED ACADEMIC PRINT SHEET (VISIBLE ONLY WHEN PRINTING) */}
      <div className="print-only print-sheet hidden print:block">
        <div className="border-b-2 border-gray-900 pb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-600">
            WALL-E Film Analizi ve Yapay Zekâ Destekli Tasarım Üretimleri
          </p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">
            WALL-E — A FUTURE WORTH SAVING | Akademik Değerlendirme Raporu
          </h1>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-700">
            {meta.fullName.trim() && (
              <div>
                <strong>Ad Soyad:</strong> {meta.fullName.trim()}
              </div>
            )}
            {meta.studentNumber.trim() && (
              <div>
                <strong>Öğrenci No:</strong> {meta.studentNumber.trim()}
              </div>
            )}
            {meta.courseSection.trim() && (
              <div>
                <strong>Ders / Şube:</strong> {meta.courseSection.trim()}
              </div>
            )}
            <div>
              <strong>Tamamlanan Soru:</strong> {completedCount} / {totalQuestions}
            </div>
            <div>
              <strong>Tarih:</strong>{' '}
              {new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' }).format(
                new Date()
              )}
            </div>
          </div>
        </div>

        <div className="mt-4">
          {EVALUATION_QUESTIONS.map((q) => {
            const answer = (answers[q.id] ?? '').trim();
            return (
              <div key={q.id} className="print-question-item">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-600">
                  {q.code} — {q.category}
                </p>
                <p className="mt-1 font-semibold text-gray-900">{q.text}</p>
                <p className="mt-2 whitespace-pre-wrap text-gray-800">
                  {answer.length > 0 ? answer : '[Henüz yanıtlanmadı]'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
