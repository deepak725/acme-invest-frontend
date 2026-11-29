import toast from "react-hot-toast";

import newsletterAnimation from "../../assets/animations/newsletter.json";
import Lottie from "lottie-react";
import { useUser } from "../../context/useUser";
import { useNavigate } from "react-router-dom";

const Newsletter = () => {
  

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

  return (
    <section className=" newsletter-signup padding-tb">
      <div className="eclipse-left"></div>
      <div className="eclipse-right"></div>
      <div className="container ">
        <div className=" d-flex align-items-center justify-content-center">
          <div className="newsletter-signup-card ">
            <div className="w-80 section-wrapper row ">
              <div className="col d-flex flex-column  align-items-center justify-content-center py-1 mb-3">
                <Lottie className="newsletter-animation" animationData={newsletterAnimation} loop={true} />
                {!user.isLoggedIn &&<h4 className="fs-1 text-center h4 mb-0 p-4" style={{ color: "white", fontWeight: "700" }}>
                  Subscribe to Our Newsletter
                </h4>}
                <h6 className="col-10 text-wrap text-center content h6 fw-normal" style={{ color: "#ffffffcc", lineHeight: "30px" }}>
                  Get the latest insights on market trends, investor insights and behavioural finance straight to your inbox. Stay ahead, stay informed, and transform your investing game with every update.
                </h6>
                {!user.isLoggedIn &&<form onSubmit={handleClick} className="col-xl-10 newsletter-form pt-3 mb-4">
                  <button type="submit">Subscribe</button>
                </form>}
              </div>
            </div>
          </div>
          {/* <div className='newsletter-signup-card'>
                  <div className='newsletter-signup-card-details'>
                    <img src="src/assets/images/email-icon.svg" />
                    <h4 className='fs-1 text-center h4' style={{"color":"white"}}>Subscribe to Our Newsletter</h4>
                    <h6 className='text-wrap text-center content h6' style={{"color":"#ffffffcc"}}>
                      Get the latest insights on market trends, investor insights and behavioural finance straight to your inbox. Stay ahead, stay informed, and transform your investing game with every update.
                    </h6>
                    <form onSubmit={handleClick}  className='newsletter-form' > 
                      <input type='email' value={email} onChange={(e:any) => setEmail(e.target.value)} required placeholder='Enter your email' />
                      <button type='submit'>Subscribe</button>
                    </form>
                  </div>
                </div> */}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
