
const PageNotFound = () => {
  return (
    <>
    <div className=''>
            <div className="header-bottom">
                <div className="container">
                    <div className="header-wrapper">
                        <div className="logo" >
                        <a href='/'> <img src="/images/logo/acme-invest-logo.svg" alt="logo" /></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className=' text-center' style={{marginTop:'20%'}}>
            <h6 className='text-center'>It looks like the page you're looking for might have been moved, deleted, or doesn’t exist. </h6>
            <a href='/'><button >Go to home</button></a>
        </div>
        </>
  )
}

export default PageNotFound