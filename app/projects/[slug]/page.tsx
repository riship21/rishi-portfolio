import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Artwork from "@/components/Artwork";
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
            <div><p className="section-eyebrow">CASE STUDY / 0{index+1} <span>|</span> {project.year}</p><h1>{project.title}</h1><p className="detail-intro">{project.summary}</p>
              <div className="detail-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
              <div className="detail-links">{project.demo&&<a className="button button-primary" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>}{project.github&&<a className="button button-secondary" href={project.github} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight/></a>}{project.paper&&<a className="button button-secondary" href={project.paper} target="_blank" rel="noopener noreferrer">Read paper <ArrowUpRight/></a>}</div>
            </div>
            <div className="detail-art"><Artwork slug={project.slug}/></div>
          </div>
        </div>
      </section>
      <section className="detail-content section-block">
        <div className="shell detail-content-grid">
          <aside><span className="section-eyebrow">THE BREAKDOWN</span><p>Project / {project.year}</p><h2>Project details</h2></aside>
          <div className="detail-article">
            <section><span className="detail-section-number">01 / THE CHALLENGE</span><h2>What I wanted to solve</h2><p>{project.challenge}</p></section>
            <section><span className="detail-section-number">02 / THE WORK</span><h2>How I approached it</h2><ul>{project.approach.map(item=><li key={item}>{item}</li>)}</ul></section>
            {project.slug==="optionsurface"&&<figure className="detail-screenshot">
              <img src="https://riship21.github.io/OptionSurface/docs/option-surface-demo.png" alt="Screenshot of the working OptionSurface WebGL2 dashboard" loading="lazy" />
              <figcaption>Actual OptionSurface application | <a href="https://riship21.github.io/OptionSurface/" target="_blank" rel="noopener noreferrer">Try the live demo ↗</a></figcaption>
            </figure>}
            <section><span className="detail-section-number">03 / THE OUTCOME</span><h2>Results</h2><ul>{project.outcomes.map(item=><li key={item}>{item}</li>)}</ul></section>
            {project.caveat&&<div className="detail-disclaimer"><strong>Context & limitations</strong><p>{project.caveat}</p></div>}
          </div>
        </div>
      </section>
      <section className="next-project-section"><div className="shell"><span className="section-eyebrow">KEEP EXPLORING</span><Link href={`/projects/${next.slug}`} className="next-project-link"><span><small>UP NEXT / PROJECT 0{(index+1)%projects.length+1}</small><strong>{next.title}</strong></span><ArrowRight/></Link></div></section>
    </main>
    <Footer/>
  </>;
}
