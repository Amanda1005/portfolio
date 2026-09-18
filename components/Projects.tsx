import { primaryProjects, secondaryProjects } from "@/data/content";

export function PrimaryProjects() {
  return (
    <div>
      {primaryProjects.map((project) => (
        <article className="project" key={project.name}>
          <div className="project__top">
            <h3 className="project__name">{project.name}</h3>
            {project.tier === "signal" && (
              <span className="project__tier">Core project</span>
            )}
          </div>

          <ul className="project__tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <p className="project__problem">{project.problem}</p>

          <ul className="project__results">
            {project.results.map((result, i) => (
              <li key={i}>{result}</li>
            ))}
          </ul>

          {project.tradeoff && (
            <div className="project__tradeoff">
              <strong>Decisions and trade-offs</strong>
              {project.tradeoff}
            </div>
          )}

          <div className="project__links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

export function SecondaryProjects() {
  return (
    <div className="minor">
      {secondaryProjects.map((project) => (
        <article className="minor__item" key={project.name}>
          <h3 className="minor__name">{project.name}</h3>
          <ul className="project__tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <p className="minor__summary">{project.summary}</p>
          <div className="project__links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
