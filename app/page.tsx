import Link from "next/link";
import Image from "next/image";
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
            <div className="availability"><span className="availability-light" aria-hidden="true"/> Available for full-time roles in 2027</div>
            <p className="hero-kicker">Hello, I am</p>
            <h1 id="hero-heading" className="hero-name">Rishi <span>Patel</span></h1>
            <p className="hero-statement">Software engineer and graduate student at UT Knoxville</p>
            <p className="hero-description">My work includes web applications, Python tools, and software security projects. I am completing my Master of Science in Computer Science in May 2027.</p>
            <div className="hero-actions">
              <Link href="/#work" className="button button-primary">Explore projects <ArrowRight/></Link>
              <a href={person.resume} target="_blank" rel="noopener noreferrer" className="button button-secondary">View resume <ArrowUpRight/></a>
            </div>
            <div className="hero-socials"><a href={person.github} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub <ArrowUpRight/></a><a href={person.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon /> LinkedIn <ArrowUpRight/></a></div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <Image
                src="/images/rishi-patel-headshot.jpg"
                alt="Professional portrait of Rishi Patel"
                width={1254}
                height={1254}
                sizes="(max-width: 620px) calc(100vw - 40px), (max-width: 1000px) 440px, (max-width: 1300px) 40vw, 480px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <figcaption className="portrait-caption">
              <div><strong>UT Knoxville</strong><span>Master of Science in Computer Science</span></div>
              <div className="portrait-graduation"><span>Graduating</span><strong>May 2027</strong></div>
            </figcaption>
          </figure>
          <div className="hero-bottom-line"><div className="hero-disciplines"><span>Web development</span><span>Python</span><span>Software security</span><span>Research</span></div><Link href="/#work">Scroll to projects <span aria-hidden="true">↓</span></Link></div>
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
