<h1 className="hero-name name-reveal reveal"></h1>
import { FaLinkedin, FaGithub } from 'react-icons/fa'
export default function Hero() {
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();

  const x = (e.clientX - rect.left - rect.width / 2) / 15;
  const y = (e.clientY - rect.top - rect.height / 2) / 15;

  e.currentTarget.querySelector(".hero-image")?.setAttribute(
    "style",
    `transform: translate(${x}px, ${y}px)`
  );
};

const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
  e.currentTarget.querySelector(".hero-image")?.setAttribute(
    "style",
    "transform: translate(0, 0)"
  );
};
  return (
    <section id="home" className="home-section">
      <div className="background-glow" />

      <div className="side-text side-left">
        <span>LEARN</span>
        <span>BUILD</span>
        <span>GROW</span>
        <span>REPEAT</span>
        <div className="side-line" />
      </div>

      <div className="side-text side-right">
        <span>TECHNOLOGY</span>
        <span>MEETS</span>
        <span>BUSINESS</span>
        <span>POSSIBILITIES</span>
        <div className="side-line" />
      </div>

      <div className="hero-content">
        <div className="profile-wrapper">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-ring"
          onMouseMove={handleMouseMove}
onMouseLeave={handleMouseLeave}>
            <img
              src="/public/Profile.webp"
              alt="Rimjhim Manna"
              className="public/Profile-image"
            />
          </div>

          <span className="glow-dot dot-one" />
          <span className="glow-dot dot-two" />
        </div>

        <div className="hello-text">
          <span className="hello-line" />
          HELLO, I'M
          <span className="hello-line" />
        </div>

        <h1 className="hero-name name-reveal">
  <span>RIMJHIM</span>{' '}
  <span className="blue-text">MANNA</span>
</h1>
        <h2 className="hero-title">
          B.Tech Student in Computer Science and Engineering
          <br />
          specializing in Business Systems
        </h2>

        <p className="hero-description">
          Exploring ideas where technology meets business,
          <br className="desktop-break" />
          and trying to turn them into solutions of real-world problems.
        </p>

        <div className="hero-buttons">
          <a href="#about" className="primary-button">
            Explore My Journey <span>→</span>
          </a>
        </div>

        <p className="connect-label">Connect</p>

        <div className="social-links">
  <a
    href="https://www.linkedin.com/in/rimjhim-manna036/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/RimjhimManna036"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    <FaGithub />
  </a>
</div>
      </div>
    </section>
  )
}