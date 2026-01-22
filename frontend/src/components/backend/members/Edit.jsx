import { Link, useNavigate, useParams } from "react-router-dom";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import { useState } from "react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { apiUrl, fileUrl, token } from "../../common/http";
import Sidebar from "../../common/Sidebar";

const Edit = () => {
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);
  const [member, setMemeber] = useState([]);
  const params=useParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: async () => {
      const res = await fetch(apiUrl + "members/" + params.id, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      console.log(result);
      setMemeber(result.data);
      return {
        name: result.data.name,
        job_title: result.data.job_title,
        linkedin_url: result.data.linkedin_url,
        status: result.data.status,
      };
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const newData = { ...data, imageId: imageId };
    const res = await fetch(apiUrl + "members/"+params.id, {
      method: "PUT",
      headers: {
        "Content-type": "applicaton/json",
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify(newData),
    });

    const result = await res.json();
    if (result.status == true) {
      toast.success(result.message);
      navigate("/admin/members");
    } else {
      toast.error(result.message);
    }
  };

  const handleFile = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("image", file);
    setIsDisable(true);
    const res = await fetch(apiUrl + "temp-images", {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token()}`,
      },
      body: formData,
    })
      .then((response) => response.json())
      .then((result) => {
        setIsDisable(false);
        if (result.status == false) {
          toast.error(result.errors.image[0]);
        } else {
          setImageId(result.data.id);
        }
      });
  };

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
                    <h4 className="h5">Members</h4>
                    <Link to="/admin/members" className="btn btn-secondary">
                      Back
                    </Link>
                  </div>
                  <hr />

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Name
                      </label>
                      <input
                        placeholder="name"
                        {...register("name", {
                          required: "The title field is required",
                        })}
                        type="text"
                        className={`form-control ${errors.name && "is-invalid"}`}
                      />
                      {errors.name && (
                        <p className="invalid-feedback">
                          {errors.name?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Job_title
                      </label>
                      <input
                        placeholder="Job title"
                        {...register("job_title", {
                          required: "The job title field is required",
                        })}
                        type="text"
                        className={`form-control ${errors.job_title && "is-invalid"}`}
                      />
                      {errors.job_title && (
                        <p className="invalid-feedback">
                          {errors.job_title?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Linkedin_url
                      </label>
                      <input
                        placeholder="Linkedin_url"
                        {...register("linkedin_url")}
                        type="text"
                        className={`form-control`}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Image</label>
                      <br />
                      <input onChange={handleFile} type="file" />
                    </div>
                    <div className="mb-3">
                      {member.image && (
                        <img
                          src={
                            fileUrl + "uploads/members/" + member.image
                          }
                          width={100}
                        />
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Status
                      </label>
                      <select {...register("status")} className="form-control">
                        <option value="1">Active</option>
                        <option value="0">Block</option>
                      </select>
                    </div>
                    <button
                      disabled={isDisable}
                      type="submit"
                      className="btn btn-primary"
                    >
                      submit
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Edit;
