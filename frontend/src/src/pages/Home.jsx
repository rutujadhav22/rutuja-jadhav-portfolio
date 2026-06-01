import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ProfileModal from '../components/ProfileModal';

export default function Home({ theme, onToggleTheme, profileOpen, onOpenProfile, onCloseProfile }) {
  return (
    <>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main>
        <Hero onOpenProfile={onOpenProfile} />
        <About onOpenProfile={onOpenProfile} />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ProfileModal open={profileOpen} onClose={onCloseProfile} />
    </>
  );
}
