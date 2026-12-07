import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CharactersSection } from './components/CharactersSection';
import { DesignProcessSection } from './components/DesignProcessSection';
import {
  EvaluationSection,
  EvaluationViewMode,
} from './components/EvaluationSection';
import { FilmAnalysisSection } from './components/FilmAnalysisSection';
import { FinalReflectionSection } from './components/FinalReflectionSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { VisualStorytellingSection } from './components/VisualStorytellingSection';
import { WalleSoundOverlay } from './components/WalleSoundOverlay';
import { useActiveSection } from './hooks/useActiveSection';
import { useQuestionnaireStorage } from './hooks/useQuestionnaireStorage';
import { useWalleCursorSound } from './hooks/useWalleCursorSound';
import { SectionId } from './types';

export function App() {
  const activeSection = useActiveSection();
  const [evaluationViewMode, setEvaluationViewMode] =
    useState<EvaluationViewMode>('questions');

  const {
    answers,
    meta,
    lastUpdated,
    justSaved,
    completedCount,
    totalQuestions,
    updateAnswer,
    updateMeta,
    clearAll,
    isQuestionAnswered,
  } = useQuestionnaireStorage();

  const {
    enabled: soundEnabled,
    isActive: soundActive,
    isSpeaking: soundSpeaking,
    pulse: soundPulse,
    showUnlockPrompt,
    toggleSound,
    activateAudio,
    dismissPrompt,
  } = useWalleCursorSound();

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReviewThoughts = useCallback(() => {
    setEvaluationViewMode('review');
    window.setTimeout(() => {
      const target = document.getElementById('degerlendirme');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian-950 text-ash-100">
        {/* Subtle Cinematic Grain Overlay */}
        <div aria-hidden="true" className="film-grain" />

        {/* Accessible Skip Link */}
        <a
          href="#film-analizi"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-sunset-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian-950"
        >
          İçeriğe atla
        </a>

        <Navbar
          activeSection={activeSection}
          completedCount={completedCount}
          totalQuestions={totalQuestions}
          soundEnabled={soundEnabled}
          soundActive={soundActive}
          soundSpeaking={soundSpeaking}
          onToggleSound={() => void toggleSound()}
          onNavigate={handleNavigate}
        />

        <WalleSoundOverlay
          pulse={soundPulse}
          isActive={soundActive}
          showUnlockPrompt={showUnlockPrompt}
          onActivate={() => void activateAudio(true)}
          onDismissPrompt={dismissPrompt}
        />

        <main>
          <HeroSection onNavigate={handleNavigate} />
          <FilmAnalysisSection />
          <CharactersSection />
          <VisualStorytellingSection />
          <DesignProcessSection />
          <EvaluationSection
            answers={answers}
            meta={meta}
            lastUpdated={lastUpdated}
            justSaved={justSaved}
            completedCount={completedCount}
            totalQuestions={totalQuestions}
            viewMode={evaluationViewMode}
            onViewModeChange={setEvaluationViewMode}
            onUpdateAnswer={updateAnswer}
            onUpdateMeta={updateMeta}
            onClearAll={clearAll}
            isQuestionAnswered={isQuestionAnswered}
          />
          <FinalReflectionSection onReviewThoughts={handleReviewThoughts} />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}

export default App;
