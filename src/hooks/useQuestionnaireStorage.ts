import { useCallback, useEffect, useMemo, useState } from 'react';
import { EVALUATION_QUESTIONS } from '../data/questions';
import { QuestionnaireState, StudentMeta } from '../types';

const STORAGE_KEY = 'walle_future_worth_saving_evaluation_v1';

const DEFAULT_META: StudentMeta = {
  fullName: '',
  studentNumber: '',
  courseSection: '',
};

const EMPTY_STATE: QuestionnaireState = {
  answers: {},
  meta: DEFAULT_META,
  lastUpdated: null,
};

function loadInitialState(): QuestionnaireState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<QuestionnaireState>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      meta: {
        ...DEFAULT_META,
        ...(parsed.meta && typeof parsed.meta === 'object' ? parsed.meta : {}),
      },
      lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : null,
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function useQuestionnaireStorage() {
  const [state, setState] = useState<QuestionnaireState>(loadInitialState);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private mode errors gracefully
    }
  }, [state]);

  const updateAnswer = useCallback((questionId: number, value: string) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: value,
      },
      lastUpdated: new Date().toISOString(),
    }));
    setJustSaved(true);
  }, []);

  const updateMeta = useCallback((field: keyof StudentMeta, value: string) => {
    setState((prev) => ({
      ...prev,
      meta: {
        ...prev.meta,
        [field]: value,
      },
      lastUpdated: new Date().toISOString(),
    }));
    setJustSaved(true);
  }, []);

  const clearAll = useCallback(() => {
    setState(EMPTY_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    if (!justSaved) return;
    const timer = window.setTimeout(() => setJustSaved(false), 1800);
    return () => window.clearTimeout(timer);
  }, [justSaved, state.lastUpdated]);

  const completedCount = useMemo(() => {
    return EVALUATION_QUESTIONS.filter(
      (q) => (state.answers[q.id] ?? '').trim().length > 0
    ).length;
  }, [state.answers]);

  const isQuestionAnswered = useCallback(
    (questionId: number) => (state.answers[questionId] ?? '').trim().length > 0,
    [state.answers]
  );

  return {
    answers: state.answers,
    meta: state.meta,
    lastUpdated: state.lastUpdated,
    justSaved,
    completedCount,
    totalQuestions: EVALUATION_QUESTIONS.length,
    updateAnswer,
    updateMeta,
    clearAll,
    isQuestionAnswered,
  };
}
