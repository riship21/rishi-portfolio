"use client";

import Link from "next/link";
import { useState } from "react";
import Artwork from "./Artwork";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { categories, projects, type Category } from "@/lib/site";

export default function ProjectShelf(){
  const [active,setActive]=useState<Category>("All");
  const visible=projects.filter(p=>active==="All"||p.category===active||p.also.includes(active));

  return <section id="work" className="work-section section-block">
    <div className="shell">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">01 / PROJECTS</p>
          <h2>Selected <span className="serif-accent">projects</span></h2>
          <p className="section-subtitle">I have included the code, methods, and results for the projects below. Choose a category to explore the details.</p>
        </div>
        <div className="section-aside">5 PROJECTS <span>/</span> SOURCE AVAILABLE</div>
      </div>
      <div className="filter-row" role="group" aria-label="Filter projects by area">
        {categories.map(category=><button key={category} type="button" className={`filter-pill ${active===category?"filter-active":""}`} aria-pressed={active===category} onClick={()=>setActive(category)}>{category}</button>)}
      </div>
      <div className="project-grid" aria-live="polite">
        {visible.map((project,index)=><article className={`project-card ${index<2&&active==="All"?"project-card-wide":""}`} key={project.slug}>
          <Link className="project-card-link" href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
            <div className="project-art-container"><Artwork slug={project.slug}/><span className="project-view">Explore project <ArrowUpRight/></span></div>
            <div className="project-card-copy">
              <div className="project-card-meta"><span>{project.eyebrow}</span><span>{project.year}</span></div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="project-card-bottom"><span>{project.metric}</span><ArrowRight/></div>
            </div>
          </Link>
        </article>)}
      </div>
      <div className="project-footnote"><span className="signal-dot"/> Project pages include source code, methods, and relevant limitations.</div>
    </div>
  </section>;
}
