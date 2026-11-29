import { Fragment, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import PageHeader from "../components/common/PageHeader";
import Footer from "../components/common/Footer";
import { CREATE_COURSE_COMMENT, CREATE_COURSE_REACTION, DELETE_COURSE_REACTION, GET_COURSE_BY_SLUG, GET_COURSE_COMMENTS, GET_COURSE_REACTIOMS, GET_RECOMMONDED_COURSE_BY_MODULE_AND_COURSE_ID, MUTATE_CREATE_SUBSCRIBED_EMAILS } from "../utils/queries";
import Query from "../components/common/Query";
import BlockRendererClient from "../components/common/BlockRendererClient";
import Skeleton from "react-loading-skeleton";
import ScrollProgress from "../components/common/ScrollProgress";
import { ModulesWithCourses, ModulesWithCoursesType } from "./EducationalLibrary";
import AddComment from "../components/common/AddComment";
import { logError } from "../utils/logging";
import { CommentsWrapper } from "./Blog";
import LikeContent from "../components/common/LikeContent";
import { useUser } from "../context/useUser";
import { graphQLClient } from "../utils/graphqlQueryClient";

const EducationContent = () => {
    const [courseTitle, setCourseTitle] = useState("")
    const [courseDescription, setCourseDescription] = useState("")
    const [courseModuleId, setCourseModuleId] = useState("");
    const [contentThumbnail, setContentthumbnail] = useState<string | null>(null);
    const [courseModuleName, setCourseModuleName] = useState("");
    const [courseModuleSlug, setCourseModuleSlug] = useState("");
    const [refetchComments, setRefetchComments] = useState(0);

    const [courseLikes, setCourseLikes] = useState(0);
    const [userCourseLikeId, setUserCourseLikedId] = useState('');
    const [courseLikedByUser, setCourseLikedByUser] = useState(false);

    const { user } = useUser();
    const [courseId, setCourseId] = useState('');
    const handleUserLikedTheContent = async () => {
        try {
            if (user) {
                setCourseLikes((prev) => prev + 1);
                await graphQLClient(CREATE_COURSE_REACTION, {
                    data: {
                        "reactions": "Like",
                        "author": user.id,
                        "course": courseId
                    }
                }, user.jwt);
                fetchBlogReactions();
            }
        } catch (err) {
            console.error(err);
            logError("Something went wrong while adding user's blog id", 'Blog.tsx', `err:${JSON.stringify(err)}`);
        }
    }

    const handleUserDisLikedTheContent = async () => {
        try {
            if (user) {
                setCourseLikes((prev) => prev - 1);
                await graphQLClient(DELETE_COURSE_REACTION, {
                    "id": userCourseLikeId,
                }, user.jwt);
                fetchBlogReactions();
            }
        } catch (err) {
            console.error(err);
            logError("Something went wrong while adding user's blog id", 'Blog.tsx', `err:${JSON.stringify(err)}`);
        }
    }

    const fetchBlogReactions = async () => {
        try {
            if (courseId) {
                const response = await graphQLClient(GET_COURSE_REACTIOMS, {
                    "id": courseId,
                    "userId": user.id
                })

                setCourseLikes(response?.getCourseReactions?.likes ?? 0);
                setUserCourseLikedId(response?.getCourseReactions?.userReactionDocumentId ?? '');
                setCourseLikedByUser(response?.getCourseReactions?.userHasReacted ?? false);

            }
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        fetchBlogReactions();
    }, [courseId, user.id]);

    const handleCommentsQueryError = (error: any) => {
        console.error(`An error occurred while fetching the education comments: ${error.message}`);
        logError(`An error occurred while fetching the education comments: ${error.message}`, 'Blog.tsx', 'handleCommentsQueryError');
    }
    const navigate = useNavigate();
    const handleClick = async () => {
        navigate("/dashboard");
    };

    const { slug } = useParams();
    const currentUrl = window.location.href;
    const handleBlogQueryError = (error: any) => {
        console.error(`An error occurred while fetching the blog: ${error.message}`);
    };

    const socialList = [
        {
            link: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
            iconSrc: "/icons/facebook-icon.svg",
            className: "facebook",
        },
        {
            link: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}`,
            iconSrc: "/icons/twitter-icon.svg",
            className: "twitter",
        },
        {
            link: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
            iconSrc: "/icons/linkedin-icon.svg",
            className: "linkedin",
        },
        {
            link: `https://www.instagram.com/?url=${encodeURIComponent(currentUrl)}`, // Note: Instagram does not support direct URL sharing
            iconSrc: "/icons/instagram-icon.svg",
            className: "instagram",
        },
        {
            link: `https://api.whatsapp.com/send?text=${encodeURIComponent(currentUrl)}`,
            iconSrc: "/icons/whatsapp-icon.svg",
            className: "whatsapp",
        },
    ];

    return (
        <Fragment>
            <Navbar />
            <ScrollProgress />
            <PageHeader description={courseDescription} title={courseTitle} curPage={"Course Details"} imageUrl={contentThumbnail} moduleName={courseModuleName} moduleSlug={courseModuleSlug} />
            <div className="blog-section blog-single section-bg education-content">
                <div className="container">
                    <div className="row justify-content-left">
                        <div className="col-lg-3 col-12 col-md-6 mb-4 order-1 order-lg-0 element-sticky">
                            <span className="h4">Share</span>
                            <ul className="lab-ul my-2 social-icons">
                                {socialList.map((val, i) => (
                                    <li className="p-1" key={i}>
                                        <a href={val.link} className={val.className}>
                                            <img src={val.iconSrc} className={val.iconSrc}></img>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                            <hr />
                            <div  className='col-12 d-flex   justify-content-left flex-column gap-2 border p-3 rounded'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#2851CE" className="bi bi-send " style={{ "background": "" }} viewBox="0 0 16 16">
                                    <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z" />
                                </svg>
                                <span className="h6" style={{ fontWeight: "700" }}>Checkout our latest tool</span>
                                
                                <button type='submit' onClick={()=>{handleClick()}} className="p-2">{"Click here"}</button>
                            </div>
                        </div>
                        <div className="col-lg-9 order-0 order-lg-1 col-12">
                            <Query
                                query={GET_COURSE_BY_SLUG}
                                variables={{ slug }}
                                onError={handleBlogQueryError}
                                loadingComponent={
                                    <div className="section-wrapper">
                                        <Skeleton count={20} />
                                    </div>
                                }
                            >
                                {({ data }) => {
                                    const course = data?.courses[0];
                                    setCourseTitle(course.title ?? '');
                                    setCourseDescription(course.description ?? '')
                                    setCourseId(course.documentId ?? '');
                                    setContentthumbnail(course.thumbnail.url ?? '');
                                    setCourseModuleId(course.module.documentId ?? '');
                                    setCourseModuleName(course.module.title ?? '');
                                    setCourseModuleSlug(course.module.slug ?? '');
                                    return (
                                        <>
                                            <article>
                                                <div className="section-wrapper">
                                                    <div className="row  row-cols-1 justify-content-center ">
                                                        <div className="col">
                                                            <div className="post-item style-2">
                                                                <div className="post-inner course-class">
                                                                    <div className="post-content-data" style={{ paddingTop: "0px" }}>
                                                                        {/* <h2 className="text-center pb-4">{course.title}</h2> */}
                                                                        <div id="post">
                                                                            <BlockRendererClient content={course.content} />
                                                                        </div>
                                                                        <div className="tags-section">
                                                                            <ul className="tags lab-ul">
                                                                                {course.tags?.map((tag: any, documentId: number) => (
                                                                                    <li key={documentId}>
                                                                                        <a href={`/library/${course.module.slug ?? 'blogs'}?search=${encodeURIComponent(tag.name)}`}>{tag.name}</a>
                                                                                    </li>
                                                                                ))}
                                                                            </ul>
                                                                        </div>
                                                                        <div className="tags-section">
                                                                            <LikeContent contentLikedByUser={courseLikedByUser} handleLikeChanged={() => { setCourseLikedByUser((prev) => !prev) }} callUserDidDisLikedDocument={handleUserDisLikedTheContent} callUserDidLikeDocument={handleUserLikedTheContent} noOfLikes={courseLikes} />
                                                                        </div>
                                                                        <br />
                                                                        <br />
                                                                        <h2>Comments</h2>
                                                                        <AddComment id={courseId} createCommentQuery={CREATE_COURSE_COMMENT} refetchComments={() => {
                                                                            setRefetchComments((prev) => prev + 1);
                                                                        }} />
                                                                        {courseId.length ? <Query
                                                                            query={GET_COURSE_COMMENTS}
                                                                            variables={{ id: courseId, refetchComments }}
                                                                            onError={handleCommentsQueryError}
                                                                            loadingComponent={
                                                                                <div className="section-wrapper">
                                                                                    <Skeleton height={100} width={`100%`} />
                                                                                    <Skeleton count={5} />
                                                                                </div>
                                                                            }
                                                                        >
                                                                            {({ data, refetch }) => (
                                                                                <CommentsWrapper
                                                                                    data={data}
                                                                                    refetch={refetch}
                                                                                    refetchComments={refetchComments}
                                                                                />
                                                                            )}
                                                                        </Query> : <></>}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                            </article>

                                        </>
                                    );
                                }}
                            </Query>

                        </div>
                    </div>
                </div>
                <section className="">
                    <div className="container pb-4">
                        {courseModuleId.length && courseId.length ? <Query
                            query={GET_RECOMMONDED_COURSE_BY_MODULE_AND_COURSE_ID}
                            onError={handleBlogQueryError}
                            variables={{ moduleId: courseModuleId, courseId: courseId }}
                            loadingComponent={
                                <div className="row row-cols-1 row-cols-md-3 row-cols-xl-3 justify-content-center g-4">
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
                            }
                        >
                            {({ data }) => {
                                if (data?.module?.courses?.length > 0) {
                                    const tempModule: ModulesWithCoursesType = {
                                        title: "Recommended Courses",
                                        slug: data?.module.slug,
                                        courses: data?.module.courses
                                    };
                                    return (
                                        <ModulesWithCourses data={tempModule} key={0} />
                                    );

                                } else {
                                    return (<></>);
                                }
                            }}
                        </Query>
                            : <></>
                        }
                    </div>

                </section>
            </div>
            <Footer />
        </Fragment>
    );
};

export default EducationContent;
