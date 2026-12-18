import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import SignatureCreations from "./components/SignatureCreations";

import SpecialOccasions from "./components/SpecialOccasions";
import OurStory from "./components/OurStory";
import Testimonials from "./components/Testimonials";
import VisitStore from "./components/VisitStore";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Showcase />
      <SignatureCreations/>
      <SpecialOccasions/>
      <OurStory/>
      <Testimonials/>
      <VisitStore/>
      <Footer/>
    </>
  );
}