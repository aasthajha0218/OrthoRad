import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Dataset from './components/Dataset';
import Pipeline from './components/Pipeline';
import Models from './components/Models';
import Results from './components/Results';
import CaseStudies from './components/CaseStudies';
import Team from './components/Team';
import MyContribution from './components/MyContribution';
import TechStack from './components/TechStack';
import Challenges from './components/Challenges';
import Limitations from './components/Limitations';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Dataset />
        <Pipeline />
        <Models />
        <Results />
        <CaseStudies />
        <Team />
        <MyContribution />
        <TechStack />
        <Challenges />
        <Limitations />
      </main>
      <Footer />
    </div>
  );
}
