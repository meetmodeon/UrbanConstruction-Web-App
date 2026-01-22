import { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "./http";
import { Link } from "react-router-dom";

const LatestServices = () => {
  const [services, setServices] = useState([]);

  const fetchLatestServices = async () => {
    const res = await fetch(apiUrl + "get-latest-services?limit=4", {
      method: "GET",
    });

    const result = await res.json();
    setServices(result.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchLatestServices();
  }, []);

  return (
    <section className="section-3 bg-light py-5">
      <div className="container-fluid py-5">
        <div className="section-header text-center">
          <span>our services</span>
          <h2>Our construction services</h2>
          <p>
            We offer a diverse array of construction services, spanning
            residential,commercal,and industrial projects.
          </p>
        </div>
      </div>
      <div className="row pt-4">
        {services &&
          services.map((service) => {
            return (
              <div className="col-md-3 col-lg-3" key={`service-${service.id}`}>
                <div className="item">
                  <div className="service-image">
                    <img src={`${fileUrl}uploads/services/small/${service.image}`} alt="" className="w-100" />
                  </div>
                  <div className="service-body">
                    <div className="service-title">
                      <h3>{service.title}</h3>
                    </div>
                    <div className="service-content">
                      <p>
                        {service.short_desc}
                        </p>
                    </div>
                    <Link to={`/service/${service.id}`} className="btn btn-primary small">
                      Read more
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
};

export default LatestServices;
