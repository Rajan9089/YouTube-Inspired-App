import React from "react";
import Comment from "./Comment";

const CommentList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index}>
      <Comment data={comment} />

      {comment.replies.length > 0 && (
        <div className="pl-5 border-l border-black ml-5">
          <CommentList comments={comment.replies} />
        </div>
      )}
    </div>
  ));
};

export default CommentList;
