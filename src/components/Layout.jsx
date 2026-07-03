import Navbar from "./Navbar";
import Carousel from "./Carousel";
import About from "./About";
import Cards from "./Cards";
import Gallery from "./Gallery";
import Contact from "./Contact";
import Footer from "./Footer";

function Layout() {
  return (
    <>
      <Navbar />
      <Carousel />
      <About />
      <Cards />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default Layout;