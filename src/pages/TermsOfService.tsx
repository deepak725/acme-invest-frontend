import { Fragment } from 'react'
import Navbar from '../components/common/Navbar'
import PageHeader from '../components/common/PageHeader'
import Footer from '../components/common/Footer'

const TermsOfService = () => {
    return (
        <Fragment>
            <Navbar />
            <PageHeader title='Terms of service' curPage='terms-of-service' description='' />
            <article>
                <div className=" container" >
                    <div className="row row-cols-1 row-cols-md-2 row-cols-xl-2  justify-content-center g-4" >
                        <div className='text-justify'>
                            <p className='text-justify'>This is placeholder text for a sample application. Acme Invest is a fictional name and this page is not a legal agreement.</p>
                            <p className='text-justify'>Replace this page with your own Terms of Service before deploying the application.</p>
                        </div>
                    </div>
                </div>
            </article>
            <br />
            <br />
            <Footer />
        </Fragment>
    )
}

export default TermsOfService
