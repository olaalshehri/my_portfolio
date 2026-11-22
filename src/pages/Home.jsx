import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import MySkills from "../components/MySkills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutMe />
      <MySkills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
