import './App.css'
import gameplay from './assets/MechaDemoVid.webm';

const technologies = [
  'JavaScript',
  'React',
  'Three.js',
  'Node.js',
  'PostgreSQL',
  'Git',
  'AWS'
];

function App() {
  return (
    <div id="app-wrapper">
      <header id="nav-bar-wrapper">
        <nav id="nav-bar" aria-label="Main Navigation">
          <a href="/" class="logo">{'<J ADDLEMAN>'}</a>
          <ul class="nav-links">
            <li><a href="#home" aria-current="page">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#about">About</a></li>
            <li><a className="contact-btn" href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="hero-section">
          <div className="hero-content">
            <p className="hero-label">Full Stack Software Engineer</p>
            <h1>I build interactive web experiences.</h1>

            <p className="hero-description">
              Combining Software Engineering, creative problem-solving
              and interactive design to build applications for the modern web.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#projects-wrapper">View Projects ↗</a>

              <a className="btn-secondary" href="#about-me">About Me</a>
            </div>
          </div>
          <div className="hero-visual">
            <video
              src={gameplay}
              alt="Iron Walker game preview"
              autoPlay
              loop
              muted
              playsInLine
              />
          </div>
        </section>
        <section id="tech-stack">
          <p className="section-label">Tools & Technologies</p>

          <ul className="tech-list">
            {technologies.map(tech => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>
        <section id="projects-wrapper">Projects Section</section>
        <section id="about-me">About Me Section</section>
      </main>

      <footer id="footer">Contact Section</footer>
    </div>
  )
}

export default App
