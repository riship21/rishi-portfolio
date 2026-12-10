import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Artwork from "@/components/Artwork";
import ProjectWorkflow from "@/components/ProjectWorkflow";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { projects } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p=>p.slug===slug);
  return project ? {title:project.title,description:project.summary} : {title:"Project not found"};
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug }=await params;
  const project=projects.find(p=>p.slug===slug);
  if(!project) notFound();
  const index=projects.findIndex(p=>p.slug===slug);
  const next=projects[(index+1)%projects.length];
  return <>
    <Header/>
    <main>
      <section className="project-detail-hero">
        <div className="shell">
          <Link className="breadcrumb" href="/#work">← Back to selected work</Link>
          <div className="detail-title-grid">
            <div><p className="section-eyebrow">Case study / 0{index+1} <span>|</span> {project.year}</p><h1>{project.title}</h1><p className="detail-intro">{project.summary}</p>
              <div className="detail-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="detail-links">{project.demo&&<a className="button button-primary" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>}{project.github&&<a className="button button-secondary" href={project.github} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight/></a>}{project.paper&&<a className="button button-secondary" href={project.paper} target="_blank" rel="noopener noreferrer">Read paper <ArrowUpRight/></a>}</div>
            </div>
            <div className="detail-art"><Artwork slug={project.slug}/></div>
          </div>
          <ProjectWorkflow slug={project.slug}/>
        </div>
      </section>
      <section className="detail-content section-block">
        <div className="shell detail-content-grid">
          <aside><span className="section-eyebrow">Project overview</span><p>Project / {project.year}</p><h2>Project details</h2></aside>
          <div className="detail-article">
            <section><span className="detail-section-number">01 / Challenge</span><h2>What I wanted to solve</h2><p>{project.challenge}</p></section>
            <section><span className="detail-section-number">02 / Approach</span><h2>How I approached it</h2><ul>{project.approach.map(item=><li key={item}>{item}</li>)}</ul></section>
            {project.slug==="optionsurface"&&<figure className="detail-screenshot">
              <a href="/images/projects/optionsurface-demo.png" target="_blank" rel="noopener noreferrer" aria-label="Open the OptionSurface screenshot at full size">
                <Image src="/images/projects/optionsurface-demo.png" alt="Screenshot of the working OptionSurface WebGL2 dashboard" width={1918} height={955} sizes="(max-width: 1000px) calc(100vw - 48px), 840px" loading="lazy" />
              </a>
              <figcaption><span>Actual OptionSurface application</span><a href="/images/projects/optionsurface-demo.png" target="_blank" rel="noopener noreferrer">Open full-size image ↗</a><a href="https://riship21.github.io/OptionSurface/" target="_blank" rel="noopener noreferrer">Try the live demo ↗</a></figcaption>
            </figure>}
            <section><span className="detail-section-number">03 / Outcomes</span><h2>Results</h2><ul>{project.outcomes.map(item=><li key={item}>{item}</li>)}</ul></section>
            {project.caveat&&<div className="detail-disclaimer"><strong>Context and limitations</strong><p>{project.caveat}</p></div>}
          </div>
        </div>
      </section>
      <section className="next-project-section"><div className="shell"><span className="section-eyebrow">Keep exploring</span><Link href={`/projects/${next.slug}`} className="next-project-link"><span><small>Up next / Project 0{(index+1)%projects.length+1}</small><strong>{next.title}</strong></span><ArrowRight/></Link></div></section>
    </main>
    <Footer/>
  </>;
}
