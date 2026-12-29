import { useCallback, useEffect, useRef, useState } from 'react';
import {
  OpeningPreloader,
  type PreloaderMode,
  type PreloaderTheme,
} from './components/OpeningPreloader';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsSection } from './components/AchievementsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProfileAssistant } from './components/ProfileAssistant';

function getInitialTheme(): PreloaderTheme {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'light';
}

function applyDocumentTheme(nextTheme: PreloaderTheme) {
  const root = document.documentElement;
  const isDark = nextTheme === 'dark';
  root.classList.toggle('dark', isDark);
  root.style.backgroundColor = isDark ? '#080C17' : '#EEF2F7';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#080C17' : '#EEF2F7');
  }
  try {
    localStorage.setItem('raihan-theme', nextTheme);
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function App() {
  const [theme, setTheme] = useState<PreloaderTheme>(getInitialTheme);
  const [showIntro, setShowIntro] = useState(true);
  const [introMode, setIntroMode] = useState<PreloaderMode>('initial');
  const [introRunId, setIntroRunId] = useState(1);
  const activeRunIdRef = useRef(1);
  const themeRef = useRef<PreloaderTheme>(theme);

  useEffect(() => {
    themeRef.current = theme;
    applyDocumentTheme(theme);
  }, [theme]);

  const handleIntroComplete = useCallback((completedRunId: number) => {
    // Guard against stale callbacks if theme toggle was clicked rapidly
    if (completedRunId === activeRunIdRef.current) {
      setShowIntro(false);
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const nextRun = activeRunIdRef.current + 1;
    activeRunIdRef.current = nextRun;
    setIntroMode('initial');
    setIntroRunId(nextRun);
    setShowIntro(true);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const nextTheme: PreloaderTheme =
      themeRef.current === 'dark' ? 'light' : 'dark';
    themeRef.current = nextTheme;
    applyDocumentTheme(nextTheme);
    setTheme(nextTheme);

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setShowIntro(false);
      return;
    }

    // Preserve current scroll position without jumping; restart clean preloader instance
    const nextRun = activeRunIdRef.current + 1;
    activeRunIdRef.current = nextRun;
    setIntroMode('toggle');
    setIntroRunId(nextRun);
    setShowIntro(true);
  }, []);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      {showIntro && (
        <OpeningPreloader
          key={introRunId}
          runId={introRunId}
          theme={theme}
          mode={introMode}
          onComplete={handleIntroComplete}
        />
      )}

      <Header theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <AchievementsSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
      <ProfileAssistant />
    </div>
  );
}

export default App;
