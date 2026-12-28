import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { aboutDescription } from "./descriptions.js";
import Section from "./components/Section/Section.jsx"
import NameText from "./components/NameText/NameText.jsx"
import AboutContent from "./components/AboutContent/AboutContent.jsx";
import NavBar from "./components/NavBar/NavBar.jsx"
import ProjectCarousel from "./components/ProjectCarousel/ProjectCarousel.jsx";
import Experience from "./components/Experience/Experience.jsx";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      easing: "ease-out-cubic",
    });
  }, []);
  return (
    <>
      <NavBar />
      <Section id="homeSection">
        <NameText />
      </Section>
      <Section id="aboutSection">
        <AboutContent content={aboutDescription} />
      </Section>
      <Section id="experienceSection">
        <Experience />
      </Section>
      <Section id="projectSection">
        <ProjectCarousel />
      </Section>

    </>
  )
}

export default App
