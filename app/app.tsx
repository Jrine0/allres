import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Summary } from './components/Summary';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Summary />
      <Education />
      <Experience />
      <Skills />
      <Projects />
      <Leadership />
      <Footer />
    </div>
  );
}

export default App;
 
