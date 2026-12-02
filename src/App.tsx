import { useState } from 'react'
import FlipCard from './modules/FlipCard'
import Grainient from './modules/GradientBG'
import HalftoneReveal from './modules/HalftoneReveal'
import DecryptedText from './modules/DecryptedText'
import heroLogo from './assets/Pink Pixel Cat Komboys Logo.png'
import pixelCatLogo from './assets/PixelcatLogo.png'
import theHi from './assets/thehi.png'
import peeking from './assets/peeking.png'

const GITHUB_ORG_URL = 'https://github.com/Komboys'

const team = [
  { index: '01', name: 'Hafiz', role: 'Developer', handle: '@fizray', avatar: 'https://avatars.githubusercontent.com/u/63831260?s=400&v=4', profile: 'https://github.com/fizray' },
  { index: '02', name: 'Bumi', role: 'Developer', handle: '@ComplexMaJa', avatar: 'https://avatars.githubusercontent.com/u/181100695?s=400&v=4', profile: 'https://github.com/ComplexMaJa' },
  { index: '03', name: 'Zaki', role: 'Developer', handle: '@RajaYappingg', avatar: 'https://avatars.githubusercontent.com/u/191817334?s=400&v=4', profile: 'https://github.com/RajaYappingg' },
]

const projects = [
  { number: '01', name: 'Featured repository', description: 'A short description of what this project does.', status: 'REPLACE WITH REPO' },
  { number: '02', name: 'Another good idea', description: 'A short description of what this project does.', status: 'REPLACE WITH REPO' },
  { number: '03', name: 'Currently building', description: 'A short description of what this project does.', status: 'IN PROGRESS' },
]

function CatLogo({ className = '' }: { className?: string }) {
  return <img className={className} src={pixelCatLogo} alt="" aria-hidden="true" />
}

function Sparkle({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 48 48" aria-hidden="true"><path d="M24 0c3.8 14.2 9.8 20.2 24 24-14.2 3.8-20.2 9.8-24 24C20.2 33.8 14.2 27.8 0 24 14.2 20.2 20.2 14.2 24 0Z" fill="currentColor"/></svg>
}

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow-up">↗</span>
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.4 1.24-3.24-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.24 0 4.63-2.81 5.65-5.49 5.95.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.57 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5Z" />
    </svg>
  )
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
    </svg>
  )
}

function CubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 10 9-5M12 12 3 7m9 5v10" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Komboys home">
          <CatLogo className="brand-mark" />
          <span>komboys<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>The team</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a className="nav-github" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-art">
          <img className="hero-logo" src={heroLogo} alt="Komboys — independent developer collective" />
        </div>
        <div className="hero-bottomline">
          <p>A small crew making <span>good things</span> on the internet.</p>
        </div>
      </section>

      <section className="intro-section section-shell" id="about">
        <div className="section-kicker"><span>01 / THE COLLECTIVE</span><span>ABOUT US</span></div>
        <div className="intro-grid">
          <h2>Small team.<br/><em>Big</em> energy.</h2>
          <div className="intro-copy">
            <p className="intro-lead">We’re Komboys — three people who like turning curious ideas into useful things.</p>
            <p>We experiment, build, break things, and make them better. From tiny utilities to ambitious side projects, we care about thoughtful details and software that feels good to use.</p>
            <a className="text-link" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">Explore our GitHub <ArrowUpRight /></a>
          </div>
        </div>
        <CatLogo className="orbit-stamp" />
      </section>

      <section className="team-section section-shell" id="team">
        <div className="section-kicker"><span>02 / THE PEOPLE</span><span>THREE BRAINS, ONE TAB GROUP</span></div>
        <div className="section-heading-row">
          <h2>Scientist reveal<br/>the <em>boys</em></h2>
          <img className="team-heading-art" src={theHi} alt="Illustration of a smiling pink cat" />
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <FlipCard
              key={member.index}
              className="team-flip"
              width={320}
              height={300}
              radius={18}
              background="#fff"
              color="#28121d"
              shadow
              shadowColor="#f32d79"
              shadowOpacity={0.18}
              tiltMax={8}
              glareOpacity={0.16}
              ariaLabel={`Flip card for ${member.name}`}
              front={
                <div className="flip-face flip-front">
                  <div className="card-top">
                    <span>MEMBER / {member.index}</span>
                    <span className="card-slashes"><i/><i/><i/></span>
                  </div>
                  <div className="card-main">
                    <div className="card-avatar">
                      <span className="card-orbit" />
                      <img className="card-photo" src={member.avatar} alt={`${member.name}'s GitHub avatar`} loading="lazy" />
                      <Sparkle className="card-sparkle" />
                    </div>
                    <div className="card-identity">
                      <h3>{member.name}</h3>
                      <p>{member.role}</p>
                    </div>
                  </div>
                  <div className="card-bottom">
                    <div className="card-icons">
                      <span className="icon-chip"><GitHubIcon /></span>
                      <span className="icon-chip"><CodeIcon /></span>
                      <span className="icon-chip"><CubeIcon /></span>
                    </div>
                    <div className="card-action">
                      <div className="card-pixels" aria-hidden="true"><i/><i/><i/><i/></div>
                      <a
                        href={member.profile}
                        target="_blank"
                        rel="noreferrer"
                        className="card-arrow"
                        aria-label={`Open ${member.name}'s GitHub profile`}
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => event.stopPropagation()}
                      >
                        <ArrowUpRight />
                      </a>
                    </div>
                  </div>
                </div>
              }
              back={
                <div className="flip-face flip-back">
                  <div className="card-top">
                    <span>PROFILE / {member.index}</span>
                    <span className="card-slashes"><i/><i/><i/></span>
                  </div>
                  <div className="card-main">
                    <div className="card-identity">
                      <h3>{member.handle}</h3>
                      <p>Part of the Komboys collective — building good things on the internet.</p>
                    </div>
                  </div>
                  <div className="flip-bottom">
                    <a
                      href={member.profile}
                      target="_blank"
                      rel="noreferrer"
                      className="member-link"
                      onPointerDown={(event) => event.stopPropagation()}
                      onClick={(event) => event.stopPropagation()}
                    >
                      View profile <ArrowUpRight />
                    </a>
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </section>

      <section className="projects-section section-shell" id="projects">
        <div className="section-kicker"><span>03 / THE WORK</span><span>MADE WITH CURIOSITY</span></div>
        <div className="section-heading-row projects-heading">
          <h2>Things we’ve<br/><em>put into orbit.</em></h2>
          <a className="text-link" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">All repositories <ArrowUpRight /></a>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <a className="project-row" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className="project-main"><h3>{project.name}</h3><p>{project.description}</p></div>
              <span className="project-status">{project.status}</span>
              <span className="project-arrow"><ArrowUpRight /></span>
            </a>
          ))}
        </div>
        <p className="edit-note"><span>↳</span> Replace these sample entries with your repositories and link each row to its GitHub URL.</p>
      </section>

      <section className="closing-section">
        <div className="closing-bg" aria-hidden="true">
          <Grainient
            colors={['#e91668', '#f32d79', '#ff5f9f', '#ffabc9']}
            type="linear"
            angle={55}
            speed={1.4}
            flow={0.9}
            scale={0.9}
            bands={1}
            softness={0.85}
            silk={0.3}
            grainAmount={0.04}
            grainSize={1}
            grainAnimated
            interactive
            stir={0.9}
            clickSwirl
            intro
            dpr={1.5}
          />
        </div>
        <div className="closing-decoration" aria-hidden="true"><div className="closing-ring"/><Sparkle className="closing-star"/></div>
        <div className="closing-content">
          <p className="mono-label">HAVE AN IDEA?</p>
          <h2>
            <DecryptedText text="Let’s make" animateOn="inViewHover" speed={55} maxIterations={12} sequential scrambleColor="#ffd8e7" />
            <br/>
            <em><DecryptedText text="something" animateOn="inViewHover" speed={55} maxIterations={12} sequential scrambleColor="#ffffff" /></em>
            <DecryptedText text=" real." animateOn="inViewHover" speed={55} maxIterations={12} sequential scrambleColor="#ffd8e7" />
          </h2>
          <a className="closing-button" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">Find us on GitHub <ArrowUpRight /></a>
        </div>
        <div className="closing-cat"><CatLogo /></div>
        <div className="closing-peek" aria-label="Peeking cat">
          <HalftoneReveal
            src={peeking}
            fit="contain"
            mode="mono"
            shape="dot"
            cellSize={5}
            angle={45}
            dotScale={0.9}
            inkColor="#ffd0e2"
            paperColor="#000000"
            contrast={1}
            revealRadius={170}
            softness={0.7}
            linger={1.2}
            wander
            clickBurst
            intro
          />
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><CatLogo className="footer-mark" /> KOMBOYS<span>.</span></a>
        <p>Made with curiosity, caffeine & questionable commits.</p>
        <div><span>© 2026 KOMBOYS</span><a href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a></div>
      </footer>
    </main>
  )
}
