import React, { Fragment } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PageHeader from "../components/common/PageHeader";
import EducationLibraryCard from "../components/education-library/EducationLibraryCard";
import Query from "../components/common/Query";
import { GET_ALL_MODULES_WITH_THREE_COURSES } from "../utils/queries";
import Skeleton from "react-loading-skeleton";
import { Helmet } from "react-helmet-async"; // Import Helmet for SEO

export interface ModulesWithCoursesType {
  title: string;
  slug: string;
  courses: any[];
}

export const ModulesWithCourses: React.FC<{ data: ModulesWithCoursesType }> = ({ data }) => {
  return (
    <div>
      <div className="row pt-3" style={{ width: "100%", marginTop: "4%", marginBottom: "2%" }} data-aos="fade-up">
        <div className="col-12  d-flex justify-content-between align-items-start">
          <h3 className="fw-bold text-truncate d-none d-sm-block h3">{data.title}</h3> {/* Hidden on small, visible on larger */}
          <h6 className="h6 d-sm-none fw-bold">{data.title}</h6> {/* Visible only on small */}
          <a href={`/library/${data.slug}`} className="h6 d-none d-sm-block text-primary">
            View all &rarr;
          </a>
          <a href={`/library/${data.slug}`} className="h6 d-sm-none text-primary">
            View all
          </a>
        </div>
      </div>
      <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
        {data?.courses?.length > 0 ? (
         data.courses.map((res, i) => {
            const valProp = {
              url: res.thumbnail.url,
              imgAlt: "card-img",
              slug: `/library/${data.slug}/${res.slug}`,
              title: res.title,
              description: res.description,
              read_minutes: res.read_minutes,
            };
            return (
              <div className="col" data-aos="fade-up" data-aos-delay={i * 100} key={i}>
                <EducationLibraryCard keyProp={i} valProp={valProp} />
              </div>
            );
          })
        ) : (
          <>
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div className="col" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                  <div className="post-item">
                    <div className="post-inner">
                      <div className="post-thumb p-3">
                        <Skeleton height={`100px`} width={`100px`} />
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
          </>
        )}
      </div>
    </div>
  );
};

const EducationalLibrary = () => {
  const handleBlogQueryError = (error: any) => {
    console.error(`An error occurred while fetching the blog: ${error.message}`);
  };

  return (
    <Fragment>
      <Helmet>
        {/* Title and Meta Tags */}
        <title>Learn: Mastering the Psychology of Investing | Acme Invest</title>
        <meta name="description" content="Tap into Acme Invest's Learn segment to transform your market vision and gain extensive knowledge to recognize and overcome the emotional and cognitive factors that influence your financial choices." />
        <meta name="keywords" content="Finance education, Investing psychology, Behavioural finance, Financial literacy, Investment strategies" />

        {/* Open Graph Meta Tags for social sharing */}
        <meta property="og:title" content="Learn: Mastering the Psychology of Investing | Acme Invest" />
        <meta property="og:description" content="Explore courses and modules on behavioural finance and investment psychology with Acme Invest's educational library." />
        <meta property="og:image" content="https://example.com/featured-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content="https://example.com/library" />
        <meta property="og:type" content="website" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:title" content="Learn: Mastering the Psychology of Investing | Acme Invest" />
        <meta name="twitter:description" content="Discover courses and modules on behavioural finance and investment psychology at Acme Invest." />
        {/* <meta name="twitter:image" content="https://example.com/education-thumbnail.jpg" /> */}
        {/* <meta name="twitter:card" content="summary_large_image" /> */}

        <link rel="canonical" href="https://example.com/library" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: "Acme Invest",
            url: "https://example.com",
            logo: "https://example.com/favicon.svg",
            description: "Acme Invest offers educational resources to help you master the psychology of investing and behavioural finance.",
          })}
        </script>
      </Helmet>
      <Navbar />
      <PageHeader description="Tap into Acme Invest's Learn segment to transform your market vision and gain extensive knowledge to recognize and overcome the emotional and cognitive factors that influence your financial choices." title={"Learn: Mastering the Psychology of Investing"} curPage={"Learn"} />
      <div className="blog-section padding-tb section-bg">
        <div className="container">
          <div className="section-wrapper">
            <Query
              query={GET_ALL_MODULES_WITH_THREE_COURSES}
              onError={handleBlogQueryError}
              loadingComponent={
                <div className="row row-cols-1 row-cols-md-3 row-cols-xl-3 justify-content-center g-4">
                  {Array(6)
                    .fill(0)
                    .map((_, i) => (
                      <div className="col" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                        <div className="post-item">
                          <div className="post-inner">
                            <div className="post-thumb p-3">
                              <Skeleton height={`100px`} width={`100px`} />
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
              {({ data }) => {
                if (data?.modules?.length > 0) {
                  return data.modules.map((res: any, i: number) => {
                    const tempModule: ModulesWithCoursesType = {
                      title: res.title,
                      slug: res.slug,
                      courses: res.courses,
                    };
                    return <ModulesWithCourses data={tempModule} key={i} />;
                  });
                } else {
                  return <></>;
                }
              }}
            </Query>
          </div>
        </div>
      </div>
      <Footer />
    </Fragment>
  );
};

export default EducationalLibrary;
