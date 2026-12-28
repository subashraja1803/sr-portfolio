import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("home links to projects, experience and email", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: /view my work/i })).toHaveAttribute("href", "/projects");
  expect(screen.getByRole("link", { name: /my experience/i })).toHaveAttribute("href", "/experience");
  expect(screen.getByRole("link", { name: /let's talk/i })).toHaveAttribute("href", "mailto:subashraja2001@gmail.com");
});

test("switches the site theme and remembers the choice", () => {
  render(<App />);
  for (const theme of ["light", "dark"]) {
    fireEvent.click(screen.getByRole("button", { name: "Switch to " + theme + " theme" }));
    expect(document.documentElement).toHaveAttribute("data-theme", theme);
    expect(localStorage.getItem("portfolio-theme")).toBe(theme);
  }
  localStorage.removeItem("portfolio-theme");
  delete document.documentElement.dataset.theme;
});
