import { Link } from "react-router-dom";
import { FiArrowUpRight, FiArrowRight, FiMail } from "react-icons/fi";
import portrait from "../../assets/images/subash-raja.jpg";
import { contactDetails } from "./ContactDetails";

export default function Home() {
  return (
    <section className="hero">
      <div>
        <div className="intro">Hello, I'm</div>
        <h1>Subash Raja<span>.</span></h1>
        <h2>Full Stack Developer</h2>
        <p>I build fast, scalable web applications with React, Node.js and Java. I have 4+ years of experience working across the stack, from user interfaces to APIs.</p>
        <div className="actions">
          <Link className="button primary" to="/projects">View my work <FiArrowUpRight /></Link>
          <Link className="button" to="/experience">My experience <FiArrowRight /></Link>
        </div>
        <div className="social">
          {contactDetails.map(({ icon, name, link }) =>
            <a key={name} href={link} target="_blank" rel="noreferrer" aria-label={name}>{icon}</a>
          )}
          <a href="mailto:subashraja2001@gmail.com" aria-label="Email Subash"><FiMail /></a>
        </div>
      </div>
      <figure>
        <div><img src={portrait} alt="Subash Raja in front of ships at the harbor" /></div>
        <figcaption>Subash Raja</figcaption>
        <svg className="spark" viewBox="0 0 90 90" aria-hidden="true">
          <path d="M45 6L45 84M6 45H84M17 17L73 73M17 73L73 17" />
        </svg>
        <svg className="arrow" viewBox="0 0 155 94" aria-hidden="true">
          <path d="M5 77C45 100 110 47 73 41C40 36 80 116 147 9M120 17L148 7L146 35" />
        </svg>
      </figure>
    </section>
  );
}
