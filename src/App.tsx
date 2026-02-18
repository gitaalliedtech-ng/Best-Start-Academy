import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Admission from "./components/Admission";
import Gallery from "./components/Gallery";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
    });
  }, []);

  return (
    <div className="App overflow-x-hidden">
      <Header/>
      <Hero/>
      <About />
      <Admission />
      <Gallery/>
      <Testimonial/>
      <Footer/>
    </div>
  );
}

export default App;