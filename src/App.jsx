import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import TechStack from "./sections/TechStack";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Abilities from "./sections/Abilities";
import Navbar from "./components/NavBar";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <Projects />
    <Abilities />
    <Education />
    <Certifications />
    <TechStack />
    <Contact />
    <Footer />
  </>
);

export default App;
