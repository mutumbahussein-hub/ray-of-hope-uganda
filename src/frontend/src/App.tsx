import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Programs from "./components/Programs";
import Services from "./components/Services";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Programs />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
