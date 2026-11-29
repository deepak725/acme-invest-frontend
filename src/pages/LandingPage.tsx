import { Fragment } from "react";

import Navbar from "../components/common/Navbar";
import Banner from "../components/landing/Banner";
import Footer from "../components/common/Footer";
import Blogs from "../components/landing/Blogs";
import FAQs from "../components/landing/FAQs";
import Newsletter from "../components/landing/Newsletter";
import Introduction from "../components/landing/Introduction";
import EducationLibrarySlider from "../components/landing/EducationLibrarySlider";

const LandingPage = () => {
    return (
        <Fragment>
            <Navbar />
            <Banner />
            <EducationLibrarySlider/>
            <Blogs />
            <Introduction/>
            <FAQs/>
            <Newsletter/>
            <Footer />
        </Fragment>
    );
}
 
export default LandingPage;