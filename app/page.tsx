import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Artwork from "@/components/Artwork";
import ProjectShelf from "@/components/ProjectShelf";
import { ArrowRight, ArrowUpRight, GithubIcon, LinkedinIcon } from "@/components/Icons";
import { experience, person } from "@/lib/site";

export default function Home() {
  return <>
    <Header/>
    <main>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-haze" aria-hidden="true"/>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <div className="availability"><span className="availability-light"/> AVAILABLE FOR FULL-TIME ROLES IN 2027</div>
            <p className="hero-kicker">SOFTWARE ENGINEER AND COMPUTER SCIENCE STUDENT</p>
            <h1 id="hero-heading" className="hero-name">Rishi <span>Patel</span></h1>
            <p className="hero-statement">I build web applications and Python tools, then test how they work.</p>
            <p className="hero-description">I am completing a Master of Science in Computer Science at UT Knoxville in May 2027. My recent projects include a WebGL2 data explorer, internet routing analysis, and browser extension security tools.</p>
            <div className="hero-actions">
              <Link href="/#work" className="button button-primary">Explore projects <ArrowRight/></Link>
              <a href={person.resume} target="_blank" rel="noopener noreferrer" className="button button-secondary">View resume <ArrowUpRight/></a>
            </div>
            <div className="hero-socials"><span>FIND ME ON</span><a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a><a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a><span className="hero-social-line" /></div>
          </div>
          <div className="hero-feature" aria-label="Featured project: OptionSurface">
            <div className="featured-lift">FEATURED PROJECT <span> / 001</span></div>
            <div className="feature-window">
              <div className="window-top"><div className="window-controls"><i/><i/><i/></div><span>Live project preview</span><span className="online-pill"><i/> LIVE</span></div>
              <div className="window-art"><Artwork slug="optionsurface" compact/></div>
              <div className="window-overlay"><div><span>FEATURED / FINANCIAL VISUALIZATION</span><h2>OptionSurface</h2><p>Explore sample options volatility data in an interactive 3D view.</p></div><a aria-label="Visit the live OptionSurface demo" href="https://riship21.github.io/OptionSurface/" target="_blank" rel="noopener noreferrer"><ArrowUpRight/></a></div>
            </div>
            <div className="feature-caption"><span>JAVASCRIPT  |  WEBGL2  |  GLSL</span><span className="feature-caption-right">INTERACTIVE DEMO <ArrowUpRight/></span></div>
          </div>
          <div className="hero-bottom-line"><div className="hero-disciplines"><span>FULL-STACK DEVELOPMENT</span><span>SECURITY</span><span>RESEARCH</span><span>DATA SYSTEMS</span></div><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <ProjectShelf/>

      <section id="about" className="section-block about-section">
        <div className="shell about-grid">
          <div className="about-left"><p className="section-eyebrow">02 / ABOUT ME</p><h2>My background<br/><span className="serif-accent">in software</span></h2></div>
          <div className="about-right"><p className="about-lead">My recent work includes <em>web development</em>, security analysis, and research projects.</p>
            <p>I am pursuing a Master of Science in Computer Science at the University of Tennessee, Knoxville, and expect to graduate in May 2027. I earned my Bachelor of Science in Computer Science from Virginia Tech.</p>
            <p>I have built a 3D data visualization application with WebGL2, used Python to study internet routing data, and worked on browser extension permission analysis. Each project involves understanding the data, writing the code, and checking the results.</p>
            <div className="about-facts">
              <div><span>EDUCATION</span><strong>M.S. Computer Science</strong><small>UT Knoxville | May 2027</small></div>
              <div><span>PREVIOUSLY</span><strong>B.S. Computer Science</strong><small>Virginia Tech | 2024</small></div>
              <div><span>CURRENT FOCUS</span><strong>Software development</strong><small>Web applications, Python, testing</small></div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-block experience-section">
        <div className="shell">
          <div className="section-heading experience-head"><div><p className="section-eyebrow">03 / EXPERIENCE</p><h2>Work and <span className="serif-accent">research</span></h2></div><p className="section-subtitle">Development, security operations, university research, and teaching.</p></div>
          <div className="experience-list">
            {experience.map((job,index)=><div className="experience-row" key={`${job.role}-${index}`}><div className="experience-number">0{index+1}</div><div className="experience-role"><h3>{job.role}</h3><p>{job.place}</p></div><p className="experience-summary">{job.description}</p><span className="experience-date">{job.year}</span></div>)}
          </div>
        </div>
      </section>

      <section id="research" className="research-section section-block">
        <div className="shell">
          <div className="research-panel">
            <div className="research-copy"><p className="section-eyebrow">04 / PUBLICATION</p><span className="research-chip">ARXIV | 2026</span><h2>Can AI-generated tests <span className="serif-accent">find real bugs?</span></h2><p>I co-authored a 2026 research preprint comparing AI-generated and existing Python unit tests. The study measures code coverage and whether the tests detect known software faults.</p><a className="button button-secondary" href="https://arxiv.org/abs/2606.08588" target="_blank" rel="noopener noreferrer">Read the paper <ArrowUpRight/></a></div>
            <div className="research-visual"><Artwork slug="llm-testing-research"/></div>
          </div>
          <div className="award-note"><span className="award-symbol">✳</span><div><strong>VTHacks X: Best First Timers award</strong><span>Our team built a research paper sharing application using React, Python, community voting, and Elo-based rankings.</span></div></div>
        </div>
      </section>
    </main>
    <Footer/>
  </>;
}
