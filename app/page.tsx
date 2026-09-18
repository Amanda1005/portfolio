import Rail from "@/components/Rail";
import Hero from "@/components/Hero";
import { PrimaryProjects, SecondaryProjects } from "@/components/Projects";
import { focus, skills, contact, hero } from "@/data/content";

export default function Home() {
  return (
    <div className="shell">
      <Rail />

      <main>
        <Hero />

        <section className="section" id="focus">
          <h2 className="section__head">What I do</h2>
          <div className="focus">
            {focus.map((block) => (
              <div key={block.title}>
                <h3 className="focus__title">{block.title}</h3>
                <ul className="focus__list">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <h2 className="section__head">Risk and financial crime projects</h2>
          <PrimaryProjects />
        </section>

        <section className="section" id="technical">
          <h2 className="section__head">Technical work</h2>
          <SecondaryProjects />
        </section>

        <section className="section" id="skills">
          <h2 className="section__head">Skills</h2>
          <div className="skills">
            {skills.map((group) => (
              <div key={group.group}>
                <p className="skills__group">{group.group}</p>
                <ul className="skills__items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <h2 className="section__head">{contact.heading}</h2>
          <p>{contact.body}</p>
          <div className="contact__links">
            <a href={hero.links.email}>Email</a>
            <a href={hero.links.linkedin}>LinkedIn</a>
            <a href={hero.links.github}>GitHub</a>
            <a href={hero.links.resume}>Resume</a>
          </div>
        </section>
      </main>
    </div>
  );
}
