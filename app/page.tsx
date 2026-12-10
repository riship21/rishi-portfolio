import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Artwork from "@/components/Artwork";
import ProjectShelf from "@/components/ProjectShelf";
import ProfileIcon, { type ProfileIconName } from "@/components/ProfileIcon";
import { ArrowRight, ArrowUpRight, GithubIcon, LinkedinIcon } from "@/components/Icons";
import { experience, person } from "@/lib/site";

const focusAreas: { title: string; tools: string; icon: ProfileIconName; project: string; tone: string }[] = [
  { title: "Web development", tools: "JavaScript and WebGL2", icon: "code", project: "optionsurface", tone: "mint" },
  { title: "Data and systems", tools: "Python and GraphQL", icon: "network", project: "caida-internet-measurement", tone: "blue" },
  { title: "Security analysis", tools: "Python and static analysis", icon: "shield", project: "extension-security", tone: "amber" },
  { title: "Computer vision", tools: "PyTorch and OpenGait", icon: "vision", project: "gait-recognition", tone: "purple" },
];

const experienceIcons: ProfileIconName[] = ["teaching", "network", "data", "shield", "code"];

export default function Home() {
  return <>
    <Header/>
    <main>
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-haze" aria-hidden="true"/>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">Hello, I am</p>
            <h1 id="hero-heading" className="hero-name">Rishi <span>Patel</span></h1>
            <p className="hero-statement">Software engineer and graduate student at UT Knoxville</p>
            <p className="hero-description">My projects explore interactive graphics, internet routing, software security, and testing.</p>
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

      <section id="about" className="section-block about-section" aria-labelledby="about-heading">
        <div className="shell">
          <div className="section-heading about-heading">
            <div><p className="section-eyebrow">02 / About me</p><h2 id="about-heading">My <span className="serif-accent">background</span></h2></div>
            <p className="section-subtitle">Computer science studies and the tools behind my projects.</p>
          </div>
          <div className="education-grid">
            <article className="education-card education-utk">
              <div className="education-brand">
                <Image src="/images/schools/ut-knoxville.svg" width={340} height={100} alt="" unoptimized/>
              </div>
              <div className="education-copy">
                <span className="education-date">Expected May 2027</span>
                <h3>UT Knoxville</h3>
                <p>Master of Science in Computer Science</p>
                <span className="education-location">Knoxville, Tennessee</span>
              </div>
            </article>
            <article className="education-card education-vt">
              <div className="education-brand">
                <Image src="/images/schools/virginia-tech.svg" width={340} height={103} alt="" unoptimized/>
              </div>
              <div className="education-copy">
                <span className="education-date">2024</span>
                <h3>Virginia Tech</h3>
                <p>Bachelor of Science in Computer Science</p>
                <span className="education-location">Blacksburg, Virginia</span>
              </div>
            </article>
          </div>
          <div className="focus-heading"><h3>Areas I work in</h3><p>Choose an area to see a project</p></div>
          <div className="focus-grid">
            {focusAreas.map(area => <Link className={`focus-card focus-${area.tone}`} href={`/projects/${area.project}`} key={area.title}>
              <span className="focus-icon"><ProfileIcon name={area.icon}/></span>
              <h4>{area.title}</h4>
              <p>{area.tools}</p>
              <ArrowUpRight className="focus-arrow"/>
            </Link>)}
          </div>
        </div>
      </section>

      <section id="experience" className="section-block experience-section" aria-labelledby="experience-heading">
        <div className="shell">
          <div className="section-heading experience-head"><div><p className="section-eyebrow">03 / Experience</p><h2 id="experience-heading">Work and <span className="serif-accent">research</span></h2></div></div>
          <ol className="experience-list">
            {experience.map((job,index)=><li className="experience-row" key={`${job.role}-${index}`}>
              <span className="experience-icon"><ProfileIcon name={experienceIcons[index]}/></span>
              <div className="experience-content">
                <div className="experience-top"><div className="experience-role"><h3>{job.role}</h3><p>{job.place}</p></div><span className="experience-date">{job.year}</span></div>
                <p className="experience-summary">{job.description}</p>
              </div>
            </li>)}
          </ol>
        </div>
      </section>

      <section id="research" className="research-section section-block" aria-labelledby="research-heading">
        <div className="shell">
          <div className="research-panel">
            <div className="research-copy"><p className="section-eyebrow">04 / Publication</p><span className="research-chip">arXiv preprint / 2026</span><h2 id="research-heading">Can AI-generated tests <span className="serif-accent">find real bugs?</span></h2><p>I co-authored a study comparing AI-generated and existing Python tests on code coverage and detection of known bugs.</p><a className="button button-secondary" href="https://arxiv.org/abs/2606.08588" target="_blank" rel="noopener noreferrer">Read the paper <ArrowUpRight/></a></div>
            <div className="research-visual"><Artwork slug="llm-testing-research"/><div className="research-process" aria-label="Study focus"><span>Python code</span><ArrowRight/><span>Unit tests</span><ArrowRight/><span>Bug detection</span></div></div>
          </div>
          <div className="award-note"><span className="award-symbol"><ProfileIcon name="trophy"/></span><div><span className="award-event">VTHacks X</span><strong>Best First Timers award</strong><p>A team project for sharing research papers, built with React, Python, and community voting.</p></div></div>
        </div>
      </section>
    </main>
    <Footer/>
  </>;
}
