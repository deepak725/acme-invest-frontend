import Query from "../common/Query";
import Skeleton from "react-loading-skeleton";
import { GET_ALL_MODULES } from "../../utils/queries";
import { useState } from "react";
import { Link } from "react-router-dom";
import { logError } from "../../utils/logging";

const EducationLibrarySlider = () => {
  const handleQueryError = (error: any) => {
    console.error(`An error occurred while fetching the latest modules: ${error.message}`);
    logError(`An error occurred while fetching the latest modules: ${error.message}`,'EducationLibrarySlider.tsx','handleQueryError');
  };
  const [activeIndex, setActiveIndex] = useState<number | null>(-1);

  const handleClick = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className=" padding-tb section-bg">
      <div className="container">
        <div className="section-header">
          <div className="row p-2 w-100 ">
            <div className="col-12 mx-auto col-md-12">
              <h2 className="py-2 text-center h2 fw-bold fs-2">Learn: Mastering the Psychology of Investing</h2>
              <span className="subtitle text-center fw-normal" style={{ fontSize: "1.15rem" }}>
                Discover how understanding your own psychology can lead to smarter investment decisions with our deep dive into behavioural finance. Tap into Acme Invest's Learn segment to transform your market vision and gain extensive knowledge to recognise and overcome the emotional and cognitive factors that influence your financial choices.
              </span>
            </div>
          </div>
        </div>
        <div className="section-wrapper">
          <Query
            query={GET_ALL_MODULES}
            variables={{ page: 1, pageSize: 3 }}
            onError={handleQueryError}
            loadingComponent={
              <>
                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-2 justify-content-center g-4">
                  {Array(6)
                    .fill(0)
                    .map((_, i) => (
                      <div className="col " key={i}>
                        <div className="post-item">
                          <div className="post-inner">
                            <div className="post-content">
                              <Skeleton height={40} width={`80%`} />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </>
            }
          >
            {({ data }) => (
              <div className="accordion education-library-home row row-cols-1 row-cols-md-2 row-cols-xl-2 justify-content-center g-2 ">
                {data.modules.map((res: any, i: number) => {
                  const val = {
                    title: res.title,
                    url: res.thumbnail.url,
                    description: res.description,
                    slug: `library/${res.slug}`,
                  };
                  return (
                    <div className={`accordion-item mb-2 ${i % 2 === 0 ? "pe-3" : ""}`} key={i} style={{}}>
                      <div className={`accordion-item-child p-2 ${i === activeIndex ? "active" : ""}`}>
                        <div className="accordion-header" id={`eduheading${i}`}>
                          <div className={`accordion-button ${i === activeIndex ? "" : "collapsed"} ${i === activeIndex ? "fw-bold " : ""}`} data-bs-toggle="collapse" data-bs-target={`#eduheading2${i}`} onClick={() => handleClick(i)} aria-expanded={i === activeIndex} aria-controls={`eduheading${i}`} style={{ fontSize: "1.15rem" }}>
                            {val.title}
                          </div>
                        </div>
                        <div id={`eduheading2${i}`} className={`accordion-collapse collapse ${i === activeIndex ? "show" : ""}`} aria-labelledby={`heading${i}`}>
                          <div className="accordion-body">
                            <p style={{ fontSize: "1.15rem" }}>{val.description}</p>
                            <a href={val.slug} className="d-flex justify-content-start align-items-center gap-2" style={{ color: "#2851CE", fontWeight: "500" }}>
                              <span>Know more</span>{" "}
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-up-right" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5" />
                                <path fill-rule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0z" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Query>
          <div className="text-center col-12" style={{ marginTop: "2rem" }}>
            <Link to={"/library"}>
              {" "}
              <button type="submit">Explore More</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationLibrarySlider;
