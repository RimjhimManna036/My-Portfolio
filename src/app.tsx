
import { useEffect } from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import About from './components/about'
import Education from './components/education'
import Skills from './components/skill'
import Experience from './components/experience'
import Achievements from './components/achievement'
import Contact from './components/contact'
import Footer from './components/footer'

export default function App() {
  useEffect(() => {
  const elements = document.querySelectorAll(
    ".home-section h1, .home-section h2, .home-section h3, .home-section p, .home-section a, .section h1, .section h2, .section h3, .section p, .section li, .section a, .education-card, .skill-card, .experience-card, .achievement-card"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);
const handleCursorMove = (e: React.MouseEvent<HTMLElement>) => {
  document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
  document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
};
  return (
    <>
      <Navbar />
     <main onMouseMove={handleCursorMove}>
  <Hero />
  <About />
  <Education />
  <Skills />
  <Experience />
  <Achievements />
  <Contact />
 
</main>
 <Footer/>
    </>
  )
}