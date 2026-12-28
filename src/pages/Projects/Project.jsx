import { FiArrowUpRight } from "react-icons/fi";

export default function Project({ details }) {
  const { title, description, tech, gitLink, deploymentURL, status } = details;
  return <article>
    <h3>{title}</h3>
    {status && <strong>{status}</strong>}
    <p>{description}</p>
    <div className="tags">{tech.map(item => <span key={item}>{item}</span>)}</div>
    <div className="links">
      <a href={gitLink} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>
      {deploymentURL && <a href={deploymentURL} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
    </div>
  </article>;
}
