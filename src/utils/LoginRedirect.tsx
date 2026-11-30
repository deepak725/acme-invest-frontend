import { useEffect } from 'react';
import { useLocation, useParams, useNavigate } from "react-router-dom";
import toast from 'react-hot-toast';

const backendUrl = import.meta.env.VITE_BACKEND_URL;
import logo from "../../public/images/logo/acme-invest-logo.svg";
import { useUser } from '../context/useUser';
import { setToken } from './authToken';
const LoginRedirect = () => {
  // const [text, setText] = useState('Loading...');
  const { updateUser } = useUser()
  const location = useLocation();
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Successfully logged with the provider
    // Now logging with strapi by using the access_token (given by the provider) in props.location.search
    fetch(`${backendUrl}/api/auth/${params.providerName}/callback${location.search}`)
      .then(res => {
        if (res.status !== 200) {
          throw new Error(`Couldn't login to Strapi. Status: ${res.status}`);
        }
        return res;
      })
      .then(res => res.json())
      .then(res => {
        setToken(res.jwt);
        if (res.user)
          updateUser({
            ...res.user,
            jwt: res?.jwt,
            authStatus:'loggedIn'
          });
        
          if (window.history.length > 2) {
            navigate("/");
          }else{
            navigate("/");
          } 
      })
      .catch(err => {
        console.log(err);
        toast.error('An error occurred, please try again later.');
        navigate("/sign-in");
      });
  }, [navigate, location.search, params.providerName]);

  return (
  <section className="d-flex align-items-center justify-content-center vh-100 bg-light ">
      <div className="card sign-in-card  shadow-lg m-4 text-center"
        style={{ borderRadius: '12px', placeItems: 'center' }}>
        <br />
        <a href='/'><img src={logo} alt="Acme Invest Logo" className="pb-4 card-img-top" style={{ maxWidth: '170px', height: 'auto' }} /></a>
        <h2 className="h3 text sign-in-text fw-bold" >Sign In</h2>
        <p className="text-muted " style={{ fontSize: '1rem', maxWidth: '70%' }}>
          We're securely signing you in. Please wait a moment while we connect you to your dashboard.
        </p>
        <button
          className="d-flex align-items-center justify-content-center n p-2"
          style={{ backgroundColor: "white", color: "black", position: 'relative', borderRadius: '8px' }}
          disabled={true}
        >
          <div className="spinner-border text-primary" style={{ width: '24px', height: '24px' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>

        </button>
        <br />
        <br />
      </div>
    </section>
  )
};

export default LoginRedirect;
