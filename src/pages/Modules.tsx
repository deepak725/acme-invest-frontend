import { Fragment, useEffect, useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import PageHeader from "../components/common/PageHeader";
import EducationLibraryCard from "../components/education-library/EducationLibraryCard";
import Query from "../components/common/Query";
import { GET_COURSES_BY_MODULE_SLUG, GET_MODULE_BY_SLUG } from "../utils/queries";
import Skeleton from "react-loading-skeleton";
import { useParams, useSearchParams } from "react-router-dom";
import { logError } from "../utils/logging";

const Modules = () => {
    const handleQueryError = (error: any) => {
        console.error(`An error occurred while fetching the latest modules: ${error.message}`);
        // toast.error(`An error occurred while fetching the latest blogs: ${error.message}`, { id: "fetch-latest-blogs-error" });
        logError(`An error occurred while fetching the latest modules: ${error.message}`,'Modules.tsx','handleQueryError');
    };
    
    const { moduleSlug } = useParams();
    const [pageHeading, setPageHeading] = useState('Loading');   
    const [pageDescription, setPageDescription] = useState('Loading');
    const [searchValue, setSearchValue] = useState('');
    const [selectedOption, setSelectedOption] = useState('createdAt:desc');
    const [searchParams] = useSearchParams();
    useEffect(()=>{
        const searchParam = searchParams.get('search');
        if (searchParam) {
          setSearchValue(searchParam);
        }
      },[searchParams])
    return (
        <Fragment>
            <Navbar />
            <PageHeader description={pageDescription} title={pageHeading} curPage={pageHeading} />
            <div className="blog-section pb-4 section-bg">
                    <div className="container">
                        <div className="d-flex justify-content-between flex-wrap">
                        <input type="text" className="form-control mb-4" placeholder="Search" style={{ maxWidth: '300px',maxHeight:'50px' }} value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)} />
                        <select className="form-select mb-4" aria-label=".form-select-sm example" style={{ maxWidth: '300px' }} value={selectedOption}
                            onChange={(e) => setSelectedOption(e.target.value)}>
                        <option selected value="createdAt:desc">Newest</option>
                        <option value="createdAt:asc">Oldest</option>
                        </select>
                    </div>
                    <div className="section-wrapper">
                        <Query
                            query={GET_COURSES_BY_MODULE_SLUG}
                            variables={{ slug: moduleSlug,searchTitle:searchValue,sortMethod:selectedOption }}
                            onError={handleQueryError}
                            loadingComponent={<>
                                <div className="row row-cols-1 row-cols-md-3 row-cols-xl-3 justify-content-center g-4">
                                    {Array(6)
                                        .fill(0)
                                        .map((_, i) => (
                                            <div className="col " key={i}>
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
                                </div></>}
                        >
                            {({ data }) => (
                                <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
                                    {
                                        data?.courses.length > 0  ?
                                        data?.courses.map((res: any, i: number) => {
                                            const val = {
                                                title: res.title,
                                                url: res.thumbnail.url,
                                                description: res.description,
                                                slug: `/library/${moduleSlug}/${res.slug}`,
                                                read_minutes: res.read_minutes
                                            }
                                            return (
                                                <EducationLibraryCard valProp={val} keyProp={i} key={i} />
                                            )
                                        }) : <p>No content available right now, but we're launching something new. Stay tuned!</p>
                                    }
                                </div>
                            )}

                        </Query>
                        {/* <Pagination /> */}
                    </div>
                </div>
            </div>
            <Query
            query={GET_MODULE_BY_SLUG}
            variables={{ slug: moduleSlug }}
            >
                {({ data }) => {
                if (data.modules?.length > 0) {
                    setPageHeading(data.modules[0].title);
                    setPageDescription(data.modules[0].description);
                    return<></>
                    } else {
                    return (<></>);
                    }
                }}
                </Query>
            <Footer />

        </Fragment>
    );
};

export default Modules;