import Link from "next/link";
import { ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";
import { person } from "@/lib/site";

export default function Footer(){
  return <footer id="contact" className="site-footer">
    <div className="shell footer-inner">
      <p className="section-eyebrow">05 / CONTACT</p>
      <div className="footer-main">
        <div>
          <h2>Want to <em>get in touch?</em></h2>
          <p>I am looking for full-time software engineering roles starting in 2027. You can reach me by email or LinkedIn.</p>
        </div>
        <a className="button button-primary footer-mail" href={`mailto:${person.email}`}>Send an email <ArrowUpRight/></a>
      </div>
      <div className="footer-bottom">
        <Link className="footer-logo" href="/">rp</Link>
        <span>© {new Date().getFullYear()} Rishi Patel</span>
        <div className="footer-links">
          <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GithubIcon /></a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedinIcon /></a>
          <a href={person.resume} target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight/></a>
        </div>
      </div>
    </div>
  </footer>;
}
