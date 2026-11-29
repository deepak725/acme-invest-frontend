import React, { useState } from "react";
import { DocumentNode, useMutation } from "@apollo/client";
import { useUser } from "../../context/useUser";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { logError } from "../../utils/logging";

const AddComment: React.FC<{ createCommentQuery:DocumentNode, id: string; refetchComments: () => void }> = ({createCommentQuery,id, refetchComments }) => {
  const [comment, setComment] = useState("");
  const {user} = useUser();
  const navigate = useNavigate();

  const [createComment, { loading, error }] = useMutation(createCommentQuery, {
    context: {
      headers: {
        Authorization: `Bearer ${user.isLoggedIn ? localStorage.getItem('jwt') : ''}`, // Replace `yourAuthToken` with your actual token
      },
    },
    onCompleted: () => {
        refetchComments();
      setComment("");
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!user.isLoggedIn)
    {
      toast.error("Please sign in to add your comments.",{duration:5000});
      navigate("/sign-in");
      return;
    }

    // const authorId = 1; // Replace with actual author ID
    await createComment({
      variables: {
        comment,
        author: user.id,
        documentId: id,
        threadOf: 0,
      },
    });

    if(error)
    {
      logError(`Something went wrong while adding comment. err: ${error}`,'AddComment.tsx','hanldSubmit');
      toast.error("Something went wrong while adding comment. Please try after sometime!");
    }
  };
  return (
    <div id="respond" className="comment-respond mb-lg-0">
      <div className="add-comment">
        <form onSubmit={handleSubmit} id="commentform" className="comment-form">
          <textarea required rows={3} cols={70} name="message" placeholder="Type your comment here." value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
          <div className="cmnt-container">
          <button type="submit" className="signin-email-btn cmnt-btn" disabled={loading}>
            <span>{loading ?
                    <div className="spinner-border  text-primary" style={{ width: '24px', height: '24px' }} role="status" >
                    </div>
                    : <> Comment</>}</span>
          </button>
          <button type="button" onClick={(e)=>{e.preventDefault(); setComment("")}}className=" button cmnt-btn2" style={{background:"#f1f5ff",color:"black"}} disabled={loading}>
            <span>{"Cancel"}</span>
          </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddComment;
