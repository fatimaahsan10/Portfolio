import Image from "next/image";
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Award,
  BookOpen,
} from "lucide-react";
import { content as c } from "@/data/content";
import {
  Button,
  Card,
  Tags,
  SectionHeading,
  ExternalLink,
} from "@/components/ui/primitives";
import { ProjectCard } from "./project-card";
import { CopyEmail } from "@/components/ui/copy-email";
import { OrganizationLogo } from "@/components/ui/organization-logo";
export function Hero() {
  const [builtBefore, builtLink, builtAfter] = c.ui.heroBuilt;
  return (
    <section className="hero hero-simple" aria-labelledby="hero-name">
      <h1 id="hero-name">{c.heroTitle}</h1>
      <div className="hero-side">
        {c.headshot && (
          <Image
            className="headshot"
            src={c.headshot}
            alt={c.headshotAlt}
            width={360}
            height={440}
            priority
          />
        )}
        <div className="hero-connect">
          <span>{c.ui.heroConnect}</span>
          <div className="hero-connect-icons">
            <a
              href={`mailto:${c.contact.email}`}
              aria-label="Email me"
              title="Email me"
            >
              <Mail size={19} />
            </a>
            <a
              href={c.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              title="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
            <a
              href={c.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              title="GitHub"
            >
              <Github size={19} />
            </a>
          </div>
        </div>
      </div>
      <div className="hero-intro-block">
        {c.heroIntro.map((p) => (
          <p className="hero-intro" key={p}>
            {p}
          </p>
        ))}
        <p className="hero-intro">
          {builtBefore} <a href="#projects">{builtLink}</a>
          {builtAfter}
        </p>
      </div>
    </section>
  );
}
export function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        title={c.labels.projects}
      />
      <div className="project-grid">
        {c.projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
      </div>
      <h3 className="more-projects-heading">{c.ui.moreProjects}</h3>
      <div className="compact-project-grid">
        {c.projects
          .filter((p) => !p.featured)
          .map((p) => (
            <ProjectCard key={p.title} project={p} index={0} compact />
          ))}
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        title={c.labels.experience}
      />
      <div className="timeline">
        {c.experience.map((e) => (
          <article className="timeline-item" key={e.title}>
            <div className="timeline-date">
              <span className="timeline-dot" />
              {e.dates}
            </div>
            <div className="timeline-body">
              <div className="experience-heading">
                {e.logo && <OrganizationLogo logo={e.logo} />}
                <div>
                  <h3>{e.title}</h3>
                  <p className="organization">{e.organization}</p>
                </div>
              </div>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="experience-links">
                {"href" in e && e.href && (
                  <ExternalLink href={e.href}>
                    {("linkLabel" in e && e.linkLabel) || c.ui.selectionLetter}
                  </ExternalLink>
                )}
                {"verifyHref" in e && e.verifyHref && (
                  <ExternalLink href={e.verifyHref}>
                    {c.ui.verify}
                    <span className="sr-only"> {e.title}</span>
                  </ExternalLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Recognition() {
  return (
    <section id="recognition" className="section">
      <SectionHeading
        title={c.labels.recognition}
      />
      <div className="recognition-grid">
        {c.achievements.map((a, i) => (
          <Card key={a.title} className="recognition">
            <div className="award-icon">
              <Award size={24} strokeWidth={1.4} />
              <span>0{i + 1}</span>
            </div>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            {"href" in a && a.href && (
              <ExternalLink href={a.href}>{c.ui.certificate}</ExternalLink>
            )}
            {"image" in a && a.image && (
              <ExternalLink href={a.image}>{c.ui.photo}</ExternalLink>
            )}
          </Card>
        ))}
      </div>
      <div className="recognition-columns">
        <div>
          <h3 className="recognition-subheading">{c.ui.teachingHeading}</h3>
          <div className="teaching-list">
            {c.teaching.map((t) => (
              <article className="teaching-item" key={t.title}>
                <p className="eyebrow">
                  {t.organization} <span>{t.dates}</span>
                </p>
                <h4>{t.title}</h4>
                <ul>
                  {t.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="teaching-links">
                  <ExternalLink href={t.href}>{t.linkLabel}</ExternalLink>
                  {t.verifyHref && (
                    <ExternalLink href={t.verifyHref}>
                      {c.ui.verify}
                      <span className="sr-only"> {t.title}</span>
                    </ExternalLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h3 className="recognition-subheading">
            {c.ui.certificatesHeading}
          </h3>
          <div className="certificate-list">
            {c.certificates.map((a) => (
              <article className="certificate" key={a.title}>
                <BookOpen size={19} strokeWidth={1.4} />
                <div>
                  <h4>{a.title}</h4>
                  <p>{a.detail}</p>
                </div>
                <ExternalLink href={a.href}>
                  {c.ui.verify}
                  <span className="sr-only"> {a.title}</span>
                </ExternalLink>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        title={c.labels.skills}
      />
      <dl className="skills-list">
        {c.skills.map((s) => (
          <div className="skills-row" key={s.title}>
            <dt>{s.title}</dt>
            <dd>{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
export function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="container">
        <h2>{c.closing}</h2>
        <p className="contact-detail">{c.closingDetail}</p>
        <div className="contact-actions">
          <Button href={`mailto:${c.contact.email}`}>
            {c.contact.email}
            <ArrowUpRight size={18} />
          </Button>
          <CopyEmail email={c.contact.email} />
        </div>
        <div className="footer-links">
          <ExternalLink href={c.contact.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={c.contact.github}>GitHub</ExternalLink>
          {c.contact.phone && (
            <a href={`tel:${c.contact.phone.replaceAll(" ", "")}`}>
              {c.contact.phone}
            </a>
          )}
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {c.name}
          </span>
          <span>{c.ui.copyrightTagline}</span>
          <a href="#">{c.ui.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
