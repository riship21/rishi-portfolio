import Link from "next/link";
import { ArrowUpRight, GithubIcon, LinkedinIcon } from "./Icons";
import { person } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-heading">
      <div className="shell footer-inner">
        <p className="section-eyebrow">05 / CONTACT</p>
        <div className="footer-main">
          <div className="footer-copy">
            <h2 id="contact-heading">Get in touch</h2>
            <p className="footer-description">
              I am looking for full-time software engineering roles starting in 2027.
              Reach me by email or connect with me on LinkedIn.
            </p>
          </div>
          <div className="footer-contact">
            <p className="footer-contact-label">Email</p>
            <a className="footer-email" href={`mailto:${person.email}`}>
              <span>{person.email}</span>
              <ArrowUpRight />
            </a>
            <nav className="footer-links" aria-label="Contact links">
              <a
                className="footer-social-link"
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon /> LinkedIn
              </a>
              <a
                className="footer-social-link"
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon /> GitHub
              </a>
              <a
                className="footer-social-link"
                href={person.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume <ArrowUpRight />
              </a>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-identity">
            <Link className="footer-name" href="/">{person.name}</Link>
            <span className="footer-copyright">© {new Date().getFullYear()}</span>
          </div>
          <a className="footer-back-top" href="#top">
            Back to top <ArrowUpRight />
          </a>
        </div>
      </div>
    </footer>
  );
}
