import Section from "@/components/Section";
import {
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/profile";

export default function Home() {
  return (
    <main className="container">
      <header className="hero">
        <p className="eyebrow">{profile.location}</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="summary">{profile.summary}</p>
        <nav className="links" aria-label="Links de contato">
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </nav>
      </header>

      <Section id="stack" title="Stack">
        <div className="grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="card">
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experiencia" title="Experiência">
        {experience.map((job) => (
          <article key={`${job.company}-${job.period}`} className="entry">
            <div className="entry-head">
              <h3>
                {job.role} · {job.company}
              </h3>
              <span>{job.period}</span>
            </div>
            <p>{job.description}</p>
          </article>
        ))}
      </Section>

      <Section id="projetos" title="Projetos de portfólio">
        <div className="grid">
          {projects.map((project) => (
            <article key={project.name} className="card">
              <h3>
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.name}
                </a>
              </h3>
              <p>{project.description}</p>
              <ul className="tags">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="formacao" title="Formação e idiomas">
        <ul className="plain-list">
          {education.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <footer className="footer">
        <p>
          Buscando oportunidade remota em programação — front-end, mobile ou
          full stack.
        </p>
      </footer>
    </main>
  );
}
