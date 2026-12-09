import React from "react";
import About from "./sections/about/About";
import Contact from "./sections/contact/Contact";
import Home from "./sections/home/Home";
import Portfolio from "./sections/portfolio/Portfolio";
import Testimonial from "./sections/testimonial/Testimonial";
import "./styles/polish.css";

function App() {
  return (
    <main className="portfolio-site" aria-label="Follio portfolio concept">
      <section id="home" aria-label="Home"><Home /></section>
      <section id="about" aria-label="About"><About /></section>
      <section id="work" aria-label="Portfolio"><Portfolio /></section>
      <section id="testimonials" aria-label="Testimonials"><Testimonial /></section>
      <section id="contact" aria-label="Contact"><Contact /></section>
    </main>
  );
}

export default App;
