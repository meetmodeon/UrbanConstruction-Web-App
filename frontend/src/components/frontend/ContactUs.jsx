import { useForm } from "react-hook-form";
import Footer from "../common/Footer";
import Header from "../common/Header";
import Hero from "../common/Hero";
import { apiUrl } from "../common/http";
import { toast } from "react-toastify";


const ContactUs=()=>{
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },

    }=useForm();

    const onSubmit= async (data)=>{
        console.log(data);
         try {
            const res = await fetch(apiUrl+"contact-now", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(data)
            });
        
            const result= await res.json();
            if(result.status== true){
                toast.success(result.message);
                reset();
            }
          } catch (error) {
            console.error("Fetch error:", error);
          }
    }

    return (
        <>
        <Header />

        <main>
            <Hero
          preHeading="Quality. Integrity. Value. "
          heading={"Blogs"}
          text={
            "We excel at transforming visions into reality <br /> through outstanding craftsmanship and precise."
          }
        />

        <section className="section-9 py-5">
           <div className="container">
             <div className="section-header text-center">
                <span></span>
                <h2>Contact Us</h2>
                <p>
                  Our dedicated experts are here to help you with any of your  
                  question,contact us by <br />
                  filling out the from below and we will be in touch shortly.
                </p>
            </div>

            <div className="row mt-5">
                <div className="col-md-3">
                    <div className="card shadow border-0 mb-3">
                        <div className="card-body p-4">
                            <h3>
                                Call Us
                            </h3>
                           <div> <a href="#">(+977-041-23133)</a></div>
                           <div> <a href="#">(+977-041-23123)</a></div>

                            <h3 className="mt-4">You can write us</h3>
                            
                            <div><a href="#">example@gmail.com</a></div>
                            <div><a href="#">info@example.com</a></div>

                            <h3 className="mt-4">Address</h3>
                            <div>
                                Koteshwor-32,Ktm <br />
                                Kathmandu,Bagmati,4600 <br />
                                980XXXXXXX
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-9">
                    <div className="card shadow border-0">
                       <div className="card-body p-5">
                         <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="row ">
                                <div className="col-md-6 mb-4">
                                    <label htmlFor="" className="form-label">Name</label>
                                    <input
                                    {
                                        ...register('name',{
                                            required:"The name filed is required"
                                        })
                                    }
                                    type="text" className="form-control form-control-lg" placeholder="Enter Name"/>
                                    {
                                        errors.name && <p className="invalid-feedback">{errors.name?.message}</p>
                                    }
                                </div>
                                <div className="col-md-6 mb-4">
                                    <label htmlFor="" className="form-label">Email</label>
                                    <input
                                    {
                                        ...register('email',{
                                            required: "This field is required",
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message:"Invalid email address"
                                            }
                                        })
                                    }
                                    type="text" className="form-control form-control-lg" placeholder="Enter Email"/>
                                    {
                                        errors.email && <p className="invalid-feedback">{errors.email?.message}</p>
                                    }
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-4">
                                    <label htmlFor="" className="form-label">Phone</label>
                                    <input 
                                    {
                                        ...register('phone')
                                    }
                                    type="text" className="form-control form-control-lg" placeholder="Enter Phone number"/>
                                </div>
                                <div className="col-md-6 mb-4">
                                    <label htmlFor="" className="form-label">Subject</label>
                                    <input
                                    {
                                        ...register('subject')
                                    }
                                    type="text" className="form-control form-control-lg" placeholder="Enter Subject"/>
                                </div>
                            </div>
                            <div>
                                <label htmlFor="" className="form-label">
                                    Message
                                </label>
                                <textarea
                                {
                                    ...register('message')
                                }
                                rows={5} placeholder="Message"  className="form-control form-control-lg">

                                </textarea>
                            </div>

                            <button className="btn btn-primary large mt-3">Submit</button>
                        </form>
                       </div>
                    </div>
                </div>
            </div>
           </div>
        </section>
        </main>

        <Footer />
        </>
    )
}

export default ContactUs;