import Home from "../Home";
import NavBar from "../../molecules/NavBar";
import Footer from "../../molecules/Footer";
import { Route, Routes, useLocation } from "react-router-dom";
import Experience from "../Experience";
import Projects from "../Projects";
import About from "../About";
import { useEffect } from "react";

export default function LandingPage() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <>
    <NavBar />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </main>
    <Footer />
  </>;
}
