
import Header from "../common/Header";
import Footer from "../common/Footer";

import ServiceImg from "../../assets/images/construction1.jpg";


import About from "../common/About";
import LatestServices from "../common/LatestServices";
import LatestProjects from "../common/LatestProjects";
import LatestArticles from "../common/LatestArticles";
import ShowTestimonials from "../common/ShowTestimonials";


const Home = () => {

  return (
    <>
      <Header />
      <main>
        <section className="section-1">
          <div className="hero d-flex align-items-center">
            <div className="container-fluid">
              <div className="text-center">
                <span>Welcome Amazing Constructions</span>
                <h1>
                  Crafting dreams with <br />
                  precision and excellence.
                </h1>
                <p>
                  We excel at transforming visions into reality through
                  outstanding craftsmanship and precise
                  <br /> attention to detail. With years of experience and a
                  dedication to quality.
                </p>
                <div className="mt-4">
                  <a className="btn btn-primary large">Contact Now</a>
                  <a className="btn btn-secondary large ms-2">View Projects</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* <section className="section-2 py-5">
          <div className="container py-5">
            <div className="row">
              <div className="col-md-6">
                <img src={AboutImg} className="w-100" />
              </div>
              <div className="col-md-6">
                <span>about us</span>
                <h2>Crafting structures the last a lifetime</h2>
                <p>
                  Buildig enduring structures requires a compreshensive approach
                  that combines advanced materails, resilient design, routine
                  maintenace, and sustainable practices. By drawing on
                  historical insights and utilizing modern technology
                </p>
                <p>
                  Designing structures that stand the test of time involves a
                  seamless blend of cutting-edge materials, durable design,
                  ongoing upkeep, and eco-friendly practices. By combining
                  lessons from the past with the power ot modern technology.
                </p>
              </div>
            </div>
          </div>

          <section className="section-4 py-5">
            <div className="container py-5">
              <div className="section-header text-center">
                <span>Why Choose Us</span>
                <h2>Discover our wide variety of projects</h2>

                <p>
                  Created in close partnership with our clients and
                  collaborators,this approach merges industry expertise,
                  <br />
                  decades of experience, innovation, and flexibility to
                  consistently deliver excellence.
                </p>
              </div>
              <div className="row pt-4">
                <div className="col-md-4">
                  <div className="card shadow border-0 p-4">
                    <div className="card-icon">
                      <img src={Icon1} alt="" />
                    </div>
                    <div className="card-title mt-3">
                      <h3>Cutting-Edge Solutions</h3>
                    </div>

                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to safer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card shadow border-0 p-4">
                    <div className="card-icon">
                      <img src={Icon2} alt="" />
                    </div>
                    <div className="card-title mt-3">
                      <h3>Cutting-Edge Solutions</h3>
                    </div>

                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to safer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card shadow border-0 p-4">
                    <div className="card-icon">
                      <img src={Icon3} alt="" />
                    </div>
                    <div className="card-title mt-3">
                      <h3>Cutting-Edge Solutions</h3>
                    </div>

                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to safer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </section> */}

        <About />

       <LatestServices />


       <LatestProjects />
       
        <ShowTestimonials />
       
       <LatestArticles />
      </main>
      <Footer />
    </>
  );
};

export default Home;
