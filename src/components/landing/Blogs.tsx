import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Toaster } from "react-hot-toast";
import Query from "../common/Query";
import { GET_BLOGS } from "../../utils/queries";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { logError } from "../../utils/logging";

const title = "Latest Blog Posts";
const subTitle = "Stay ahead of the curve with Acme Invest's latest articles that delve deep into market psychology and investor behaviour, packed with practical strategies to guide you through today's financial landscape.";

const Blogs = () => {
  const handleQueryError = (error: any) => {
    console.error(`An error occurred while fetching the latest blogs: ${error.message}`);
    logError(`An error occurred while fetching the latest blogs: ${error.message}`,'Blogs.tsx','handleQueryError')
  };

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section className="home-blog-section blog-section padding-tb section-bg">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          {/* Flex container with title and button */}
          <div className="d-flex align-items-center justify-content-between">
            <h2 className="h2 fw-bold fs-2">{title}</h2>
            {/* Button aligned to the right */}
            <Link to={"/blogs"} className="ms-auto">
              <button type="submit" style={{ padding: "10px 20px" }}>
                View All Blogs
              </button>
            </Link>
          </div>
          <span className="subtitle fw-normal" style={{ fontSize: "1.15rem" }}>
            {subTitle}
          </span>
        </div>
        <div className="section-wrapper">
          <Query
            query={GET_BLOGS}
            variables={{ page: 1, pageSize: 3, searchTitle: "", sortMethod: "createdAt:desc" }}
            onError={handleQueryError}
            loadingComponent={
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
                {Array(3)
                  .fill(0)
                  .map((_, i) => (
                    <div className="col" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                      <div className="post-item">
                        <div className="post-inner">
                          <div className="post-thumb">
                            <Skeleton height={200} className="skeleton" />
                          </div>
                          <div className="post-content">
                            <Skeleton height={30} width={`80%`} />
                            <Skeleton count={3} />
                          </div>
                          <div className="post-footer">
                            <div className="pf-left">
                              <Skeleton width={80} />
                            </div>
                            <div className="pf-right">
                              <Skeleton width={80} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            }
          >
            {({ data }) => (
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
                {data?.blogs.map((blog: any, index: number) => (
                  <div className="col" key={blog.createdAt} data-aos="fade-up" data-aos-delay={index * 150}>
                    <div className="post-item">
                      <div className="post-inner">
                        <div className="post-thumb">
                          <Link to={`/blogs/${blog.slug}`}>
                            <img src={`${blog.thumbnail?.url}`} alt={`${blog.thumbnail?.alternativeText}`} />
                          </Link>
                        </div>
                        <div className="post-content">
                          <Link to={`/blogs/${blog.slug}`}>
                            <h4 className="fs-5">{blog.title}</h4>
                          </Link>
                          <p className="recommended-description fs-6">{blog.description}</p>
                        </div>
                        <div className="post-footer pt-1">
                          <div className="pf-left" style={{ fontSize: "0.85rem" }}>
                            <i className="icofont-calendar"></i>
                            {new Date(blog.createdAt).toLocaleDateString()}
                          </div>
                          <Link to={`/blogs/${blog.slug}`} className="lab-btn-text fw-bold text-decoration-none read-more-link" style={{ fontSize: "0.95rem" }}>
                            <div className="d-flex justify-content-center align-items-center">
                              <span className="">Read more</span> <i className="bi bi-arrow-right-short fs-3"></i>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Query>
        </div>
      </div>
      <Toaster />
    </section>
  );
};

export default Blogs;
