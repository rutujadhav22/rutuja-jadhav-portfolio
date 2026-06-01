import { AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import LoadingScreen from './components/LoadingScreen';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import useTheme from './hooks/useTheme';
import useCursor from './hooks/useCursor';
import { ToastProvider } from './hooks/useToast';

export default function App() {
  const { theme, setTheme } = useTheme();
  const cursor = useCursor();
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <ToastProvider>
      <ScrollProgress />
      <div className="relative min-h-screen overflow-hidden">
        <ParticleBackground />
        <div className="relative z-10">
          <Home
            theme={theme}
            onToggleTheme={toggleTheme}
            profileOpen={profileOpen}
            onOpenProfile={() => setProfileOpen(true)}
            onCloseProfile={() => setProfileOpen(false)}
          />
        </div>
        <CustomCursor {...cursor} />
        <BackToTop />
        <AnimatePresence>{loading ? <LoadingScreen key="loader" /> : null}</AnimatePresence>
      </div>
    </ToastProvider>
  );
}
