import { projectDetails } from "./projectDetails";
import Project from "./Project";

export default function Projects() {
  return <section className="page">
    <h1>Projects<span>.</span></h1>
    <div className="grid">
      {projectDetails.map(project => <Project key={project.title} details={project} />)}
    </div>
  </section>;
}
