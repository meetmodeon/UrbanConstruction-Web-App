import { useEffect, useState } from "react";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../../common/Sidebar";
import { apiUrl, token } from "../../common/http";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const Show = () => {

     const [testimonials, setTestimonials] = useState([]);
    
      const fetchTestimonials = async () => {
        const res = await fetch(apiUrl + "testimonials", {
          method: "GET",
          headers: {
            "Content-type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });
    
        const result = await res.json();
        console.log(result)
        setTestimonials(result.data);
        
      }

      useEffect(()=>{
        fetchTestimonials();
      },[])

     const deleteTestimonial= async(id)=>{
         if(confirm("Are you sure you want to delete?")){
        
                const res= await fetch(apiUrl+'testimonials/'+id,{
                'method': 'DELETE',
                'headers': {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                }
            });
            const result= await res.json();
            if(result.status==true){
                const newTestimonal=testimonials.filter(service=> service.id != id);
                setTestimonials(newTestimonal);
                toast.success(result.message);
            }else{
                toast.error(result.message);
            }
        
            }

     }
    return (
        <>
      <Header />
      <main className="dashboard my-5">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <Sidebar />
            </div>
            <div className="col-md-9 ">
              <div className="card shadow border-0">
                <div className="card-body p-4 ">
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Testimonials/Create</h4>
                    <Link
                      to="/admin/testimonials/create"
                      className="btn btn-secondary"
                    >
                      Create
                    </Link>
                  </div>
                  <hr />

                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Testimonial</th>
                        <th>Citation</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testimonials &&
                        testimonials.map((testimonial) => {
                          return (
                            <tr key={`testimonial-${testimonial.id}`}>
                              <td>{testimonial.id}</td>
                              <td>{testimonial.testimonial}</td>
                              <td>{testimonial.citation}</td>
                              <td>
                                {testimonial.status == 1 ? "Active" : "Block"}
                              </td>
                              <td>
                                <Link
                                  to={`/admin/testimonials/edit/${testimonial.id}`}
                                  className="btn btn-primary bt-sm"
                                >
                                  Edit
                                </Link>
                                <Link
                                onClick={()=>deleteTestimonial(testimonial.id)}
                                  
                                  className="btn btn-secondary btn-sm ms-2"
                                >
                                  Delete
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
    );
}

export default Show;