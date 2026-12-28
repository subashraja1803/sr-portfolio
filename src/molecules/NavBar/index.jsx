import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { FiArrowUpRight, FiMoon, FiSun } from "react-icons/fi";
import { navBarItems } from "./navItems";

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");
  const next = theme === "light" ? "dark" : "light";
  const label = `Switch to ${next} theme`;

  function toggle() {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The switch still works for this visit.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {next === "dark" ? <FiMoon /> : <FiSun />}
    </button>
  );
}

export default function NavBar() {
  return <header>
    <Link className="logo" to="/" aria-label="Subash Raja home">SR<span>.</span></Link>
    <nav>{navBarItems.map(({ label, route }) =>
      <NavLink key={route} to={route}>{label}</NavLink>
    )}</nav>
    <div className="header-tools">
      <ThemeToggle />
      <a className="button" href="mailto:subashraja2001@gmail.com">Let's talk <FiArrowUpRight /></a>
    </div>
  </header>;
}
