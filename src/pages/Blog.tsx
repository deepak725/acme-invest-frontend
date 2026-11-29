import { Fragment, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import PageHeader from "../components/common/PageHeader";
import Footer from "../components/common/Footer";
import { CREATE_BLOG_COMMENT, CREATE_BLOG_REACTION, DELETE_BLOG_REACTION, GET_BLOG_BY_SLUG, GET_BLOG_COMMENTS, GET_BLOG_REACTIONS, GET_RECOMMONDED_BLOGS } from "../utils/queries";
import Query from "../components/common/Query";
import BlockRendererClient from "../components/common/BlockRendererClient";
import Skeleton from "react-loading-skeleton";
import ScrollProgress from "../components/common/ScrollProgress";
import { Helmet } from "react-helmet-async";
import AddComment from "../components/common/AddComment";
import Comments from "../components/common/Comments";
import { logError } from "../utils/logging";
import React from "react";
import LikeContent from "../components/common/LikeContent";
import { graphQLClient } from "../utils/graphqlQueryClient";
import { useUser } from "../context/useUser";

interface CommentsWrapperProps {
  data: {
    blogComments?: any[]; // Adjust the type according to your GraphQL schema
    courseComments?:any[];
  };
  refetch: any;
  refetchComments: number;
}
export const CommentsWrapper: React.FC<CommentsWrapperProps> = ({
  data,
  refetch,
  refetchComments,
}) => {
  React.useEffect(() => {
    refetch(); // Trigger refetch whenever `refetchComments` changes
  }, [refetch, refetchComments]);

  return <Comments comments={data?.blogComments || data?.courseComments || []} />;
};
const Blog = () => {
  const [blogTitle, setBlogTitle] = useState("");
  const [blogDescription, setBlogDescription] = useState("");
  const [blogId, setBlogId] = useState("");
  const [blogThumbnailUrl, setBlogThumbnailUrl] = useState("");
  const { slug } = useParams();
  const currentUrl = window.location.href;
  const tagIds = [0];
  let randomTagIdForBlogRecommondation = 0;
  const blogAuthor = "Acme Invest Team";
  const {user} = useUser();
  const [refetchComments , setRefetchComments] = useState(0);
  const [blogLikes,setBlogLikes] = useState(0);
  const [userBlogLikeId,setUserBlogLikedId] = useState('');
  const [blogLikedByUser,setBlogLikedByUser] = useState(false);

  const handleBlogQueryError = (error: any) => {
    console.error(`An error occurred while fetching the blog: ${error.message}`);
    logError(`An error occurred while fetching the blog: ${error.message}`,'Blog.tsx','handleBlogQueryError');
    // toast.error(`An error occurred while fetching the blog: ${error.message}`, { documentId: "fetch-blog-error" });
  };

  const handleCommentsQueryError = (error: any) => {
    console.error(`An error occurred while fetching the blog comments: ${error.message}`);
    logError(`An error occurred while fetching the blog comments: ${error.message}`,'Blog.tsx','handleCommentsQueryError');
  }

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

  const handleUserLikedTheContent = async()=>{
    try{
        if(user)
        {
            setBlogLikes((prev)=>prev+1);
            await graphQLClient(CREATE_BLOG_REACTION,{data:{
              "reactions": "Like",
              "author": user.id,
              "blog":blogId
            }
            },user.jwt);
            fetchBlogReactions();
        }
    }catch(err)
    {
      console.error(err);
      logError("Something went wrong while adding user's blog id",'Blog.tsx',`err:${JSON.stringify(err)}` );
    }
  }
  
  const handleUserDisLikedTheContent = async()=>{
      try{
        if(user)
        {
            setBlogLikes((prev)=>prev-1);
            await graphQLClient(DELETE_BLOG_REACTION,{
              "id":userBlogLikeId,
            },user.jwt);
            fetchBlogReactions();
        }
    }catch(err)
    {
      console.error(err);
      logError("Something went wrong while adding user's blog id",'Blog.tsx',`err:${JSON.stringify(err)}` );
    }
  } 

  const fetchBlogReactions = async ()=>{
      try{
        if(blogId)
        {
          const response  = await graphQLClient(GET_BLOG_REACTIONS,{
            "id": blogId, 
            "userId": user.id
          })
          
          setBlogLikes(response?.getBlogReactions?.likes ?? 0);
          setUserBlogLikedId(response?.getBlogReactions?.userReactionDocumentId ?? '');
          setBlogLikedByUser(response?.getBlogReactions?.userHasReacted ?? false);

        }
      }catch(err)
      {
        console.error(err);
      }
    }
  
  React.useEffect(()=>{
    fetchBlogReactions();
  },[blogId,user.id]);

  return (
    <Fragment>
      {/* SEO: Helmet is used to inject dynamic metadata */}
      <Helmet>
        <title>{blogTitle || "Loading Blog..."} | Acme Invest</title>
        <meta name="description" content={blogDescription || "Discover insights into behavioural finance and investor psychology."} />
        <meta name="keywords" content="Investing, Behavioural Finance, Investor Psychology, Blog, Finance" />

        {/* Open Graph for social sharing */}
        <meta property="og:title" content={blogTitle || "Acme Invest Blog"} />
        <meta property="og:description" content={blogDescription || "Discover insights into behavioural finance and investor psychology."} />
        <meta property="og:image" content={blogThumbnailUrl} />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content="article" />

        {/* Twitter metadata */}
        <meta name="twitter:title" content={blogTitle || "Acme Invest Blog"} />
        <meta name="twitter:description" content={blogDescription || "Learn more about investing psychology and market insights."} />
        <meta name="twitter:image" content={blogThumbnailUrl} />
        {/* <meta name="twitter:card" content="summary_large_image" /> */}

        {/* JSON-LD structured data for rich results */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: blogTitle,
            image: blogThumbnailUrl,
            author: {
              "@type": "Person",
              name: blogAuthor,
            },
            publisher: {
              "@type": "Organization",
              name: "Acme Invest",
              logo: {
                "@type": "ImageObject",
                url: "https://example.com/favicon.svg",
              },
            },
            description: blogDescription || "Discover insights into behavioural finance and investor psychology.",
            url: currentUrl,
          })}
        </script>
      </Helmet>

      {/* Scroll Progress Bar */}
      <Navbar />
      <ScrollProgress />
      <PageHeader description={blogDescription} title={blogTitle} curPage={"Blog Details"} />
      {/* <div className="pageheader-section">
        </div> */}
      <div className="blog-section blog-single pb-5 section-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-12">
              <Query
                query={GET_BLOG_BY_SLUG}
                variables={{ slug }}
                onError={handleBlogQueryError}
                loadingComponent={
                  <div className="section-wrapper">
                    <Skeleton height={400} className="post-thumb-skeleton" />
                    <Skeleton height={50} width={`60%`} />
                    <Skeleton count={5} />
                  </div>
                }
              >
                {({ data }) => {
                  const blog = data?.blogs[0];
                  setBlogTitle(blog.title);
                  setBlogDescription(blog.description);
                  setBlogId(blog.documentId);
                  setBlogThumbnailUrl(blog.thumbnail.url);

                  if (blog.tags !== null && blog.tags.length > 0) {
                    blog.tags.map((res: any) => {
                      tagIds.push(res.documentId);
                    });

                    if (tagIds.length > 1) {
                      const randomIndex = Math.floor(Math.random() * tagIds.length);
                      randomTagIdForBlogRecommondation = tagIds[randomIndex];
                    } else if (tagIds[0] !== 0) {
                      randomTagIdForBlogRecommondation = tagIds[0];
                    }
                  }
                  return (
                    <article>
                      <div className="section-wrapper">
                        <div className="row row-cols-1 justify-content-center g-4">
                          <div className="col">
                            <div className="post-item style-2">
                              <div className="post-inner">
                                <img src={blog.thumbnail.url} alt={blog.thumbnail.alternativeText} className="w-100" />
                                <div className="post-content-data pb-4">
                                  <div className="h2 blog-title mb-2">{blog.title}</div>
                                  <div className="meta-post">
                                    <ul className="lab-ul my-2">
                                      <li className="row px-2 py-3 gap-3">
                                        <div className="col-3  d-flex justify-content-between p-2 align-items-center" style={{ width: "120px" }}>
                                          {new Date(blog.createdAt).toLocaleDateString()}
                                        </div>
                                        <div className="my-0 col-sm-3 col-md-4 col-lg-4 col-xl-3 col-6 col rounded-4 p-2 d-flex justify-content-center align-items-center align-self-end" style={{ background: "rgba(255, 208, 62, 0.2)" }}>
                                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-clock mx-2" viewBox="0 0 16 16">
                                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                                          </svg>
                                          <span className="">{blog.read_minutes ?? 5} min. Read</span>
                                        </div>
                                      </li>
                                    </ul>
                                  </div>
                                  <div id="post">
                                    <BlockRendererClient content={blog.content} />
                                  </div>
                                  <div className="tags-section">
                                    <ul className="tags lab-ul">
                                      {blog.tags.map((tag: any) => (
                                        <li key={tag.documentId}>
                                          <a href={`/blogs?search=${encodeURIComponent(tag.name)}`}>{tag.name}</a>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="tags-section">
                                    <LikeContent callUserDidDisLikedDocument={handleUserDisLikedTheContent} callUserDidLikeDocument={handleUserLikedTheContent} noOfLikes={blogLikes} contentLikedByUser={blogLikedByUser} 
                                    handleLikeChanged={()=>{setBlogLikedByUser((prev)=>!prev)}}
                                    />
                                    
                                    <ul className="lab-ul social-icons">
                                      {socialList.map((val, i) => (
                                        <li key={i}>
                                          <a href={val.link} className={val.className}>
                                            <img src={val.iconSrc} className={val.iconSrc}></img>
                                          </a>
                                        </li>
                                      ))}
                                    </ul>
                                    </div>
                                  <div className="tags-section d-flex flex-column justify-content-start align-items-start">
                                  <h2>Comments</h2>
                                  <AddComment id={blogId} createCommentQuery={CREATE_BLOG_COMMENT} refetchComments={()=>{
                                    setRefetchComments((prev) => prev + 1);
                                  }}/>
                                  {blogId ? <Query
                                    query={GET_BLOG_COMMENTS}
                                    variables={{id:blogId,refetchComments}}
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
                                  </Query>:<></>}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                }}
              
              </Query>
             {blogId ?  <Query
                query={GET_RECOMMONDED_BLOGS}
                variables={{ documentId: blogId, randomTagIdForBlogRecommondation }}
                onError={handleBlogQueryError}
                loadingComponent={
                  <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 justify-content-center g-4">
                    {Array(2)
                      .fill(0)
                      .map((_, i) => (
                        <div className="col" key={i}>
                          <div className="post-item">
                            <div className="post-inner">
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
                  if (data.blogs.length > 0) {
                    return (
                      <div className="pt-4">
                        <div className="col-12 col-md-10 col-xl-8  py-4 ">
                          <h1 className="h1">Recommended Blogs:</h1>
                        </div>
                        <div className=" row row-cols-1 row-cols-md-2 row-cols-xl-2 justify-content-center g-4">
                          {data.blogs.map((blog: any, i: number) => (
                            <div className="col" key={i}>
                              <div className="post-item" style={{ boxShadow: "none" }}>
                                <div className="post-inner">
                                  <div className="post-content">
                                    <Link to={`/blogs/${blog.slug}`}>
                                      <h4>{blog.title}</h4>
                                    </Link>
                                    <p className="recommended-description">{blog.description}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  } else {
                    return <></>;
                  }
                }}
              </Query> : <></>}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </Fragment>
  );
};

export default Blog;
