import Background from './components/Background';
import HeaderContainer from './components/containers/HeaderContainer';
import AboutContainer from './components/containers/AboutContainer';
import ExperienceContainer from './components/containers/ExperienceContainer';
import SkillsContainer from './components/containers/SkillsContainer';
import ContactContainer from './components/containers/ContactContainer';

function App() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#0A0A0B] text-zinc-100">
      <Background />
      <HeaderContainer />
      <main className="flex-1">
        <AboutContainer />
        <ExperienceContainer />
        <SkillsContainer />
        <ContactContainer />
      </main>
      <footer className="border-t border-white/[0.07] py-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 text-xs text-zinc-500 sm:px-6">
          <p>© {new Date().getFullYear()} Josh Velasquez</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
