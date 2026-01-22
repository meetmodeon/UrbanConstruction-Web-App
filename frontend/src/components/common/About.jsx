import AboutImg from "../../assets/images/about-us.jpg";
import Icon1 from "../../assets/images/icon-1.svg";
import Icon2 from "../../assets/images/icon-2.svg";
import Icon3 from "../../assets/images/icon-3.svg";

const About=()=>{
    return (
        <>
         <section className="section-2 py-5">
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
                </section>
        </>
    )
}

export default About;