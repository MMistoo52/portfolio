import React from 'react'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'
import site from './data/site.js'

const Section = ({ id, title, children }) => (
  <section id={id} className="section">
    <div className="container">
      <h2 className="section-title">{title}</h2>
      {children}
    </div>
  </section>
)

export default function App() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#about" className="brand">{site.name}<span className="dot">.</span></a>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#projects">Projects</a>
          </nav>
        </div>
      </header>

      <main>
        <Section id="about" title="About Me">
          <About />
        </Section>

        <Section id="skills" title="Skills">
          <Skills />
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="education" title="Education">
          <Education />
        </Section>

        <Section id="projects" title="GitHub Projects">
          <Projects />
        </Section>
      </main>

      <Footer />
    </>
  )
}