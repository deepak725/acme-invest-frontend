import { Fragment, useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Query from "../components/common/Query";
import { GET_BLOGS } from "../utils/queries";
import Skeleton from "react-loading-skeleton";
import { BLOG_PAGE_SIZE } from "../constants/blogs";
import { Helmet } from "react-helmet-async";
import Lottie from "lottie-react";
import animationBanner from "../assets/animations/blogs-animation.json";
import { useUser } from "../context/useUser";
import toast from "react-hot-toast";

const title = (
  <h2 className="title lh-base pt-lg-5">
    <span className="d-lg-block" data-aos="fade-up" data-aos-delay="200">
      Blogs
    </span>
  </h2>
);

const desc = "Discover our latest insights on market psychology, behavioral finance, and smart investing strategies. Stay informed and enhance your investment knowledge.";

const Blogs: React.FC = () => {

  const {user} = useUser();
  const navigate = useNavigate();
  const handleClick = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if(!user.isLoggedIn)
      {
        toast.error("Log-In to Subscribe.")
        navigate('../sign-in')
      }
  };

  const handleQueryError = (error: any) => {
    console.error(`An error occurred while fetching blogs: ${error.message}`);
    // toast.error(`An error occurred while fetching blogs: ${error.message}`, { id: 'fetch-error' });
  };
  const [searchParams] = useSearchParams();
  const [currentPage] = useState(1);
  // const [totalpages] = useState(3);
  const [searchValue, setSearchValue] = useState("");
  const [selectedOption, setSelectedOption] = useState("createdAt:desc");

  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchValue(searchParam);
    }
  }, [searchParams]);

  const handleBlogsData = useCallback((blogs: any) => {
    return (
      <>
        {blogs.length > 0 ? (
          <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
            {blogs.map((blog: any, i: number) => (
              <div className="col" data-aos="fade-up" data-aos-delay={i * 150} key={i}>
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
        ) : (
          <div data-aos="fade-up">No record found.</div>
        )}
      </>
    );
  }, []);

  return (
    <Fragment>
      {/* SEO tags for the Blogs page */}
      <Helmet>
        <title>Acme Invest Blogs | Insights into Investing Psychology</title>
        <meta name="description" content="Read insightful blogs on mastering investor psychology, overcoming biases, and understanding market trends. Acme Invest guides you through the emotional and cognitive challenges of investing." />
        <meta name="keywords" content="Investment Blogs, Behavioural Finance, Cognitive Biases, Investor Psychology, Market Insights" />

        {/* Open Graph Metadata for social sharing */}
        <meta property="og:title" content="Acme Invest Blogs | Insights into Investing Psychology" />
        <meta property="og:description" content="Explore Acme Invest's latest blogs on behavioural finance and investor psychology. Gain an edge in the market by understanding the emotional and cognitive factors that affect investment decisions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://example.com/blogs" />

        {/* Twitter Card Metadata */}
        <meta name="twitter:title" content="Acme Invest Blogs | Insights into Investing Psychology" />
        <meta name="twitter:description" content="Discover actionable insights into behavioural finance and investor psychology with Acme Invest's blogs." />

        <link rel="canonical" href="https://example.com/blogs" />

        {/* JSON-LD structured data for rich results */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://example.com/blogs",
            },
            headline: "Acme Invest Blogs | Insights into Investing Psychology",
            description: "Read insightful blogs on mastering investor psychology, overcoming biases, and understanding market trends.",
            publisher: {
              "@type": "Organization",
              name: "Acme Invest",
              logo: {
                "@type": "ImageObject",
                url: "https://example.com/favicon.svg",
              },
            },
            url: "https://example.com/blogs",
            author: {
              "@type": "Person",
              name: "Acme Invest Team",
            },
          })}
        </script>
      </Helmet>
      <Navbar />
      {/* <PageHeader description={blogPageDescription} title={"Our Blogs Posts"} curPage={"Blogs"} /> */}
      <section className="banner-section full-height">
        <div className="container">
          <div className="section-wrapper">
            <div className="row align-items-center">
              <div className="col-xl-6 col-lg-10">
                <div className="banner-content">
                  {title}
                  <p className="desc mt-4" data-aos="fade-up" data-aos-delay="600">
                    {desc}
                  </p>
                  <div data-aos="fade-up" data-aos-delay="800">
                    {!user.isLoggedIn && <form onSubmit={handleClick} className="col-10 col-md-10 col-xl-8 py-2 mx-auto newsletter-form d-flex justify-content-start">
                      <button type="submit">{"Subscribe for updates"}</button>
                    </form>}
                  </div>
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6">
                <div className="banner-thumb d-flex align-items-center justify-content-center">
                  <Lottie className="homepage-banner-img" animationData={animationBanner} loop={true} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="blog-section padding-tb section-bg">
        <div className="container">
          <div className="d-flex justify-content-between flex-wrap mb-2">
            <input type="text" className="form-control mb-4 custom-input" placeholder="Search" style={{ maxWidth: "300px", maxHeight: "50px" }} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
            <select className="form-select mb-4 custom-input" aria-label=".form-select-sm example" style={{ maxWidth: "300px" }} value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)}>
              <option selected value="createdAt:desc">
                Newest
              </option>
              <option value="createdAt:asc">Oldest</option>
            </select>
          </div>

          <div className="section-wrapper">
            <Query
              query={GET_BLOGS}
              variables={{ page: currentPage, pageSize: BLOG_PAGE_SIZE, searchTitle: searchValue, sortMethod: selectedOption }}
              onError={handleQueryError}
              loadingComponent={
                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
                  {Array(100)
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
              {({ data }) => handleBlogsData(data?.blogs)}
            </Query>
            <div data-aos="fade-up" data-aos-delay="100">
              {/* <Pagination
                totalPages={totalpages}
                currentPage={currentPage}
                setPaginationValue={(e) => {
                  setCurrentPage(e);
                }}
              /> */}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </Fragment>
  );
};

export default Blogs;

