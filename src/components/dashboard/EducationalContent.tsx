// import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { Toaster } from "react-hot-toast";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { courseData } from "../../pages/Dashboard";
import EducationLibraryCard from "../education-library/EducationLibraryCard";

const title = "⁠Recommendation of Educational Content";
interface EducationContentProps {
  courseData:courseData[]
}

const EducationalContent:React.FC<EducationContentProps> = ({courseData}) => {

  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section className="pt-2">
      <div className="">
        <div className="section-header">
          {/* Flex container with title and button */}
          <div className="d-flex align-items-center justify-content-between">
            <h2 className="h2 fw-bold fs-5">{title}</h2>
            {/* Button aligned to the right */}
            {/* <Link to={"/blogs"} className="ms-auto">
              <button type="submit" style={{ padding: "10px 20px" }}>
                View All
              </button>
            </Link> */}
          </div>
          {/* <span className="subtitle fw-normal" style={{ fontSize: "1.15rem" }}>
            {subTitle}
          </span> */}
        </div>
        <div className="section-wrapper">
          {!courseData.length  ?
              <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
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
              </div>
            :
            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
          {
            courseData.slice(0, 3).map((res, i) => {
              const valProp = {
                url: res.url,
                imgAlt: "card-img",
                slug: res.slug,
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
          }
            </div>
          }
        </div>
      </div>
      <Toaster />
    </section>
  );
};

export default EducationalContent;