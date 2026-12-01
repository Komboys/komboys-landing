import { useState } from 'react'
import FlipCard from './modules/FlipCard'
import heroLogo from './assets/Pink Pixel Cat Komboys Logo.png'
import pixelCatLogo from './assets/PixelcatLogo.png'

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
        <div className="hero-topline"><span>INDEPENDENT DEVELOPER COLLECTIVE</span><span>EST. 2026 — ONLINE</span></div>
        <div className="hero-art">
          <img className="hero-logo" src={heroLogo} alt="Komboys — independent developer collective" />
        </div>
        <div className="hero-bottomline">
          <p>A small crew making <span>good things</span> on the internet.</p>
          <a className="circle-link" href="#about" aria-label="Scroll to about section">↓</a>
        </div>
        <div className="hero-index">K / 001</div>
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
          <h2>The <em>people</em><br/>behind the pixels.</h2>
          <p>Three collaborators. Different strengths. One shared playground.</p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <FlipCard
              key={member.index}
              className="team-flip"
              width={320}
              height={420}
              radius={14}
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
                  <div className="flip-top"><span>MEMBER / {member.index}</span><span className="flip-cross">✳</span></div>
                  <div className="flip-center">
                    <div className="flip-orbit" />
                    <img className="flip-photo" src={member.avatar} alt={`${member.name}'s GitHub avatar`} loading="lazy" />
                  </div>
                  <div>
                    <h3 className="flip-name">{member.name}</h3>
                    <p className="flip-role">{member.role}</p>
                  </div>
                  <div className="flip-hint">CLICK / DRAG TO FLIP ↗</div>
                </div>
              }
              back={
                <div className="flip-face flip-back">
                  <div className="flip-top"><span>PROFILE / {member.index}</span><span className="flip-cross">✳</span></div>
                  <div className="flip-center">
                    <p className="flip-back-label">GITHUB</p>
                    <h3>{member.handle}</h3>
                    <p className="flip-bio">Part of the Komboys collective — building good things on the internet.</p>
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
        <div className="closing-decoration" aria-hidden="true"><div className="closing-ring"/><Sparkle className="closing-star"/></div>
        <div className="closing-content">
          <p className="mono-label">HAVE AN IDEA?</p>
          <h2>Let’s make<br/><em>something</em> real.</h2>
          <a className="closing-button" href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">Find us on GitHub <ArrowUpRight /></a>
        </div>
        <div className="closing-cat"><CatLogo /></div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><CatLogo className="footer-mark" /> KOMBOYS<span>.</span></a>
        <p>Made with curiosity, caffeine & questionable commits.</p>
        <div><span>© 2026 KOMBOYS</span><a href={GITHUB_ORG_URL} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight /></a></div>
      </footer>
    </main>
  )
}
