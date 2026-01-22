import Footer from "../common/Footer";
import Header from "../common/Header";
import { default as AboutNew } from "../common/About";
import MemberImg from "../../assets/images/team1.jpg";
import Hero from "../common/Hero";
import ShowTestimonials from "../common/ShowTestimonials";
import Team from "../common/Team";

const About = () => {
  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value. "
          heading={"About Us"}
          text={
            "We excel at transforming visions into reality <br /> through outstanding craftsmanship and precise."
          }
        />
        <AboutNew />

        <Team />

        <ShowTestimonials />
      </main>
      <Footer />
    </>
  );
};

export default About;
