import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiUrl, fileUrl } from "../common/http";
import ShowTestimonials from "../common/ShowTestimonials";
import Header from "../common/Header";
import Hero from "../common/Hero";
import Footer from "../common/Footer";


const ProjectDetails = () => {
     const [project, setproject] = useState([]);
  
  const params = useParams();

 
  const fetchproject = async () => {
    const res = await fetch(apiUrl + "get-project/" + params.id, {
      method: "GET",
    });
    const result = await res.json();
    setproject(result.data);
  };

  useEffect(() => {
    fetchproject();
  }, [params.id]);

  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value. "
          heading={`${project.title}`}
          text={
            "We excel at transforming visions into reality <br /> through outstanding craftsmanship and precise."
          }
        />
        <section className="section-10">
          <div className="container py-5">
            <div className="row">
              <div className="col-md-3">
                <div className="card shadow border-0 sidebar">
                  <div className="card-body">
                    <h3 className="mt-2 mb-3">Our projects</h3>
                    <ul>
                       {
                        project.location &&
                         <li className="mb-2">
                            <span className="text-body-secondary">
                                Location
                            </span>
                            <p>{project.location}</p>
                        </li>
                       }
                       {
                        project.contruction_type &&
                        <li className="mb-2">
                            <span className="text-body-secondary">Construction Type</span>
                            <p>{project.construction_type}</p>
                        </li>
                       }
                       {
                        project.sector &&
                        <li className="mb-2">
                            <span className="text-body-secondary">Sector</span>
                            <p>{project.sector}</p>
                        </li>
                       }
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-md-9">
                <div>
                    <img className="w-100" src={`${fileUrl}uploads/projects/large/${project.image}`} alt="" />
                </div>
                <h3 className="py-3">{project.title}</h3>
                <div dangerouslySetInnerHTML={{ __html: project.content }}>

                </div>
              </div>
            </div>
           
          </div>
        </section>

        <section className="section-11 bg-light py-5">
            <ShowTestimonials />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default ProjectDetails;