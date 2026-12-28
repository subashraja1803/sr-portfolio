import { skills } from "./skills";

export default function About() {
  return <section className="page">
    <h1>About me<span>.</span></h1>
    <p>I'm Subash Raja, a full stack developer with 4+ years of experience building web applications. I specialize in React, Node.js, JavaScript, Java and SpringBoot with a focus on performance, usability and maintainable code.</p>
    <h2>Technical skills</h2>
    <div className="grid">
      {Object.entries(skills).map(([group, items]) =>
        <article key={group}>
          <h3>{group === "database" ? "Databases" : group === "others" ? "Tools & other skills" : group}</h3>
          <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>
        </article>
      )}
    </div>
  </section>;
}
