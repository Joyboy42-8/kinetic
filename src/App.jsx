import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function App() {

  return (
    <>
      <Header />

      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <Contact />

      <Footer />
    </>
  );
}