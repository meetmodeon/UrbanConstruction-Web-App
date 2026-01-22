import { Link } from "react-router-dom";
import Footer from "../../common/Footer";
import Header from "../../common/Header";
import Sidebar from "../../common/Sidebar";
import { apiUrl, token } from "../../common/http";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";


const Show = () => {

    const [articles,setArticles]= useState([]);
    const fetchArticles= async ()=>{
        const res= await fetch(apiUrl+ 'articles',{
            'method':'GET',
            'headers': {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization' : `Bearer ${token()}`
            }
        });
        const result = await res.json();
        setArticles(result.data);
    }

    useEffect(()=>{
        fetchArticles();
    },[])


    const downloadArticle= async(id)=>{
          if(confirm("Are you sure you want to delete?")){
        
                const res= await fetch(apiUrl+'articles/'+id,{
                'method': 'DELETE',
                'headers': {
                    'Content-type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token()}`
                }
            });
            const result= await res.json();
            if(result.status==true){
                const newArticles=articles.filter(service=> service.id != id);
                setArticles(newArticles);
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
                    <h4 className="h5">Articles/Create</h4>
                    <Link
                      to="/admin/articles/create"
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
                        <th>Title</th>
                        {/* <th>Slug</th> */}
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {articles &&
                        articles.map((article) => {
                          return (
                            <tr key={`article-${article.id}`}>
                              <td>{article.id}</td>
                              <td>{article.title}</td>
                              {/* <td>{service.slug}</td> */}
                              <td>
                                {article.status == 1 ? "Active" : "Block"}
                              </td>
                              <td>
                                <Link
                                  to={`/admin/articles/edit/${article.id}`}
                                  className="btn btn-primary bt-sm"
                                >
                                  Edit
                                </Link>
                                <Link
                                onClick={()=>downloadArticle(article.id)}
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