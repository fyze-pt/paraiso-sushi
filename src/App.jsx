import { useEffect } from "react";
import { LangProvider } from "./i18n/LangContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Reservation from "./components/Reservation";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  // Scroll reveal global
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 },
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reservation />
      </main>
      <Footer />
    </LangProvider>
  );
}

export default App;
