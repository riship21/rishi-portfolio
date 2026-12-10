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
          <p className="section-eyebrow">01 / Projects</p>
          <h2>Selected <span className="serif-accent">projects</span></h2>
          <p className="section-subtitle">A look at what I have built and studied.</p>
        </div>
        <div className="section-aside">5 projects <span>/</span> Code and results</div>
      </div>
      <div className="filter-row" role="group" aria-label="Filter projects by area">
        {categories.map(category=><button key={category} type="button" className={`filter-pill ${active===category?"filter-active":""}`} aria-pressed={active===category} onClick={()=>setActive(category)}>{category}</button>)}
      </div>
      <div className="project-grid" aria-live="polite">
        {visible.map((project,index)=><article className={`project-card ${index<2&&active==="All"?"project-card-wide":""}`} key={project.slug}>
          <Link className="project-card-link" href={`/projects/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
            <div className="project-art-container"><Artwork slug={project.slug}/><span className="project-view" aria-hidden="true"><ArrowUpRight/></span></div>
            <div className="project-card-copy">
              <div className="project-card-meta"><span>{project.eyebrow}</span><span>{project.year}</span></div>
              <h3>{project.shortTitle}</h3>
              <p>{project.summary}</p>
              <ul className="project-card-tags" aria-label="Technologies">{project.tags.slice(0,3).map(tag=><li key={tag}>{tag}</li>)}</ul>
              <div className="project-card-bottom"><span>View project</span><ArrowRight/></div>
            </div>
          </Link>
        </article>)}
      </div>
    </div>
  </section>;
}
