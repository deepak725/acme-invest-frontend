import Lottie from "lottie-react";
import animationBanner from "../../assets/animations/banner.json";

const title = (
  <h2 className="title lh-base pt-lg-5">
    <span className="d-lg-block" data-aos="fade-up" data-aos-delay="200">Welcome to <span className="title-highlight" data-aos="fade-up" data-aos-delay="400">Acme Invest   </span></span>
    <span className="d-lg-block" data-aos="fade-up" data-aos-delay="400">Master the Psychology of Investing</span>
  </h2>
);

const desc = "A space where the art of investing meets the science of the mind. Gain your psychological and behavioural edge in a data-driven market. Join us today!";

const Banner = () => {

  return (
    <section className="banner-section full-height">
      <div className="container">
        <div className="section-wrapper">
          <div className="row align-items-center">
            <div className="col-xl-6 col-lg-10">
              <div className="banner-content">
                {title}
                <p className="desc mt-4" data-aos="fade-up" data-aos-delay="600">{desc}</p>
                <div data-aos="fade-up" data-aos-delay="800">
                  <a href="/dashboard"><button type="submit">Market Mindset Tool</button></a>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-6">
              <div className="banner-thumb d-flex align-items-center justify-content-center" >
                <Lottie className="homepage-banner-img" animationData={animationBanner} loop={true} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;