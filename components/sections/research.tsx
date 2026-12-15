import Image from "next/image";
import { BookOpen, Network } from "lucide-react";
import { content } from "@/data/content";
import { ProjectWorkflow } from "@/components/ui/project-workflow";
import { ProjectCard } from "./project-card";
import {
  Card,
  ExternalLink,
  SectionHeading,
  Tags,
} from "@/components/ui/primitives";

export function Research() {
  return (
    <section id="research" className="section">
      <SectionHeading title={content.labels.research} />
      <div className="research-grid">
        {content.research
          .filter((item) => !item.isPlaceholder)
          .map((item) => (
            <Card
              key={item.title}
              className={`research-card ${item.isPlaceholder ? "research-placeholder" : ""}`}
            >
              <div className="research-topline">
                {item.kind === "Research paper" ? (
                  <BookOpen size={25} strokeWidth={1.4} aria-hidden="true" />
                ) : (
                  <Network size={27} strokeWidth={1.4} aria-hidden="true" />
                )}
                <span className="eyebrow">
                  {item.isPlaceholder
                    ? content.ui.researchPlaceholder
                    : item.kind}
                </span>
              </div>
              <h3>{item.title}</h3>
              {item.workflow && (
                <ProjectWorkflow workflow={item.workflow} title={item.title} />
              )}
              {item.authors && (
                <p className="research-authors">{item.authors}</p>
              )}
              {(item.venue || item.year) && (
                <p className="research-meta">
                  {[item.venue, item.year].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className="research-summary">{item.summary}</p>
              {item.contribution && (
                <p className="research-contribution">
                  <strong>My contribution:</strong> {item.contribution}
                </p>
              )}
              {item.tags.length > 0 && <Tags items={item.tags} />}
              {(item.paperUrl || item.codeUrl) && (
                <div className="research-links">
                  {item.paperUrl && (
                    <ExternalLink href={item.paperUrl}>
                      {content.ui.readPaper}
                    </ExternalLink>
                  )}
                  {item.codeUrl && (
                    <ExternalLink href={item.codeUrl}>
                      {content.ui.researchCode}
                    </ExternalLink>
                  )}
                </div>
              )}
            </Card>
          ))}
        {content.projects
          .filter((p) => p.featured)
          .map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
      </div>
    </section>
  );
}

export function Publications() {
  return (
    <section id="publications" className="section">
      <SectionHeading title={content.labels.publications} />
      <ol className="publication-list">
        {content.publications.map((p) => (
          <li className="publication" key={p.title}>
            <div className="publication-meta">
              <span>{p.year}</span>
              <span className="publication-status">{p.status}</span>
            </div>
            <div className="publication-body">
              <h3>{p.title}</h3>
              <p className="publication-authors">
                {p.authors.map((name, i) => (
                  <span key={name}>
                    {name === p.highlight ? <strong>{name}</strong> : name}
                    {i < p.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              {p.paperUrl && (
                <ExternalLink href={p.paperUrl}>
                  {content.ui.readPaper}
                </ExternalLink>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Writing() {
  const posts = content.writing.slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section id="writing" className="section">
      <div className="writing-heading">
        <SectionHeading title={content.labels.writing} />
        {content.contact.medium && (
          <ExternalLink href={content.contact.medium}>
            All articles on Medium
          </ExternalLink>
        )}
      </div>
      <ol className="publication-list">
        {posts.map((w) => (
          <li className="publication" key={w.href}>
            <div className="publication-meta">
              <span>{w.date}</span>
              <span className="publication-status">{w.readingTime}</span>
            </div>
            <div className="publication-body">
              <h3>
                <a href={w.href} target="_blank" rel="noopener noreferrer">
                  {w.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="publication-authors">{w.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function CanadaHighlight() {
  const h = content.highlight;
  return (
    <section id="canada" className="section highlight">
      <p className="highlight-eyebrow">{h.eyebrow}</p>
      <SectionHeading title={h.title} />
      <div className="highlight-text">
        {h.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
      <div className="highlight-photos">
        {h.photos.map((ph) => (
          <figure key={ph.src}>
            <Image src={ph.src} alt={ph.alt} width={1200} height={900} />
            <figcaption>{ph.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
