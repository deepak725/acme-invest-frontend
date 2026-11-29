import React from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/useUser";
import toast from "react-hot-toast";

const LikeContent: React.FC<{
  callUserDidLikeDocument: () => void;
  noOfLikes: number;
  callUserDidDisLikedDocument: () => void;
  contentLikedByUser: boolean;
  handleLikeChanged: () => void;
}> = ({
  callUserDidLikeDocument,
  noOfLikes,
  callUserDidDisLikedDocument,
  contentLikedByUser,
  handleLikeChanged,
}) => {
  const { user } = useUser();
  const navigate = useNavigate();

  function submitLike() {
    if (!user.isLoggedIn) {
      toast.error("Please sign in to add your reaction.", { duration: 4000 });
      navigate("/sign-in");
    }
    if (contentLikedByUser) {
      callUserDidDisLikedDocument();
      handleLikeChanged();
    } else {
      callUserDidLikeDocument();
      handleLikeChanged();
    }
  }
  return (
    <div
      className="d-flex align-items-center"
      style={{ cursor: "pointer" }}
      onClick={submitLike}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: contentLikedByUser ? "#2851CE" : "white",
          transition: "background-color 0.2s ease",
        }}
      >
        <i
          className={`bi ${
            contentLikedByUser ? "bi-hand-thumbs-up-fill" : "bi-hand-thumbs-up"
          }`}
          style={{
            fontSize: contentLikedByUser ? "1.3rem" : "1.5rem",
            color: contentLikedByUser ? "#FFF" : "#0D0F17",
            transition: "color 0.2s ease",
          }}
        />
      </div>
      <span className="ms-2 fw-bold">{noOfLikes} likes</span>
    </div>
  );
};

export default LikeContent;
