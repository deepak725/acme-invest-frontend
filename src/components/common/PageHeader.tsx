
import Skeleton from "react-loading-skeleton";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import Lottie from "lottie-react";
import animationBanner from "../../assets/animations/educational-library.json";
import { useUser } from "../../context/useUser";
interface PageHeaderProps {
    title: string;
    curPage: string;
    description: string;
    imageUrl?:string | null
    moduleName?:string | null
    moduleSlug?:string | null
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, curPage, description,imageUrl,moduleName,moduleSlug }) => {
    const [mainBreadCrumb ,setMainBreadCrumb] = useState<string>('home');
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


    useEffect(()=>{
        switch(curPage)
        {
            case 'Blog Details':
                setMainBreadCrumb('blogs');
                return;
            case 'Course Details':
                setMainBreadCrumb('learn');
                return;
            case 'Blogs':
                setMainBreadCrumb('home');
                return;
            case 'Learn':
                setMainBreadCrumb('home');
                return;   
            case 'privacy-policy':
                setMainBreadCrumb('home');
                return;
            case  'terms-of-service':
                setMainBreadCrumb('home');
                return;
            default : 
                setMainBreadCrumb('learn');
                return;
        }
    },[curPage])
    return (
        <div className="pageheader-section">
            <div className="container">
                <nav aria-label="breadcrumb" className="">
                    <ol className="breadcrumb ">
                    {(()=>{
                            switch(mainBreadCrumb)
                            {
                                case 'home':
                                    return(
                                        <>
                                        <li className="breadcrumb-item">
                                            <Link to={"/"}>
                                                Home
                                            </Link>
                                        </li>
                                        <li className="breadcrumb-item active" aria-current="page">{curPage}</li>
                                        </>
                                    )
                                case 'blogs':
                                    return (
                                        <>
                                        <li className="breadcrumb-item">
                                        <Link to={"/blogs"}>
                                            Blogs
                                        </Link>
                                        </li>
                                        <li className="breadcrumb-item active" aria-current="page">{title?.substring(0,20)+'...'}</li>
                                        </>
                                    )
                                case 'learn':
                                    return(
                                        <>
                                        <li className="breadcrumb-item">
                                        <Link to={"/library"}>
                                        Learn
                                        </Link>
                                        </li>
                                        {moduleName && <li className="breadcrumb-item">
                                        <a href={`/library/${moduleSlug ? moduleSlug:''}`}>
                                        {moduleName ? moduleName : 'module'}
                                        </a>
                                        </li>}
                                        <li className="breadcrumb-item active" aria-current="page">{title?.substring(0,12) + '...'}</li>
                                        </>
                                    )
                                default:
                                return(
                                    <>
                                    <li className="breadcrumb-item">
                                    <Link to={"/"}>
                                        Home
                                    </Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">{curPage}</li>
                                    </>
                                )
                            }
                            })()
                            }
                    </ol>
                </nav>
                {(() => {
                    switch (curPage) {
                        case 'Learn':
                            return (
                                <div className="row d-flex justify-content-center align-items-center">
                                    <div className="col-xxl-6 col-xl-6 col-lg-6">
                                        <div className="d-flex flex-column gap-4">
                                            <h1 className="h1" style={{ fontWeight: '600' }}>{title}</h1>
                                            <p className="text-left pageheader-content">{description}</p>
                                        </div>
                                    </div>
                                    <div className="col-xxl-6 col-xl-6 col-lg-6">
                                        <div className="banner-thumb">
                                            <Lottie animationData={animationBanner} loop={true} />
                                        </div>
                                    </div>
                                </div>
                            );
                        case 'Blog Details':
                            return(
                                <>
                                </>
                            );
                        case 'Course Details':
                            return(
                            <div className="row d-flex justify-content-left align-items-left">
                                
                                <div className="col-12 col-md-10 col-xl-8 pt-4 text-left">
                                    {title === 'Loading' ? (
                                        <Skeleton height={"20px"} width={"30%"} />
                                    ) : (
                                        <>
                                            <img height={"100px"} width={"100px"} src={imageUrl?imageUrl:""} alt="content thumbnail"></img>
                                            <h1 className="h1 col-12 col-md-12 col-xl-12 pt-4" style={{ fontWeight: '600' }}>{title}</h1>
                                        </>
                                    )}
                                </div>
                                {description === 'Loading' ? (
                                    <div className="col-12 col-md-10 col-xl-8  text-left">
                                        <Skeleton baseColor="" height={"80px"} width={"50%"} />
                                    </div>
                                ) : (
                                    <p className="col-10 col-md-10 col-xl-10 pageheader-content text-left">{description}</p>
                                )}
                            </div>);
                        default:
                            return (
                                <div className="row d-flex justify-content-center align-items-center">
                                    <div className="col-12 col-md-10 col-xl-8 py-4 text-center">
                                        {title === 'Loading' ? (
                                            <Skeleton height={"20px"} width={"30%"} />
                                        ) : (
                                            <h1 className="h1" style={{ fontWeight: '600' }}>{title}</h1>
                                        )}
                                    </div>
                                    {description === 'Loading' ? (
                                        <div className="col-12 col-md-10 col-xl-8 py-4 text-center">
                                            <Skeleton baseColor="" height={"80px"} width={"50%"} />
                                        </div>
                                    ) : (
                                        <p className="col-10 col-md-10 col-xl-8 pageheader-content text-center">{description}</p>
                                    )}
                                    {!user.isLoggedIn && curPage !== "Library" && (
                                       <form onSubmit={handleClick} className='col-10 col-md-10 col-xl-8 py-2 mx-auto newsletter-form'>
                                            <button type='submit'>{"Subscribe for updates"}</button>
                                        </form>
                                    )}
                                </div>
                            );
                    }
                })()}
            </div>
        </div>
    );
}

export default PageHeader;