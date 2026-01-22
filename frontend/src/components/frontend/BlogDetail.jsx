import { useEffect, useState } from "react";
import Footer from "../common/Footer";
import Header from "../common/Header";
import { apiUrl, fileUrl } from "../common/http";
import { Link, useParams } from "react-router-dom";
import Hero from "../common/Hero";

const BlogDetail = () => {
  const [article, setarticle] = useState([]);
  const [latestArticles, setLatestArticles] = useState([]);
  const [callOnce,setCallOnce]= useState(false);

  const params = useParams();

  const fetcharticle = async () => {
    
    const res = await fetch(apiUrl + "get-article/" + params.id, {
      method: "GET",
    });
    const result = await res.json();
    setarticle(result.data);
 
  };

  const fetchLatestArticles = async () => {
    const res = await fetch(apiUrl + "get-latest-articles?limit=4", {
      method: "GET",
    });
    const result = await res.json();
    console.log(result);
    setLatestArticles(result.data);
  };

  useEffect(() => {
    fetcharticle();
    fetchLatestArticles();
    
  }, [params.id]);

  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value. "
          heading="Blog & News"
          text=""
        />

        <section className="section-11">

        <div className="container py-5">
          <div className="row">
            <div className="col-md-8">
              <h2>{article.title}</h2>
              <div className="pb-3">
                by <strong>{article.author}</strong> on {article.created_at}
              </div>
              <div className="pe-md-5 pb-3">
                <img
                  className="w-100"
                  src={`${fileUrl}uploads/articles/large/${article.image}`}
                  alt=""
                />
              </div>
              <div dangerouslySetInnerHTML={{ __html: article.content }}></div>
            </div>
            <div className="col-md-4">
              <div className="card shadow border-0 sidebar">
                <div className="card-body p-4">
                  <h3 className="mt-2 mb-3">Latest Blogs</h3>
                  { latestArticles &&
                    latestArticles.map((article) => {
                      return (
                        <div className="d-flex border-bottom mb-3 pt-2">
                          <div className="pe-3 pb-2">
                            <Link to={`/blog/${article.id}`}>
                            <img
                              className=""
                              width={100}
                              src={`${fileUrl}uploads/articles/small/${article.image}`}
                              alt=""
                            />
                            </Link>
                          </div>
                          <Link to={`/blog/${article.id}`}>{article.title}</Link>
                          <hr />
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>

        </section>
      </main>
      <Footer />
    </>
  );
};

export default BlogDetail;
