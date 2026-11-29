import { Link, NavLink } from "react-router-dom";
import Query from "./Query";
import { GET_ALL_MODULES_WITH_TITLE_AND_SLUG } from "../../utils/queries";
import { logError } from "../../utils/logging";

const desc = "Transforming the way you understand and navigate the stock market with in-depth educational content and expert insights.";
const courseTitle = "Educational Library";
const quickTitle = "Quick Links";
const tweetTitle = "Contact Us";

const addressList = [
  {
    text: "Email: info@example.com",
  },
];


const quickList = [
  {
    text: "Blogs",
    link: "/blogs",
  },
  {
    text: "Privacy policy",
    link: "/privacy-policy"
  },{
    text: "Terms of service",
    link: "/terms-of-service"
  }
];

const Footer = () => {
  const handleQueryError = (error: any) => {
    console.error(`An error occurred while fetching all the modules error: ${error}`);
    // toast.error(`An error occurred while fetching the latest blogs: ${error.message}`, { id: "fetch-latest-blogs-error" });
    logError(`An error occurred while fetching all the modules error: ${error}`,'Footer.tsx','handleQueryError');
  };
  return (
    <footer className="style-2 light-view section-bg-light">
      <div className="footer-top padding-tb">
        <div className="container">
          <div className="row g-2 justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-6 col-12">
              <div className="footer-item our-address">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      {/* <img src="assets/images/logo/01.png" alt="education" /> */}
                      <Link to="/">
                        <img src="/images/logo/acme-invest-logo-dark.svg" alt="logo" />
                      </Link>
                    </div>
                    <div className="content">
                      <p>{desc}</p>
                      <br/>
                      <p>All rights reserved © 2024 to Acme Invest.</p>
                      <br/>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="offset-lg-1 col-lg-3 col-md-6 col-sm-6 col-12">
              <div className="footer-item">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h5>{courseTitle}</h5>
                    </div>
                    <div className="content">
                      <ul className="lab-ul">
                      <Query
                        query={GET_ALL_MODULES_WITH_TITLE_AND_SLUG}
                        onError={handleQueryError}
                        loadingComponent={
                          <></>}
                      >
                        {({ data }) => {
                          if (data?.modules?.length > 0) {
                            return (
                              <>
                                {
                                  data?.modules.map((res: any, i: number) => {
                                    return (
                                      <li key={i}>
                                        <NavLink to={`/library/${res?.slug}`}>{res?.title}</NavLink>
                                      </li>
                                    )
                                  })
                                }
                              </>
                            );
                          } else {
                            return (<></>)
                          }
                        }}
                      </Query>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-6 col-12 mt--30">
              <div className="footer-item">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h5>{quickTitle}</h5>
                    </div>
                    <div className="content">
                      <ul className="lab-ul">
                        {quickList.map((val, i) => (
                          <li key={i}>
                            <Link to={val.link}>{val.text}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-6 col-12">
              <div className="footer-item twitter-post">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h5>{tweetTitle}</h5>
                    </div>
                    <div className="content">
                      <ul className="lab-ul">
                        {addressList.map((val, i) => (
                          <li key={i}>{val.text}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
