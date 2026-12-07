import { EVALUATION_QUESTIONS } from '../data/questions';
import { StudentMeta } from '../types';

export function buildEvaluationTextReport(
  answers: Record<number, string>,
  meta: StudentMeta
): string {
  const now = new Date();
  const formattedDate = new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(now);

  const answeredCount = EVALUATION_QUESTIONS.filter(
    (q) => (answers[q.id] ?? '').trim().length > 0
  ).length;

  const divider = '========================================================================';
  const thinDivider = '------------------------------------------------------------------------';

  const lines: string[] = [
    divider,
    'WALL-E — A FUTURE WORTH SAVING',
    'WALL-E Film Analizi ve Yapay Zekâ Destekli Tasarım Üretimleri',
    'Akademik Değerlendirme ve Kişisel Yansıtma Raporu',
    divider,
    '',
    `Oluşturulma Tarihi : ${formattedDate}`,
    `Tamamlanan Soru    : ${answeredCount} / ${EVALUATION_QUESTIONS.length}`,
  ];

  if (meta.fullName.trim()) {
    lines.push(`Ad Soyad           : ${meta.fullName.trim()}`);
  }
  if (meta.studentNumber.trim()) {
    lines.push(`Öğrenci Numarası   : ${meta.studentNumber.trim()}`);
  }
  if (meta.courseSection.trim()) {
    lines.push(`Ders / Şube        : ${meta.courseSection.trim()}`);
  }

  lines.push(
    '',
    'Not: Bu belgedeki tüm yanıtlar öğrencinin kendi bağımsız değerlendirmeleri',
    'olarak tarayıcıda yerel biçimde kaydedilmiş ve dışa aktarılmıştır.',
    ''
  );

  for (const question of EVALUATION_QUESTIONS) {
    const answerText = (answers[question.id] ?? '').trim();
    lines.push(thinDivider);
    lines.push(`${question.code} — ${question.category.toUpperCase()}`);
    lines.push(question.text);
    lines.push('');
    lines.push('YANIT:');
    lines.push(answerText.length > 0 ? answerText : '[Henüz yanıtlanmadı]');
    lines.push('');
  }

  lines.push(divider);
  lines.push('WALL-E — A FUTURE WORTH SAVING | Yapay Zekâ ve Tasarım Dersi');
  lines.push(divider);

  return lines.join('\n');
}

export function downloadEvaluationTextFile(
  answers: Record<number, string>,
  meta: StudentMeta
): void {
  const report = buildEvaluationTextReport(answers, meta);
  // Prepend UTF-8 BOM so Turkish characters open cleanly in Windows Notepad, Word, and macOS TextEdit
  const blob = new Blob(['\uFEFF' + report], {
    type: 'text/plain;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);

  const dateStamp = new Date().toISOString().slice(0, 10);
  const safeName = meta.fullName
    .trim()
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const filename = safeName
    ? `wall-e-degerlendirme-${safeName}-${dateStamp}.txt`
    : `wall-e-degerlendirme-${dateStamp}.txt`;

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
