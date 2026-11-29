import React, { useState } from "react";
import { UserInitials } from "../../utils/userInitials";

interface Comment {
  author: {
    username: string;
    picture: string;
  };
  comment: string;
  createdAt: string;
}

interface CommentsProps {
  comments: Comment[];
}

export const formatTimeAgo = (timestamp: string): string => {
  const now = new Date();
  const createdAt = new Date(timestamp);
  const diffInSeconds = Math.floor(
    (now.getTime() - createdAt.getTime()) / 1000
  );

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  } else if (diffInSeconds < 2592000) { // Less than 30 days
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? "s" : ""} ago`;
  } else if (diffInSeconds < 31536000) { // Less than a year
    const months = Math.floor(diffInSeconds / 2592000);
    return `${months} month${months > 1 ? "s" : ""} ago`;
  } else {
    const years = Math.floor(diffInSeconds / 31536000);
    return `${years} year${years > 1 ? "s" : ""} ago`;
  }
};

const Comments: React.FC<CommentsProps> = ({ comments }) => {
  const [visibleComments, setVisibleComments] = useState(4);

  const showMore = () => {
    setVisibleComments(prev => Math.min(prev + 4, comments.length));
  };
  
  return (
    <div
      className="comments pt-0 mt-4 w-100 mb-4"
      style={{
        // borderTop: "1px solid #ecf0f3",
      }}
    >
      {/* <h4 className="title-border">{title}</h4> */}
      <ul className="comment-list p-0 mt-3">
        {comments.slice(0, visibleComments).map((val, i) => (
          <li className="comment" key={i} style={{ gap: "1rem" }}>
            <div className="com-thumb" style={{ flexShrink: 0, width: "50px" }}>
            { val?.author?.picture ? <img
                src={val.author.picture}
                alt="Commenter"
                style={{ height: "50px", width: "50px", borderRadius: "20px" }}
              /> : <UserInitials name={val?.author?.username ?? 'A'} /> }
            </div>
            <div
              className="com-content"
              style={{
                flex: 1, // Allows the content section to take the remaining space
                wordWrap: "break-word", // Ensures long content wraps properly
              }}
            >
              <div
                className="com-title-meta d-flex align-items-center"
                style={{ gap: "0.5rem" }}
              >
                <h6 className="fs-6 fw-6 mb-0">{val?.author?.username ?? 'User'}</h6>
                <span className="text-muted" style={{ fontSize: "0.8rem" }}>
                  {formatTimeAgo(val.createdAt)}
                </span>
              </div>
              <p
                className="fs-6 pt-0 mt-1"
                style={{
                  color: "rgba(13, 15, 23, 0.80)",
                  lineHeight: "normal",
                }}
              >
                {val?.comment}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {visibleComments < comments.length && (
        // Pagination
        <span
          onClick={showMore}
          className="mt-4 "
          style={{color:"#2851ce",cursor:"pointer","textDecoration":"underline"}}
        >
          Show More
        </span>
      )}
    </div>
  );
};

export default Comments;
