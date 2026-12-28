import { educationDetails, experienceDetails } from "./ExperienceDetails";

export default function Experience() {
  return <section className="page">
    <h1>Experience<span>.</span></h1>
    {experienceDetails.map(({role, company, timePeriod, location, description}) =>
      <article key={timePeriod} className="job">
        <strong>{timePeriod}</strong>
        <div>
          <h3>{role}</h3>
          <b>{company} · {location}</b>
          <ul>{description.map(line => <li key={line}>{line}</li>)}</ul>
        </div>
      </article>
    )}
    <h2>Education</h2>
    {educationDetails.map(({courseName, year, department, institution}) =>
      <article key={year} className="job">
        <strong>{year}</strong>
        <div><h3>{courseName}</h3><b>{department}</b><p>{institution}</p></div>
      </article>
    )}
  </section>;
}
